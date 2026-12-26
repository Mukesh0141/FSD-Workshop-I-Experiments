# Experiment 04: Building a Basic GraphQL API

## Aim
Set up a basic GraphQL API using `graphql` and `express-graphql` with Express integration, supporting `students` and `student(id)` queries and GraphiQL.

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser to use GraphiQL.

## Sample Queries
```graphql
query {
  students { id name age branch }
}
```
```graphql
query {
  student(id: "1") { name branch }
}
```

## Result
The GraphQL server runs on `http://localhost:4000/graphql` and returns only the requested student fields in JSON format.
