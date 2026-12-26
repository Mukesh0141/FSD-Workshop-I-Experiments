# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Aim
Write a `Dockerfile` and `.dockerignore` for a Node.js and MongoDB application, build a Docker image, and run the container with environment variables.

## Steps to Run with Docker
```bash
cd Experiment-11-Docker
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
```
Or using Docker Compose:
```bash
docker compose up --build
```

## Result
The `Dockerfile`, `.dockerignore`, and `docker-compose.yml` are configured for production dependencies (`npm ci --omit=dev`) and runtime environment variable injection without baking secrets into the image.
