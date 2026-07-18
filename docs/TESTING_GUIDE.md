# Testing & Seeding Guide

## 1. Data Seeding

To quickly populate your local MongoDB instance with mock data (Users, Companies, Jobs) for testing purposes, use the provided seeder script.

> **WARNING**: Running the seeder will wipe the existing `users`, `companies`, and `jobs` collections. Do NOT run this in production.

**To Import Data:**
```bash
cd backend
npm run seed
```

**To Destroy Data:**
```bash
cd backend
node src/scripts/seed.js -d
```

### Seeded Credentials
The seeder creates three users:
- **Admin**: `admin@example.com` / `password123`
- **Recruiter**: `recruiter@example.com` / `password123`
- **Candidate**: `candidate@example.com` / `password123`

## 2. Testing Endpoints (Postman / cURL)

1. **Login as a User**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
   -H "Content-Type: application/json" \
   -d '{"email":"candidate@example.com","password":"password123"}'
   ```
   *Copy the returned `token`.*

2. **Test Rate Limiter & Helmet**
   - Make a request to any route.
   - Inspect the HTTP response headers. You should see security headers like `X-DNS-Prefetch-Control` and `Strict-Transport-Security` injected by Helmet.
   - To test the rate limiter, send more than 100 requests within 15 minutes to the `/api/` endpoint. You will receive a `429 Too Many Requests` status.

3. **Test AI Resume Review**
   ```bash
   curl -X POST http://localhost:5000/api/advanced-ai/review-resume \
   -H "Authorization: Bearer <YOUR_TOKEN>" \
   -H "Content-Type: application/json" \
   -d '{"resume_text":"I am a senior frontend dev...", "job_description":"Looking for a React expert..."}'
   ```
   *Ensure the Python AI service is running on port 8000 and the Gemini API key is configured in its `.env`.*
