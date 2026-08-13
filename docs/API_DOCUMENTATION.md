# API Documentation

## Base URLs
- **Node.js Backend**: `http://localhost:5000/api`
- **FastAPI Service**: `http://localhost:8000/api`

*Note: All `/api/advanced-ai/*` requests hitting the Node backend are automatically proxied to the FastAPI service.*

## Authentication (`/api/auth`)
All protected routes require a Bearer token in the `Authorization` header.
- `POST /register`: Register a new user.
- `POST /login`: Login and receive JWT.
- `GET /me`: Get current user profile.

## Candidates (`/api/candidates`)
- `GET /profile`: Get candidate profile.
- `PUT /profile`: Update profile details (skills, experience).
- `POST /apply/:jobId`: Apply to a specific job.
- `GET /applications`: View application history.

## Recruiters (`/api/recruiters`)
- `POST /jobs`: Create a new job.
- `GET /jobs`: View jobs posted by the recruiter.
- `GET /jobs/:jobId/applicants`: View applicants for a job.
- `PUT /applications/:applicationId/status`: Update application status (e.g., Interview, Rejected).

## Resumes (`/api/resumes`)
- `POST /upload`: Upload a PDF resume. (Uses Multer & Cloudinary).

## AI Service (`/api/ai` - Python ML)
- `POST /analyze/:applicationId`: Triggers spaCy NER and Sentence Transformer similarity matching to generate an ATS Score. Saves report to MongoDB.
- `GET /reports/:applicationId`: Retrieves the generated AI Report.

## Advanced AI (`/api/advanced-ai` - Gemini GenAI)
*Proxy via Node.js -> FastAPI*
- `POST /review-resume`: Requires `{ "resume_text": "...", "job_description": "..." }`
- `POST /interview-prep`: Generates interview questions.
- `POST /career-advice`: AI Career Chatbot.
- `POST /generate-jd`: Generates a professional job description.
- `POST /analyze-github`: Analyzes a GitHub profile via username.

## Admin & Notifications
- `GET /api/admins/analytics`: Get charts and platform stats.
- `GET /api/notifications`: Get user notifications.
- `PUT /api/notifications/:id/read`: Mark as read.
