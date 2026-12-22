from app.services.vector_service import store_document_chunks
from app.services.chunking_service import split_text_into_chunks
from app.repositories.chunk_repository import create_chunks
from fastapi import UploadFile
from sqlalchemy.orm import Session
from app.services.file_service import calculate_file_hash
from fastapi import HTTPException
from pathlib import Path
from app.schemas.document import DocumentCreate, DocumentUpdate, DocumentStatus
from app.models.document import Document
from app.repositories import document_repository
from app.services.file_service import save_uploaded_file
from app.services.pdf_service import extract_text_from_pdf
from app.services.vector_service import store_document_chunks, delete_document_vectors
from pathlib import Path


def create_document(db: Session, document_data: DocumentCreate):
    new_document = Document(
        title=document_data.title,
        description=document_data.description,
        file_path=document_data.file_path,
        status=DocumentStatus.PENDING.value,
    )

    return document_repository.create(db, new_document)


def get_documents(db: Session):
    return document_repository.get_all(db)


def delete_document(db: Session, document_id: int):
    document = document_repository.get_by_id(db, document_id)

    if document is None:
        return None

    # Delete vectors from Qdrant
    delete_document_vectors(document_id)

    # Delete uploaded file from storage
    if document.file_path:
        Path(document.file_path).unlink(missing_ok=True)

    # Delete document and chunks from PostgreSQL
    document_repository.delete(db, document)

    return document


def update_document(db: Session, document_id: int, document_data: DocumentUpdate):
    document = document_repository.get_by_id(db, document_id)

    if document is None:
        return None

    update_data = document_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(document, key, value)

    return document_repository.update(db, document)


async def upload_document(db: Session, file: UploadFile):
    # Step 1: Save uploaded file
    saved_file_path = await save_uploaded_file(file)

    # Step 2: Calculate SHA-256 hash
    file_hash = calculate_file_hash(saved_file_path)

    # Step 3: Check for duplicate
    existing_document = document_repository.get_by_file_hash(db, file_hash)

    if existing_document:
        Path(saved_file_path).unlink(missing_ok=True)

        raise HTTPException(
            status_code=409, detail="This document has already been uploaded."
        )

    # Step 4: Create document record

    # Step 2: Create document record
    new_document = Document(
        title=file.filename or "Untitled",
        description="",
        file_path=saved_file_path,
        file_hash=file_hash,
        status=DocumentStatus.PROCESSING.value,
    )

    # Step 3: Save initial database record
    document_repository.create(db, new_document)

    try:
        # Step 4: Extract PDF text
        file_extension = file.filename.rsplit(".", 1)[-1].lower()

        if file_extension == "pdf":
            extracted_text = extract_text_from_pdf(saved_file_path)
        else:
            raise ValueError("DOCX extraction is not implemented yet")

        if not extracted_text.strip():
            raise ValueError("No extractable text found in the document")

        # Step 5: Save extracted text
        new_document.content = extracted_text

        # Step 6: Generate chunks
        chunks = split_text_into_chunks(
            extracted_text, chunk_size=1000, chunk_overlap=200
        )

        # Step 7: Save chunks in PostgreSQL
        saved_chunks = create_chunks(db=db, document_id=new_document.id, chunks=chunks)

        # Step 8: Generate embeddings and store chunks in Qdrant
        store_document_chunks(document_id=new_document.id, chunks=saved_chunks)

        # Step 9: Mark document as completed
        new_document.status = DocumentStatus.COMPLETED.value

        return document_repository.update(db, new_document)

    except Exception:
        new_document.status = DocumentStatus.FAILED.value
        document_repository.update(db, new_document)
        raise
