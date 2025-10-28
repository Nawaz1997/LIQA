const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");
const helmet = require("helmet");

const app = express();
const PORT = 5000;

dotenv.config();

mongoose
  .connect(process.env.MONGO_URL)
  .then(console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

// middlewares
app.use(express.json());
app.use(helmet());
app.use(morgan("common"));
app.use(cors());

// routes

app.listen(PORT, () => {
  console.log("Server is running at PORT : " + PORT);
});
