import os
import json
import google.generativeai as genai
from typing import List, Dict, Any

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-pro')

def extract_detailed_skills(resume_text: str, candidate_profile: dict = None) -> List[Dict[str, Any]]:
    """
    Extracts deep skill analytics from raw resume text, classifying them into specific categories,
    and estimating market demand, salary impact, experience level, and confidence.
    """
    prompt = f"""
    You are an expert Technical Recruiter AI. 
    Analyze the following resume text and extract EVERY single skill.
    
    For EACH skill, provide a structured JSON object matching this exact schema:
    {{
        "name": "string (e.g. React, Node.js, Leadership)",
        "category": "string - MUST BE EXACTLY ONE OF: ['Programming', 'Frontend', 'Backend', 'Database', 'Cloud', 'AI', 'ML', 'DevOps', 'Soft Skills']",
        "confidence": "number (0-100)",
        "experienceLevel": "string - EXACTLY ONE OF: ['Beginner', 'Intermediate', 'Expert']",
        "source": ["string (e.g. 'Resume - Experience', 'Resume - Projects', 'GitHub')"],
        "marketDemand": "string - EXACTLY ONE OF: ['High', 'Medium', 'Low']",
        "salaryImpact": "string (e.g. '+10%', '+15%', 'High', 'Standard')"
    }}
    
    CRITICAL: 
    - The output MUST be a valid JSON array of these objects.
    - Do not wrap the JSON array in any markdown code blocks, just raw JSON text.
    - Base the 'experienceLevel' on context clues (e.g., if they used it in a senior role for 4 years, it's Expert).
    
    Resume Text:
    {resume_text}
    """
    
    try:
        response = model.generate_content(prompt)
        response_text = response.text.strip()
        
        import re
        match = re.search(r"```(?:json)?\s*(.*?)\s*```", response_text, re.DOTALL)
        if match:
            response_text = match.group(1)
        else:
            if response_text.startswith("```json"):
                response_text = response_text[7:]
            if response_text.endswith("```"):
                response_text = response_text[:-3]
            
        skills_array = json.loads(response_text)
        return skills_array
    except Exception as e:
        print(f"Error extracting skills: {e}")
        raise e

def compare_skills_gap(candidate_skills: List[Dict[str, Any]], job_description: str) -> Dict[str, Any]:
    """
    Compares the candidate's existing structured skills against a job description.
    Returns missing skills, learning priorities, and estimated learning times.
    """
    
    # Just send the names of the skills to save context length
    skill_names = [skill.get("name") for skill in candidate_skills]
    
    prompt = f"""
    You are an expert Technical Career Coach.
    Compare the candidate's current skills against the target Job Description.
    
    Candidate Skills: {', '.join(skill_names)}
    
    Job Description:
    {job_description}
    
    Identify what the candidate is MISSING to get this job. 
    Return the result as a strict JSON object with this EXACT schema:
    {{
        "matchPercentage": "number (0-100)",
        "missingSkills": [
            {{
                "skill": "string",
                "priority": "string - EXACTLY ONE OF: ['High', 'Medium', 'Low']",
                "learningTime": "string (e.g. '2 weeks', '1 month')"
            }}
        ],
        "strongMatches": ["string (skills they possess that the job requires)"]
    }}
    
    CRITICAL: 
    - Do not wrap the JSON array in any markdown code blocks, just raw JSON text.
    """
    
    try:
        response = model.generate_content(prompt)
        response_text = response.text.strip()
        
        import re
        match = re.search(r"```(?:json)?\s*(.*?)\s*```", response_text, re.DOTALL)
        if match:
            response_text = match.group(1)
        else:
            if response_text.startswith("```json"):
                response_text = response_text[7:]
            if response_text.endswith("```"):
                response_text = response_text[:-3]
            
        comparison = json.loads(response_text)
        return comparison
    except Exception as e:
        print(f"Error comparing skills: {e}")
        raise e
