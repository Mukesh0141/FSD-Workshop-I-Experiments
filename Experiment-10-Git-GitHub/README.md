# Experiment 10: Version Control and GitHub Submission

## Aim
Structure a clean, modular Express + MongoDB project (`models/`, `routes/`, `server.js`, `.env.example`, `.gitignore`, `README.md`) and manage version control with Git and GitHub without exposing secrets.

## Folder Structure
```text
Experiment-10-Git-GitHub/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Steps to Run
```bash
cd Experiment-10-Git-GitHub
npm install
cp .env.example .env
node server.js
```

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Get all students |
| `PUT` | `/students/:id` | Update student by ID |
| `DELETE` | `/students/:id` | Delete student by ID |

## Result
The project is organized cleanly with `.gitignore` excluding `node_modules/` and `.env`, documented in `README.md`, and committed sequentially to Git for GitHub submission.
