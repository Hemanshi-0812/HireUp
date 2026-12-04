import os
import io
import json
import requests
import fitz  # PyMuPDF
from docx import Document
import google.generativeai as genai
from pydantic import BaseModel
from typing import Optional, List, Dict, Any

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-pro')

def download_file(url: str) -> bytes:
    response = requests.get(url)
    response.raise_for_status()
    return response.content

def extract_text_from_pdf(file_bytes: bytes) -> str:
    text = ""
    with fitz.open(stream=file_bytes, filetype="pdf") as doc:
        for page in doc:
            text += page.get_text()
    return text

def extract_text_from_docx(file_bytes: bytes) -> str:
    doc = Document(io.BytesIO(file_bytes))
    return "\n".join([para.text for para in doc.paragraphs])

def parse_resume(file_url: str, file_name: str) -> dict:
    try:
        # 1. Download File
        file_bytes = download_file(file_url)

        # 2. Extract Text based on extension
        text = ""
        ext = file_name.split('.')[-1].lower()
        if ext == 'pdf':
            text = extract_text_from_pdf(file_bytes)
        elif ext in ['doc', 'docx']:
            text = extract_text_from_docx(file_bytes)
        else:
            raise ValueError("Unsupported file format")

        if not text.strip():
            raise ValueError("No text could be extracted from the file")

        # 3. Ask LLM to parse and score
        prompt = f"""
        You are an expert AI Resume Parser. Extract the following fields from the resume text provided.
        For EVERY extracted field, you MUST provide a confidence score (0-100) indicating how sure you are about the extraction.
        
        The output MUST be a valid JSON object matching the exact structure below. Do not include markdown code blocks, just raw JSON.
        
        Structure:
        {{
            "atsScore": 85,
            "atsFeedback": ["Add a summary section", "Remove tables"],
            "name": {{"value": "Full Name", "confidence": 95}},
            "email": {{"value": "email@example.com", "confidence": 99}},
            "phone": {{"value": "123-456-7890", "confidence": 98}},
            "linkedIn": {{"value": "url", "confidence": 90}},
            "github": {{"value": "url", "confidence": 90}},
            "portfolio": {{"value": "url", "confidence": 85}},
            "expectedSalary": {{"value": "string or null", "confidence": 50}},
            "preferredRole": {{"value": "string or null", "confidence": 60}},
            "preferredCity": {{"value": "string or null", "confidence": 60}},
            "education": [
                {{"degree": "string", "institution": "string", "year": "string", "confidence": 90}}
            ],
            "experience": [
                {{"role": "string", "company": "string", "duration": "string", "description": "string", "confidence": 85}}
            ],
            "projects": [
                {{"title": "string", "description": "string", "link": "string or null", "confidence": 80}}
            ],
            "skills": {{"value": ["skill1", "skill2"], "confidence": 95}},
            "languages": {{"value": ["lang1", "lang2"], "confidence": 90}},
            "certificates": [
                {{"name": "string", "issuer": "string", "year": "string", "confidence": 80}}
            ],
            "internships": [
                {{"role": "string", "company": "string", "duration": "string", "description": "string", "confidence": 85}}
            ],
            "hackathons": [
                {{"name": "string", "project": "string", "role": "string", "confidence": 70}}
            ],
            "research": [
                {{"title": "string", "description": "string", "confidence": 70}}
            ],
            "publications": [
                {{"title": "string", "publisher": "string", "year": "string", "link": "string", "confidence": 75}}
            ],
            "achievements": [
                {{"title": "string", "description": "string", "confidence": 80}}
            ]
        }}
        
        For the atsScore (0-100), evaluate based on: 
        1. Contact Info completeness (email, phone, location)
        2. Presence of standard sections (Summary, Experience, Education, Skills)
        3. Parseability/Formatting (tables, images, non-standard fonts reduce score)
        Provide 2-3 specific actionable feedback points in atsFeedback.

        Resume Text:
        {text}
        """

        response = model.generate_content(prompt)
        response_text = response.text.strip()
        
        if response_text.startswith("```json"):
            response_text = response_text[7:]
        if response_text.endswith("```"):
            response_text = response_text[:-3]

        parsed_json = json.loads(response_text)
        return parsed_json

    except Exception as e:
        print(f"Error parsing resume: {e}")
        raise e
