import random
from rag_store import get_similar_questions

ROLE_MAP = {
    "AI ENGINEER": [
        "Explain transformer architecture",
        "What is attention mechanism?"
    ],
    "ML ENGINEER": [
        "What is overfitting?",
        "Explain gradient descent"
    ],
    "FULL STACK DEVELOPER": [
        "Explain MERN architecture",
        "REST vs GraphQL"
    ],
    "FRONTEND DEVELOPER": [
        "What is virtual DOM?",
        "React lifecycle methods"
    ],
    "BACKEND DEVELOPER": [
        "How do you scale APIs?",
        "What is load balancing?"
    ]
}

def generate_questions(resume, role):
    base = ROLE_MAP.get(role, ["Explain your project experience"])

    rag_questions = get_similar_questions(resume)

    combined = base + rag_questions
    random.shuffle(combined)

    return combined[:12]