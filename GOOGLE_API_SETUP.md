# Google Gemini API Setup Guide

## Issues Fixed

1. ✅ **API Key Validation**: Server now properly validates that the API key exists before starting
2. ✅ **Model Name**: Changed to `gemini-pro` which is the most stable and widely available model
3. ✅ **Error Handling**: Improved error messages to help diagnose API key and model issues
4. ✅ **Environment Variables**: Server correctly reads `VITE_GEMINI_API_KEY` or `GEMINI_API_KEY` from `.env` file

## Current Setup

- **API Key Location**: `.env` file in the root directory
- **Required Variable**: `VITE_GEMINI_API_KEY` or `GEMINI_API_KEY`
- **Model Used**: `gemini-pro`
- **Server Port**: 3000 (default)

## Steps to Fix Google API Key Issues

### 1. Verify Your API Key in `.env` File

Make sure your `.env` file (in the root directory) contains:
```
VITE_GEMINI_API_KEY=your-actual-api-key-here
```

**Important**: 
- Replace `your-actual-api-key-here` with your real Google Gemini API key
- The key should start with `AIzaSy...`
- No quotes needed around the key value
- No spaces around the `=` sign

### 2. Get a Google Gemini API Key (if you don't have one)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key
5. Add it to your `.env` file

### 3. Verify Package Installation

Make sure the Google Generative AI package is installed:
```bash
cd server
npm install @google/generative-ai
```

### 4. Test the Server

Start the server:
```bash
cd server
npm start
```

You should see:
- ✅ API Key loaded successfully
- ✅ Key starts with: AIzaS... (Length: XX)
- 🚀 Server running on http://localhost:3000
- ✅ Google Gemini API configured and ready

### 5. Common Issues and Solutions

#### Issue: "API key is not set"
**Solution**: Check your `.env` file exists and contains `VITE_GEMINI_API_KEY=your-key`

#### Issue: "Invalid or missing API Key"
**Solution**: 
- Verify the key is correct (no extra spaces, quotes, or typos)
- Make sure the key is active in Google AI Studio
- Check if you have API quota/billing enabled

#### Issue: "Model not found"
**Solution**: The server now uses `gemini-pro` which should work. If you still get this error, check:
- Your API key has access to Gemini models
- Your Google Cloud project has the Generative AI API enabled

#### Issue: "404 Not Found" or "models/gemini-1.5-flash is not found"
**Solution**: This was fixed by switching to `gemini-pro` model. The server now uses the stable model name.

### 6. Common Server Errors

#### Error: "EADDRINUSE: address already in use :::3000"
**Solution**: Port 3000 is already in use by another process. Fix it by:

**Option 1: Kill the process using port 3000**
```powershell
# Find the process
netstat -ano | findstr :3000

# Kill it (replace PID with the actual process ID)
taskkill /PID <PID> /F
```

**Option 2: Use a different port**
Edit `server/server.js` and change:
```javascript
const port = process.env.PORT || 3001; // Use 3001 instead
```

**Option 3: Use PowerShell to find and kill automatically**
```powershell
$port = 3000
$process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
if ($process) {
    Stop-Process -Id $process.OwningProcess -Force
    Write-Output "Killed process on port $port"
}
```

### 7. Testing the API

You can test the API endpoint with:
```bash
curl -X POST http://localhost:3000/api/ai-feedback \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Hello, how are you?","context":""}'
```

Or use PowerShell:
```powershell
Invoke-WebRequest -Uri http://localhost:3000/api/ai-feedback -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"prompt":"test","context":""}'
```

## Server Configuration

The server is configured to:
- Load environment variables from `../.env` (root directory)
- Use CORS for cross-origin requests
- Handle JSON request/response
- Provide detailed error messages for debugging
- Exit gracefully if API key is missing

## Next Steps

1. ✅ API key is configured in `.env`
2. ✅ Server code is fixed and ready
3. ✅ Model name is set to `gemini-pro`
4. 🚀 Start the server and test!
