import json
import time
from app.llm.client import call_vision_model
from app.llm.prompts import SYSTEM_ANALYZER_PROMPT, USER_ANALYZER_PROMPT

def extract_architecture(image: bytes) -> dict:
    start_time = time.time()
    content = call_vision_model(system_prompt=SYSTEM_ANALYZER_PROMPT, 
                                user_prompt=USER_ANALYZER_PROMPT, 
                                image=image)
    execution_time = time.time() - start_time
    json_content = json.loads(content)
    json_content["execution_time"] = execution_time
    return json_content   
