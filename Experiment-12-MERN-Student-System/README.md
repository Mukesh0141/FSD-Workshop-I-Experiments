# Experiment 12: Student Management System Using MERN, Docker and Render

## Aim
Build a full-stack Student Management System using React (Vite), Express, and MongoDB, containerize it with Docker, and prepare it for deployment on Render.

## Steps to Run Locally
1. **Backend**:
   ```bash
   cd Experiment-12-MERN-Student-System/backend
   npm install
   cp .env.example .env
   npm start
   ```
2. **Frontend**:
   ```bash
   cd Experiment-12-MERN-Student-System/frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

## Docker & Render Deployment
- **Docker**: Run `docker compose up --build` from `Experiment-12-MERN-Student-System/`.
- **Render**: Use `render.yaml` or deploy `backend/` (Web Service) and `frontend/` (Static Site) on Render with `MONGODB_URI`, `CLIENT_ORIGIN`, and `VITE_API_BASE_URL` configured.

## Result
The MERN Student Management System connects the React frontend to the Express + MongoDB backend, supporting `/health`, listing, adding, and deleting student records with persistent storage in MongoDB.
