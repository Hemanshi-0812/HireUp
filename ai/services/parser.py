import spacy
import re
import io
import requests
from PyPDF2 import PdfReader

# Load NLP model
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "spacy", "download", "en_core_web_sm"])
    nlp = spacy.load("en_core_web_sm")

def extract_text_from_pdf_url(url: str) -> str:
    """Download PDF from URL and extract text."""
    try:
        response = requests.get(url)
        response.raise_for_status()
        
        with io.BytesIO(response.content) as open_pdf_file:
            reader = PdfReader(open_pdf_file)
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
        return text
    except Exception as e:
        print(f"Error extracting text from PDF: {e}")
        return ""

def parse_resume(text: str):
    """
    Parse resume text to extract skills, experience, education, projects, certifications.
    This is a basic rule-based and NER-based extraction.
    """
    doc = nlp(text)
    
    # Basic skill extraction using a predefined list or matching nouns (simplified for this example)
    common_skills = ['python', 'java', 'javascript', 'react', 'node.js', 'sql', 'mongodb', 
                     'machine learning', 'data analysis', 'aws', 'docker', 'kubernetes', 'fastapi', 'express']
    
    extracted_skills = []
    text_lower = text.lower()
    for skill in common_skills:
        if skill in text_lower:
            extracted_skills.append(skill)
            
    # Extract entities
    education_keywords = ['university', 'college', 'bachelor', 'master', 'phd', 'degree', 'b.s.', 'm.s.']
    extracted_education = []
    extracted_experience = [] # Usually organizations or dates
    
    for ent in doc.ents:
        if ent.label_ == 'ORG':
            # Check if it looks like an education institution
            if any(kw in ent.text.lower() for kw in education_keywords):
                if ent.text not in extracted_education:
                    extracted_education.append(ent.text)
            else:
                if ent.text not in extracted_experience:
                    extracted_experience.append(ent.text)
    
    # Simple regex for certifications or projects (mock logic)
    certifications = re.findall(r'(?i)(?:certification|certificate)s?:?\s*([A-Za-z\s]+)', text)
    extracted_certifications = [c.strip() for c in certifications if len(c.strip()) > 3][:3]
    
    # Calculate a rough confidence score based on how much data we extracted
    score_components = [
        len(extracted_skills) > 0,
        len(extracted_education) > 0,
        len(extracted_experience) > 0
    ]
    confidence_score = (sum(score_components) / len(score_components)) * 100
    
    return {
        "skills": extracted_skills,
        "education": extracted_education,
        "experience": extracted_experience,
        "projects": [], # Advanced parsing required
        "certifications": extracted_certifications,
        "confidence_score": confidence_score
    }
