import pymupdf
from pathlib import Path


def extract_text_from_pdf(file_path: str) -> str:
    """
    Extract text from a PDF file.
    """

    pdf_path = Path(file_path)

    if not pdf_path.exists():
        raise FileNotFoundError("PDF file not found")

    extracted_text = []

    with pymupdf.open(pdf_path) as pdf:
        for page_number, page in enumerate(pdf, start=1):

            page_text = page.get_text()

            if page_text.strip():
                extracted_text.append(page_text)

    return "\n".join(extracted_text)