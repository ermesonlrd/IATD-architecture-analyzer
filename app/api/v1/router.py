from fastapi import APIRouter
from app.api.v1.endpoints import health, system_analyzer

api_router = APIRouter()

api_router.include_router(
    health.router,
    prefix="/health",
    tags=["Health"]
)

api_router.include_router(
    system_analyzer.router,
    prefix="/system-analyzer",
    tags=["System Analyzer"]
)
