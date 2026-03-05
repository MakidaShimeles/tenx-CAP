from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.database import get_db
from app.models.user import User
from app.models.track import Track, TrackStatus
from app.schemas import TrackCreate, TrackUpdate, TrackOut
from app.auth.dependencies import get_current_user

router = APIRouter(prefix="/conductor", tags=["Conductor"])


@router.post("/tracks", response_model=TrackOut, status_code=status.HTTP_201_CREATED)
async def create_track(
    data: TrackCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new track (conductor:newTrack)"""
    track = Track(
        title=data.title,
        description=data.description,
        owner_id=current_user.id,
        status=TrackStatus.DRAFT,
    )
    db.add(track)
    await db.flush()
    await db.refresh(track)
    return track


@router.get("/tracks", response_model=list[TrackOut])
async def list_tracks(
    status_filter: str = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = select(Track).where(Track.owner_id == current_user.id)
    if status_filter:
        query = query.where(Track.status == status_filter)
    query = query.order_by(Track.created_at.desc())
    result = await db.execute(query)
    return result.scalars().all()


@router.get("/tracks/{track_id}", response_model=TrackOut)
async def get_track(
    track_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Track).where(Track.id == track_id))
    track = result.scalar_one_or_none()
    if not track:
        raise HTTPException(status_code=404, detail="Track not found")
    return track


@router.patch("/tracks/{track_id}", response_model=TrackOut)
async def update_track(
    track_id: str,
    data: TrackUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Track).where(Track.id == track_id))
    track = result.scalar_one_or_none()
    if not track:
        raise HTTPException(status_code=404, detail="Track not found")

    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(track, field, value)

    await db.flush()
    await db.refresh(track)
    return track


@router.post("/tracks/{track_id}/advance", response_model=TrackOut)
async def advance_track(
    track_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Advance a track through the conductor lifecycle"""
    result = await db.execute(select(Track).where(Track.id == track_id))
    track = result.scalar_one_or_none()
    if not track:
        raise HTTPException(status_code=404, detail="Track not found")

    # State machine: DRAFT → SPEC_READY → PLAN_READY → CHECKPOINT → IN_PROGRESS → IN_REVIEW → COMPLETED
    transitions = {
        TrackStatus.DRAFT: TrackStatus.SPEC_READY,
        TrackStatus.SPEC_READY: TrackStatus.PLAN_READY,
        TrackStatus.PLAN_READY: TrackStatus.CHECKPOINT,
        TrackStatus.CHECKPOINT: TrackStatus.IN_PROGRESS,
        TrackStatus.IN_PROGRESS: TrackStatus.IN_REVIEW,
        TrackStatus.IN_REVIEW: TrackStatus.COMPLETED,
    }

    next_status = transitions.get(track.status)
    if next_status is None:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot advance from status: {track.status.value}",
        )

    track.status = next_status
    await db.flush()
    await db.refresh(track)
    return track
