
from app.services.vector_service import search_similar_chunks

query = "What happened to the old watch?"

results = search_similar_chunks(
    query=query,
    document_id=14,
    limit=5
)

print("\nSearch results:\n")

for result in results:
    print("Document ID:", result.payload["document_id"])
    print("Chunk ID:", result.payload["chunk_id"])
    print("Similarity Score:", result.score)
    print("Content:", result.payload["content"][:300])
    print("-" * 60)
