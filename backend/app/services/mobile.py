import re


def normalize_mobile_number(raw_mobile_number: str) -> str:
    digits_only = re.sub(r"\D", "", raw_mobile_number)

    if not digits_only:
        raise ValueError("Mobile number is required.")

    if digits_only.startswith("880") and len(digits_only) == 13:
        return digits_only

    if digits_only.startswith("0") and len(digits_only) == 11:
        return f"88{digits_only}"

    if digits_only.startswith("1") and len(digits_only) == 10:
        return f"880{digits_only}"

    if len(digits_only) < 10:
        raise ValueError("Mobile number format is invalid.")

    return digits_only
