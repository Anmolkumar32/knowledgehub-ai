
from app.services.chunking_service import split_text_into_chunks


def test_short_paragraphs():
    text = "First paragraph.\n\nSecond paragraph."

    chunks = split_text_into_chunks(text)

    assert len(chunks) == 1
    assert "First paragraph." in chunks[0]
    assert "Second paragraph." in chunks[0]


def test_long_paragraph():
    text = "A" * 2500

    chunks = split_text_into_chunks(
        text,
        chunk_size=1000,
        chunk_overlap=200
    )

    assert len(chunks) > 1
    assert all(len(chunk) <= 1000 for chunk in chunks)


def test_chunk_overlap():
    text = "A" * 1500

    chunks = split_text_into_chunks(
        text,
        chunk_size=1000,
        chunk_overlap=200
    )

    assert chunks[0][-200:] == chunks[1][:200]
def test_empty_text():
    assert split_text_into_chunks("") == []


def test_whitespace_text():
    assert split_text_into_chunks("   \n\n   ") == []


def test_single_long_paragraph():
    text = "A" * 2500

    chunks = split_text_into_chunks(
        text,
        chunk_size=1000,
        chunk_overlap=200
    )

    assert len(chunks) == 3
    assert all(len(chunk) <= 1000 for chunk in chunks)