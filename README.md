TaskFlow – Full-Stack Task Management App

TaskFlow is a full-stack web application built as part of a time-boxed
Frontend Developer Intern assignment. The project focuses on
authentication, protected routes, frontend–backend integration,
clean architecture, and UI/UX quality.


TECH STACK

Frontend:
- React 18 (Vite)
- React Router v6
- Tailwind CSS
- Axios
- React Hot Toast

Backend:
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt
- express-validator


CORE FEATURES (IMPLEMENTED & WORKING)

Authentication:
- User signup and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected frontend routes
- Protected backend APIs

User Profile:
- Fetch logged-in user profile
- Update profile details (name, bio, avatar)
- Secure /me endpoint

UI / UX:
- Clean and modern responsive UI
- Form validation with error messages
- Loading and error states
- Toast notifications
- Proper login → dashboard flow


IMPORTANT NOTE ABOUT TASK MANAGEMENT

Task management APIs (CRUD) are partially implemented but not fully
wired to the frontend.

Due to the strict 2-hour time limit of the assignment, priority was
given to:
- Authentication flow
- JWT security
- Backend structure
- Frontend routing and UI
- Frontend–backend integration

Current Task Feature Status:
- Frontend task components and structure exist
- Backend task structure (routes/controllers/models) is partially implemented
- Task creation or fetching may show “Route not found” or
  “Failed to fetch tasks”

This was intentionally left incomplete to focus on core system design
and authentication flow. Task APIs can be completed easily with
additional time.


PROJECT STRUCTURE

taskflow/
- backend/
  - controllers/
  - routes/
  - models/
  - middleware/
  - server.js

- frontend/
  - src/
    - components/
    - pages/
    - context/
    - services/
    - App.jsx
  - index.html

- README.txt


SETUP INSTRUCTIONS (QUICK)

Backend:
1. cd backend
2. npm install
3. cp .env.example .env
4. npm run dev

Required environment variables:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development

Backend runs at:
http://localhost:5000


Frontend:
1. cd frontend
2. npm install
3. npm run dev

Frontend runs at:
http://localhost:5173


AUTHENTICATION APIS (WORKING)

- POST /api/v1/auth/signup
- POST /api/v1/auth/login
- GET /api/v1/me (Protected)
- PUT /api/v1/me (Protected)

JWT must be sent as:
Authorization: Bearer <token>


PRODUCTION & SCALING (HIGH LEVEL)

- Deploy frontend on Vercel or Netlify
- Deploy backend on AWS, Render, or Railway
- Use MongoDB Atlas with proper indexes
- Add rate limiting and security middleware
- Use environment-based configurations
- Add pagination and caching for scale


DEVELOPER NOTES

This project demonstrates:
- Real-world authentication flow
- Secure backend architecture
- Clean React structure with context
- API integration and error handling
- Ability to debug and iterate under constraints

Task features can be completed quickly with additional development time.


Built as part of an intern assignment with a focus on correctness,
structure, and learning.
