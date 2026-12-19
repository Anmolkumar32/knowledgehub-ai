from fastapi import APIRouter

from app.schemas.search import (
    SearchRequest,
    SearchResponse,
    SearchResult
)
from app.services.vector_service import search_similar_chunks


router = APIRouter(
    prefix="/api/v1/search",
    tags=["Search"]
)


@router.post("/", response_model=SearchResponse)
def search_documents(request: SearchRequest):

    results = search_similar_chunks(
        query=request.query,
        document_id=request.document_id,
        limit=request.limit
    )

    search_results = []

    for result in results:
        search_results.append(
            SearchResult(
                document_id=result.payload["document_id"],
                chunk_id=result.payload["chunk_id"],
                chunk_index=result.payload["chunk_index"],
                content=result.payload["content"],
                score=result.score
            )
        )

    return SearchResponse(
        query=request.query,
        total_results=len(search_results),
        results=search_results
    )
