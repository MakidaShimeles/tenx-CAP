from app.config import settings
from app.schemas import ChatResponse


async def get_nana_response(message: str, context: str = None, user=None) -> ChatResponse:
    """
    Nana AI — Context-aware technical tutor.
    
    Uses Claude API in production, mock responses in development.
    """
    if settings.ANTHROPIC_API_KEY:
        return await _chat_with_claude(message, context, user)
    return _mock_response(message)


async def _chat_with_claude(message: str, context: str = None, user=None) -> ChatResponse:
    """Chat with Claude API"""
    import anthropic

    client = anthropic.AsyncAnthropic(api_key=settings.ANTHROPIC_API_KEY)

    system_prompt = f"""You are Nana, an AI technical tutor for the Tenx Career Acceleration Platform.
You help learners with:
- Technical questions about programming, data science, and software engineering
- Career guidance and skill development advice
- Understanding project requirements and best practices
- Debugging code and explaining concepts

User role: {user.role.value if user else 'unknown'}
User name: {user.full_name if user else 'Learner'}

Be encouraging, specific, and actionable in your responses.
Keep answers concise but thorough. Use code examples when relevant."""

    messages = [{"role": "user", "content": message}]
    if context:
        messages[0]["content"] = f"Context: {context}\n\nQuestion: {message}"

    response = await client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1000,
        system=system_prompt,
        messages=messages,
    )

    reply = response.content[0].text

    # Generate contextual suggestions
    suggestions = [
        "Show me an example",
        "Explain this concept further",
        "What are common mistakes?",
    ]

    return ChatResponse(reply=reply, suggestions=suggestions)


def _mock_response(message: str) -> ChatResponse:
    """Mock response for development"""
    return ChatResponse(
        reply=(
            f"👋 Hi! I'm **Nana**, your AI technical tutor.\n\n"
            f"You asked: *\"{message}\"*\n\n"
            "I'd love to help! In production mode (with the Anthropic API key configured), "
            "I can provide detailed technical explanations, code reviews, and career guidance.\n\n"
            "For now, here are some tips:\n"
            "- Break complex problems into smaller parts\n"
            "- Write tests before implementation\n"
            "- Review the documentation thoroughly\n\n"
            "*Connect your API key for full AI-powered tutoring!*"
        ),
        suggestions=[
            "How do I improve my code quality?",
            "Explain async/await in Python",
            "What skills should I focus on?",
        ],
    )
