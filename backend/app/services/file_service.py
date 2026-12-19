from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile, HTTPException


# Project root: knowledgehub-ai/
PROJECT_ROOT = Path(__file__).resolve().parents[3]

UPLOAD_DIR = PROJECT_ROOT / "storage" / "uploads"

ALLOWED_EXTENSIONS = {".pdf", ".docx"}

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB


async def save_uploaded_file(file: UploadFile):

    # Get file extension
    file_extension = Path(file.filename or "").suffix.lower()

    # Validate file extension
    if file_extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are allowed"
        )

    # Generate a unique filename
    unique_filename = f"{uuid4()}{file_extension}"

    # Create destination path
    file_path = UPLOAD_DIR / unique_filename

    # Ensure upload directory exists
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

    # Save file and enforce size limit
    file_size = 0

    try:
        with file_path.open("wb") as buffer:
            while chunk := await file.read(1024 * 1024):
                file_size += len(chunk)

                if file_size > MAX_FILE_SIZE:
                    raise HTTPException(
                        status_code=413,
                        detail="File size cannot exceed 10 MB"
                    )

                buffer.write(chunk)

    except Exception:
        file_path.unlink(missing_ok=True)
        raise

    finally:
        await file.close()

    return str(file_path)