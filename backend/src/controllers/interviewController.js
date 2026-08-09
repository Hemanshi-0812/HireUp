const InterviewSession = require('../models/InterviewSession');
const InterviewQuestion = require('../models/InterviewQuestion');
const Answer = require('../models/Answer');
const AnswerEvaluation = require('../models/AnswerEvaluation');
const QuestionHistory = require('../models/QuestionHistory');
const CandidateInterviewSettings = require('../models/CandidateInterviewSettings');
const ContentLibraryQuestion = require('../models/ContentLibraryQuestion');

const stubService = require('../services/stubService');
const aiInterviewService = require('../services/aiInterviewService');

const crypto = require('crypto');

const hashString = (str) => {
    return crypto.createHash('sha256').update(str).digest('hex');
};

exports.createSession = async (req, res) => {
    try {
        const candidate_id = req.user._id; // Assuming auth middleware sets req.user
        const { resume_id, job_description_text, interview_type, seniority, company_type, mode } = req.body;

        // Fetch resume context
        const resumeText = await stubService.getResumeContext(candidate_id);
        if (!resumeText) {
            return res.status(400).json({ error: "Failed to extract text from resume. Please upload a valid resume." });
        }

        const session = new InterviewSession({
            candidate_id,
            resume_id,
            job_description_text,
            interview_type,
            seniority,
            company_type,
            mode,
            status: 'in_progress'
        });

        await session.save();

        res.status(201).json(session);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

exports.getSession = async (req, res) => {
    try {
        const { id } = req.params;
        const session = await InterviewSession.findById(id);
        if (!session || session.candidate_id.toString() !== req.user._id.toString()) {
            return res.status(404).json({ error: "Session not found" });
        }

        const questions = await InterviewQuestion.find({ session_id: id }).sort({ order_index: 1 });
        const questionIds = questions.map(q => q._id);
        const answers = await Answer.find({ question_id: { $in: questionIds } });
        const answerIds = answers.map(a => a._id);
        const evaluations = await AnswerEvaluation.find({ answer_id: { $in: answerIds } });

        res.json({ session, questions, answers, evaluations });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

exports.generateNextQuestion = async (req, res) => {
    try {
        const { id } = req.params;
        const candidate_id = req.user._id;

        const session = await InterviewSession.findById(id);
        if (!session || session.candidate_id.toString() !== candidate_id.toString()) {
            return res.status(404).json({ error: "Session not found" });
        }
        if (session.status !== 'in_progress') {
            return res.status(400).json({ error: "Session is not in progress" });
        }

        const questions = await InterviewQuestion.find({ session_id: id });
        
        // Cap at 7 questions
        if (questions.length >= 7) {
            return res.status(400).json({ error: "Maximum questions per session reached (7)." });
        }

        const resumeText = await stubService.getResumeContext(candidate_id);
        const gapAnalysis = await stubService.getJobGapAnalysis(candidate_id, "mock_job_id");
        
        const history = await QuestionHistory.find({ candidate_id });
        const avoidHashes = history.map(h => h.question_text_hash);

        // Determine category and difficulty based on session settings and past performance
        // Simplification for prototype: cycle through categories if Mixed, otherwise use selected
        const categories = session.interview_type === 'Mixed' 
            ? ['Technical', 'HR', 'Behavioral', 'Scenario'] 
            : [session.interview_type];
        
        const nextCategory = categories[questions.length % categories.length];
        const nextDifficulty = "Medium"; // In a full implementation, derive from running scores

        const runningScore = session.category_scores ? session.category_scores.get(nextCategory) : null;

        const generatedData = await aiInterviewService.generateQuestion(
            resumeText,
            session.job_description_text,
            gapAnalysis.missing_skills,
            avoidHashes,
            nextCategory,
            nextDifficulty,
            runningScore
        );

        const newQuestion = new InterviewQuestion({
            session_id: id,
            category: generatedData.category,
            text: generatedData.text,
            difficulty: generatedData.difficulty,
            grounded_in: generatedData.grounded_in,
            ideal_answer_points: generatedData.ideal_answer_points,
            order_index: questions.length
        });

        await newQuestion.save();

        // Save hash to history
        await QuestionHistory.create({
            candidate_id,
            question_text_hash: hashString(generatedData.text),
            category: generatedData.category,
            used_in_session_id: id
        });

        res.status(201).json(newQuestion);
    } catch (error) {
        console.error("Generate Question Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate next question." });
    }
};

exports.autosaveAnswer = async (req, res) => {
    try {
        const { questionId } = req.params;
        const { answer_text, star_fields, time_taken_seconds } = req.body;

        let answer = await Answer.findOne({ question_id: questionId });
        if (!answer) {
            answer = new Answer({ question_id: questionId });
        }
        
        // Prevent modifying submitted answers
        if (answer.answer_status !== 'answered' && answer.submitted_at) {
            return res.status(400).json({ error: "Answer already submitted" });
        }

        if (answer_text !== undefined) answer.answer_text = answer_text;
        if (star_fields !== undefined) answer.star_fields = star_fields;
        if (time_taken_seconds !== undefined) answer.time_taken_seconds = time_taken_seconds;

        await answer.save();

        res.json(answer);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to autosave answer." });
    }
};

exports.submitAnswer = async (req, res) => {
    try {
        const { questionId } = req.params;
        const { answer_text, star_fields, time_taken_seconds, status } = req.body;
        const candidate_id = req.user._id;

        const question = await InterviewQuestion.findById(questionId).populate('session_id');
        if (!question) return res.status(404).json({ error: "Question not found" });

        let answer = await Answer.findOne({ question_id: questionId });
        if (!answer) answer = new Answer({ question_id: questionId });

        // Race condition safe: if already submitted, return existing
        if (answer.submitted_at) {
            const existingEval = await AnswerEvaluation.findOne({ answer_id: answer._id });
            return res.json({ answer, evaluation: existingEval });
        }

        answer.answer_text = answer_text || answer.answer_text;
        answer.star_fields = star_fields || answer.star_fields;
        answer.time_taken_seconds = time_taken_seconds || answer.time_taken_seconds;
        answer.answer_status = status || 'answered';
        answer.submitted_at = new Date();

        // Concatenate STAR fields if applicable
        let finalAnswerText = answer.answer_text || '';
        if (answer.star_fields && (answer.star_fields.situation || answer.star_fields.task || answer.star_fields.action || answer.star_fields.result)) {
            finalAnswerText = `Situation: ${answer.star_fields.situation}\nTask: ${answer.star_fields.task}\nAction: ${answer.star_fields.action}\nResult: ${answer.star_fields.result}`;
            answer.answer_text = finalAnswerText; // Sync
        }

        await answer.save();

        let evaluation = null;
        if (['answered', 'auto_submitted_timeout'].includes(answer.answer_status) && finalAnswerText.trim().length > 0) {
            const resumeText = await stubService.getResumeContext(candidate_id);
            const settings = await CandidateInterviewSettings.findOne({ candidate_id });
            const tone = settings ? settings.feedback_tone : 'Encouraging';

            const evalData = await aiInterviewService.evaluateAnswer(
                question,
                finalAnswerText,
                resumeText,
                question.session_id.job_description_text,
                tone
            );

            evaluation = new AnswerEvaluation({
                answer_id: answer._id,
                scores: evalData.scores,
                overall_score: evalData.overall_score,
                strengths: evalData.strengths,
                weak_phrases: evalData.weak_phrases,
                missing_points: evalData.missing_points,
                red_flags: evalData.red_flags
            });
            await evaluation.save();

            // Update session running scores
            const session = question.session_id;
            if (!session.category_scores) session.category_scores = new Map();
            
            // Simple moving average
            let currentAvg = session.category_scores.get(question.category) || evalData.overall_score;
            session.category_scores.set(question.category, (currentAvg + evalData.overall_score) / 2);
            
            // Calculate overall score
            let total = 0;
            let count = 0;
            for (const [key, val] of session.category_scores.entries()) {
                total += val;
                count++;
            }
            session.overall_score = Math.round(total / count);
            
            await session.save();
        }

        res.json({ answer, evaluation });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to submit answer." });
    }
};

exports.getReport = async (req, res) => {
    try {
        const { id } = req.params;
        // In full implementation: aggregate scores, generate suggested next steps, compute overall score.
        // For now, return basic structure
        res.json({ message: "Report fetched successfully." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to get report." });
    }
};

exports.retryWeakQuestions = async (req, res) => {
    try {
        res.status(201).json({ message: "New session created with weak questions." });
    } catch (error) {
        res.status(500).json({ error: "Failed to retry weak questions." });
    }
};

exports.getAnalytics = async (req, res) => {
    try {
        res.json({ message: "Analytics fetched successfully." });
    } catch (error) {
        res.status(500).json({ error: "Failed to get analytics." });
    }
};

exports.getContentLibrary = async (req, res) => {
    try {
        const questions = await ContentLibraryQuestion.find(req.query);
        res.json(questions);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch content library." });
    }
};

// --- NEW FEATURE ENDPOINTS ---

exports.startMockInterview = async (req, res) => {
    try {
        const candidate_id = req.user._id;
        const { interviewType, seniority, mode, companyType } = req.body;

        const session = new InterviewSession({
            candidate_id,
            interview_type: interviewType === 'Mixed (All Topics)' ? 'Mixed' : interviewType,
            seniority: seniority === '1-3 Year' || seniority === '1-3 yrs' ? '1-3 yrs' : seniority,
            mode: mode === 'Mock Interview' ? 'mock' : 'practice',
            company_type: companyType,
            status: 'in_progress'
        });

        await session.save();

        const data = await aiInterviewService.generateQuestionsBatch(interviewType, seniority, mode, companyType);
        
        let questionsToReturn = [];
        for (let i = 0; i < data.questions.length; i++) {
            const q = data.questions[i];
            const newQ = new InterviewQuestion({
                session_id: session._id,
                category: interviewType === 'Mixed' ? 'Technical' : (interviewType || 'Technical'),
                text: q.text,
                difficulty: 'Medium',
                order_index: i
            });
            await newQ.save();
            questionsToReturn.push({ id: newQ._id, text: q.text });
        }

        res.json({
            sessionId: session._id,
            questions: questionsToReturn
        });

    } catch (error) {
        console.error("Start Mock Interview Error:", error);
        res.status(500).json({ error: error.message || "Failed to start interview" });
    }
};

exports.gradeInterviewAnswer = async (req, res) => {
    try {
        const { sessionId, questionId, question, userAnswer, context } = req.body;
        
        const evalData = await aiInterviewService.gradeSingleAnswer(
            question,
            userAnswer,
            context?.interviewType,
            context?.seniority,
            context?.mode,
            context?.companyType
        );

        // Optional: you can save the answer and evaluation to DB if you want, 
        // to retrieve for summary later.
        let answer = await Answer.findOne({ question_id: questionId });
        if (!answer) answer = new Answer({ question_id: questionId });
        answer.answer_text = userAnswer;
        answer.answer_status = 'answered';
        answer.submitted_at = new Date();
        await answer.save();

        let evaluation = await AnswerEvaluation.findOne({ answer_id: answer._id });
        if (!evaluation) {
            evaluation = new AnswerEvaluation({
                answer_id: answer._id,
                scores: { correctness: evalData.score }, // mapping to old schema
                overall_score: evalData.score,
                strengths: evalData.suggestions, 
                weak_phrases: evalData.improvedAnswerTips.map(tip => ({ original_snippet: '', issue: '', suggested_rewrite: tip }))
            });
            await evaluation.save();
        }

        res.json(evalData);
    } catch (error) {
        console.error("Grade Answer Error:", error);
        res.status(500).json({ error: error.message || "Failed to grade answer" });
    }
};

exports.getInterviewSummary = async (req, res) => {
    try {
        const { sessionId } = req.body;
        
        const questions = await InterviewQuestion.find({ session_id: sessionId }).sort({ order_index: 1 });
        const questionIds = questions.map(q => q._id);
        const answers = await Answer.find({ question_id: { $in: questionIds } });
        const answerIds = answers.map(a => a._id);
        const evaluations = await AnswerEvaluation.find({ answer_id: { $in: answerIds } });

        const allQA = questions.map(q => {
            const ans = answers.find(a => a.question_id.toString() === q._id.toString());
            const ev = ans ? evaluations.find(e => e.answer_id.toString() === ans._id.toString()) : null;
            return {
                question: q.text,
                answer: ans ? ans.answer_text : "[No Answer]",
                score: ev ? ev.overall_score : 0
            };
        });

        const summaryData = await aiInterviewService.generateOverallSummary(allQA);

        // Update session score
        const session = await InterviewSession.findById(sessionId);
        if (session) {
            session.status = 'completed';
            session.completed_at = new Date();
            session.overall_score = summaryData.overallScore;
            await session.save();
        }

        res.json(summaryData);
    } catch (error) {
        console.error("Interview Summary Error:", error);
        res.status(500).json({ error: error.message || "Failed to get summary" });
    }
};
