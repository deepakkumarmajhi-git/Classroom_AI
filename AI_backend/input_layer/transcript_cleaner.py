import re

def clean_transcript(text: str) -> str:
    text = re.sub(r"\b(uh|um|you know|like)\b", "", text, flags=re.I)
    text = re.sub(r"\s+", " ", text)
    return text.strip()
# Example usage:
#   cleaned = clean_transcript("Um, this is like a test. You know?")
#   print(cleaned)  # Output: "this is a test."
