import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv(dotenv_path='../backend/.env')

API_KEY = os.getenv("GEMINI_API_KEY")

if API_KEY:
    genai.configure(api_key=API_KEY)

model = genai.GenerativeModel('gemini-1.5-pro')

def review_resume(resume_text: str, job_description: str) -> str:
    """Provides detailed feedback on a resume based on a job description."""
    if not API_KEY: return "AI features disabled: Gemini API Key not set."
    
    prompt = f"""
    You are an expert technical recruiter and resume reviewer.
    Review the following candidate's resume against the provided Job Description.
    Provide a detailed review including:
    1. Overall Impression
    2. Strengths (what aligns well with the JD)
    3. Weaknesses (what is missing or needs improvement)
    4. Actionable recommendations to improve the resume for this specific job.
    
    Job Description:
    {job_description}
    
    Resume:
    {resume_text}
    """
    
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print(f"Error in review_resume: {e}")
        return "An error occurred while generating the resume review."

def generate_interview_questions(resume_text: str, job_description: str) -> str:
    """Generates interview questions tailored to the candidate and JD."""
    if not API_KEY: return "AI features disabled: Gemini API Key not set."
    
    prompt = f"""
    You are a hiring manager preparing to interview a candidate.
    Based on the Job Description and the Candidate's Resume below, generate 5 technical questions 
    and 3 behavioral questions that are highly tailored to the candidate's stated experience and the role's requirements.
    For each question, provide a brief expected answer or what to look for.
    
    Job Description:
    {job_description}
    
    Resume:
    {resume_text}
    """
    
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return "An error occurred while generating interview questions."

def get_career_advice(user_profile: dict, query: str) -> str:
    """Acts as a career chatbot."""
    if not API_KEY: return "AI features disabled: Gemini API Key not set."
    
    prompt = f"""
    You are an AI Career Advisor. 
    A user has asked you a question: "{query}"
    
    Here is their profile context:
    Skills: {', '.join(user_profile.get('skills', []))}
    Experience: {user_profile.get('experience', 'Not provided')}
    Education: {user_profile.get('education', 'Not provided')}
    
    Provide helpful, professional, and personalized advice.
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return "An error occurred."

def recommend_certifications(skills: list, industry: str = "Tech") -> str:
    """Recommends certifications based on current skills."""
    if not API_KEY: return "AI features disabled: Gemini API Key not set."
    
    prompt = f"""
    A professional in the {industry} industry has the following skills: {', '.join(skills)}.
    Recommend 3-5 highly recognized certifications they should pursue to advance their career.
    Briefly explain why each certification is valuable for their skill set.
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return "An error occurred."

def generate_job_description(title: str, requirements: str, company_info: str) -> str:
    """Generates a professional job description."""
    if not API_KEY: return "AI features disabled: Gemini API Key not set."
    
    prompt = f"""
    Write a professional and engaging Job Description for the following role:
    Job Title: {title}
    Company Info: {company_info}
    Key Requirements: {requirements}
    
    The JD should include:
    - About the Company
    - Role Overview
    - Key Responsibilities
    - Qualifications (Required & Preferred)
    - What We Offer (Benefits, culture, etc.)
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return "An error occurred."

def generate_career_roadmap(skills: list, desired_role: str) -> str:
    """Generates a career roadmap to reach a desired role."""
    if not API_KEY: return "AI features disabled: Gemini API Key not set."
    
    prompt = f"""
    You are an expert Career Coach.
    A candidate wants to become a "{desired_role}".
    Their current skills are: {', '.join(skills) if skills else 'Beginner'}
    
    Generate a 3-step actionable roadmap for them to achieve this goal.
    For each step, include specific technologies to learn, types of projects to build, and estimated timeframe.
    Output the response in clean Markdown.
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return "An error occurred while generating the roadmap."

def generate_skill_gap_roadmap(missing_skills: list, target_role: str) -> str:
    """Generates a learning roadmap for missing skills."""
    if not API_KEY: return "AI features disabled: Gemini API Key not set."
    
    if not missing_skills:
        return "You have all the required skills!"
        
    prompt = f"""
    A candidate applying for "{target_role}" is missing the following key skills: {', '.join(missing_skills)}.
    Generate a concise, prioritized learning plan to acquire these skills quickly.
    Recommend 1-2 top resources (courses, documentation, or project ideas) for the top 3 missing skills.
    Output the response in clean Markdown.
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return "An error occurred while generating the skill gap plan."

def generate_ai_insights(resume_data: dict, profile_data: dict) -> str:
    """Generates AI insights in JSON format based on parsed resume and profile."""
    if not API_KEY: return "{}"
    
    prompt = f"""
    You are an expert AI Career Coach. Generate a comprehensive insight report for the candidate.
    
    Candidate Profile:
    {profile_data}
    
    Parsed Resume Data:
    {resume_data}
    
    Respond STRICTLY with a valid JSON object matching this exact schema (no markdown formatting, no comments, just raw JSON):
    {{
        "industryReadinessScore": 85, // integer 0-100
        "summary": "Detailed summary paragraph here...",
        "strongestField": "Frontend Development",
        "atsBreakdown": {{
            "structure": {{ "score": 80, "explanation": "Good structure but..." }},
            "keywords": {{ "score": 75, "explanation": "Missing some core keywords..." }},
            "skills": {{ "score": 90, "explanation": "Strong skills matching..." }},
            "experience": {{ "score": 85, "explanation": "Solid experience but..." }}
        }},
        "strengths": ["Strength 1", "Strength 2"],
        "weaknesses": ["Weakness 1"],
        "nextSteps": ["Action 1", "Action 2"]
    }}
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        import re
        match = re.search(r"```(?:json)?\s*(.*?)\s*```", text, re.DOTALL)
        if match:
            text = match.group(1)
        else:
            if text.startswith("```json"):
                text = text[7:]
            if text.endswith("```"):
                text = text[:-3]
        return text.strip()
    except Exception as e:
        print(f"Error generating AI insights: {e}")
        return "{}"

