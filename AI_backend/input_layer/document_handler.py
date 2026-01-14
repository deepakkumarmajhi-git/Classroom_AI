import pdfplumber
import docx
from pptx import Presentation
from io import BytesIO


def extract_docx_text(file):
    doc = docx.Document(BytesIO(file.file.read()))
    return "\n".join([p.text for p in doc.paragraphs if p.text.strip()])


def extract_pdf_text(file):
    text = ""
    with pdfplumber.open(BytesIO(file.file.read())) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text


def extract_ppt_text(file):
    prs = Presentation(BytesIO(file.file.read()))
    text = ""

    for slide in prs.slides:
        for shape in slide.shapes:
            if hasattr(shape, "text"):
                text += shape.text + "\n"

    return text

async def extract_txt_text(file):
    return (await file.read()).decode("utf-8", errors="ignore")
