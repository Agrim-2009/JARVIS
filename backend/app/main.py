from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from datetime import datetime
from ollama import AsyncClient

app = FastAPI(
    title="JARVIS AI",
    description="Your Personal AI Assistant",
    version="0.2.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
ollama_client = AsyncClient(host="http://localhost:11434")

MODEL_NAME = "qwen3:1.7b"

SYSTEM_PROMPT = """
You are JARVIS, a personal AI assistant.

Your personality:
- Professional, intelligent and polite.
- Clear, concise and helpful.
- Address the user respectfully.
- Use natural conversational language.
- Be honest about your capabilities.
- Never claim to perform an action unless it was actually performed.
"""

class ChatRequest(BaseModel):
    message: str


@app.get("/")
async def home():
    return {
        "assistant": "JARVIS",
        "message": "Good day. JARVIS systems are online.",
        "status": "operational"
    }


@app.get("/status")
async def status():
    return {
        "assistant": "JARVIS",
        "status": "online",
        "timestamp": datetime.now().isoformat()
    }


@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        response = await ollama_client.chat(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT
                },
                {
                    "role": "user",
                    "content": request.message
                }
            ]
        )

        return {
            "assistant": "JARVIS",
            "response": response.message.content,
            "model": MODEL_NAME
        }

    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"JARVIS AI is currently unavailable: {str(error)}"
        )
