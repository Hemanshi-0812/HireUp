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
    
    # 2. Skill Gap Analysis & Keyword Matching
    resume_skills_lower = [s.lower() for s in parsed_resume.get('skills', [])]
    missing_skills = []
    matching_skills = []
    
    for req in job_requirements:
        req_lower = req.lower()
        if any(skill in req_lower for skill in resume_skills_lower) or any(req_lower in skill for skill in resume_skills_lower):
            matching_skills.append(req)
        else:
            missing_skills.append(req)
            
    # 3. Detailed ATS Score Calculation
    # We evaluate formatting, keyword matches, and semantic relevance
    keyword_score = 0
    if len(job_requirements) > 0:
        keyword_score = (len(matching_skills) / len(job_requirements)) * 100
        
    formatting_score = 100 if len(parsed_resume.get('experience', [])) > 0 and len(parsed_resume.get('education', [])) > 0 else 60
    
    ats_score = (keyword_score * 0.5) + (candidate_matching_score * 0.3) + (formatting_score * 0.2)
    
    section_breakdown = {
        "keyword_match": round(keyword_score, 2),
        "semantic_relevance": round(candidate_matching_score, 2),
        "formatting_and_structure": formatting_score
    }
    
    improvement_suggestions = []
    if keyword_score < 70:
        improvement_suggestions.append(f"Add missing keywords to your resume: {', '.join(missing_skills[:3])}.")
    if formatting_score < 100:
        improvement_suggestions.append("Ensure your resume has clear Education and Experience sections.")
    
    # 4. Industry Readiness Score
    # Combines experience length, detailed skills presence, and certifications
    experience_weight = min(len(parsed_resume.get('experience', [])) * 15, 40)
    
    detailed_skills = parsed_resume.get('detailed_skills', {})
    skill_variety = sum(1 for v in detailed_skills.values() if len(v) > 0)
    skill_weight = min(skill_variety * 10, 40)
    
    cert_weight = min(len(parsed_resume.get('certifications', [])) * 10, 20)
    
    industry_readiness_score = experience_weight + skill_weight + cert_weight
    
    return {
        "ats_score": round(ats_score, 2),
        "section_breakdown": section_breakdown,
        "improvement_suggestions": improvement_suggestions,
        "candidate_matching_score": round(candidate_matching_score, 2),
        "industry_readiness_score": round(industry_readiness_score, 2),
        "skill_gap_analysis": {
            "missing_skills": missing_skills,
            "matching_skills": matching_skills
        }
    }

def match_jobs_to_candidate(candidate_skills: list, candidate_experience: str, job_listings: list):
    """
    Semantic search to match candidate profile against multiple job listings.
    job_listings should be a list of dicts with 'id', 'title', 'description', 'requirements'
    """
    if not candidate_skills or not job_listings:
        return []
        
    candidate_profile_text = " ".join(candidate_skills) + " " + candidate_experience
    candidate_emb = model.encode(candidate_profile_text)
    
    job_texts = [f"{job.get('title', '')} {job.get('description', '')} {' '.join(job.get('requirements', []))}" for job in job_listings]
    job_embs = model.encode(job_texts)
    
    similarities = cosine_similarity([candidate_emb], job_embs)[0]
    
    results = []
    for i, job in enumerate(job_listings):
        match_score = float(similarities[i]) * 100
        if match_score > 30: # Threshold
            results.append({
                "job_id": job.get("id"),
                "match_score": round(match_score, 2)
            })
            
    # Sort by highest match
    results.sort(key=lambda x: x["match_score"], reverse=True)
    return results[:10]
