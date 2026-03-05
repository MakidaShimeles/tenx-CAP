from fastapi import APIRouter, Depends
from app.models.user import User
from app.schemas import ChatMessage, ChatResponse
from app.auth.dependencies import get_current_user
from app.services.nana_service import get_nana_response

router = APIRouter(prefix="/nana", tags=["Nana AI"])


@router.post("/chat", response_model=ChatResponse)
async def chat_with_nana(
    data: ChatMessage,
    current_user: User = Depends(get_current_user),
):
    """Chat with Nana AI — context-aware technical tutor"""
    response = await get_nana_response(
        message=data.message,
        context=data.context,
        user=current_user,
    )
    return response
