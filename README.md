# 🌍 PlacePicker

A learning project built with **React** that demonstrates the core concepts of handling side effects and using Hooks.  
The app detects the user’s current location and sorts available places by distance.  
Users can save favorite places and manage them through a confirmation modal.

---

<h3 align="center">📸 Project Preview</h3>

<p align="center">
  <img src="./src/assets/1.png" alt="Preview 1" width="500"/><br/>
  <em>Available places sorted by distance</em>
</p>

---

## ⚙️ Features

- 📍 **Geolocation-based sorting** — detects your position and sorts nearby destinations by distance.
- ⭐ **Favorites management** — add or remove places from your personal list.
- 🧭 **LocalStorage persistence** — keeps your selections saved between sessions.
- 🪄 **Animated confirmation modal** — includes a countdown and cleanup logic.
- ⚡ **Hooks in action** — showcases `useState`, `useEffect`, `useRef`, `useCallback`, and side-effect cleanup.
- 🧱 **Reusable components** — modular UI built with React best practices.

---

## 🧠 Key Concepts Demonstrated

| Concept | Description |
|----------|-------------|
| `useState` | Managing component state (places, modals, timers). |
| `useEffect` | Handling side effects and cleanup (timers, geolocation). |
| `useCallback` | Preventing unnecessary re-renders for callback functions. |
| `useRef` | Storing mutable values like selected place or modal references. |
| **Local Storage** | Persisting user-selected places between sessions. |
| **Portal & Dialog API** | Rendering modals using `createPortal` and native `<dialog>`. |
| **Cleanup Functions** | Demonstrating proper use of cleanup inside effects. |

---

## 🗺️ Core Logic

- **Distance Calculation:** Uses the Haversine formula to measure distances between coordinates.  
- **Sorting:** Places are automatically sorted by proximity to the user’s current geolocation.  
- **Modal Behavior:** The delete modal includes a timer (ProgressBar) that auto-confirms removal after 3 seconds unless canceled.  
- **Cleanup:** Every side effect (timers, intervals) is properly cleaned up using React’s lifecycle hooks.

---

