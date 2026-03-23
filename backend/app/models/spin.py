from datetime import datetime

from sqlalchemy import DateTime, String, UniqueConstraint, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class SpinRecord(Base):
    __tablename__ = "spin_records"
    __table_args__ = (UniqueConstraint("normalized_mobile_number", name="uq_spin_mobile_number"),)

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    original_mobile_number: Mapped[str] = mapped_column(String(32), nullable=False)
    normalized_mobile_number: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    reward_key: Mapped[str] = mapped_column(String(64), nullable=False)
    reward_label: Mapped[str] = mapped_column(String(128), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
