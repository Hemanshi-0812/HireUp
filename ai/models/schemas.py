from pydantic import BaseModel, Field
from typing import List, Optional

class AnalyzeRequest(BaseModel):
    application_id: str
    job_id: str
    resume_id: str
    candidate_id: str

class ParseResumeRequest(BaseModel):
    resume_url: str
    
class ParsedResumeData(BaseModel):
    skills: List[str] = []
    experience: List[str] = []
    education: List[str] = []
    projects: List[str] = []
    certifications: List[str] = []

class SkillGapAnalysis(BaseModel):
    missing_skills: List[str] = []
    matching_skills: List[str] = []

class AnalysisResult(BaseModel):
    application_id: str
    ats_score: float
    candidate_matching_score: float
    industry_readiness_score: float
    skill_gap_analysis: SkillGapAnalysis
    parsed_data: ParsedResumeData
    confidence_score: float
