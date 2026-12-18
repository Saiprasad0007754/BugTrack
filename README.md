# BugTrack – Bug Reporting & Tracking System

BugTrack is a full-stack MERN application designed to help users report, manage, track, and resolve software bugs through a centralized dashboard.

## 🚀 Live Demo

- **Frontend:** https://bug-track-iota.vercel.app
- **Backend API:** https://bugtrack-lt99.onrender.com
- **GitHub Repository:** https://github.com/Saiprasad0007754/BugTrack

## ✨ Features

- User registration and login with JWT authentication.
- Secure password hashing using bcrypt.
- Dashboard with bug statistics.
- Create, view, update, and delete bug reports.
- Bug severity levels: Low, Medium, High, and Critical.
- Bug status tracking: Open, In Progress, Resolved, and Closed.
- Bug categorization: UI, Backend, Database, and Authentication.
- Search bugs by title.
- Filter bugs by status, severity, and category.
- Protected API routes and user-specific bug records.
- Responsive React frontend.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- express-validator

**Deployment**
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## 🏗️ Project Architecture

```text
BugTrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── validators/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Saiprasad0007754/BugTrack.git
cd BugTrack
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## 🔐 Environment Variables

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret used for JWT authentication |
| CLIENT_URL | Allowed frontend origin for CORS |
| VITE_API_BASE_URL | Frontend API base URL |

Never commit actual credentials, passwords, or secret keys to GitHub.

## 🧪 Testing

The following application workflows were tested:

- User registration and login.
- Authentication and protected routes.
- Bug creation and retrieval.
- Bug updates and deletion.
- Search and filtering.
- Dashboard functionality.
- Production frontend and backend integration.
- MongoDB Atlas connectivity.

## 🤖 AI-Assisted Development

AI coding tools were used as development assistants during the implementation of BugTrack.

The developer reviewed generated code, tested application workflows, verified API responses, checked database operations, and resolved deployment issues.

### Code0 Development Activities

Document 3–5 actual activities completed using the Code0 VS Code extension.

| No. | Activity performed using Code0 | Independent verification | Outcome |
|---|---|---|---|
| 1 | To be documented after completion | To be documented | To be documented |
| 2 | To be documented after completion | To be documented | To be documented |
| 3 | To be documented after completion | To be documented | To be documented |

Only include activities actually performed using Code0.

## 👨‍💻 Developer

Developed as a full-stack MERN application project to demonstrate practical skills in frontend development, backend API development, database integration, authentication, testing, and deployment.

## 📄 License

This project is intended for educational and portfolio purposes.
