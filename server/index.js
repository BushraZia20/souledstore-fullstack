const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000 || process.env.PORT;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to mongodb"))
  .catch(() => console.log("failed to connect to mongodb"));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
