# 📝 Task Manager (Full Stack)

A modern full-stack Task Manager application built with **React (Vite)**, **Node.js**, **Express**, and **MongoDB**.
This app allows users to create, manage, and track tasks efficiently.

---

## 🚀 Features

- ✅ Create tasks
- 📋 View all tasks
- ✏️ Update task status (completed/pending)
- ❌ Delete tasks
- 🔍 Search and filter tasks
- ⚡ Fast and responsive UI

---

## 🛠 Tech Stack

### Frontend

- React (Vite)
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- MongoDB (Mongoose)

---

## 📁 Project Structure

```bash
task-Management/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── index.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── main.jsx
│   └── .env
│
└── README.md
```

---

## ⚙️ Setup & Installation

---

## 🔧 Backend Setup

### 📍 Go to backend folder

```bash
cd backend
```

### 📦 Install dependencies

```bash
npm install
```

### 🔑 Create `.env` file

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
PORT=5000
```

### ▶️ Run backend

```bash
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## 🎨 Frontend Setup

### 📍 Go to frontend folder

```bash
cd frontend
```

### 📦 Install dependencies

```bash
npm install
```

### 🔑 Create `.env` file

```env
VITE_API_BASE=http://localhost:5000/api
```

### ▶️ Run frontend

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

| Method | Endpoint       | Description     |
| ------ | -------------- | --------------- |
| GET    | /api/tasks     | Get all tasks   |
| POST   | /api/tasks     | Create new task |
| PUT    | /api/tasks/:id | Update task     |
| DELETE | /api/tasks/:id | Delete task     |

---

## ⚠️ Important Notes

- Make sure MongoDB is running locally
- Enable CORS in backend
- Do not commit `.env` files

---

## 👨‍💻 Author

**Rohit Kumar Patel**

---
