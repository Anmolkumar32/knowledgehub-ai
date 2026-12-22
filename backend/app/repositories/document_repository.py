from sqlalchemy.orm import Session

from app.models.document import Document


def create(db: Session, document: Document):

    db.add(document)
    db.commit()
    db.refresh(document)

    return document


def get_all(db: Session):

    return db.query(Document).all()


def get_by_id(db: Session, document_id: int):

    return db.query(Document).filter(Document.id == document_id).first()


def delete(db: Session, document: Document):

    db.delete(document)
    db.commit()


def update(db: Session, document: Document):
    db.commit()
    db.refresh(document)

    return document


def get_by_file_hash(db: Session, file_hash: str):
    return db.query(Document).filter(Document.file_hash == file_hash).first()
