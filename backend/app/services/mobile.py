import re


def normalize_mobile_number(raw_mobile_number: str) -> str:
    digits_only = re.sub(r"\D", "", raw_mobile_number)
    bangladesh_mobile_pattern = re.compile(r"^01[3-9]\d{8}$")
    bangladesh_mobile_pattern_intl = re.compile(r"^8801[3-9]\d{8}$")
    bangladesh_mobile_pattern_short_intl = re.compile(r"^1[3-9]\d{8}$")

    if not digits_only:
        raise ValueError("Mobile number is required.")

    if bangladesh_mobile_pattern_intl.fullmatch(digits_only):
        return digits_only

    if bangladesh_mobile_pattern.fullmatch(digits_only):
        return f"88{digits_only}"

    if bangladesh_mobile_pattern_short_intl.fullmatch(digits_only):
        return f"880{digits_only}"

    raise ValueError("Enter a valid Bangladesh mobile number.")
