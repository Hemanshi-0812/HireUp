const Resume = require('../models/Resume');
const cloudinary = require('cloudinary').v2;

// @desc    Upload a resume
// @route   POST /api/resumes/upload
// @access  Private (Candidate)
const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const newResume = await Resume.create({
            candidate: req.user.id,
            fileUrl: req.file.path,
            fileName: req.file.originalname,
            cloudinaryId: req.file.filename
        });

        res.status(201).json(newResume);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get candidate's resumes
// @route   GET /api/resumes
// @access  Private (Candidate)
const getMyResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ candidate: req.user.id });
        res.json(resumes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete a resume
// @route   DELETE /api/resumes/:id
// @access  Private (Candidate)
const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id);
        
        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        if (resume.candidate.toString() !== req.user.id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // Delete from Cloudinary
        await cloudinary.uploader.destroy(resume.cloudinaryId);
        
        await resume.deleteOne();
        res.json({ message: 'Resume removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    uploadResume,
    getMyResumes,
    deleteResume
};
