import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import itemRoutes from "./routes/itemRoutes.js";


const app = express();


app.use(cors());
app.use(express.json());


mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));


app.get("/", (req, res) => {
res.json({ message: "API is running" });
});


app.use("/api/items", itemRoutes);


export default app;