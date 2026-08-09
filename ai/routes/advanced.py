from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

from services.generative import (
    review_resume, 
    generate_interview_questions, 
    get_career_advice, 
    recommend_certifications,
    generate_job_description,
    generate_career_roadmap,
    generate_skill_gap_roadmap,
    generate_ai_insights
)
from services.profile_analyzer import analyze_github_profile, analyze_portfolio
from services.matcher import match_jobs_to_candidate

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

class CareerRoadmapReq(BaseModel):
    skills: List[str]
    desired_role: str

class SkillGapRoadmapReq(BaseModel):
    missing_skills: List[str]
    target_role: str

class JobMatchReq(BaseModel):
    candidate_skills: List[str]
    candidate_experience: str
    job_listings: List[Dict[str, Any]]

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

@router.post("/career-roadmap")
async def career_roadmap_route(req: CareerRoadmapReq):
    return {"roadmap": generate_career_roadmap(req.skills, req.desired_role)}

@router.post("/skill-gap-roadmap")
async def skill_gap_roadmap_route(req: SkillGapRoadmapReq):
    return {"roadmap": generate_skill_gap_roadmap(req.missing_skills, req.target_role)}

@router.post("/match-jobs")
async def match_jobs_route(req: JobMatchReq):
    return {"matches": match_jobs_to_candidate(req.candidate_skills, req.candidate_experience, req.job_listings)}

class AIInsightsReq(BaseModel):
    resume_data: Dict[str, Any]
    profile_data: Dict[str, Any]

@router.post("/generate-insights")
async def generate_insights_route(req: AIInsightsReq):
    import json
    result = generate_ai_insights(req.resume_data, req.profile_data)
    try:
        parsed_json = json.loads(result)
        return parsed_json
    except Exception as e:
        print("Failed to parse JSON from LLM:", e)
        # Return a fallback JSON structure if parsing fails
        return {
            "industryReadinessScore": 0,
            "summary": "Failed to generate insights.",
            "strongestField": "Unknown",
            "atsBreakdown": {
                "structure": { "score": 0, "explanation": "Error" },
                "keywords": { "score": 0, "explanation": "Error" },
                "skills": { "score": 0, "explanation": "Error" },
                "experience": { "score": 0, "explanation": "Error" }
            },
            "strengths": [],
            "weaknesses": [],
            "nextSteps": []
        }

