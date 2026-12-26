// Experiment 07: MongoDB Database and Collection Setup
// Run with: mongosh studentDB setup.js

db = db.getSiblingDB("studentDB");

// Reset collection if re-running for clean output
db.students.drop();

print("Switched to db:", db.getName());
printjson(db.createCollection("students"));

const insertRes = db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE",
});
print("insertOne result:");
printjson(insertRes);

print("Documents in studentDB.students:");
printjson(db.students.find().toArray());
