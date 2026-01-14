import whisper
import os

# Load model once (VERY IMPORTANT for performance)
model = whisper.load_model("base")  
# options: tiny | base | small | medium | large

def transcribe_audio(audio_path: str) -> str:
    """
    Converts speech audio into text using Whisper.
    Supports wav, mp3, webm, mp4, m4a, etc.
    """

    if os.path.getsize(audio_path) == 0:
        raise ValueError("Empty audio file")

    if not os.path.exists(audio_path):
        raise FileNotFoundError(f"Audio file not found: {audio_path}")

    result = model.transcribe(
        audio_path,
        language="en",      # optional (remove for auto-detect)
        fp16=False          # REQUIRED on CPU / Windows
    )

    return result["text"]
