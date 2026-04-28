SESSIONS = {}

def next_question(session_id: str):
    session = SESSIONS.get(session_id)

    if not session:
        return {"error": "session not found"}

    index = session["index"]

    if index >= len(session["questions"]):
        return {"done": True}

    question = session["questions"][index]
    session["index"] += 1

    return {"question": question}