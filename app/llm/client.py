import base64
from openai import OpenAI
from app.config import settings

client = OpenAI(api_key=settings.OPENAI_API_KEY, base_url=settings.OPENAI_API_BASE)

def call_vision_model(system_prompt: str, user_prompt: str, image: bytes):
    image_base64 = base64.b64encode(image).decode()

    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[
            {
                "role": "system",
                "content":  f"{system_prompt} Responda estritamente em formato JSON."
            },
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": user_prompt},
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:image/png;base64,{image_base64}"
                        }
                    }
                ]
            }
        ],
        response_format={"type": "json_object"},
        temperature=settings.OPENAI_MODEL_TEMPERATURE
    )
    return response.choices[0].message.content


def call_text_model(system_prompt: str, user_prompt: str):
    response = client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[
            {"role": "system", "content":  f"{system_prompt} Responda estritamente em formato JSON."},
            {"role": "user", "content": user_prompt},
        ],
        response_format={"type": "json_object"},
        temperature=settings.OPENAI_MODEL_TEMPERATURE
    )
    return response.choices[0].message.content
