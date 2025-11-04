# React WOW Demo — Socket.IO Edition

This demo replaces the in-browser BroadcastChannel sync with a lightweight Socket.IO server so the lobby and chat work across machines.

## Run locally (two terminals)

### 1) Start server
cd server
npm install
node index.js

Server runs on http://localhost:3001 by default.

### 2) Start client
cd client
npm install
npm run dev

Open http://localhost:5173 and open another machine or tab to see real-time sync.

## What changed
- Added `server/index.js` (Express + Socket.IO)
- Client uses `socket.io-client` to sync rooms and chat.
- Architecture remains the same: `src/features/*` and `src/state/*`

## Next steps
- Add persistence (DB)
- Add auth (JWT / Supabase)
- Deploy server (Heroku / Render / DigitalOcean)