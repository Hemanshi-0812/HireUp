const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest",
    generationConfig: { responseMimeType: "application/json" }
});

const generateWithRetry = async (systemPrompt, retries = 2) => {
    let attempt = 0;
    while (attempt <= retries) {
        try {
            const prompt = attempt === 0 
                ? systemPrompt 
                : systemPrompt + '\n\nIMPORTANT: Return ONLY valid JSON, no markdown fences, no preamble.';
                
            const result = await model.generateContent(prompt);
            let responseText = result.response.text();
            responseText = responseText.replace(/```json\n?|```/g, '').trim();
            const parsed = JSON.parse(responseText);
            return parsed;
        } catch (err) {
            console.error(`LLM Error (Attempt ${attempt + 1}):`, err.message);
            
            // Fail fast on quota errors, no point in retrying
            if (err.message.includes('429') || err.message.includes('quota')) {
                throw new Error('API Quota Exceeded. Please check your Gemini API plan.');
            }
            
            attempt++;
            if (attempt > retries) {
                throw new Error('Failed to generate a valid LLM response after retries.');
            }
        }
    }
};

const generateQuestionsBatch = async (interviewType, seniority, mode, companyType) => {
    const systemPrompt = `You are an expert technical interviewer. Generate exactly 7 interview questions for a candidate with these parameters:
- Interview type: ${interviewType}
- Seniority: ${seniority}
- Mode: ${mode}
- Company type: ${companyType}

Base the style and difficulty on realistic patterns commonly seen at ${companyType} companies for ${seniority} candidates in ${interviewType} interviews.

Return ONLY valid JSON in this exact shape, no markdown, no commentary:
{"questions": [{"id": 1, "text": "..."}, ...7 total]}`;

    try {
        const parsed = await generateWithRetry(systemPrompt, 2);
        // We ensure questions exist, though LLM might return slightly different format sometimes.
        // If the structure is very off, it triggers a throw to be caught and reported.
        if (!parsed.questions || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
            throw new Error("Invalid output format: Missing questions array.");
        }
        // Force exactly 7 if we can, or just return what we have and let caller validate,
        // but user requested to validate exactly 7 server-side.
        if (parsed.questions.length !== 7) {
             throw new Error("Invalid output format: Expected exactly 7 questions.");
        }
        return parsed;
    } catch (err) {
            console.error('generateQuestionsBatch Error:', err.message);
            throw err; // preserve the quota error message if present
    }
};

const gradeSingleAnswer = async (question, userAnswer, interviewType, seniority, mode, companyType) => {
    const systemPrompt = `You are grading a candidate's interview answer.
Question: ${question}
Candidate's answer: ${userAnswer}
Context: ${interviewType}, ${seniority}, ${mode}, ${companyType}

Score the answer 0-100 based on correctness, structure, and relevance to the seniority/company expectations. Give 2-4 concise, specific suggestions for improvement, and 1-3 concrete rewrite tips.

Return ONLY valid JSON, no markdown, no commentary:
{"score": 0, "suggestions": ["..."], "improvedAnswerTips": ["..."]}`;

    try {
        const parsed = await generateWithRetry(systemPrompt, 2);
        if (parsed.score === undefined || !Array.isArray(parsed.suggestions) || !Array.isArray(parsed.improvedAnswerTips)) {
            throw new Error("Invalid output format from grading LLM.");
        }
        parsed.score = Number(parsed.score) || 0;
        return parsed;
    } catch (err) {
        console.error('gradeSingleAnswer Error:', err.message);
        throw err;
    }
};

const generateOverallSummary = async (allQA) => {
    const systemPrompt = `Here are 7 question/answer/score pairs from a mock interview: 
${JSON.stringify(allQA, null, 2)}

Summarize overall performance. Return ONLY valid JSON in this exact shape, no markdown, no commentary:
{"overallScore": 0, "strengths": ["..."], "weaknesses": ["..."], "recommendations": ["..."]}`;

    try {
        const parsed = await generateWithRetry(systemPrompt, 2);
        if (parsed.overallScore === undefined) {
            throw new Error("Invalid output format from summary LLM.");
        }
        parsed.overallScore = Number(parsed.overallScore) || 0;
        return parsed;
    } catch (err) {
        console.error('generateOverallSummary Error:', err.message);
        throw err;
    }
};

module.exports = {
    generateQuestionsBatch,
    gradeSingleAnswer,
    generateOverallSummary
};
