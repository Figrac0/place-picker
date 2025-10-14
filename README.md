# 🌍 PlacePicker — React + Node.js (HTTP & File-Based Storage)

An upgraded version of the **PlacePicker** app that now integrates a **Node.js + Express** backend with persistent data storage using JSON files.  
This project demonstrates the complete client–server flow with HTTP requests, database simulation, and advanced React Hooks usage.

---

<h3 align="center">📸 Project Preview</h3>

<p align="center">
  <img src="./src/assets/1.png" alt="Preview 1" width="850"/><br/>
  <em>Available places fetched from backend and sorted by distance</em>
</p>

<p align="center">
  <img src="./src/assets/2.png" alt="Preview 2" width="850"/><br/>
  <em>User favorites list stored on backend (file-based persistence)</em>
</p>

<p align="center">
  <img src="./src/assets/3.png" alt="Preview 3" width="850"/><br/>
  <em>Delete confirmation modal with auto-progress countdown</em>
</p>

---

## ⚙️ Features

- 🛰️ **Full HTTP integration** — React frontend communicates with a backend server via `fetch` (GET/PUT).
- 💾 **File-based "database"** — backend reads and writes user data to JSON files (`places.json`, `user-places.json`).
- 📍 **Geolocation sorting** — automatically sorts available places based on user’s real-time location using the Haversine formula.
- ⭐ **Persistent favorites** — selected places are stored on the backend instead of LocalStorage.
- 🔄 **Optimistic UI updates** — frontend instantly updates UI before confirming server response.
- 🧱 **Reusable, modular components** — clear separation between frontend, backend, and shared logic.
- ⚡ **Error handling & modals** — displays user-friendly error messages via modal dialogs.
- 🪄 **Hook-driven logic** — utilizes `useState`, `useEffect`, `useRef`, and `useCallback` to manage UI state and async side effects.

---

## 🧠 Key Concepts Demonstrated

| Concept | Description |
|----------|-------------|
| `fetch()` | Used to perform REST API requests to the backend. |
| **Express.js** | Handles routes `/places`, `/user-places` (GET/PUT). |
| **CORS Middleware** | Enables frontend access from different origins (`http://localhost:5173`). |
| **File System (fs/promises)** | Provides a lightweight, persistent data layer (JSON as database). |
| **Optimistic Update** | UI updates before receiving server confirmation, with rollback on error. |
| **React Hooks** | State management and lifecycle handling across asynchronous operations. |
| **Error Boundaries** | Custom error modals replace console logs with user-visible messages. |

---

## 🧩 Architecture Overview
<pre>
📁 project-root
├── backend/
│   ├── app.js                 # Express server with REST API endpoints
│   └── data/
│       ├── places.json        # Static list of all available destinations
│       └── user-places.json   # User’s saved (favorite) places
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── Places.jsx
│   │   │   ├── AvailablePlaces.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── DeleteConfirmation.jsx
│   │   │   ├── ErrorPage.jsx
│   │   │   └── ProgressBar.jsx
│   │   ├── assets/
│   │   │   └── (images)
│   │   └── loc.js             # Distance calculation & sorting logic
│   │
│   └── package.json
│
└── README.md
</pre>


---

## 🔗 Backend API Endpoints

| Method | Endpoint | Description |
|---------|-----------|-------------|
| **GET** | `/places` | Returns all available destinations (from `places.json`). |
| **GET** | `/user-places` | Returns user’s saved places (`user-places.json`). |
| **PUT** | `/user-places` | Updates saved places; replaces the JSON file with new data. |

All requests accept/return JSON and are accessible cross-origin due to:

```js
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET, PUT');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');


