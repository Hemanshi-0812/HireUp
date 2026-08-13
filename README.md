# HireUp: AI-Powered Recruitment Platform

HireUp is a modern, modular recruitment platform that bridges the gap between Recruiters and Candidates using advanced Generative AI and Machine Learning. 

The platform consists of a **MERN stack backend** for robust data management and a **FastAPI Python microservice** for AI-driven resume parsing, interview generation, and career advice.

## Features
- **Role-based Authentication**: Admin, Recruiter, and Candidate dashboards.
- **Job & Application Management**: Full CRUD for job postings and candidate applications.
- **AI Resume Parsing & Matching**: Extracts skills and experience via spaCy, matching them to JDs using Sentence Transformers.
- **Generative AI Tools**: Powered by Gemini API for:
  - Automated Resume Reviews
  - Tailored Interview Question Generation
  - AI Career Chatbot & Certification Recommendations
  - Automated Job Description Generator
- **System Robustness**: Implements Rate Limiting, Helmet Security Headers, Centralized Error Handling, and Logging.

## Folder Explanation
- `/backend`: The Node.js/Express.js application. Connects to MongoDB, serves as the primary API gateway, handles JWT auth, and proxies AI requests.
- `/ai`: The FastAPI/Python application. Handles all Machine Learning (Sentence Transformers/spaCy) and Generative AI (Gemini) tasks.
- `/docs`: Contains extended documentation for APIs, Testing, and Deployment.

## Installation Guide

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- MongoDB (Local or Atlas)
- Docker & Docker Compose (Optional, for containerized run)

### Local Setup (Without Docker)

1. **Clone the repository**
2. **Setup Backend (Node.js)**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in `/backend`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/hireup
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=...
   CLOUDINARY_API_KEY=...
   CLOUDINARY_API_SECRET=...
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   AI_SERVICE_URL=http://localhost:8000/api/advanced
   ```
   Start the backend: `npm run dev`

3. **Setup AI Service (Python)**
   ```bash
   cd ai
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   python -m spacy download en_core_web_sm
   ```
   Create a `.env` file in `/ai`:
   ```env
   MONGO_URI=mongodb://localhost:27017/hireup
   GEMINI_API_KEY=your_gemini_api_key
   GITHUB_TOKEN=your_github_token
   ```
   Start the AI service: `uvicorn main:app --reload --port 8000`

### Local Setup (With Docker)
Just run:
```bash
docker-compose up --build
```
This starts MongoDB, the Node Backend, and the Python AI service simultaneously.

## Documentation Links
- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Testing Guide](./docs/TESTING_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)

## Future Scope
- **WebSockets**: Real-time chat between recruiters and candidates.
- **Frontend App**: Implement a React/Next.js frontend.
- **Advanced Caching**: Replace in-memory `node-cache` with a dedicated Redis cluster for distributed scaling.
