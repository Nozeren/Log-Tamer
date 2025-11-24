def matches_any(text: str, patterns) -> bool:
    if isinstance(patterns, str):
        return patterns in text
    if isinstance(patterns, list):
        return any(p in text for p in patterns)
    return False
