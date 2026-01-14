from sentence_transformers import SentenceTransformer
import faiss
import numpy as np
import os
import pickle

MODEL_NAME = "all-MiniLM-L6-v2"
VECTOR_DIM = 384
INDEX_PATH = "vector_store/faiss.index"
META_PATH = "vector_store/meta.pkl"

os.makedirs("vector_store", exist_ok=True)

model = SentenceTransformer(MODEL_NAME)

# ---------- Load or Create Index ----------
if os.path.exists(INDEX_PATH):
    index = faiss.read_index(INDEX_PATH)
    with open(META_PATH, "rb") as f:
        metadata = pickle.load(f)
else:
    index = faiss.IndexFlatL2(VECTOR_DIM)
    metadata = []


# ---------- Store Embedding ----------
def store_embedding(text: str, meta: dict):
    embedding = model.encode([text])
    index.add(np.array(embedding).astype("float32"))
    metadata.append(meta)

    faiss.write_index(index, INDEX_PATH)
    with open(META_PATH, "wb") as f:
        pickle.dump(metadata, f)


# ---------- Search ----------
def search_similar(query: str, k=5):
    query_embedding = model.encode([query])
    D, I = index.search(np.array(query_embedding).astype("float32"), k)

    results = []
    for idx in I[0]:
        if idx < len(metadata):
            results.append(metadata[idx])

    return results
