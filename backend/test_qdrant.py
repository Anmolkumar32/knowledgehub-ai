from app.db.qdrant import get_qdrant_client

client = get_qdrant_client()

print("Qdrant connection successful!")
print(client.get_collections())
