from qdrant_client.models import Distance, VectorParams
from qdrant_client.models import PointStruct
from app.services.embedding_service import generate_embedding
from qdrant_client.models import Filter, FieldCondition, MatchValue
from app.db.qdrant import get_qdrant_client
from app.core.config import (
    QDRANT_COLLECTION_NAME,
    EMBEDDING_DIMENSION
)
from qdrant_client.models import FilterSelector


def create_collection():
    client = get_qdrant_client()

    if client.collection_exists(QDRANT_COLLECTION_NAME):
        print("Collection already exists.")
        return

    client.create_collection(
        collection_name=QDRANT_COLLECTION_NAME,
        vectors_config=VectorParams(
            size=EMBEDDING_DIMENSION,
            distance=Distance.COSINE
        )
    )

    print("Qdrant collection created successfully.")

def store_document_chunks(document_id: int, chunks: list):
    client = get_qdrant_client()

    points = []

    for chunk in chunks:
        embedding = generate_embedding(chunk.content)

        point = PointStruct(
            id=chunk.id,
            vector=embedding,
            payload={
                "document_id": document_id,
                "chunk_id": chunk.id,
                "chunk_index": chunk.chunk_index,
                "content": chunk.content
            }
        )

        points.append(point)

    client.upsert(
        collection_name=QDRANT_COLLECTION_NAME,
        points=points,
        wait=True
    )

    return len(points)



def search_similar_chunks(
    query: str,
    document_id: int | None = None,
    limit: int = 5
):
    client = get_qdrant_client()

    query_embedding = generate_embedding(query)

    query_filter = None

    if document_id is not None:
        query_filter = Filter(
            must=[
                FieldCondition(
                    key="document_id",
                    match=MatchValue(value=document_id)
                )
            ]
        )

    results = client.query_points(
        collection_name=QDRANT_COLLECTION_NAME,
        query=query_embedding,
        query_filter=query_filter,
        limit=limit,
        with_payload=True
    )

    for point in results.points:
        print(
            f"Score: {point.score:.4f} | "
            f"Document ID: {point.payload.get('document_id')} | "
            f"Chunk: {point.payload.get('chunk_index')}"
        )

    return results.points



def delete_document_vectors(document_id: int):
    client = get_qdrant_client()

    client.delete(
        collection_name=QDRANT_COLLECTION_NAME,
        points_selector=FilterSelector(
            filter=Filter(
                must=[
                    FieldCondition(
                        key="document_id",
                        match=MatchValue(value=document_id)
                    )
                ]
            )
        ),
        wait=True
    )
