
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

const client = new MongoClient(
  process.env.MONGO_URL || "mongodb://localhost:27017"
);

app.get("/", (req, res) => {
  res.send("Node.js Application is Running!");
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.get("/db", async (req, res) => {
  try {
    await client.connect();
    const db = client.db("devopsdb");

    await db.collection("visits").insertOne({
      message: "MongoDB connected successfully"
    });

    res.send("MongoDB Connected Successfully!");
  } catch (error) {
    res.status(500).send("Database connection failed");
  }
});
app.get("/about", (req, res) => {
  res.send("This is my DevOps Node.js project");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
