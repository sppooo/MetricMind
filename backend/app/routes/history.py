from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.db import get_db
from app.models.chat import Chat

router = APIRouter()


@router.get("/history")
def get_history(
    db: Session = Depends(get_db)
):

    chats = (
        db.query(Chat)
        .order_by(Chat.created_at.desc())
        .all()
    )

    return chats