const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require('cors');
const userRouter = require("./routes/userRouter");
const userAuthRoute = require("./routes/userAuthRoute");

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/crud")
  .then(() => {
    console.log("connected to database");
  })
  .catch((err) => {
    console.log(err);
  });

app.use("/api/users", userRouter);
app.use("/api/userAuth", userAuthRoute);

app.listen(5000, () => {
  console.log("server running on port 5000");
});
