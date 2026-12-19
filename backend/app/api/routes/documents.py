from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from fastapi import File, UploadFile
from app.db.database import get_db
from app.schemas.document import DocumentCreate, DocumentResponse, DocumentUpdate
from app.services import document_service


router = APIRouter(prefix="/api/v1/documents", tags=["Documents"])


@router.post("/", response_model=dict)
def create_document(document: DocumentCreate, db: Session = Depends(get_db)):
    new_document = document_service.create_document(db, document)

    return {
        "message": "Document created successfully",
        "document": DocumentResponse.model_validate(new_document),
    }


@router.get("/", response_model=dict)
def get_documents(db: Session = Depends(get_db)):
    documents = document_service.get_documents(db)

    return {
        "documents": [
            DocumentResponse.model_validate(document) for document in documents
        ]
    }


@router.delete("/{document_id}", response_model=dict)
def delete_document(document_id: int, db: Session = Depends(get_db)):
    document = document_service.delete_document(db, document_id)

    if document is None:
        raise HTTPException(status_code=404, detail="Document not found")

    return {
        "message": "Document deleted successfully",
        "document": DocumentResponse.model_validate(document),
    }


@router.patch("/{document_id}", response_model=dict)
def update_document(
    document_id: int,
    document_data: DocumentUpdate,
    db: Session = Depends(get_db)
):
    document = document_service.update_document(
        db, document_id, document_data
    )

    if document is None:
        raise HTTPException(status_code=404, detail="Document not found")

    return {
        "message": "Document updated successfully",
        "document": DocumentResponse.model_validate(document)
    }


@router.post("/upload", response_model=dict)
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    document = await document_service.upload_document(db, file)

    return {
        "message": "Document uploaded and processed successfully",
        "document": DocumentResponse.model_validate(document)
    }
