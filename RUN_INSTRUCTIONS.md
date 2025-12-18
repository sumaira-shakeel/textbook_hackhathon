# Instructions for Running RAG Chatbot with Book Content

## Prerequisites
- Python 3.9+ with pip
- Node.js for the frontend
- API keys for OpenAI/Cohere (for full functionality)

## Setup

1. Install Python dependencies:
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
pip install -r requirements.txt
```

2. Configure environment variables in `backend/.env`:
```env
# Qdrant Configuration
QDRANT_URL=<your-qdrant-cloud-url>
QDRANT_API_KEY=<your-qdrant-api-key>
QDRANT_COLLECTION_NAME=textbook_content

# Neon Postgres Configuration
DATABASE_URL=<your-neon-postgres-url>

# OpenAI/Cohere Configuration
LLM_PROVIDER=openai  # "openai" or "cohere"
OPENAI_API_KEY=<your-openai-api-key>  # Add your OpenAI API key here
COHERE_API_KEY=<your-cohere-api-key>  # Add your Cohere API key here
OPENAI_MODEL_NAME=gpt-3.5-turbo
COHERE_MODEL_NAME=command-r-plus

# Application Configuration
DEBUG=true
```

3. For the frontend, add to the root `.env`:
```env
REACT_APP_BACKEND_API_URL=http://localhost:8000/api/v1/query
```

## Loading Book Content

Before starting the chatbot, you need to load your book content into the vector database:

### Option 1: Using the ingestion script (recommended)
Run the ingestion script to load book content from the docs directory:
```bash
# On Windows:
backend\ingest_book.bat

# Or directly from backend:
cd backend
python ingest_book.py --book-dir ../docs
```

### Option 2: Run manually
```bash
cd backend
python -c "from src.rag_chatbot.ingestor.book_ingestor import BookIngestor; import asyncio; ingestor = BookIngestor(); asyncio.run(ingestor.ingest_book_content('../docs'))"
```

## Start the Services

1. Start the backend:
```bash
# On Windows:
backend\start_backend.bat

# Or directly:
cd backend
python run_server.py
```

The backend will automatically create the Qdrant collection if it doesn't exist.

2. Start the frontend:
```bash
# In a separate terminal:
npm start
```

## Troubleshooting

### Qdrant Collection Issues
- If the collection creation fails, ensure your Qdrant API key has proper permissions
- Check that the Qdrant URL is correct and accessible

### Empty Results
- If queries return "not enough information", make sure ingestion completed successfully
- Check that your book content is in the correct directory (default: `docs/`)

### API Key Issues
- If using fallback responses, add valid API keys to `.env`
- The system will work with fallback responses but results will be limited

## Verification

After ingestion and starting the services:
1. Access the Docusaurus book frontend
2. Click the chatbot icon in the bottom-right corner
3. Ask a question about the book content
4. The response should be based on your book content with citations

The system is now ready to answer questions based strictly on your book content with proper citations.