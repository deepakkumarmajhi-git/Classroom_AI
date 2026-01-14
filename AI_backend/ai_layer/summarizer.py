import os
from openai import OpenAI


def generate_summary(text: str) -> str:
    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        raise RuntimeError("OPENAI_API_KEY not found in environment variables")

    client = OpenAI(api_key=api_key)

    response = client.chat.completions.create(
        model="gpt-4o-mini",   # best balance of cost + quality
        messages=[
            {
                "role": "system",
                "content": "You are an expert educational summarizer."
            },
            {
                "role": "user",
                "content": f"Summarize the following transcript clearly:\n\n{text}"
            }
        ],
        temperature=0.3
    )

    return response.choices[0].message.content.strip()
