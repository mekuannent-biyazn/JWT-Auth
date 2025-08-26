import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import router from "./router/router.js";
dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.use("/api", router);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(err.status || 500)
    .json({ message: err.message || "internal server error!" });
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("mongoDB connected successfully!");
    console.log(`PORT:${port}`);
    console.log(`mongoDB uri: ${process.env.MONGODB_URI}`);
    console.log(`JWT :${process.env.JWT_SECRET}`);

    app.listen(port, () => {
      console.log(`server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("DB connection faild!", err);
  });
