// const express = require("express");
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose  from "mongoose";


const app = express();
import otpRoutes from "./routes/otpRoutes.js";
import userRoutes from "./routes/userRoutes.js";  

dotenv.config();

app.use(cors({
    origin: "http://localhost:3000", 
    methods: "GET,POST,PUT,DELETE",
    credentials: true
  }));
app.use(express.json());

app.use("/", otpRoutes);
app.use("/", userRoutes); 

mongoose.connect(process.env.MONGODB_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is running!");
});



app.listen(5000, () => console.log("Server running on port 5000"));
