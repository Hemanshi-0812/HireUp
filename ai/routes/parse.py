from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.parser_service import parse_resume

router = APIRouter()

class ParseRequest(BaseModel):
    file_url: str
    file_name: str

@router.post("/parse")
async def parse_resume_endpoint(request: ParseRequest):
    try:
        parsed_data = parse_resume(request.file_url, request.file_name)
        return {"success": True, "data": parsed_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
