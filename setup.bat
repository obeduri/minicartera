@echo off
echo.
echo 🚀 Setting up Mini API de Inversiones...
echo.

REM Install base dependencies
echo 📦 Installing base dependencies...
call pnpm install

REM Install JWT dependencies
echo 🔐 Installing JWT dependencies...
call pnpm add jsonwebtoken bcryptjs

REM Install TypeScript types
echo 📝 Installing TypeScript types...
call pnpm add -D @types/jsonwebtoken @types/bcryptjs

echo.
echo ✅ Setup complete!
echo.
echo To start the development server, run:
echo   pnpm dev
echo.
echo Then test the API:
echo   curl -X POST http://localhost:3000/api/login ^
echo     -H "Content-Type: application/json" ^
echo     -d "{\"username\":\"admin\",\"password\":\"1234\"}"
echo.
echo 📚 Documentation:
echo   - README.md - Quick start guide
echo   - API_README.md - Complete API documentation
echo   - TESTING_GUIDE.md - Testing guide
echo   - postman_collection.json - Postman collection
echo.
pause
