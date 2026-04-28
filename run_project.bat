@echo off
echo Starting School Management System...

echo Starting Backend API...
start cmd /k "cd backend && .\venv\Scripts\activate && uvicorn main:app --reload --port 8001"

echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both servers are starting up in separate windows!
