from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime
from app.db.database import get_db
from app.models.user import User
from app.models.submission import Submission, SubmissionStatus, SubmissionType
from app.schemas import SubmissionCreate, SubmissionOut
from app.auth.dependencies import get_current_user
from app.services.grading_service import grade_submission

router = APIRouter(prefix="/grader", tags=["Smart Grader"])


@router.post("/submissions", response_model=SubmissionOut, status_code=status.HTTP_201_CREATED)
async def create_submission(
    data: SubmissionCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    submission = Submission(
        title=data.title,
        submission_type=SubmissionType(data.submission_type),
        content=data.content,
        user_id=current_user.id,
        track_id=data.track_id,
        status=SubmissionStatus.PENDING,
    )
    db.add(submission)
    await db.flush()
    await db.refresh(submission)
    return submission


@router.get("/submissions", response_model=list[SubmissionOut])
async def list_submissions(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Submission)
        .where(Submission.user_id == current_user.id)
        .order_by(Submission.submitted_at.desc())
    )
    return result.scalars().all()


@router.post("/submissions/{submission_id}/grade", response_model=SubmissionOut)
async def trigger_grading(
    submission_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Submission).where(Submission.id == submission_id)
    )
    submission = result.scalar_one_or_none()
    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")

    if submission.status not in [SubmissionStatus.PENDING, SubmissionStatus.NEEDS_REVIEW]:
        raise HTTPException(status_code=400, detail="Submission cannot be graded in current state")

    submission.status = SubmissionStatus.GRADING

    # Call grading service (AI-powered)
    grading_result = await grade_submission(submission)

    submission.score = grading_result["score"]
    submission.ai_feedback = grading_result["feedback"]
    submission.rubric_scores = grading_result["rubric_scores"]
    submission.status = SubmissionStatus.GRADED
    submission.graded_at = datetime.utcnow()

    await db.flush()
    await db.refresh(submission)
    return submission


@router.get("/submissions/{submission_id}", response_model=SubmissionOut)
async def get_submission(
    submission_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Submission).where(Submission.id == submission_id)
    )
    submission = result.scalar_one_or_none()
    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")
    return submission
