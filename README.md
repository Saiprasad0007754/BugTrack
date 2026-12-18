# BugTrack – Bug Reporting & Tracking System

BugTrack is a full-stack MERN application that provides a centralized platform for reporting, managing, tracking, and resolving software bugs. It allows authenticated users to manage bug reports through an interactive dashboard with search and filtering capabilities.

The project demonstrates practical full-stack development using React, Node.js, Express.js, and MongoDB, including authentication, REST API development, database integration, testing, and cloud deployment.

## 🚀 Live Demo

| Resource | Link |
|---|---|
| Live Frontend | https://bug-track-iota.vercel.app |
| Backend API | https://bugtrack-lt99.onrender.com |
| API Health Check | https://bugtrack-lt99.onrender.com/api/health |
| GitHub Repository | https://github.com/Saiprasad0007754/BugTrack |

**Getting started with the live demo:** Register a new account using the registration page, then log in to access the dashboard and bug management features.

## ✨ Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected frontend routes and backend API endpoints.

### Bug Management
- Create, view, update, and delete bug reports.
- Bug severity levels: Low, Medium, High, and Critical.
- Bug status tracking: Open, In Progress, Resolved, and Closed.
- Bug categories: UI, Backend, Database, and Authentication.
- User-specific bug records.

### Dashboard
- Overview of bug statistics.
- Search bugs by title.
- Filter bugs by status, severity, and category.
- Responsive user interface.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Routing | React Router |
| API Integration | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | express-validator |
| Notifications | react-hot-toast |
| Deployment | Vercel, Render |

## 🏗️ Project Architecture

```text
BugTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env.example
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
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── .env.production
│
├── .gitignore
└── README.md
```

The backend follows a modular structure separating routes, controllers, models, middleware, validation, and database configuration. The frontend separates pages, reusable components, application context, and API services.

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

Create a `.env` file in the backend directory using `.env.example` as a reference.

Configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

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

Use the `.env.example` files in the respective directories as configuration templates.

| Variable | Location | Purpose |
|---|---|---|
| PORT | Backend | Backend server port; defaults to 5000 |
| MONGO_URI | Backend | MongoDB connection string (required) |
| JWT_SECRET | Backend | Secret used for JWT authentication (required) |
| CLIENT_URL | Backend | Allowed frontend origin for CORS; configure for deployment |
| VITE_API_BASE_URL | Frontend | Backend API base URL |

### Environment configuration notes

- Never commit actual `.env` files or credentials to GitHub.
- `MONGO_URI` and `JWT_SECRET` must be configured for the backend.
- `CLIENT_URL` should contain the deployed frontend origin in production.
- For local development, the frontend API URL is `http://localhost:5000/api`.
- For production, `VITE_API_BASE_URL` should point to the deployed backend API:

```env
VITE_API_BASE_URL=https://bugtrack-lt99.onrender.com/api
```

The frontend production configuration is maintained in `frontend/.env.production`.

## 🔌 API Documentation

All API endpoints use the `/api` base path.

### Health Check

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/health` | Check API and database connectivity | No |

### Authentication APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Authenticate a user | No |
| GET | `/api/auth/me` | Retrieve the authenticated user's profile | Yes |

Registration and login return an authentication token when successful. Protected requests use the Bearer token in the Authorization header.

Example:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Bug Management APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/bugs` | Create a bug report | Yes |
| GET | `/api/bugs` | Retrieve the authenticated user's bug reports | Yes |
| GET | `/api/bugs/:id` | Retrieve a bug by ID | Yes |
| PUT | `/api/bugs/:id` | Update a bug report | Yes |
| DELETE | `/api/bugs/:id` | Delete a bug report | Yes |

The bug listing endpoint supports search and filtering through query parameters, including search, status, severity, and category.

## 🧪 Testing and Verification

Postman was used for manual API testing, while the deployed application was also checked through its browser interface.

### Backend API testing

The following workflows were manually checked:

| Test Area | Verification |
|---|---|
| User registration | Successful registration |
| Duplicate registration | Duplicate account rejected |
| Login | Valid and invalid credential handling |
| Authentication | Missing and invalid token handling |
| User profile | Authenticated profile retrieval |
| Bug creation | Successful bug creation |
| Request validation | Missing required fields rejected |
| Bug retrieval | List and individual bug retrieval |
| Invalid bug ID | Validation error handling |
| Bug updates | Successful bug status update |
| Bug deletion | Successful deletion and subsequent retrieval check |
| Search | Search by bug title |

Additional edge cases were identified in the Code0-generated testing review. These should be distinguished from the cases manually executed in Postman.

### Production verification

The following application workflows were also checked on the deployed frontend:

- Registration and login.
- Dashboard statistics.
- Bug creation and detail view.
- Bug editing.
- Search and filters.
- Bug deletion.
- Logout and login.
- Authentication behavior after page refresh.
- Frontend-to-backend integration.
- MongoDB Atlas connectivity.

**Testing note:** These are manual verification activities, not a claim that an automated Jest, Cypress, or unit-test suite exists.

## ☁️ Deployment

### Backend – Render

- Repository: BugTrack GitHub repository.
- Root directory: `backend/`
- Build command: `npm install`
- Start command: `npm start`

Configure the following environment variables in Render:

- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

### Frontend – Vercel

- Repository: BugTrack GitHub repository.
- Root directory: `frontend`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Configure:

```env
VITE_API_BASE_URL=https://bugtrack-lt99.onrender.com/api
```

The frontend and backend are deployed separately and communicate through REST APIs.

## 🤖 AI-Assisted Development

AI coding tools were used as development assistants during the development and review of BugTrack.

The developer independently reviewed code, tested API responses using Postman, checked database operations, verified application workflows, and evaluated deployment behavior.

### Code0 Development Activities

The Code0 VS Code extension was used for four documented development and review activities.

| No. | Activity | Code0 Contribution | Independent Verification |
|---|---|---|---|
| 1 | Backend Architecture and Security Review | Inspected backend architecture, authentication implementation, error handling, and security considerations. | Reviewed findings against the actual backend files and existing implementation. |
| 2 | Backend API Testing and Edge-Case Review | Generated an API testing checklist covering authentication, bug CRUD, validation, and error handling. | Executed selected API cases manually through Postman and checked responses. |
| 3 | Frontend Quality Review | Reviewed React components, routing, authentication handling, loading states, API error handling, and accessibility. | Examined the reported file paths and findings against the frontend implementation. No functionality tests were performed as part of this review. |
| 4 | README and Documentation Review | Inspected the existing README and identified missing testing instructions, environment details, architecture corrections, and AI activity documentation. | Compared the findings against the actual project structure, deployment configuration, and development activities. |

### Responsible Use of AI Tools

AI-generated recommendations were treated as suggestions rather than automatically accepted changes.

The developer:
- Reviewed recommendations against the actual source code.
- Independently verified selected API workflows.
- Distinguished proposed test cases from executed tests.
- Avoided claiming unimplemented improvements as completed features.
- Retained responsibility for the final implementation and documentation.

## 📌 Current Project Scope and Limitations

- API testing was performed manually using Postman; an automated testing suite is not documented as part of this project.
- Frontend review identified potential improvements in loading states, accessibility, and session error handling. These were recorded as recommendations rather than implemented changes.
- The deployed backend uses Render, where free-tier services may experience cold starts after inactivity.

## 👨‍💻 Developer

Developed as a full-stack MERN application project to demonstrate practical skills in:

- Frontend development with React.
- REST API development using Node.js and Express.
- MongoDB database integration.
- Authentication and authorization.
- API validation and error handling.
- Manual testing and debugging.
- Cloud deployment.
- Responsible AI-assisted development.

## 📄 License

This project is intended for educational and portfolio purposes. No separate open-source license has been specified.