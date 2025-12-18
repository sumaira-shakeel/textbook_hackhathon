# Testing and Verification Instructions for RAG Chatbot

## Prerequisites
- Ensure your backend server is running on http://localhost:8000
- Ensure book content has been ingested using the ingestion script
- Ensure your frontend is running and can connect to the backend

## Step 1: Verify RAG System Health

Run the diagnostic tool to check all components:

```bash
# On Windows:
backend\test_rag.bat

# Or directly:
cd backend
python test_rag.py
```

The diagnostic tool will:
- Check if Qdrant collection exists and has vectors
- Verify Neon Postgres connection
- Confirm LLM API key availability
- Test query functionality

## Step 2: Manual Health Check

Visit the health endpoint in your browser:
```
http://localhost:8000/api/v1/health/rag
```

Expected response should show:
- Status: "healthy" or "degraded" (if vector count is 0, it'll show degraded)
- Qdrant: "connected" with non-zero vector count
- Neon: "connected"
- LLM: "connected" (if API key is set) or "warning" (if using fallback)

## Step 3: Load Book Content

If you haven't already, load your book content:

```bash
# On Windows:
backend\ingest_book.bat

# Or directly:
cd backend
python ingest_book.py --book-dir ../docs
```

## Step 4: Test the Chatbot

1. Open the Docusaurus frontend in your browser (usually http://localhost:3000)
2. Click the chatbot icon in the bottom-right corner
3. Ask a question about your book content, for example:
   - "What is robotics?"
   - "Explain the history of robotics"
   - "What are the types of robots?"

## Step 5: Expected Behavior

### When working correctly:
- Responses should be based on your book content
- Citations should appear with links to relevant sections
- Response time should be under 10 seconds
- No "Sorry, I encountered an error" messages

### Common issues and solutions:

#### Issue: "I don't have enough information from the textbook to answer this question"
- This means the content wasn't properly ingested
- Re-run the ingestion script
- Verify your book content is in the correct directory (default: `docs/`)

#### Issue: "This is a mock response" or fallback responses
- OpenAI/Cohere API key is not set in backend/.env
- Add your API key to the .env file

#### Issue: "Sorry, I encountered an error" with specific details
- Check backend logs for detailed error information
- Common issues: Qdrant connection, LLM API access, Neon connection

## Step 6: Debugging Tips

1. Check backend logs for detailed error messages
2. Verify the Qdrant collection exists and has vectors:
   - Use the health endpoint to confirm vector count
3. Ensure API keys are properly set in backend/.env
4. Confirm book content is in the correct directory
5. Test the API endpoints directly with tools like Postman or curl

## Step 7: API Endpoint Testing

You can test the query endpoint directly:

```bash
curl -X POST http://localhost:8000/api/v1/query \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is robotics?",
    "context_mode": "full_book",
    "selected_text": null
  }'
```

## Troubleshooting

### If queries still return errors:

1. Run the diagnostic tool to identify the specific issue
2. Verify that ingestion completed successfully:
   - Check that the Qdrant collection has vectors (>0 count)
   - Verify the Neon database has entries
3. Confirm your API keys are valid and properly formatted
4. Ensure no typos in your .env file

### If responses are still generic:

- Make sure the ingestion script processed your actual book content
- Verify the book content directory is correct
- Ensure the content has enough text to create meaningful embeddings