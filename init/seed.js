db = db.getSiblingDB("testdb");

db.users.insertMany([
  { name: "Alice", age: 30, email: "alice@test.com" },
  { name: "Bob", age: 35, email: "bob@test.com" }
]);