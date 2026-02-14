import json
from typing import Any, Optional
from fastapi import APIRouter, UploadFile, File, HTTPException, status
from pydantic import BaseModel, Field

from app.services.vision.extractor import extract_architecture
from app.services.normalization.normalizer import normalize_architecture
from app.services.stride.analyzer import threat_modeling
from app.utils.upload_files import get_file_content_and_size
from app.schemas import ArchitectureModel

router = APIRouter()


class AnalysisResponse(BaseModel):
    file_name: str
    content_type: str
    file_size: str
    architecture: ArchitectureModel | dict | Any
    threat_reports: dict | Any
    extract_architecture_execution_time: Optional[float] = Field(default=None)
    threat_modeling_execution_time: float


def build_response(
    file: UploadFile,
    formatted_size: str,
    architecture: ArchitectureModel,
    threat_reports: dict,
    extraction_time: Optional[float] = None,
) -> AnalysisResponse:
    """Objeto de resposta padrão."""
    return AnalysisResponse(
        file_name=file.filename or "unknown",
        content_type=file.content_type or "application/octet-stream",
        file_size=formatted_size,
        architecture=architecture,
        threat_reports=threat_reports,
        extract_architecture_execution_time=extraction_time,
        threat_modeling_execution_time=threat_reports.get("execution_time", 0.0),
    )


@router.post(
    "/analyze-image",
    response_model=AnalysisResponse,  # Documenta o retorno automaticamente
    summary="Analyze system architecture from image",
    operation_id="analyze_architecture_image",
)
async def analyze_image(file: UploadFile = File(...)):
    try:
        content, file_size_str = await get_file_content_and_size(file)

        raw_architecture = extract_architecture(content)
        normalized_architecture = normalize_architecture(raw_architecture)
        architecture_dict = normalized_architecture.model_dump()

        threat_reports = threat_modeling(architecture_dict)

        return build_response(
            file=file,
            formatted_size=file_size_str,
            architecture=normalized_architecture,
            threat_reports=threat_reports,
            extraction_time=raw_architecture.get("execution_time"),
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing image: {str(e)}",
        )


@router.post(
    "/analyze-json",
    response_model=AnalysisResponse,
    summary="Analyze system architecture from JSON file",
    operation_id="analyze_architecture_json",
)
async def analyze_json(file: UploadFile = File(...)):
    if file.content_type not in ["application/json", "text/json"]:
        pass
    try:
        content, file_size_str = await get_file_content_and_size(file)

        try:
            raw_json = json.loads(content)
            normalized_architecture = normalize_architecture(raw_json["architecture"])
            architecture_dict = normalized_architecture.model_dump()
        except json.JSONDecodeError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid JSON file format",
            )

        threat_reports = threat_modeling(architecture_dict)

        return build_response(
            file=file,
            formatted_size=file_size_str,
            architecture=normalized_architecture,
            threat_reports=threat_reports,
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing JSON analysis: {str(e)}",
        )
