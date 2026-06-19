const express = require("express");
const pg = require("pg");
const { Client } = pg;
const mongoose = require("mongoose");
const redis = require("redis");
const port = 3000;
const app = express();

const REDIS_PORT = 6379;
const REDIS_HOST = "redis";

// const client = redis
//   .createClient({
//     url: `redis://${REDIS_HOST}:${REDIS_PORT}`,
//   })
//   .on("error", (err) => console.log("Redis Client Error", err))
//   .on("connect", () => console.log("Redis Connected..."))
//   .connect();

const POSTGRES_USER = "root";
const POSTGRES_PASSWORD = "example";
const DB_PORT = 5432;
const DB_HOST = "postgres";
// const { Pool, Client } = pg;
const connectionString = `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${DB_HOST}:${DB_PORT}`;

// const URI = `mongodb://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}`;
const client = new Client({
  connectionString,
});
client
  .connect()
  .then(() => console.log("postgres db connected"))
  .catch((err) => console.log("failed to connect to postgres db ", err));
app.get("/", (req, res) => res.send("<h1>hello from tresmergd kkkkkk</h1>"));
app.listen(port, () => console.log(`app is running on port ${port}`));
