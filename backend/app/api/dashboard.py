from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.db.database import get_db
from app.models.user import User, UserRole
from app.models.track import Track, TrackStatus
from app.models.submission import Submission, SubmissionStatus
from app.schemas import DashboardStats, EagleMetrics
from app.auth.dependencies import get_current_user, require_role

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/stats", response_model=DashboardStats)
async def dashboard_stats(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Role-aware dashboard statistics"""
    # Track stats
    tracks_result = await db.execute(
        select(func.count(Track.id)).where(Track.owner_id == current_user.id)
    )
    total_tracks = tracks_result.scalar() or 0

    completed_result = await db.execute(
        select(func.count(Track.id)).where(
            Track.owner_id == current_user.id,
            Track.status == TrackStatus.COMPLETED,
        )
    )
    completed_tracks = completed_result.scalar() or 0

    # Submission stats
    pending_result = await db.execute(
        select(func.count(Submission.id)).where(
            Submission.user_id == current_user.id,
            Submission.status == SubmissionStatus.PENDING,
        )
    )
    pending_submissions = pending_result.scalar() or 0

    return DashboardStats(
        total_tracks=total_tracks,
        completed_tracks=completed_tracks,
        pending_submissions=pending_submissions,
        total_xp=current_user.total_xp,
        current_level=current_user.current_level,
    )


@router.get("/eagle", response_model=EagleMetrics)
async def eagle_metrics(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_role(
        UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.PROGRAM_MANAGER
    )),
):
    """Eagle Dashboard metrics — admin/manager only"""
    # Total users
    total_result = await db.execute(select(func.count(User.id)))
    total_users = total_result.scalar() or 0

    # Active users (have at least one track)
    active_result = await db.execute(
        select(func.count(func.distinct(Track.owner_id)))
    )
    active_users = active_result.scalar() or 0

    # Completion rate
    total_tracks_result = await db.execute(select(func.count(Track.id)))
    total_tracks = total_tracks_result.scalar() or 1

    completed_tracks_result = await db.execute(
        select(func.count(Track.id)).where(Track.status == TrackStatus.COMPLETED)
    )
    completed_tracks = completed_tracks_result.scalar() or 0

    completion_rate = (completed_tracks / total_tracks) * 100

    return EagleMetrics(
        engagement_score=75.0,  # Placeholder — will be calculated from XP events
        satisfaction_score=82.0,  # Placeholder — will be from surveys
        experience_score=68.0,  # Placeholder — will be from SKAE data
        total_users=total_users,
        active_users=active_users,
        completion_rate=round(completion_rate, 1),
        avg_response_time=0.8,  # Placeholder
    )
