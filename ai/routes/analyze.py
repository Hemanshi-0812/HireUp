from fastapi import APIRouter, HTTPException
from bson.objectid import ObjectId
from models.schemas import AnalyzeRequest, AnalysisResult, ParseResumeRequest
from services.parser import extract_text_from_pdf_url, parse_resume
from services.matcher import generate_scores
from database import jobs_collection, resumes_collection, ai_reports_collection
import datetime

router = APIRouter()

@router.post("/parse-resume")
async def parse_resume_endpoint(req: ParseResumeRequest):
    try:
        resume_text = extract_text_from_pdf_url(req.resume_url)
        if not resume_text:
            raise HTTPException(status_code=500, detail="Could not extract text from resume")
            
        parsed_data = parse_resume(resume_text)
        return parsed_data
    except Exception as e:
        print(f"Parsing error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analyze", response_model=AnalysisResult)
async def analyze_application(req: AnalyzeRequest):
    try:
        # 1. Fetch Job from MongoDB
        job = jobs_collection.find_one({"_id": ObjectId(req.job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
            
        # 2. Fetch Resume from MongoDB
        resume = resumes_collection.find_one({"_id": ObjectId(req.resume_id)})
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")
            
        # 3. Extract text from Resume PDF
        resume_text = extract_text_from_pdf_url(resume.get("fileUrl"))
        if not resume_text:
            raise HTTPException(status_code=500, detail="Could not extract text from resume")
            
        # 4. Parse Resume
        parsed_data = parse_resume(resume_text)
        confidence_score = parsed_data.pop("confidence_score")
        
        # 5. Generate Match Scores
        job_description = job.get("description", "")
        job_requirements = job.get("requirements", [])
        
        scores = generate_scores(
            resume_text=resume_text,
            job_description=job_description,
            parsed_resume=parsed_data,
            job_requirements=job_requirements
        )
        
        # 6. Save Report to MongoDB
        report_data = {
            "applicationId": ObjectId(req.application_id),
            "candidateId": ObjectId(req.candidate_id),
            "jobId": ObjectId(req.job_id),
            "resumeId": ObjectId(req.resume_id),
            "atsScore": scores["ats_score"],
            "candidateMatchingScore": scores["candidate_matching_score"],
            "industryReadinessScore": scores["industry_readiness_score"],
            "skillGapAnalysis": scores["skill_gap_analysis"],
            "parsedData": parsed_data,
            "confidenceScore": confidence_score,
            "createdAt": datetime.datetime.utcnow()
        }
        
        result = ai_reports_collection.insert_one(report_data)
        
        # 7. Return Result
        return AnalysisResult(
            application_id=req.application_id,
            ats_score=scores["ats_score"],
            candidate_matching_score=scores["candidate_matching_score"],
            industry_readiness_score=scores["industry_readiness_score"],
            skill_gap_analysis=scores["skill_gap_analysis"],
            parsed_data=parsed_data,
            confidence_score=confidence_score
        )
        
    except Exception as e:
        print(f"Analysis error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
