from app.db.database import SessionLocal
from app.services.pdf_service import extract_text_from_pdf
from app.services.chunking_service import split_text_into_chunks
from app.repositories.chunk_repository import create_chunks

file_path = "/home/anmol/projects/knowledgehub-ai/storage/uploads/5726add3-ba91-4c4d-b111-4320ef3eeda5.pdf"

db = SessionLocal()

try:
    # Extract PDF text
    text = extract_text_from_pdf(file_path)

    # Generate chunks
    chunks = split_text_into_chunks(
        text,
        chunk_size=1000,
        chunk_overlap=200
    )

    # Save chunks against document ID 13
    saved_chunks = create_chunks(
        db=db,
        document_id=13,
        chunks=chunks
    )

    print("CHUNKS SAVED SUCCESSFULLY")
    print("Total chunks saved:", len(saved_chunks))

finally:
    db.close()