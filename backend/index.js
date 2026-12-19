import express from "express";
import mongoose from "mongoose";
import { PORT, MONGODB_URL } from "./config.js";
const app = express();

app.get("/", (req, res) => {
    res.status(234).send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

mongoose.connect(MONGODB_URL).then(() => {
    console.log("Connected to MongoDB");    
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});