@echo off
echo Testing backend connection...
curl -X GET http://localhost:8000/api/v1/health
echo.
echo If you see a JSON response above, your backend is running correctly.
echo If you see an error, please start your backend server (cd backend && python run_server.py)