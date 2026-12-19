
from pydantic import BaseModel, Field


class SearchRequest(BaseModel):
    query: str = Field(min_length=1)
    document_id: int | None = None
    limit: int = Field(default=5, ge=1, le=20)


class SearchResult(BaseModel):
    document_id: int
    chunk_id: int
    chunk_index: int
    content: str
    score: float


class SearchResponse(BaseModel):
    query: str
    total_results: int
    results: list[SearchResult]
