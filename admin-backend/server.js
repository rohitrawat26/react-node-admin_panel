import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import categoryRoutes from "./routes/categoryRoutes.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/admin")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req,res)=>{
  res.send("API Running");
})


app.use("/api/categories", categoryRoutes);
app.use("/api/admin", adminRoutes);

app.listen(5000,()=>{
  console.log("Server running on port 5000");
})