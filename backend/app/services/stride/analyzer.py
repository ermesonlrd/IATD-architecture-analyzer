import json
import time
from app.llm.client import call_text_model
from app.llm.prompts import SYSTEM_THREAT_MODELING_PROMPT, USER_THREAT_MODELING_PROMPT

def threat_modeling(architecture: dict) -> dict:
    start_time = time.time()
    content = call_text_model(
        system_prompt=SYSTEM_THREAT_MODELING_PROMPT,
        user_prompt=USER_THREAT_MODELING_PROMPT.replace(
            "{{ARCHITECTURE_JSON_CONTENT}}", json.dumps(architecture)
        ),
    )
    execution_time = time.time() - start_time
    json_content = json.loads(content)
    json_content["threatReports"]["executionTime"] = execution_time
    return json_content
