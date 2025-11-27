# Quick Start Guide - Pets24x7

## Starting the Application

### Prerequisites
- MySQL server running
- Node.js installed
- Both backend and frontend dependencies installed

### Start Servers (Required: 2 Terminals)

#### Terminal 1: Backend API Server
```powershell
cd c:\Users\Pruthviraj\Projects\fullstack\Pets24x7_November\backend
npm start
```

**Expected Output:**
```
Database Connected Successfully
Server is running on http://localhost:3000
Health check available at http://localhost:3000/health
```

#### Terminal 2: Frontend Development Server
```powershell
cd c:\Users\Pruthviraj\Projects\fullstack\Pets24x7_November
npm run dev
```

**Expected Output:**
```
VITE v4.5.9  ready in 397 ms
➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## Quick Health Checks

### 1. Check Servers Are Running
```powershell
# Check backend (should show port 3000 LISTENING)
netstat -ano | findstr :3000

# Check frontend (should show connection to 5173)
netstat -ano | findstr :5173
```

### 2. Test Backend API
```powershell
# Simple health check
curl http://localhost:3000/health

# Test an endpoint
curl http://localhost:3000/api/city/get-city
```

### 3. Open Application
Navigate to: **http://localhost:5173**

---

## Stopping Servers

### Graceful Shutdown
In each terminal window, press: **Ctrl + C**

### Force Kill (if needed)
```powershell
# Find the process ID (PID)
netstat -ano | findstr :3000

# Kill the process (replace <PID> with actual number)
taskkill /PID <PID> /F
```

---

## Troubleshooting

### Port Already in Use
```powershell
# Find and kill the process using the port
$port = 3000  # or 5173 for frontend
$conn = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
if ($conn) {
    $pid = $conn.OwningProcess
    taskkill /PID $pid /F
}
```

### Database Connection Failed
1. Check if MySQL is running:
   ```powershell
   Get-Service -Name MySQL*
   ```

2. Start MySQL if stopped:
   ```powershell
   Start-Service -Name MySQL80
   ```

3. Verify database credentials in `backend/.env`

### CORS Errors Appearing Again
1. Check both servers are running
2. Verify backend shows request logs
3. Clear browser cache (Ctrl + Shift + R)
4. Check `backend/server.js` CORS configuration

---

## Important URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:5173 | Main application |
| Backend API | http://localhost:3000 | REST API |
| Health Check | http://localhost:3000/health | Server status |
| API Docs | http://localhost:3000/api-docs | Swagger documentation |

---

## Development Workflow

1. **Start MySQL** (if not auto-start)
2. **Open Terminal 1** → Start backend
3. **Open Terminal 2** → Start frontend
4. **Open Browser** → Navigate to http://localhost:5173
5. **Develop & Test**
6. **Stop Servers** → Ctrl + C in both terminals when done

---

## Log Monitoring

### Backend Logs
Watch the terminal where backend is running. You should see:
- Database connection status
- Request logs: `[timestamp] METHOD /path - Origin: http://localhost:5173`
- Any errors (will be caught and logged, server continues running)

### Frontend Logs
- Vite build/reload messages
- Hot module replacement (HMR) updates

### Browser Console (F12)
- API response data
- React component warnings
- Network requests (Network tab)

---

## Common Commands

### Install Dependencies
```powershell
# Backend
cd backend
npm install

# Frontend (from root)
cd ..
npm install
```

### Development Mode (Auto-restart on changes)
```powershell
# Backend (uses nodemon)
cd backend
npm run dev
```

### Database Import
```powershell
# From root directory
.\import_database.bat
```

---

## Quick Reference

### Backend Stack
- **Framework**: Express.js
- **Database**: MySQL (via mysql2 pool)
- **Port**: 3000
- **Main File**: `backend/server.js`

### Frontend Stack
- **Framework**: React + Vite
- **Port**: 5173
- **Main File**: `src/main.jsx`
- **API Config**: `src/utils/apiProvider.js`

### Environment Files
- **Backend**: `backend/.env` (contains DB credentials, API keys)
- **Frontend**: Uses Vite's built-in env handling

---

## Tips for Success

1. **Always keep both terminals open** while developing
2. **Watch the backend logs** to see incoming requests
3. **Use the browser console** to debug frontend issues
4. **Test health endpoint** before debugging API issues
5. **Clear browser cache** if you see stale data
6. **Check MySQL is running** if you get database errors

---

**Happy Coding! 🎉**

For detailed troubleshooting, see: `CORS_FIX_GUIDE.md`
For resolution summary, see: `CORS_RESOLUTION_SUMMARY.md`
