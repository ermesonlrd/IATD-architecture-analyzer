from fastapi import APIRouter, UploadFile, File
from app.services.vision.extractor import extract_architecture
from app.services.normalization.normalizer import normalize_architecture
from app.services.stride.engine import analyze_stride
from app.utils.format import format_size

router = APIRouter()

@router.post("/analyze-image", summary="Analyze system architecture from image")
async def analyze_architecture(file: UploadFile = File(...)):
    image = await file.read()
    file_size = format_size(file.size)

    architecture = extract_architecture(image)    
    # architecture = normalize_architecture(raw_arch)
    # threat_model = analyze_stride(architecture)

    return {
        "file_name": file.filename,
        "content_type": file.content_type,
        "file_size": file_size,        
        "architecture": architecture        
        # "threat_model": threat_model
    }
