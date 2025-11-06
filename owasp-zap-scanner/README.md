# OWASP ZAP Scanner Dashboard (Local)

This project provides a simple web UI (frontend) that interacts with a local OWASP ZAP daemon via a small Node.js proxy (backend).  
**For authorized testing only** — do not scan targets without permission.

## Contents
- `frontend/index.html` — web dashboard
- `backend/server.js` — Node.js proxy that forwards requests to ZAP and handles CORS
- `backend/package.json` — dependencies and start script

## Quick start (Linux / macOS)

1. Install Node.js (v14+)
2. Start OWASP ZAP in daemon/API mode (from ZAP install folder):
   ```
   ./zap.sh -daemon -port 8080 -config api.disablekey=true
   ```
   or on Windows:
   ```
   .\zap.bat -daemon -port 8080 -config api.disablekey=true
   ```
   *Note*: `-config api.disablekey=true` disables API key requirement — OK for local testing, don't expose publicly.

3. Install backend deps & start proxy:
   ```
   cd backend
   npm install
   npm start
   ```
   Proxy will run on `http://localhost:3000` and forward `/zap/*` to ZAP.

4. Serve frontend:
   ```
   # Option A: Python simple server
   cd frontend
   python3 -m http.server 8000
   # Open: http://127.0.0.1:8000/index.html
   ```

5. Use the UI:
   - Enter a target you are allowed to test (e.g., https://testphp.vulnweb.com)
   - Click **Spider** (recommended), then **Start Scan**
   - Results will appear in the dashboard after the scan completes.

## Notes & Security
- Keep ZAP and proxy bound to localhost.
- To use an API key instead of disabling it, add `&apikey=YOUR_KEY` to the UI requests or update proxy to append the key.
- This project is educational. Use responsibly.

