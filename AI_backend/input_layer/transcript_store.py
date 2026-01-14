transcripts = []

def save_transcript(text: str):
    transcripts.append(text)

def get_all_transcripts():
    return transcripts
def clear_transcripts():
    transcripts.clear()