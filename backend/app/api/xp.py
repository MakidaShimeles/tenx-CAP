from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.db.database import get_db
from app.models.user import User
from app.models.xp import XPEvent, LeaderboardEntry
from app.schemas import XPEventOut, LeaderboardEntryOut
from app.auth.dependencies import get_current_user

router = APIRouter(prefix="/xp", tags=["XP Engine"])


@router.get("/events", response_model=list[XPEventOut])
async def my_xp_events(
    limit: int = 50,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(XPEvent)
        .where(XPEvent.user_id == current_user.id)
        .order_by(XPEvent.earned_at.desc())
        .limit(limit)
    )
    return result.scalars().all()


@router.get("/summary")
async def xp_summary(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Total XP by category
    result = await db.execute(
        select(
            XPEvent.category,
            func.sum(XPEvent.points).label("total"),
            func.count(XPEvent.id).label("count"),
        )
        .where(XPEvent.user_id == current_user.id)
        .group_by(XPEvent.category)
    )
    breakdown = [
        {"category": row.category.value, "total": row.total, "count": row.count}
        for row in result.all()
    ]

    return {
        "data": {
            "total_xp": current_user.total_xp,
            "current_level": current_user.current_level,
            "breakdown": breakdown,
        }
    }


@router.get("/leaderboard")
async def leaderboard(
    limit: int = 25,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(LeaderboardEntry, User.full_name)
        .join(User, LeaderboardEntry.user_id == User.id)
        .order_by(LeaderboardEntry.total_xp.desc())
        .limit(limit)
    )
    entries = []
    for row in result.all():
        entry = row[0]
        entries.append({
            "user_id": str(entry.user_id),
            "total_xp": entry.total_xp,
            "rank": entry.rank,
            "level": entry.level,
            "streak_days": entry.streak_days,
            "user_name": row[1],
        })
    return {"data": entries}
