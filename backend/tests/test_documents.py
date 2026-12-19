import pytest

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.db.database import Base, get_db


# Create a temporary SQLite database
TEST_DATABASE_URL = "sqlite://"

engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool
)

TestingSessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)


# Provide a temporary database session to FastAPI
def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


@pytest.fixture
def client():
    Base.metadata.create_all(bind=engine)

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=engine)


def test_create_document(client):
    response = client.post(
        "/api/v1/documents/",
        json={
            "title": "Python Notes",
            "description": "Learning Python",
            "file_path": "/uploads/python.pdf"
        }
    )

    assert response.status_code == 200

    data = response.json()["document"]

    assert data["title"] == "Python Notes"
    assert data["description"] == "Learning Python"
    assert data["file_path"] == "/uploads/python.pdf"
    assert data["status"] == "pending"


def test_get_documents(client):
    client.post(
        "/api/v1/documents/",
        json={
            "title": "Python Notes",
            "description": "Learning Python"
        }
    )

    response = client.get("/api/v1/documents/")

    assert response.status_code == 200
    assert len(response.json()["documents"]) == 1


def test_update_document(client):
    create_response = client.post(
        "/api/v1/documents/",
        json={
            "title": "Old Title",
            "description": "Python notes"
        }
    )

    document_id = create_response.json()["document"]["id"]

    response = client.patch(
        f"/api/v1/documents/{document_id}",
        json={"title": "New Title"}
    )

    assert response.status_code == 200
    assert response.json()["document"]["title"] == "New Title"
    assert response.json()["document"]["description"] == "Python notes"


def test_delete_document(client):
    create_response = client.post(
        "/api/v1/documents/",
        json={
            "title": "Delete Me",
            "description": "Temporary document"
        }
    )

    document_id = create_response.json()["document"]["id"]

    response = client.delete(
        f"/api/v1/documents/{document_id}"
    )

    assert response.status_code == 200

    get_response = client.get("/api/v1/documents/")

    assert len(get_response.json()["documents"]) == 0


def test_delete_nonexistent_document(client):
    response = client.delete("/api/v1/documents/9999")

    assert response.status_code == 404
