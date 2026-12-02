
# CampusFind — Campus Lost & Found (MERN Stack)

Full-stack **Campus Lost & Found** application built with **React (Vite)**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

## Structure
- `client/` — React frontend preserving the CampusFind UI, search/filter controls, Potential Match badges, Photo Lightbox, Report & Claim modals, and live MongoDB collection inspector.
- `server/` — Node.js + Express + Mongoose REST API (`/api/items`, `/api/items/:id/claim`, `/api/items/:id`, `/api/items/reset`, `/api/health`), with automatic in-memory MongoDB fallback (`mongodb-memory-server`) and auto-seeding when local `mongod` is not running.
- `public/` — Original static HTML/CSS/JS prototype kept for reference.

## Quick Start

```bash
# Install backend and frontend dependencies
cd server && npm install
cd ../client && npm install

# Run both React frontend (http://localhost:5173) and Node/MongoDB API (http://localhost:5000)
cd ..
npm run dev
```

## Test & Production Build

```bash
npm test    # Run Express + Mongoose API integration tests
npm run build  # Build React frontend into client/dist (served automatically by server/server.js)
```

