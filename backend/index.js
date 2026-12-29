import express from "express";
import mongoose from "mongoose";
import router from "./routes/bookRoutes.js";
import cors from "cors";
import { PORT, MONGODB_URI } from "./config.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.status(200).send("Hello World!");
});

app.use(router);

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    });