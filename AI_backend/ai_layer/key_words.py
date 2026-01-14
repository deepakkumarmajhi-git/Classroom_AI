# ai_layer/keywords.py
from sklearn.feature_extraction.text import TfidfVectorizer

def extract_keywords(text: str, top_k: int = 10):
    if not text.strip():
        return []

    vectorizer = TfidfVectorizer(
        stop_words="english",
        ngram_range=(1, 2),
        max_features=5000
    )

    tfidf_matrix = vectorizer.fit_transform([text])
    scores = tfidf_matrix.toarray()[0]
    feature_names = vectorizer.get_feature_names_out()

    scored_keywords = list(zip(feature_names, scores))
    scored_keywords.sort(key=lambda x: x[1], reverse=True)

    keywords = [word for word, score in scored_keywords[:top_k]]
    return keywords
