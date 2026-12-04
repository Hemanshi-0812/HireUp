from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from services.skill_service import extract_detailed_skills, compare_skills_gap
from services.parser_service import download_file, extract_text_from_pdf, extract_text_from_docx

router = APIRouter()

class ExtractSkillsRequest(BaseModel):
    file_url: str
    file_name: str
    candidate_profile: Optional[Dict[str, Any]] = None

class CompareSkillsRequest(BaseModel):
    candidate_skills: List[Dict[str, Any]]
    job_description: str

@router.post("/extract-skills")
async def extract_skills_endpoint(request: ExtractSkillsRequest):
    try:
        # 1. Download and extract text from the resume
        file_bytes = download_file(request.file_url)
        text = ""
        ext = request.file_name.split('.')[-1].lower()
        if ext == 'pdf':
            text = extract_text_from_pdf(file_bytes)
        elif ext in ['doc', 'docx']:
            text = extract_text_from_docx(file_bytes)
        else:
            raise ValueError("Unsupported file format")

        if not text.strip():
            raise ValueError("No text could be extracted from the file")

        # 2. Extract deep skills
        skills = extract_detailed_skills(text, request.candidate_profile)
        
        return {"success": True, "data": skills}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/compare-skills")
async def compare_skills_endpoint(request: CompareSkillsRequest):
    try:
        comparison = compare_skills_gap(request.candidate_skills, request.job_description)
        return {"success": True, "data": comparison}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
