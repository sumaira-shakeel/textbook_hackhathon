# ROBOTIC_BOOK RAG Chatbot - Deployment Instructions

This document provides complete instructions to deploy the RAG chatbot integrated with your Docusaurus book frontend.

## Prerequisites

- Node.js (v16 or higher)
- Python (v3.9 or higher)
- pip (Python package manager)
- Git

## Setup Instructions

### 1. Clone and Setup the Repository

```bash
git clone <your-repo-url>
cd robotic_book
```

### 2. Install Frontend Dependencies

```bash
cd robotic_book
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

### 4. Configure Environment Variables

#### Backend Configuration
Create `/backend/.env` with the following content:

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

#### Frontend Configuration
Create `/.env` in the root directory with:

```env
REACT_APP_BACKEND_API_URL=http://localhost:8000/api/v1/query
```

## Running the Application Locally

### Method 1: Using Provided Scripts

1. **Start the Backend:**
   - On Windows: Double-click `backend\start_backend.bat`
   - Or run in terminal: `cd backend && python run_server.py`

2. **Start the Frontend:**
   - On Windows: Double-click `start_frontend.bat`
   - Or run in terminal: `npm start`

### Method 2: Manual Setup

1. **Start the Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # On Windows
source venv/bin/activate  # On macOS/Linux
python run_server.py
```

2. **Start the Frontend:**
```bash
npm start
```

## Production Deployment

### Backend Deployment

The backend can be deployed to services like:

1. **Railway**
2. **Render**
3. **Heroku**
4. **AWS EC2/Beanstalk**
5. **Google Cloud Run**

#### Example: Deploy to Railway

1. Install Railway CLI or connect via GitHub
2. Set environment variables in Railway dashboard
3. Deploy with the provided `Dockerfile`

#### Example: Deploy to Render

1. Create a new Web Service
2. Connect your GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn src.rag_chatbot.main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables

### Frontend Deployment

The Docusaurus frontend can be deployed to:

1. **GitHub Pages**
2. **Vercel**
3. **Netlify**
4. **AWS S3 + CloudFront**

#### Example: Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `build`
4. The API URL will need to be updated to point to your deployed backend

#### Example: Deploy to GitHub Pages

1. Update `docusaurus.config.js` with correct `baseUrl` and `url`
2. Run: `npm run build`
3. Run: `npm run deploy`

## Architecture Overview

```
┌─────────────────┐    HTTP    ┌─────────────────┐
│   Frontend      │ ─────────▶ │    Backend      │
│ (Docusaurus)    │            │  (FastAPI)      │
│                 │            │                 │
│ ┌─────────────┐ │            │ ┌─────────────┐ │
│ │ChatbotWidget│ │            │ │  RAGService │ │
│ └─────────────┘ │            │ │             │ │
│                 │            │ │ ┌─────────┐ │ │
│                 │            │ │ │ Qdrant  │ │ │
│                 │            │ │ │Client   │ │ │
│                 │            │ │ └─────────┘ │ │
│                 │            │ │ ┌─────────┐ │ │
│                 │            │ │ │ Neon    │ │ │
│                 │            │ │ │Client   │ │ │
│                 │            │ │ └─────────┘ │ │
│                 │            │ └─────────────┘ │
└─────────────────┘            └─────────────────┘
```

## Integration Details

### Frontend Integration

1. The `ChatbotWidget` component is integrated into the Docusaurus layout via `src/theme/Layout/index.js`
2. The widget appears as a floating button at the bottom-right of every page
3. Text selection functionality captures selected text and sends it as context
4. The widget communicates with the backend via the `/api/v1/query` endpoint

### Backend API Endpoints

- `POST /api/v1/query` - Process user queries with RAG
- `GET /api/v1/health` - Health check endpoint

## Troubleshooting

### Common Issues

1. **API Connection Issues:**
   - Check that backend is running on port 8000
   - Verify `REACT_APP_BACKEND_API_URL` is correctly set

2. **Qdrant Connection Issues:**
   - Verify QDRANT_URL and QDRANT_API_KEY in backend .env
   - Check that the collection name is correct

3. **Neon Postgres Issues:**
   - Verify DATABASE_URL in backend .env
   - Ensure your Neon connection pool settings are appropriate

4. **LLM Provider Issues:**
   - Confirm API keys are correctly set
   - Check provider configuration (openai or cohere)

### Testing the Integration

1. Ensure both frontend and backend are running
2. Open the book website in your browser
3. Look for the chatbot icon in the bottom-right corner
4. Click it to open the chat widget
5. Try asking a question about the book content
6. Verify the response and citations appear correctly

## Security Considerations

- Store API keys securely and never commit them to version control
- Use environment variables for all sensitive configuration
- Implement proper authentication for production deployments
- Consider rate limiting for API endpoints

## Performance Considerations

- The RAG service uses vector embeddings for semantic search
- Response times depend on LLM provider performance
- Optimize chunk size and retrieval settings as needed
- Monitor and tune the Neon Postgres connection pool

## Support and Maintenance

For issues with the RAG chatbot integration, check:

1. Backend logs for error messages
2. Qdrant and Neon connection status
3. LLM provider API connectivity and quotas
4. Frontend console for client-side errors