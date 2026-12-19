
from fastapi import APIRouter, HTTPException

from app.schemas.ask import AskRequest, AskResponse
from app.services.vector_service import search_similar_chunks
from app.services.llm_service import generate_answer


router = APIRouter(prefix="/api/v1/ask", tags=["Ask"])


@router.post("/", response_model=AskResponse)
def ask_question(request: AskRequest):

    # 1. Search for relevant document chunks
    results = search_similar_chunks(
        query=request.question,
        document_id=request.document_id,
        limit=request.limit
    )

    if not results:
        raise HTTPException(
            status_code=404,
            detail="No relevant information found in the documents."
        )

    # 2. Extract the retrieved text
    context = "\n\n".join(
        result.payload["content"] for result in results
    )

    # 3. Generate an answer using the LLM
    try:
        answer = generate_answer(
            question=request.question,
            context=context
        )
    except Exception as error:
        raise HTTPException(
            status_code=502,
            detail=f"LLM generation failed: {str(error)}"
        )

    # 4. Return answer and source passages
    return AskResponse(
        question=request.question,
        answer=answer,
        sources=[
            result.payload["content"] for result in results
        ]
    )
