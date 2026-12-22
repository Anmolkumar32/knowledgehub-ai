
from app.db.database import SessionLocal
from app.models.chunk import DocumentChunk
from app.services.vector_service import store_document_chunks

db = SessionLocal()

try:
    document_id = 14

    chunks = (
        db.query(DocumentChunk)
        .filter(DocumentChunk.document_id == document_id)
        .order_by(DocumentChunk.chunk_index)
        .all()
    )

    print("Chunks retrieved from PostgreSQL:", len(chunks))

    total_stored = store_document_chunks(
        document_id=document_id,
        chunks=chunks
    )

    print("Vectors stored in Qdrant:", total_stored)

finally:
    db.close()
