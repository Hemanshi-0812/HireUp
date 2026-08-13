from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

from services.generative import (
    review_resume, 
    generate_interview_questions, 
    get_career_advice, 
    recommend_certifications,
    generate_job_description
)
from services.profile_analyzer import analyze_github_profile, analyze_portfolio

router = APIRouter()

class ResumeReviewReq(BaseModel):
    resume_text: str
    job_description: str

class CareerAdviceReq(BaseModel):
    query: str
    skills: List[str]
    experience: str
    education: str

class CertReq(BaseModel):
    skills: List[str]
    industry: str = "Tech"

class JDReq(BaseModel):
    title: str
    requirements: str
    company_info: str

class ProfileReq(BaseModel):
    username: str

class PortfolioReq(BaseModel):
    url: str

@router.post("/review-resume")
async def review_resume_route(req: ResumeReviewReq):
    return {"review": review_resume(req.resume_text, req.job_description)}

@router.post("/interview-prep")
async def interview_prep_route(req: ResumeReviewReq):
    return {"questions": generate_interview_questions(req.resume_text, req.job_description)}

@router.post("/career-advice")
async def career_advice_route(req: CareerAdviceReq):
    profile = {
        "skills": req.skills,
        "experience": req.experience,
        "education": req.education
    }
    return {"advice": get_career_advice(profile, req.query)}

@router.post("/recommend-certs")
async def recommend_certs_route(req: CertReq):
    return {"certifications": recommend_certifications(req.skills, req.industry)}

@router.post("/generate-jd")
async def generate_jd_route(req: JDReq):
    return {"job_description": generate_job_description(req.title, req.requirements, req.company_info)}

@router.post("/analyze-github")
async def analyze_github_route(req: ProfileReq):
    return analyze_github_profile(req.username)

@router.post("/analyze-portfolio")
async def analyze_portfolio_route(req: PortfolioReq):
    return analyze_portfolio(req.url)
