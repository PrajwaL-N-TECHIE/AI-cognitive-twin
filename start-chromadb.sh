#!/bin/bash
# ChromaDB Local Setup Script for AI Cognitive Twin
# Run this script to start a ChromaDB server locally

echo "🧠 AI Cognitive Twin — ChromaDB Neural Memory Server"
echo "======================================================"

# Check if Docker is available
if command -v docker &> /dev/null; then
    echo "✅ Docker found. Starting ChromaDB via Docker..."
    docker run -p 8000:8000 chromadb/chroma
else
    echo "⚠️  Docker not found. Trying pip install..."
    pip install chromadb
    # Start ChromaDB server
    chroma run --host localhost --port 8000 --path ./chroma_data
fi
