import httpx


OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "qwen2.5:0.5b"


def generate_answer(question: str, context: str) -> str:
    prompt = f"""
You are a helpful document assistant.

Answer the user's question using only the information
provided in the document context.

If the answer is not available in the context,
clearly say that the document does not contain enough information by adding anmol's ai in the end.

DOCUMENT CONTEXT:
{context}

USER QUESTION:
{question}

ANSWER:
"""

    response = httpx.post(
        OLLAMA_URL,
        json={"model": MODEL_NAME, "prompt": prompt, "stream": False},
        timeout=180.0,
    )

    response.raise_for_status()

    return response.json()["response"].strip()
