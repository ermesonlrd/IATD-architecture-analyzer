from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    # App
    PROJECT_NAME: str = "Architeture analyzer"
    DESCRIPTION: str = "An API to analyze system architecture from images using OpenAI."
    VERSION: str = "1.0.0"
    API_V1_PREFIX: str = "/api/v1"
    OPENAI_API_KEY: str
    OPENAI_MODEL: str = "gpt-4o"
    OPENAI_API_BASE: str = "https://api.openai.com/v1"
    OPENAI_MODEL_TEMPERATURE: float = 0
    
    class Config:
        env_file = ".env"
        case_sensitive = True

@lru_cache()
def get_settings() -> Settings:
    return Settings()

settings = get_settings()
