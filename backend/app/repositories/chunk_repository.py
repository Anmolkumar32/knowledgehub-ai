
from sqlalchemy.orm import Session

from app.models.chunk import DocumentChunk


def create_chunks(
    db: Session,
    document_id: int,
    chunks: list[str]
):
    try:
        # Remove previously generated chunks
        db.query(DocumentChunk).filter(
            DocumentChunk.document_id == document_id
        ).delete(synchronize_session=False)

        # Create new chunk records
        chunk_records = []

        for index, chunk_text in enumerate(chunks):
            chunk = DocumentChunk(
                document_id=document_id,
                chunk_index=index,
                content=chunk_text
            )

            chunk_records.append(chunk)

        # Insert all chunks
        db.add_all(chunk_records)
        db.commit()

        return chunk_records

    except Exception:
        db.rollback()
        raise
