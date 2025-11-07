# Quick Start Guide

## How to Run This Project

### Step 1: Open PowerShell
Open PowerShell in the project directory: `C:\Users\ariha\Desktop\Projects\ML`

### Step 2: Install Dependencies (if needed)
```powershell
npm install
```

### Step 3: Start the Development Server
```powershell
npm run dev
```

### Step 4: Wait for Server to Start
You should see output like:
```
▲ Next.js 15.3.3
✓ Ready in X seconds
```

### Step 5: Open Your Browser
Go to: **http://localhost:3003**

---

## Important Notes

1. **Keep the terminal open** - The server runs in that window
2. **Don't close the terminal** - Closing it will stop the server
3. **Wait for "Ready"** - The site won't load until you see the "Ready" message
4. **Port 3003** - This project runs on port 3003 (not 3001 or 3002)

## Troubleshooting

### If you see "Connection Refused":
1. Check the terminal - is the server actually running?
2. Look for "Ready" message in the terminal
3. Try `http://localhost:3003` instead of `127.0.0.1:3003`
4. Check if port is free: `netstat -ano | findstr :3003`

### If the server won't start:
1. Clean the build: `npm run clean`
2. Reinstall dependencies: `npm install`
3. Check for errors in the terminal output

### If you see build errors:
1. Make sure all dependencies are installed: `npm install`
2. Check Node.js version (should be 20+): `node --version`
3. Try cleaning: `npm run clean` then `npm run dev`

## Alternative: Production Mode

If you want to run in production mode:

```powershell
npm run build
npm start
```

Then open: **http://localhost:3003**

