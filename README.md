<div align="center">
  <img src="https://img.shields.io/badge/Frontend-React-blue?style=flat-square&logo=react" alt="Frontend: React" />
  <img src="https://img.shields.io/badge/Backend-Node.js-green?style=flat-square&logo=node.js" alt="Backend: Node.js" />
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=flat-square&logo=mongodb" alt="Database: MongoDB" />
  <img src="https://img.shields.io/badge/Styling-SASS-CC6699?style=flat-square&logo=sass" alt="Styling: SASS" />

  <h1>📸 InstaClone</h1>
  <p>A full-stack Instagram clone built from scratch. Create posts, share moments, follow friends, and engage with your community in real-time.</p>
</div>

---

## 📖 Table of Contents
- [✨ Features](#-features)
- [🏗️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [💻 Usage](#-usage)

---

## ✨ Features

| Feature | Description |
| :--- | :--- |
| 📸 **Content Creation** | Effortlessly upload and share photos using ImageKit. |
| ❤️ **Engagement** | Like and interact with posts from other users in your feed. |
| 🤝 **Social Connections** | Follow your friends to stay updated on their latest posts. |
| 👥 **Follower Stats** | Track your audience size and see who you are following. |
| 🔐 **Secure Auth** | Robust user registration and login utilizing JWT and bcrypt. |
| 🎨 **Modern UI/UX** | A sleek, responsive design powered by React and styled with Sass. |

---

## 🏗️ Tech Stack

### Frontend

| Technology | Purpose |
| :--- | :--- |
| React (Vite) | High-performance UI framework & build tool |
| React Router v7 | Client-side routing for seamless navigation |
| Sass | Advanced styling and CSS abstractions |
| Axios | Promise-based HTTP client for API requests |

### Backend

| Technology | Purpose |
| :--- | :--- |
| Node.js + Express.js | Robust backend runtime and RESTful API framework |
| MongoDB + Mongoose | NoSQL database and schema-based object modeling |
| ImageKit + Multer | Highly optimized media storage and multipart file parsing |
| JWT & bcrypt | End-to-end user authentication and password hashing |

---

## 📁 Project Structure

```text
insta-clone/
├── 📂 Backend/          # Node.js + Express API server
│   ├── .env             # Environment variables (create this)
│   ├── package.json
│   └── server.js        # Entry point
└── 📂 Frontend/         # React + Vite client application
    ├── src/
    ├── package.json
    └── index.html
```

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running locally.

### Prerequisites

You will need the following installed and ready:
- **[Node.js](https://nodejs.org/)** (v18 or higher recommended)
- **[MongoDB](https://www.mongodb.com/cloud/atlas)** (A running local instance or Atlas URI)
- **[ImageKit Account](https://imagekit.io/)** (For media cloud storage)

---

### ⚙️ Backend Setup

1. **Open a terminal** and navigate to the Backend directory:
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:** Create a `.env` file in the `Backend` folder with these properties:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   ✅ *Keep this terminal open.*

---

### 🎨 Frontend Setup

1. **Open a second terminal** and navigate to the Frontend directory:
   ```bash
   cd Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend dev server:**
   ```bash
   npm run dev
   ```

---

## 💻 Usage

You should now have two terminals running concurrently:

```text
Terminal 1 (Backend)  → npm run dev  in /Backend   → localhost:3000
Terminal 2 (Frontend) → npm run dev  in /Frontend  → localhost:5173
```

Open `http://localhost:5173` in your browser and start exploring!

---
<div align="center">
  <i>Developed with ❤️ for the community.</i>
</div>
