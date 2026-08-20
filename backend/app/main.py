from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.chat import router
from app.database.db import engine
from app.models.chat import Chat
from app.database.db import Base
from app.routes.history import router as history_router


Base.metadata.create_all(bind=engine)
app = FastAPI()
app.include_router(history_router)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

@app.get("/")
def home():
    return {
        "message": "MetricMind Backend Running"
    }