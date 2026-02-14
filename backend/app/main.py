from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.config import settings
from app.api.v1.router import api_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 Iniciando aplicação...")    
    
    yield
    
    # Shutdown
    print("👋 Encerrando aplicação...")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description=settings.DESCRIPTION,
    version=settings.VERSION,
    lifespan=lifespan
)

app.include_router(api_router, prefix=settings.API_V1_PREFIX)

@app.get("/")
def root():
    return {
        "message": "API is running",
        "docs": "/docs",
        "version": settings.VERSION
    }
