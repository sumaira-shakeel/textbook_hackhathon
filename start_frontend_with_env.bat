@echo off
REM Set environment variable for backend API URL before starting Docusaurus
set REACT_APP_BACKEND_API_URL=http://localhost:8000/api/v1/query
echo Starting Docusaurus with backend API URL: %REACT_APP_BACKEND_API_URL%
npm start