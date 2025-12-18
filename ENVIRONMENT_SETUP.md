# Environment Configuration for RAG Chatbot Frontend

## Problem
The frontend was crashing with "process is not defined" error because it was using Node.js-specific globals in the browser environment.

## Solution
The issue has been fixed by:

1. Removing all `process.env` usage from browser code
2. Adding a static script that defines the API URL in the browser window object
3. Configuring Docusaurus to include the environment script in all pages
4. Updating the frontend to use the window object approach

## How It Works

1. The `env-config.js` file in the `static` directory is automatically included in all pages
2. The script checks for environment variables in the window object and sets `window.BACKEND_API_URL`
3. The ChatbotWidget component now accesses `window.BACKEND_API_URL` instead of `process.env`

## Environment Setup

### For Development:
1. Make sure your backend server is running on http://localhost:8000
2. Start your frontend server with the environment variable:

On Windows (using the provided script):
```
start_frontend_with_env.bat
```

Or manually:
```
set REACT_APP_BACKEND_API_URL=http://localhost:8000/api/v1/query
npm start
```

On macOS/Linux:
```
REACT_APP_BACKEND_API_URL=http://localhost:8000/api/v1/query npm start
```

### For Production Build:
1. Set the environment variable before building:

On Windows:
```
set REACT_APP_BACKEND_API_URL=https://your-production-backend.com/api/v1/query
npm run build
```

On macOS/Linux:
```
REACT_APP_BACKEND_API_URL=https://your-production-backend.com/api/v1/query npm run build
```

## Verification

After configuration:
1. Start your backend server: `cd backend && python run_server.py`
2. Start your frontend server with the environment variable
3. Open the browser console and check for:
   - "Environment config script loaded" message
   - "Final backend API URL" showing the correct URL
   - "Backend API URL" and "Using backend API URL" in the console when sending messages
4. Send a message in the chatbot - it should work without "process is not defined" error

## Troubleshooting

### Common Issues:

1. **"Failed to fetch" errors**:
   - Check that your backend server is running on the expected URL
   - Verify that both frontend and backend are running simultaneously
   - Check browser console for CORS errors (should be handled by backend CORS settings)

2. **Environment variable not set**:
   - Ensure you're setting the environment variable before running `npm start`
   - Check that `window.BACKEND_API_URL` is properly defined in the browser console

3. **CORS issues**:
   - The backend should have CORS configured to allow all origins
   - Check that your API endpoints are accessible via browser

4. **API endpoint not found**:
   - Verify the backend server is running and accessible at the configured URL
   - Test the health endpoint: http://localhost:8000/api/v1/health

If issues persist, check the browser console for detailed error messages which will help identify the specific problem.