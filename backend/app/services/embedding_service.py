from sentence_transformers import SentenceTransformer

# Load the model once when the service is imported
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


def generate_embedding(text: str) -> list[float]:
    embedding = model.encode(text)

    return embedding.tolist()
