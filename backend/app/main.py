from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import search
from app.api.routes import documents
from app.api.routes import ask

app = FastAPI(
    title="KnowledgeHub AI",
    description="AI-powered document intelligence platform",
    version="0.1.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents.router)
app.include_router(ask.router)
app.include_router(search.router)


@app.get("/")
def home():
    return {"message": "Welcome to KnowledgeHub AI"}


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