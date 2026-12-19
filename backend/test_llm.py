from app.services.llm_service import generate_answer

question = "What is Retrieval Augmented Generation?"

context = """
RAG stands for Retrieval Augmented Generation.
It retrieves relevant information from external documents
and provides that information to an LLM to generate an answer.
"""

answer = generate_answer(question, context)

print("\nGenerated Answer:\n")
print(answer)
