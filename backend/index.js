const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// mongoDB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log(err);
  });

const itemRouter = require("./routes/items");
app.use("/items", itemRouter);

//server running port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("server running on", PORT);
});
