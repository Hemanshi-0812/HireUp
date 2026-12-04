const Resume = require('../models/Resume');
const cloudinary = require('cloudinary').v2;
const { updateProfileCompletionScore } = require('../utils/profileCompletion');

// @desc    Upload new resume or add version
// @route   POST /api/resumes/upload
// @access  Private
exports.uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a file' });
        }

        const { title, resumeId } = req.body; // if resumeId exists, we are adding a version

        let newVersion = {
            fileUrl: req.file.path,
            fileName: req.file.originalname,
            cloudinaryId: req.file.filename,
            fileSize: req.file.size,
            versionNumber: 1
        };

        if (resumeId) {
            // Add new version to existing resume
            let resume = await Resume.findOne({ _id: resumeId, candidate: req.user.id });
            if (!resume) {
                return res.status(404).json({ success: false, message: 'Resume not found' });
            }
            newVersion.versionNumber = resume.versions.length + 1;
            resume.versions.push(newVersion);
            await resume.save();
            await updateProfileCompletionScore(req.user.id);
            return res.status(200).json({ success: true, data: resume });
        } else {
            // Create brand new resume profile
            const resumeTitle = title || req.file.originalname.split('.')[0];
            
            // If it's their first resume, make it default
            const existingResumes = await Resume.countDocuments({ candidate: req.user.id });
            const isDefault = existingResumes === 0;

            const resume = await Resume.create({
                candidate: req.user.id,
                title: resumeTitle,
                isDefault,
                versions: [newVersion]
            });
            await updateProfileCompletionScore(req.user.id);
            return res.status(201).json({ success: true, data: resume });
        }
    } catch (error) {
        console.error('Resume upload error:', error);
        res.status(500).json({ success: false, message: error.message || 'Server Error' });
    }
};

// @desc    Get all resumes for logged in candidate
// @route   GET /api/resumes
// @access  Private
exports.getMyResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ candidate: req.user.id }).sort('-createdAt');
        res.status(200).json({ success: true, count: resumes.length, data: resumes });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Delete resume profile
// @route   DELETE /api/resumes/:id
// @access  Private
exports.deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({ _id: req.params.id, candidate: req.user.id });

        if (!resume) {
            return res.status(404).json({ success: false, message: 'Resume not found' });
        }

        // Delete all versions from cloudinary
        for (let version of resume.versions) {
            if (version.cloudinaryId) {
                await cloudinary.uploader.destroy(version.cloudinaryId, { resource_type: 'raw' });
            }
        }

        await resume.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Rename resume
// @route   PUT /api/resumes/:id/rename
// @access  Private
exports.renameResume = async (req, res) => {
    try {
        const { title } = req.body;
        const resume = await Resume.findOneAndUpdate(
            { _id: req.params.id, candidate: req.user.id },
            { title },
            { new: true, runValidators: true }
        );

        if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
        res.status(200).json({ success: true, data: resume });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Set default resume
// @route   PUT /api/resumes/:id/default
// @access  Private
exports.setDefaultResume = async (req, res) => {
    try {
        // Unset previous defaults
        await Resume.updateMany({ candidate: req.user.id }, { isDefault: false });

        const resume = await Resume.findOneAndUpdate(
            { _id: req.params.id, candidate: req.user.id },
            { isDefault: true },
            { new: true }
        );

        if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
        res.status(200).json({ success: true, data: resume });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update privacy
// @route   PUT /api/resumes/:id/privacy
// @access  Private
exports.updatePrivacy = async (req, res) => {
    try {
        const { privacy } = req.body;
        const resume = await Resume.findOneAndUpdate(
            { _id: req.params.id, candidate: req.user.id },
            { privacy },
            { new: true, runValidators: true }
        );

        if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
        res.status(200).json({ success: true, data: resume });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Duplicate resume
// @route   POST /api/resumes/:id/duplicate
// @access  Private
exports.duplicateResume = async (req, res) => {
    try {
        const originalResume = await Resume.findOne({ _id: req.params.id, candidate: req.user.id });
        
        if (!originalResume) {
            return res.status(404).json({ success: false, message: 'Resume not found' });
        }

        // Deep copy the object
        const newResumeData = originalResume.toObject();
        delete newResumeData._id;
        delete newResumeData.createdAt;
        delete newResumeData.updatedAt;
        
        newResumeData.title = `${newResumeData.title} (Copy)`;
        newResumeData.isDefault = false;
        
        // Reset analytics
        newResumeData.views = 0;
        newResumeData.downloads = 0;
        newResumeData.applications = 0;

        const duplicatedResume = await Resume.create(newResumeData);
        res.status(201).json({ success: true, data: duplicatedResume });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Parse resume via AI
// @route   POST /api/resumes/:id/parse
// @access  Private
exports.parseResumeData = async (req, res) => {
    try {
        const resume = await Resume.findOne({ _id: req.params.id, candidate: req.user.id });
        if (!resume) {
            return res.status(404).json({ success: false, message: 'Resume not found' });
        }

        const currentVersion = resume.versions[resume.versions.length - 1];
        if (!currentVersion) {
            return res.status(400).json({ success: false, message: 'No file version found for this resume' });
        }

        const AI_SERVICE_URL = process.env.AI_SERVICE_URL && !process.env.AI_SERVICE_URL.endsWith('/advanced') 
            ? process.env.AI_SERVICE_URL 
            : 'http://localhost:8000/api';

        const axios = require('axios');
        const response = await axios.post(`${AI_SERVICE_URL}/parse`, {
            file_url: currentVersion.fileUrl,
            file_name: currentVersion.fileName
        });

        if (response.data.success) {
            // Save parsed data to the specific version and resume root
            const data = response.data.data;
            currentVersion.parsedData = data;
            
            // Save ATS score and feedback to root level if provided
            if (data.atsScore !== undefined) {
                resume.atsScore = data.atsScore;
                resume.atsFeedback = data.atsFeedback || [];
            }
            
            await resume.save();
            return res.status(200).json({ success: true, data: response.data.data });
        } else {
            return res.status(500).json({ success: false, message: 'AI parsing failed' });
        }
    } catch (error) {
        console.error('Parsing error:', error);
        res.status(500).json({ success: false, message: 'Server Error during parsing' });
    }
};
