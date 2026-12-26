# Experiment 03: Creating a Basic HTTP Server Using Node.js

## Aim
Create a basic HTTP server using Node.js `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers (`Content-Type`, `X-Workshop`) and status code `200`.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
npm install
node server.js
```
Open `http://localhost:3000` in a browser or Postman.

## Result
The HTTP server starts on port `3000` and responds to client requests with status `200 OK`, `Content-Type: text/plain; charset=utf-8`, `X-Workshop: FSD-Workshop-I`, and body `Hello World`.
