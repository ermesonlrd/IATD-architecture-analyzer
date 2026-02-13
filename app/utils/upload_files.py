from fastapi import UploadFile
from app.utils.format import format_size

async def get_file_content_and_size(file: UploadFile) -> tuple[bytes, str]:
    """Lê o arquivo e retorna conteúdo e tamanho formatado de forma segura."""
    # Garante o tamanho mesmo se o spool do UploadFile falhar
    if file.size:
        size_bytes = file.size
    else:
        await file.seek(0, 2)
        size_bytes = await file.tell()
        await file.seek(0)
    
    content = await file.read()
    return content, format_size(size_bytes)