def generate_recommendations(weak_areas: list):
    roadmap = []

    for area in weak_areas:
        if "Database" in area:
            roadmap.append("Learn SQL + indexing + normalization")
        elif "System design" in area:
            roadmap.append("Study scalable architecture + microservices")
        elif "technical" in area:
            roadmap.append("Practice DSA + coding problems")

    return {
        "study_plan": roadmap,
        "daily_practice": "2 coding problems + 1 system design question"
    }