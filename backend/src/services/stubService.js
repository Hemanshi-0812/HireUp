/**
 * Stub Service for modules that may not exist in the codebase yet.
 * As per the requirements, we need to stub:
 * - getResumeContext(candidateId)
 * - getJobGapAnalysis(candidateId, jobId)
 * - generatePdf(data)
 * - scheduleTask(candidateId, task)
 */

const getResumeContext = async (candidateId) => {
    // In a real implementation, this would fetch from the Resume Management module
    // and extract text using pdf-parse or similar, then return the text.
    return "Stubbed Resume Content: Software Engineer with 5 years of experience in Node.js, React, and MongoDB. Built a highly scalable Inventory Management System. Worked at TechCorp and Startup Inc.";
};

const getJobGapAnalysis = async (candidateId, jobId) => {
    // In a real implementation, this would fetch the latest JobGapAnalysis
    // for this candidate and job, and return the missing_skills list.
    return {
        missing_skills: [
            { name: "AWS", priority: "High" },
            { name: "Docker", priority: "Medium" }
        ]
    };
};

const generatePdf = async (data) => {
    // In a real implementation, this would use a PDF generation module (like pdfkit or puppeteer)
    // to generate a buffer or a link to a PDF.
    console.log("Stub: PDF generation called for data:", data.title);
    return {
        url: "https://example.com/stub_pdf_report.pdf",
        buffer: null
    };
};

const scheduleTask = async (candidateId, task) => {
    // In a real implementation, this would insert a CalendarEntry or similar
    // to integrate with the Placement Calendar.
    console.log(`Stub: Task scheduled for candidate ${candidateId}: ${task.title}`);
    return {
        success: true,
        taskId: "stub-task-id-123"
    };
};

module.exports = {
    getResumeContext,
    getJobGapAnalysis,
    generatePdf,
    scheduleTask
};
