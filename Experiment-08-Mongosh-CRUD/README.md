# Experiment 08: MongoDB CRUD Operations Using `mongosh`

## Aim
Perform insert (`insertMany`), find (`find` with `$gt`), update (`updateOne` with `$set`), and delete (`deleteOne`) operations on `studentDB.students` using `mongosh`.

## Steps to Run
```bash
cd Experiment-08-Mongosh-CRUD
mongosh crud.js
```

## Result
Five student documents are inserted, students older than 20 are queried with `$gt`, one student's age is updated with `$set`, and one student is deleted, leaving four documents in `studentDB.students`.
