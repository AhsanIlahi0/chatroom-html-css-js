# Deployment notes

- Frontend: static files served from the `public/` folder. Deploy this repository to Vercel (static)
  and Vercel will serve `public/` at the site root.
- API: `api/*.js` contains simple serverless functions (example: `/api/health`).

Important: Vercel's serverless functions do NOT support long-lived WebSocket connections (Socket.IO server).
If your app requires real-time WebSocket connections you must host the Socket.IO server elsewhere (e.g. Render, Fly, Railway, DigitalOcean App Platform, or a VPS).

How to configure the client to point at your socket server:

1. Copy `public/socket-config.example.js` to `public/socket-config.js` and set `window.SOCKET_SERVER_URL` to
   the externally-hosted Socket.IO server URL (for example `https://my-socket-host.example`).
2. Deploy the static site to Vercel. The client will use `window.SOCKET_SERVER_URL` when set; otherwise it
   will attempt to connect to the same origin (useful for local development when running `node server.js`).

# Local development:

```powershell
# run backend locally (original server.js) for socket.io
npm install
npm start

# open http://localhost:5000 (or your static file host) or open public/index.html directly
```

Notes:
- Keep `server.js` for local dev or for deploying the Socket.IO server to a proper host.
- Vercel is ideal for the static frontend and small serverless endpoints; it is not suitable for real-time WebSocket hosts.
