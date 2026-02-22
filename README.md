# 🎵 Rhythm

**Rhythm** is a full-stack music player project built to learn **real-world software engineering concepts** using a modern **React frontend** and a **C++ backend** powered by **Object-Oriented Programming (OOP)** and a **Doubly Linked List (DLL)**.

This project focuses more on **architecture, logic, and data structures** than just UI.

---

## 🚀 Features

### Frontend (React + Vite)
- Minimal dark UI
- Music controls: Play / Pause / Next / Previous / Shuffle
- Upload music files
- Smooth hover animations (Tailwind CSS)
- Component-based structure

### Backend (C++)
- Playlist implemented using **Doubly Linked List**
- Clean OOP design (`Song`, `Node`, `Playlist`)
- Current song tracking
- Next / Previous navigation logic
- Proper use of header files and encapsulation

---

## 🧠 Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- JavaScript (ES6)

**Backend**
- C++
- Object-Oriented Programming (OOP)
- Doubly Linked List (DLL)

---

## 📁 Project Structure

```
Rhythm/
├── backend/
│   ├── include/
│   │   ├── Song.h
│   │   ├── Node.h
│   │   └── Playlist.h
│   ├── src/
│   │   └── Playlist.cpp
│   └── main.cpp
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
├── .gitignore
└── README.md
```

---

## 🧩 Backend Design (Concept)

| Music Player Concept | C++ Implementation |
|---------------------|-------------------|
| Song | `Song` class |
| Playlist | `Playlist` class |
| Playlist storage | Doubly Linked List |
| Current song | `Node* current` |
| Next song | `current = current->next` |
| Previous song | `current = current->prev` |

---

## ▶️ How It Works

1. User uploads a song from the React frontend
2. Song data is passed to backend logic
3. Backend adds the song as a node in the Doubly Linked List
4. Play / Next / Previous buttons move the `current` pointer
5. UI updates based on state

---

## 🛠️ Setup Instructions

### Frontend
```
cd frontend
npm install
npm run dev
```

### Backend
```
cd backend
g++ main.cpp src/Playlist.cpp -o player
./player
```

---

## 🎯 Learning Goals

- Understand frontend → backend flow
- Apply OOP concepts in real projects
- Implement Doubly Linked List in a practical use-case
- Learn clean project structure and Git practices

---

## 📌 Future Improvements
- Real audio playback integration
- Frontend ↔ Backend communication
- Playlist persistence (file handling)
- Search, repeat & shuffle modes
- Keyboard shortcuts

---

## 👨‍💻 Author
Built with ❤️ while learning **DSA, OOP, and Full-Stack Development**

---

## ⭐ Final Note
> Rhythm is not just a music player —  
> it’s a **learning project to understand how real applications are built**.
