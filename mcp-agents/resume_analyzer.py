import re

def analyze_resume(resume: str):
    skills = re.findall(r"(python|java|react|node|sql|ml|ai|aws)", resume.lower())

    return {
        "skills": list(set(skills)),
        "domain": "software engineering",
        "experience_level": "intermediate",
        "score": min(10, len(skills) * 1.5)
    }