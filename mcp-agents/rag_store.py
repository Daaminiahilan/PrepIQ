QUESTION_BANK = [
    "Explain OOP concepts",
    "What is normalization?",
    "What is React state management?",
    "Explain microservices"
]

def get_similar_questions(resume: str):
    text = resume.lower()

    matched = []

    for q in QUESTION_BANK:
        if any(word in text for word in q.lower().split()):
            matched.append(q)

    return matched[:3]