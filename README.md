# 📋 Task Management App

A simple **MERN stack Task Management Application** with **Firebase Authentication**.  
Users can sign up, log in, and manage their tasks (CRUD functionality).  

---

## 🚀 Features
- 🔑 **Firebase Authentication** (Sign up, Log in, Log out)  
- 👤 User-specific task management (Admin , User)
- 📝 Create, Read, Update, Delete tasks  
- 🌐 Frontend: React.js  
- ⚡ Backend: Node.js + Express.js  
- 🗄️ Database: MongoDB (Atlas)  

---

## 🛠️ Tech Stack
- **Frontend:** React.js, Axios, Firebase  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Authentication:** Firebase Auth  

---
```bash
task-app/
│── backend/
│   ├── middleware/   # Authentication & role middlewares
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── index.js      # Backend entry point
│   ├── .env          # Environment variables
│   └── package.json
│
└── frontend/
    ├── public/
    └── src/          # React app source code
        ├── api/          # Axios API functions
        ├── context/      # Auth context
        ├── components/   # UI components
        ├── pages/        # React pages
        ├── App.js
        └── firebase.js   # Firebase config


