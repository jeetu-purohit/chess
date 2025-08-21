# ♟️ Real-Time Multiplayer Chess

A simple **multiplayer chess game** built using **WebSockets**.  
Players can host and join matches in real time. The game supports multiple sessions simultaneously — the first player waits in a **pending list** until paired with another.

## 🚀 Features

- Real-time gameplay using WebSockets
- Multiple games can be hosted at the same time
- Players automatically get paired from a pending variable
- Lightweight server-side handling
- Minimal but functional UI

## 🛠️ Tech Stack

- **Frontend:** React , typescript
- **Backend:** Node.js, WebSocket (ws)
- **Protocol:** WebSockets for real-time communication

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/jeetu-purohit/chess.git
cd chess

install the dependencies ,
run server
--tsc -b
--node dist/index.js

run frontend
--npm run dev
```
