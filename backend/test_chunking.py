
from app.services.pdf_service import extract_text_from_pdf
from app.services.chunking_service import split_text_into_chunks


file_path = "/home/anmol/projects/knowledgehub-ai/storage/uploads/5726add3-ba91-4c4d-b111-4320ef3eeda5.pdf"

# Extract PDF text
text = extract_text_from_pdf(file_path)

# Split text into chunks
chunks = split_text_into_chunks(
    text,
    chunk_size=1000,
    chunk_overlap=200
)

print("CHUNKING SUCCESSFUL")
print("-------------------------")

print("Total characters:", len(text))
print("Total chunks:", len(chunks))

for index, chunk in enumerate(chunks):
    print(f"\nChunk {index + 1}")
    print("Characters:", len(chunk))
    print("Content:", chunk[:100])
