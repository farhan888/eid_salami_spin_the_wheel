from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.session import get_db_session
from app.models.spin import SpinRecord
from app.schemas.spin import ErrorResponse, SpinRequest, SpinResponse
from app.services.draw_service import draw_reward, get_public_segments
from app.services.mobile import normalize_mobile_number


router = APIRouter(prefix="/spin", tags=["spin"])


@router.post(
    "",
    response_model=SpinResponse,
    responses={
        status.HTTP_409_CONFLICT: {"model": ErrorResponse},
        status.HTTP_422_UNPROCESSABLE_ENTITY: {"model": ErrorResponse},
    },
)
def create_spin(payload: SpinRequest, db: Session = Depends(get_db_session)) -> SpinResponse:
    try:
        normalized_mobile_number = normalize_mobile_number(payload.mobile_number)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={"detail": str(exc), "error_code": "INVALID_MOBILE_NUMBER"},
        ) from exc

    existing_record = db.scalar(
        select(SpinRecord).where(SpinRecord.normalized_mobile_number == normalized_mobile_number)
    )
    if existing_record is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"detail": "Spin already used.", "error_code": "SPIN_ALREADY_USED"},
        )

    reward = draw_reward()
    record = SpinRecord(
        name=payload.name.strip(),
        original_mobile_number=payload.mobile_number.strip(),
        normalized_mobile_number=normalized_mobile_number,
        reward_key=str(reward["key"]),
        reward_label=str(reward["label"]),
    )

    db.add(record)

    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"detail": "Spin already used.", "error_code": "SPIN_ALREADY_USED"},
        ) from exc

    return SpinResponse(
        reward_key=record.reward_key,
        reward_label=record.reward_label,
        segments=get_public_segments(),
    )