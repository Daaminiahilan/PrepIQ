from mcp_agents.question_generator import generate_questions

def test_questions():
    q = generate_questions("python react", "FULL STACK DEVELOPER")
    assert len(q) > 0