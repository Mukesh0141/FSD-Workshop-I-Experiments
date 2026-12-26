// Experiment 08: MongoDB CRUD Operations Using mongosh
// Run with: mongosh crud.js

db = db.getSiblingDB("studentDB");
db.students.drop();

// 1. Insert five student records
const insertRes = db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
]);
print("After insertMany():", Object.keys(insertRes.insertedIds).length, "documents inserted.");

// 2. Find students older than 20
print("\nQuery: db.students.find({ age: { $gt: 20 } })");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update one student's age using $set
const updateRes = db.students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } });
print("\nAfter updateOne():");
printjson(updateRes);

print("\nUpdated document:");
printjson(db.students.findOne({ rollNo: "CSE102" }));

// 4. Delete one student
const deleteRes = db.students.deleteOne({ rollNo: "CSE101" });
print("\nAfter deleteOne():");
printjson(deleteRes);

print("\nRemaining documents count:", db.students.countDocuments());
printjson(db.students.find().toArray());
