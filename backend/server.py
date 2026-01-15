from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import uvicorn
from contextlib import asynccontextmanager
from backend.core.optimizer import PromptOptimizer
from backend.core.ir import PromptIR
from dotenv import load_dotenv

load_dotenv()

# Lifecycle to load optimizer
optimizer: PromptOptimizer = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global optimizer
    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        print("WARNING: GROQ_API_KEY not found in env.")
    optimizer = PromptOptimizer()
    yield
    # Cleanup if needed

app = FastAPI(title="Cosavu Prompt Engine", lifespan=lifespan)

# CORS for Extension/Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class OptimizeRequest(BaseModel):
    prompt: str
    target_model: str = "gpt-4"

@app.post("/optimize", response_model=PromptIR)
async def optimize_endpoint(request: OptimizeRequest):
    if not optimizer:
        raise HTTPException(status_code=500, detail="Optimizer not initialized")
    
    if not request.prompt:
        raise HTTPException(status_code=400, detail="Prompt is empty")

    try:
        result = await optimizer.process(request.prompt)
        return result
    except Exception as e:
        # Log error in production
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "ok", "engine": "running"}

if __name__ == "__main__":
    uvicorn.run("backend.server:app", host="0.0.0.0", port=2026, reload=True)
