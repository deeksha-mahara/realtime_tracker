# 📍 Real-Time Device Tracker

A high-performance, real-time location tracking application. This project demonstrates how to synchronize multiple users' geographical positions on a live map using WebSockets and the Geolocation API.



---

## 🚀 Key Features

* **Live Geospatial Tracking:** Real-time coordinate fetching using `navigator.geolocation`.
* **Bi-directional Communication:** Powered by **Socket.io** for sub-second latency updates.
* **Interactive Map Overlay:** Uses **Leaflet.js** to render high-quality map tiles and markers.
* **Multi-User Support:** Assigns unique IDs to every connection, allowing multiple devices to be tracked simultaneously.
* **Automatic Session Cleanup:** Markers are instantly removed from all clients' maps when a user disconnects.

---

## 🛠️ Tech Stack & Scopes

| Scope | Technology |
| :--- | :--- |
| **Server Environment** | Node.js |
| **Web Framework** | Express.js |
| **Real-Time Engine** | Socket.io |
| **Frontend Rendering** | EJS (Embedded JavaScript) |
| **Map Engine** | Leaflet.js |
| **Styling** | CSS3 |

---

## 📦 Installation

1. **Clone the project**
   ```bash
   git clone [https://github.com/deeksha-mahara/realtime-tracker.git](https://github.com/deeksha-mahara/realtime-tracker.git)
   cd realtime-tracker
2.**Install dependencies**
  ```bash
npm install
