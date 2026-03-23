from pydantic import BaseModel, Field


class SpinRequest(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    mobile_number: str = Field(min_length=6, max_length=32)


class WheelSegment(BaseModel):
    key: str
    label: str
    color: str


class SpinResponse(BaseModel):
    reward_key: str
    reward_label: str
    segments: list[WheelSegment]


class ErrorResponse(BaseModel):
    detail: str
    error_code: str
