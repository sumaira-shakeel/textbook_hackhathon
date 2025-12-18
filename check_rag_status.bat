@echo off
echo Running RAG System Status Check...
echo.

cd /d %~dp0
set PYTHONPATH=%~dp0

echo 1. Checking if backend is running on localhost:8000...
curl -s -o nul -w "HTTP Status: %{http_code}\n" http://localhost:8000/api/v1/health
if %errorlevel% neq 0 (
  echo Backend is not running. Please start it with: cd backend && python run_server.py
  pause
  exit /b 1
)

echo.
echo 2. Checking RAG-specific health...
curl -s -X GET http://localhost:8000/api/v1/health/rag | python -m json.tool
echo.

echo 3. Counting vectors in Qdrant collection...
python -c "
from src.rag_chatbot.core.qdrant_client import QdrantClient
import asyncio

async def check():
    client = QdrantClient()
    info = client.client.get_collection(client.collection_name)
    print(f'Vector count: {info.points_count}')
    return info.points_count

count = asyncio.run(check())
if count == 0:
    print('WARNING: Vector count is 0. You need to run the ingestion script.')
else:
    print(f'SUCCESS: Found {count} vectors in the collection.')
"
echo.

echo 4. Instructions:
echo    - If vector count is 0, run: backend\ingest_book.bat
echo    - After ingestion, restart the backend server
echo    - Then test the chatbot again
echo.

pause