def split_text_into_chunks(
    text: str, chunk_size: int = 1000, chunk_overlap: int = 200
) -> list[str]:

    if chunk_size <= 0:
        raise ValueError("Chunk size must be greater than zero")

    if chunk_overlap < 0 or chunk_overlap >= chunk_size:
        raise ValueError("Chunk overlap must be smaller than chunk size")

    paragraphs = [
        paragraph.strip() for paragraph in text.split("\n\n") if paragraph.strip()
    ]

    chunks = []
    current_chunk = ""

    for paragraph in paragraphs:
        # Split paragraphs that exceed the chunk size.
        if len(paragraph) > chunk_size:
            if current_chunk:
                chunks.append(current_chunk)
                current_chunk = ""

            start = 0

            while start < len(paragraph):
                end = start + chunk_size
                chunk = paragraph[start:end].strip()

                if chunk:
                    chunks.append(chunk)

                if end >= len(paragraph):
                    break

                start += chunk_size - chunk_overlap

            continue

        # Add paragraph if it fits.
        if len(current_chunk) + len(paragraph) + 2 <= chunk_size:
            if current_chunk:
                current_chunk += "\n\n" + paragraph
            else:
                current_chunk = paragraph

        else:
            if current_chunk:
                chunks.append(current_chunk)

            # Start a fresh chunk without paragraph overlap.
            current_chunk = paragraph

    if current_chunk:
        chunks.append(current_chunk)

    return chunks
