# Experiment 09: Developing a REST API Using Express and MongoDB

## Aim
Create a RESTful API using Express.js and Mongoose connected to MongoDB with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id` endpoints.

## Steps to Run
```bash
cd Experiment-09-REST-API
npm install
cp .env.example .env
node server.js
```

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/students` | Create a new student record |
| `GET` | `/students` | Retrieve all student records |
| `PUT` | `/students/:id` | Update a student record by ID |
| `DELETE` | `/students/:id` | Delete a student record by ID |

## Result
The Express server connects to MongoDB via Mongoose and performs full CRUD operations on `studentDB.students` with validation and proper HTTP status codes.
