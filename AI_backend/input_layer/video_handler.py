import ffmpeg
import os
from .audio_handler import transcribe_audio

def transcribe_video(video_path: str) -> str:
    audio_path = "temp_audio.wav"

    ffmpeg.input(video_path).output(
        audio_path, ac=1, ar="16000"
    ).overwrite_output().run()

    text = transcribe_audio(audio_path)
    os.remove(audio_path)

    return text
# Example usage:
#   transcript = transcribe_video("path_to_video.mp4")
#   print(transcript)
