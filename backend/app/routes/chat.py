from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.schemas.chat import ChatRequest
from app.services.ai_service import generate_response

from app.database.db import get_db
from app.models.chat import Chat

router = APIRouter()


@router.post("/chat")
def chat(
    req: ChatRequest,
    db: Session = Depends(get_db)
):

    response = generate_response(req.message)

    chat_record = Chat(
        question=req.message,
        answer=response
    )

    db.add(chat_record)
    db.commit()
    db.refresh(chat_record)

    return {
        "answer": response
    }