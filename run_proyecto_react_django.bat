@echo off
echo ===================================
echo Iniciando Sistema de Gestion...
echo ===================================

REM --- ACTIVAR ENTORNO DJANGO ---
cd backend_django
call venv\Scripts\activate

REM --- IR A project_django
cd project_django

REM --- INICIAR BACKEND ---
start "Backend Django" cmd /k "python manage.py runserver"

REM --- INICIAR FRONTEND ---
cd ..\..\frontend_react
start "Frontend React" cmd /k "npm run dev"

echo  Servidores en ejecucion:
echo    - Backend: http://127.0.0.1:8000
echo    - Frontend: http://localhost:5173
pause

