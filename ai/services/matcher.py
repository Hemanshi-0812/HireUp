from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

# Load model (downloads on first run)
model = SentenceTransformer('all-MiniLM-L6-v2')

def calculate_similarity(text1: str, text2: str) -> float:
    """Calculate cosine similarity between two texts."""
    if not text1 or not text2:
        return 0.0
        
    embeddings = model.encode([text1, text2])
    sim_score = cosine_similarity([embeddings[0]], [embeddings[1]])[0][0]
    return float(sim_score) * 100

def generate_scores(resume_text: str, job_description: str, parsed_resume: dict, job_requirements: list):
    """
    Generate ATS Score, Candidate Matching Score, Industry Readiness Score, and Skill Gap Analysis.
    """
    # 1. Candidate Matching Score (Cosine Similarity between full texts)
    candidate_matching_score = calculate_similarity(resume_text, job_description)
    
    # 2. Skill Gap Analysis
    resume_skills_lower = [s.lower() for s in parsed_resume.get('skills', [])]
    missing_skills = []
    matching_skills = []
    
    for req in job_requirements:
        req_lower = req.lower()
        # Simplified check
        if any(skill in req_lower for skill in resume_skills_lower) or any(req_lower in skill for skill in resume_skills_lower):
            matching_skills.append(req)
        else:
            missing_skills.append(req)
            
    # 3. ATS Score (Weighted average of keyword matches and semantic similarity)
    # Simple calculation: 60% keyword match + 40% semantic similarity
    keyword_score = 0
    if len(job_requirements) > 0:
        keyword_score = (len(matching_skills) / len(job_requirements)) * 100
        
    ats_score = (keyword_score * 0.6) + (candidate_matching_score * 0.4)
    
    # 4. Industry Readiness Score (Mock logic based on experience and skills)
    experience_weight = min(len(parsed_resume.get('experience', [])) * 10, 50)
    skill_weight = min(len(parsed_resume.get('skills', [])) * 5, 50)
    industry_readiness_score = experience_weight + skill_weight
    
    return {
        "ats_score": round(ats_score, 2),
        "candidate_matching_score": round(candidate_matching_score, 2),
        "industry_readiness_score": round(industry_readiness_score, 2),
        "skill_gap_analysis": {
            "missing_skills": missing_skills,
            "matching_skills": matching_skills
        }
    }
