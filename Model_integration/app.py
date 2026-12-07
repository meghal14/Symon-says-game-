from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model import llm

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500",
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def home():
    return{"message":"Simon AI Backend is running!"}

@app.post("/chat")
def chat(request:ChatRequest):
    response = llm.invoke(request.message)

    return {
        "reply": response.content
    }