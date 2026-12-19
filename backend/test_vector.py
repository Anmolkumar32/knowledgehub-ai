
from app.services.vector_service import create_collection
from app.db.qdrant import get_qdrant_client
from app.core.config import QDRANT_COLLECTION_NAME

# Create collection
create_collection()

# Verify collection
client = get_qdrant_client()
collection = client.get_collection(QDRANT_COLLECTION_NAME)

print("Collection name:", QDRANT_COLLECTION_NAME)
print("Vector size:", collection.config.params.vectors.size)
print("Collection status:", collection.status)

client = get_qdrant_client()

result = client.count(
    collection_name=QDRANT_COLLECTION_NAME,
    exact=True
)

print("Total vectors in Qdrant:", result.count)