def detect_weak_areas(analysis: dict):
    skills = analysis.get("skills", [])

    weak = []

    if "sql" not in skills:
        weak.append("Database knowledge")

    if "system design" not in skills:
        weak.append("System design")

    if len(skills) < 4:
        weak.append("Core technical depth")

    return {
        "weak_areas": weak,
        "priority": "HIGH" if len(weak) > 2 else "MEDIUM"
    }