def evaluate_answer(answer: str):
    words = len(answer.split())

    score = min(10, words / 10)

    feedback = "Good explanation" if score > 6 else "Needs improvement in clarity"

    return {
        "score": round(score, 1),
        "feedback": feedback,
        "suggestion": "Use structured STAR method for better answers"
    }