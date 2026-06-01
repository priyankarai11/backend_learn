const express = require("express");
require("dotenv").config();
const app = express();
const router = require("./routes/userRoutes");
const connectDB = require("./config/db");

connectDB();
app.use(express.json());
app.use(router);
app.get("/", (req, res) => {
  res.send("Server connected");
});

app.listen(8080, () => {
  console.log("server started");
});
