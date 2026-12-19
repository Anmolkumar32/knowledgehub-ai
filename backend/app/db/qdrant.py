from qdrant_client import QdrantClient

from app.core.config import QDRANT_URL

qdrant_client = QdrantClient(
    url=QDRANT_URL
)


def get_qdrant_client():
    return qdrant_client