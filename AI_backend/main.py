from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import os
import uuid
from ai_layer.embeddings import search_similar

from dotenv import load_dotenv
load_dotenv()



# ---------- DATABASE ----------
from database import save_transcript_to_db, transcripts_collection

# ---------- INPUT LAYER ----------
from input_layer.audio_handler import transcribe_audio
from input_layer.video_handler import transcribe_video
from input_layer.transcript_cleaner import clean_transcript

from input_layer.document_handler import (
    extract_pdf_text,
    extract_docx_text,
    extract_ppt_text,
    extract_txt_text,
)

from input_layer.transcript_store import get_all_transcripts

# ---------- AI LAYER ----------
from ai_layer.cleaner import clean_text
from ai_layer.key_words import extract_keywords
from fastapi import FastAPI
from pydantic import BaseModel
from ai_layer.summarizer import generate_summary


class SummarizeRequest(BaseModel):
    transcript: str



# ===================== APP SETUP =====================
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/search")
async def semantic_search(query: str = Form(...)):
    results = search_similar(query)
    return {"results": results}

# ===================== AUDIO =====================
@app.post("/transcribe/audio")
async def transcribe_audio_endpoint(file: UploadFile = File(...)):
    filename = f"{uuid.uuid4()}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = transcribe_audio(file_path)
    cleaned = clean_text(text)

    summary = generate_summary(cleaned)
    keywords = extract_keywords(cleaned)

    save_transcript_to_db({
        "filename": filename,
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords,
        "source": "audio",
        "file_type": "audio"
    })

    return {
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords
    }


# ===================== VIDEO =====================
@app.post("/transcribe/video")
async def transcribe_video_endpoint(file: UploadFile = File(...)):
    filename = f"{uuid.uuid4()}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = transcribe_video(file_path)
    cleaned = clean_text(text)

    summary = generate_summary(cleaned)
    keywords = extract_keywords(cleaned)

    save_transcript_to_db({
        "filename": filename,
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords,
        "source": "video",
        "file_type": "video"
    })

    return {
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords
    }


# ===================== TEXT =====================
@app.post("/transcribe/text")
async def text_input(text: str = Form(...)):
    cleaned = clean_text(text)

    summary = generate_summary(cleaned)
    keywords = extract_keywords(cleaned)

    save_transcript_to_db({
        "filename": "text-input",
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords,
        "source": "text",
        "file_type": "text"
    })

    return {
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords
    }


# ===================== DOCUMENT =====================
@app.post("/transcribe/document")
async def transcribe_document(file: UploadFile = File(...)):
    filename = file.filename.lower()

    if filename.endswith(".pdf"):
        text = extract_pdf_text(file)

    elif filename.endswith((".doc", ".docx")):
        text = extract_docx_text(file)

    elif filename.endswith(".txt"):
        text = await extract_txt_text(file)

    elif filename.endswith((".ppt", ".pptx")):
        text = extract_ppt_text(file)

    elif filename.endswith((".mp3", ".wav", ".m4a", ".webm", ".mp4")):
        temp_path = os.path.join(UPLOAD_DIR, f"{uuid.uuid4()}_{file.filename}")
        with open(temp_path, "wb") as f:
            f.write(await file.read())
        text = transcribe_audio(temp_path)

    else:
        return {"error": "Unsupported file format"}

    cleaned = clean_text(text)
    summary = generate_summary(cleaned)
    keywords = extract_keywords(cleaned)

    save_transcript_to_db({
        "filename": file.filename,
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords,
        "source": "document",
        "file_type": file.filename.split(".")[-1]
    })

    return {
        "transcript": cleaned,
        "summary": summary,
        "keywords": keywords
    }

@app.post("/summarize")
async def summarize_endpoint(payload: SummarizeRequest):
    summary = generate_summary(payload.transcript)

    return {
        "summary": summary
    }


# ===================== STORED TRANSCRIPTS =====================
@app.get("/transcripts")
def get_transcripts():
    data = []
    for doc in transcripts_collection.find():
        doc["_id"] = str(doc["_id"])
        data.append(doc)
    return data
