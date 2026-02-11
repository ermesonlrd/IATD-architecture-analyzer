from fastapi import APIRouter
import json
from app.llm.client import call_text_model
from app.llm.prompts import USER_TEST_PROMPT, SYSTEM_TEST_PROMPT
from app.config import settings

router = APIRouter()


@router.get("/")
def health():
    llm_response = call_text_model(system_prompt=SYSTEM_TEST_PROMPT, user_prompt=USER_TEST_PROMPT)

    return { "status": "ok", 
            "openai_api_base": settings.OPENAI_API_BASE,
            "openai_model": settings.OPENAI_MODEL,
            "sytem_prompt": SYSTEM_TEST_PROMPT,
            "user_prompt": USER_TEST_PROMPT,
            "llm_response": json.loads(llm_response) }
