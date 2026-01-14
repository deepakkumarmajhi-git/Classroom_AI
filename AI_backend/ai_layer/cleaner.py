
import re

def clean_text(text: str) -> str:
    if not text:
        return ""

    # Remove extra whitespace
    text = re.sub(r"\s+", " ", text)

    # Remove non-printable characters
    text = re.sub(r"[^\x00-\x7F]+", " ", text)

    # Remove multiple newlines
    text = re.sub(r"\n+", "\n", text)

    return text.strip()
