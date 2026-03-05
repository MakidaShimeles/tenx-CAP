from typing import Optional
from app.config import settings


async def grade_submission(submission) -> dict:
    """
    Grade a submission using AI.
    
    In production, this calls the Anthropic Claude API.
    For now, returns a structured mock response for development.
    """
    if settings.ANTHROPIC_API_KEY:
        return await _grade_with_claude(submission)
    return _mock_grade(submission)


async def _grade_with_claude(submission) -> dict:
    """Grade using Anthropic Claude API"""
    import anthropic

    client = anthropic.AsyncAnthropic(api_key=settings.ANTHROPIC_API_KEY)

    prompt = f"""You are a technical grader for a career acceleration platform.
Grade the following {submission.submission_type.value} submission.

Title: {submission.title}
Content:
{submission.content or 'No content provided'}

Provide:
1. A score from 0-100
2. Detailed feedback with specific, actionable improvements
3. Rubric scores for: code_quality, completeness, best_practices, documentation

Respond in JSON format:
{{
    "score": <number>,
    "feedback": "<detailed feedback>",
    "rubric_scores": {{
        "code_quality": <0-25>,
        "completeness": <0-25>,
        "best_practices": <0-25>,
        "documentation": <0-25>
    }}
}}"""

    response = await client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1500,
        messages=[{"role": "user", "content": prompt}],
    )

    import json
    try:
        result = json.loads(response.content[0].text)
        return result
    except (json.JSONDecodeError, IndexError):
        return _mock_grade(submission)


def _mock_grade(submission) -> dict:
    """Mock grading for development without API key"""
    import random
    score = random.uniform(65, 95)
    return {
        "score": round(score, 1),
        "feedback": (
            f"**Overall Assessment**: Good work on '{submission.title}'.\n\n"
            "**Strengths**:\n"
            "- Clean code structure\n"
            "- Good use of type annotations\n\n"
            "**Areas for Improvement**:\n"
            "- Add more comprehensive error handling\n"
            "- Include unit tests for edge cases\n"
            "- Document public API methods\n\n"
            "*This is a mock grade for development. Connect your Anthropic API key for real AI grading.*"
        ),
        "rubric_scores": {
            "code_quality": round(random.uniform(15, 25), 1),
            "completeness": round(random.uniform(15, 25), 1),
            "best_practices": round(random.uniform(12, 25), 1),
            "documentation": round(random.uniform(10, 25), 1),
        },
    }
