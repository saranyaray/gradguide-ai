from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from pydantic import BaseModel
from typing import List
from pydantic_ai import Agent
from pydantic_ai.models.openai import OpenAIModel

# Load environment variables
load_dotenv(dotenv_path=".env.local")

app = FastAPI(title="GradGuide AI Backend")

# Allow CORS for local development and production
origins = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:3002",
    os.getenv("FRONTEND_URL", ""),  # Production frontend URL
]

# Filter out empty strings
origins = [origin for origin in origins if origin]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Pydantic Models for Output Structure ---
class Resource(BaseModel):
    title: str
    type: str

class WeekPlan(BaseModel):
    week: int
    title: str
    topics: List[str]
    resources: List[Resource]

class RoadmapResponse(BaseModel):
    targetRole: str
    level: str
    weeks: List[WeekPlan]

# --- Input Model ---
class RoadmapRequest(BaseModel):
    role: str
    level: str
    timeline: str

# --- Pydantic AI Agent Setup ---
# Initialize the model (using OpenRouter provider)
model = OpenAIModel(
    model_name=os.getenv("OPENROUTER_MODEL", "google/gemini-2.0-flash-exp:free"),
    provider='openrouter',
)

roadmap_agent = Agent(
    model,
    output_type=RoadmapResponse,
    system_prompt="You are an expert career mentor. Create detailed, practical placement roadmaps."
)

@app.post("/api/roadmap", response_model=RoadmapResponse)
async def generate_roadmap(request: RoadmapRequest):
    print(f"DEBUG: Received request for role: {request.role}")
    print(f"DEBUG: Using model: {model.model_name}")
    print(f"DEBUG: API Key present: {bool(os.getenv('OPENROUTER_API_KEY'))}")

    prompt = f"""
    Create a detailed placement preparation roadmap for a {request.role} at a {request.level} level, spanning {request.timeline}.
    
    Make the roadmap specific to the role. Include 2-4 topics per week and 1-2 high-quality resources (Docs, Videos, or Courses).
    If the timeline is "1 Month", generate 4 weeks. If "3 Months", generate 12 weeks.
    """
    
    try:
        print("DEBUG: Starting agent run...")
        # Run the agent
        result = await roadmap_agent.run(prompt)
        print("DEBUG: Agent run complete!")
        print(f"DEBUG: Result data: {result.data}")
        return result.data
    except Exception as e:
        print(f"Agent Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def read_root():
    return {"message": "GradGuide AI Python Backend is running!"}

@app.get("/api/health")
def health_check():
    return {"status": "ok", "model": os.getenv("OPENROUTER_MODEL", "not_set")}
