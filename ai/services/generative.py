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
