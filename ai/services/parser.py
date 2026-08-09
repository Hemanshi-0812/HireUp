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

def extract_social_links(text: str):
    """Extract LinkedIn, GitHub, and Portfolio URLs."""
    linkedin = re.search(r'(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+', text)
    github = re.search(r'(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+', text)
    
    # Very generic regex for portfolios (just catching random urls that aren't github/linkedin)
    urls = re.findall(r'https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)', text)
    portfolio = None
    for url in urls:
        if 'linkedin.com' not in url and 'github.com' not in url:
            portfolio = url
            break

    return {
        "linkedin": linkedin.group(0) if linkedin else "",
        "github": github.group(0) if github else "",
        "portfolio": portfolio if portfolio else ""
    }

def categorize_skills(text_lower: str):
    """Categorize skills into detailed buckets."""
    categories = {
        "programming_languages": ['python', 'java', 'javascript', 'typescript', 'c++', 'c#', 'ruby', 'go', 'rust', 'php'],
        "frameworks": ['react', 'angular', 'vue', 'django', 'flask', 'spring', 'express', 'next.js', 'fastapi'],
        "databases": ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'cassandra', 'dynamodb', 'elasticsearch'],
        "cloud": ['aws', 'azure', 'gcp', 'google cloud', 'heroku', 'vercel', 'netlify'],
        "devops": ['docker', 'kubernetes', 'jenkins', 'github actions', 'terraform', 'ansible', 'ci/cd'],
        "ai": ['machine learning', 'deep learning', 'nlp', 'pytorch', 'tensorflow', 'scikit-learn', 'openai', 'llms']
    }
    
    found_skills = {k: [] for k in categories.keys()}
    all_skills = []
    
    for cat, skills in categories.items():
        for skill in skills:
            # Word boundary regex to avoid partial matches
            if re.search(rf'\b{re.escape(skill)}\b', text_lower):
                found_skills[cat].append(skill)
                all_skills.append(skill)
                
    return found_skills, all_skills

def parse_resume(text: str):
    """
    Parse resume text to extract detailed categorized skills, experience, education, projects, certifications, and links.
    """
    doc = nlp(text)
    text_lower = text.lower()
    
    # 1. Categorize Skills
    categorized_skills, all_skills = categorize_skills(text_lower)
            
    # 2. Extract entities (Education & Experience)
    education_keywords = ['university', 'college', 'bachelor', 'master', 'phd', 'degree', 'b.s.', 'm.s.']
    extracted_education = []
    extracted_experience = [] 
    
    for ent in doc.ents:
        if ent.label_ == 'ORG':
            if any(kw in ent.text.lower() for kw in education_keywords):
                if ent.text not in extracted_education:
                    extracted_education.append(ent.text)
            else:
                if ent.text not in extracted_experience:
                    extracted_experience.append(ent.text)
    
    # 3. Certifications
    certifications = re.findall(r'(?i)(?:certification|certificate)s?:?\s*([A-Za-z\s]+)', text)
    extracted_certifications = [c.strip() for c in certifications if len(c.strip()) > 3][:3]
    
    # 4. Social Links
    social_links = extract_social_links(text)
    
    # Calculate confidence score
    score_components = [
        len(all_skills) > 0,
        len(extracted_education) > 0,
        len(extracted_experience) > 0,
        social_links['linkedin'] != ""
    ]
    confidence_score = (sum(score_components) / len(score_components)) * 100
    
    return {
        "skills": all_skills,
        "detailed_skills": categorized_skills,
        "education": extracted_education,
        "experience": extracted_experience,
        "projects": [], 
        "certifications": extracted_certifications,
        "social_links": social_links,
        "confidence_score": confidence_score
    }
