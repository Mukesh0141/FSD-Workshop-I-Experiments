# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Aim
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in Node.js using the built-in `http` module with in-memory CRUD storage.

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```
Test endpoints using Postman or `curl`:
- `GET http://localhost:3000/students`
- `POST http://localhost:3000/students` with `{"name":"Diya","age":21}`
- `PUT http://localhost:3000/students/{id}` with `{"name":"Diya Sharma","age":22}`
- `DELETE http://localhost:3000/students/{id}`

## Result
All four HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) work as expected with proper status codes (`200`, `201`, `400`, `404`).
