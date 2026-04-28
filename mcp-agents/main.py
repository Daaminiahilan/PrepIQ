from fastapi import FastAPI
from resume_analyzer import analyze_resume
from question_generator import generate_questions
from interview_simulator import next_question
from answer_evaluator import evaluate_answer
from weak_area_detector import detect_weak_areas
from recommendation_engine import generate_recommendations
from chatbot_agent import chat_response

app = FastAPI(title="PrepIQ MCP Agents")

@app.post("/analyze")
def analyze(data: dict):
    return analyze_resume(data["resume"])

@app.post("/questions")
def questions(data: dict):
    return generate_questions(data["resume"], data["role"])

@app.post("/next-question")
def next_q(data: dict):
    return next_question(data["session_id"])

@app.post("/evaluate")
def evaluate(data: dict):
    return evaluate_answer(data["answer"])

@app.post("/weak-areas")
def weak(data: dict):
    return detect_weak_areas(data["analysis"])

@app.post("/recommend")
def recommend(data: dict):
    return generate_recommendations(data["weak_areas"])

@app.post("/chat")
def chat(data: dict):
    return chat_response(data["message"], data.get("context", {}))