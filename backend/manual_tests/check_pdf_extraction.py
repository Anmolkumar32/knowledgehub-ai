from app.services.pdf_service import extract_text_from_pdf

file_path = "/home/anmol/projects/knowledgehub-ai/storage/uploads/9185cbe8-6ff3-4b6a-ac00-ff3710494be2.pdf"

extracted_text = extract_text_from_pdf(file_path)

print("PDF TEXT EXTRACTION SUCCESSFUL")
print("--------------------------------")

print(extracted_text[:2000])

print("--------------------------------")
print("Total characters:", len(extracted_text))