import random

from app.core.reward_config import REWARD_SEGMENTS


def get_active_segments() -> list[dict[str, str | int | bool]]:
    active_segments = [segment for segment in REWARD_SEGMENTS if segment.get("active")]
    if not active_segments:
        raise ValueError("No active rewards configured.")

    invalid_segment = next(
        (
            segment
            for segment in active_segments
            if not isinstance(segment.get("weight"), int) or int(segment["weight"]) <= 0
        ),
        None,
    )
    if invalid_segment is not None:
        raise ValueError("Reward weights must be positive integers.")

    return active_segments


def draw_reward() -> dict[str, str | int | bool]:
    active_segments = get_active_segments()
    weights = [int(segment["weight"]) for segment in active_segments]
    return random.choices(active_segments, weights=weights, k=1)[0]


def get_public_segments() -> list[dict[str, str]]:
    return [
        {
            "key": str(segment["key"]),
            "label": str(segment["label"]),
            "color": str(segment["color"]),
        }
        for segment in get_active_segments()
    ]
