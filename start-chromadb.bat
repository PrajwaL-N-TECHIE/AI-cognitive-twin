@echo off
echo 🧠 AI Cognitive Twin — ChromaDB Neural Memory Server
echo ======================================================

WHERE docker >nul 2>nul
IF %ERRORLEVEL% NEQ 0 (
    echo Docker not found. Trying pip...
    pip install chromadb
    chroma run --host localhost --port 8000 --path .\chroma_data
) ELSE (
    echo Docker found. Starting ChromaDB...
    docker run -p 8000:8000 chromadb/chroma
)
