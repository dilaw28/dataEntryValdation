const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

let collection;

async function start() {
  await client.connect();
  const db = client.db("testDB");
  collection = db.collection("names");

  app.listen(3001, () => {
    console.log("🚀 API sur http://localhost:3001");
  });
}

app.post("/add-name", async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Nom requis" });
  }

  const existing = await collection.findOne({ name });

  if (existing) {
    return res.json({ message: "❌ Nom déjà présent" });
  }

  await collection.insertOne({ name });
  res.json({ message: "✅ Nom ajouté" });
});

start();