from fastapi import APIRouter, UploadFile, File
from app.services.analysis_service import analyze_project

router = APIRouter()

@router.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    content = await file.read()
    return analyze_project(content)