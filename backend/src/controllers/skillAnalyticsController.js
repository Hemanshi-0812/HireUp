const Resume = require('../models/Resume');
const ResumeSkillAnalysis = require('../models/ResumeSkillAnalysis');
const JobGapAnalysis = require('../models/JobGapAnalysis');
const { extractSkillsFromResume, analyzeJobGap } = require('../services/aiSkillService');
const crypto = require('crypto');

const generateFileHash = (text) => {
    return crypto.createHash('sha256').update(text).digest('hex');
};

const extractSkills = async (req, res) => {
    try {
        const { id } = req.params;
        const resume = await Resume.findOne({ _id: id, candidate: req.user.id });
        
        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        const currentVersion = resume.versions[resume.versions.length - 1];
        let resumeText = '';

        if (currentVersion && currentVersion.parsedData && currentVersion.parsedData.text) {
            resumeText = currentVersion.parsedData.text;
        } else if (currentVersion && currentVersion.fileUrl) {
            const axios = require('axios');
            try {
                // Fetch the file buffer from Cloudinary URL
                const response = await axios.get(currentVersion.fileUrl, { responseType: 'arraybuffer' });
                const buffer = Buffer.from(response.data, 'binary');
                
                // If it's a PDF, parse it locally
                if (currentVersion.fileUrl.toLowerCase().endsWith('.pdf') || currentVersion.fileName.toLowerCase().endsWith('.pdf')) {
                    const pdfParse = require('pdf-parse');
                    const pdfData = await pdfParse(buffer);
                    resumeText = pdfData.text;
                } else {
                    // Fallback basic parsing for other file types if possible, or error
                    return res.status(400).json({ message: 'Currently, only PDF resumes are supported for Deep Skill Extraction.' });
                }
                
                // Save for future
                currentVersion.parsedData = { text: resumeText };
                await resume.save();
            } catch (err) {
                console.error("Error parsing resume file directly:", err.message);
                return res.status(500).json({ message: 'Error parsing resume text from the file.' });
            }
        } else {
            return res.status(400).json({ message: 'Resume text has not been parsed yet. Please ensure a valid PDF file is uploaded.' });
        }

        const fileHash = generateFileHash(resumeText);

        // Check if we already have an analysis for this hash
        let analysis = await ResumeSkillAnalysis.findOne({ resumeId: id, resumeFileHash: fileHash });

        if (!analysis || req.query.force === 'true') {
            const skills = await extractSkillsFromResume(resumeText);
            
            analysis = await ResumeSkillAnalysis.findOneAndUpdate(
                { resumeId: id },
                { 
                    resumeFileHash: fileHash,
                    skills,
                    generatedAt: new Date()
                },
                { new: true, upsert: true }
            );
        }

        res.json({ success: true, data: analysis });
    } catch (error) {
        console.error('Error in extractSkills:', error);
        res.status(500).json({ message: 'Server error extracting skills' });
    }
};

const getSkills = async (req, res) => {
    try {
        const { id } = req.params;
        const analysis = await ResumeSkillAnalysis.findOne({ resumeId: id });
        
        if (!analysis) {
            return res.status(404).json({ message: 'Skill analysis not found. Please extract first.' });
        }

        res.json({ success: true, data: analysis });
    } catch (error) {
        console.error('Error fetching skill analysis:', error);
        res.status(500).json({ message: 'Server error fetching skills' });
    }
};

const analyzeSkillGap = async (req, res) => {
    try {
        const { id } = req.params;
        const { job_description_text } = req.body;
        
        if (!job_description_text) {
            return res.status(400).json({ message: 'job_description_text is required' });
        }

        const analysis = await ResumeSkillAnalysis.findOne({ resumeId: id });
        if (!analysis) {
            return res.status(404).json({ message: 'Skill analysis not found. Please extract skills first.' });
        }

        const gapResult = await analyzeJobGap(analysis.skills, job_description_text);

        const jobGapAnalysis = await JobGapAnalysis.create({
            resumeSkillAnalysisId: analysis._id,
            jobDescriptionText: job_description_text,
            jdSkills: gapResult.jdSkills || [],
            matchedSkills: gapResult.matchedSkills || [],
            missingSkills: gapResult.missingSkills || [],
            jobMatchPercent: gapResult.jobMatchPercent || 0,
            recommendedChanges: gapResult.recommendedChanges || []
        });

        res.json({ success: true, data: jobGapAnalysis });
    } catch (error) {
        console.error('Error analyzing skill gap:', error);
        res.status(500).json({ message: 'Server error analyzing skill gap' });
    }
};

module.exports = {
    extractSkills,
    getSkills,
    analyzeSkillGap
};
