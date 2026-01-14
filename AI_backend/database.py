from pymongo import MongoClient
from datetime import datetime

MONGO_URL = "mongodb://localhost:27017"

client = MongoClient(MONGO_URL)

db = client["classroom_ai"]

# Collection
transcripts_collection = db["transcripts"]


def save_transcript_to_db(data: dict):
    """
    Expected keys:
    - filename
    - transcript
    - summary
    - keywords
    - source
    - file_type (optional)
    """

    filename = data.get("filename")
    transcript = data.get("transcript")
    summary = data.get("summary")
    keywords = data.get("keywords")
    source = data.get("source")
    file_type = data.get("file_type")

    # Build document
    doc = {
        "filename": filename,
        "transcript": transcript,
        "summary": summary,
        "keywords": keywords,
        "source": source,
        "file_type": file_type,
        "created_at": datetime.utcnow(),
    }

    try:
        result = transcripts_collection.insert_one(doc)
        print(f"Saved transcript to DB (id={result.inserted_id})")
        return str(result.inserted_id)
    except Exception as e:
        print("Failed to save transcript to DB:", e)
        return None

