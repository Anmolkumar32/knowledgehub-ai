# KnowledgeHub AI

**An AI-powered document intelligence platform built with FastAPI, React, RAG, Qdrant and Ollama.**

KnowledgeHub AI allows users to upload PDF documents, search their content using semantic similarity, and ask questions in natural language. It uses Retrieval-Augmented Generation (RAG) to generate answers grounded in the uploaded documents.

## Features

- PDF document upload and text extraction.
- Automatic text chunking with configurable overlap.
- Semantic embeddings using Sentence Transformers.
- Vector storage and similarity search using Qdrant.
- Context-aware AI answers using Ollama.
- Document management with upload, listing and deletion.
- Duplicate document detection using SHA-256 hashing.
- Chat interface with document selection.
- Persistent document and chunk storage using PostgreSQL.
- Interactive dashboard and settings page.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Vector Database | Qdrant |
| Embedding Model | all-MiniLM-L6-v2 |
| LLM | Qwen 2.5 0.5B via Ollama |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Containerization | Docker Compose |

## Architecture

1. User uploads a PDF through the React frontend.
2. FastAPI receives and validates the file.
3. The backend extracts text from the PDF.
4. Extracted text is divided into smaller chunks.
5. Sentence Transformers generates embeddings for the chunks.
6. Chunk information is stored in PostgreSQL and vectors are stored in Qdrant.
7. When a user asks a question, the backend retrieves relevant chunks using semantic similarity.
8. Retrieved context is sent to the local Ollama model.
9. The generated answer and relevant source information are returned to the frontend.

## Project Structure

```text
knowledgehub-ai/
├── backend/
│   ├── alembic/
│   ├── app/
│   │   ├── api/routes/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── schemas/
│   │   └── services/
│   ├── manual_tests/
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── types/
├── storage/
│   └── uploads/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Prerequisites

Install the following before running the project:

- Python 3.12
- Node.js and npm
- Docker and Docker Compose
- Ollama

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd knowledgehub-ai
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Update `.env` with your own database credentials.

### 3. Start PostgreSQL and Qdrant

```bash
docker compose up -d
```

### 4. Set up the backend

```bash
cd backend

python3.12 -m venv venv
source venv/bin/activate

pip install -r requirements.txt
```

### 5. Run database migrations

```bash
alembic upgrade head
```

### 6. Set up Ollama

Install Ollama and download the model:

```bash
ollama pull qwen2.5:0.5b
```

Make sure the Ollama service is running and accessible at `http://localhost:11434`.

### 7. Start the backend

From the `backend` directory:

```bash
uvicorn app.main:app --reload
```

Backend API: `http://localhost:8000`

API documentation: `http://localhost:8000/docs`

### 8. Start the frontend

Open another terminal:

```bash
cd frontend

npm ci
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Running Tests

From the backend directory with the virtual environment activated:

```bash
pytest -v
```

## Production Build

From the frontend directory:

```bash
npm run build
```

## Current Limitations

- PDF document processing is supported.
- The language model and embedding model run locally and require their respective model downloads.
- The application is currently configured for local development.

## Future Improvements

- Support for DOCX and additional document formats.
- Improved retrieval and reranking.
- Streaming AI responses.
- User authentication and access control.
- Deployment and production configuration.
- More comprehensive automated integration tests.

## License

This project is available for educational and portfolio purposes. Add a license file if you intend to distribute it under a specific open-source license.