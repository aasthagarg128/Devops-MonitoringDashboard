const express = require("express");
const { Pool } = require("pg");
const redis = require("redis");
const cors = require("cors");

const app = express();
app.use(cors());

const pool = new Pool({
  host: "db",
  user: "postgres",
  password: "postgres",
  database: "devops",
  port: 5432,
});

const client = redis.createClient({
  url: "redis://redis:6379",
});

client.connect();

app.get("/api/status", async (req, res) => {
  const time = new Date();
  await pool.query("INSERT INTO logs(time) VALUES($1)", [time]);
  await client.set("last_status", time.toISOString());

  res.json({ status: "OK", timestamp: time });
});

app.get("/api/logs", async (req, res) => {
  const result = await pool.query("SELECT * FROM logs");
  res.json(result.rows);
});

app.listen(5000, () => console.log("Backend running on 5000"));