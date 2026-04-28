def chat_response(message: str, context: dict):
    weak = context.get("weak_areas", [])

    if "resume" in message.lower():
        return "I analyzed your resume. Focus on: " + ", ".join(weak)

    if "improve" in message.lower():
        return "Work on system design + DSA + communication"

    return "Ask me about interview preparation or your performance"