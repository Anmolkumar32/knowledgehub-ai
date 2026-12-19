from fastapi import FastAPI
from app.api.routes import search
from app.api.routes import documents
from app.api.routes import ask

app = FastAPI(
    title="KnowledgeHub AI",
    description="AI-powered document intelligence platform",
    version="0.1.0"
)


app.include_router(documents.router)
app.include_router(ask.router)
app.include_router(search.router)

@app.get("/")
def home():
    return {
        "message": "Welcome to KnowledgeHub AI"
    }


@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "service": "KnowledgeHub AI Backend"
    }


@app.get("/api/v1/info")
def application_info():
    return {
        "application": "KnowledgeHub AI",
        "version": "0.1.0",
        "description": "AI-powered document intelligence platform"
    }
