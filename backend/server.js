// import express from 'express'
const express=require("express");
const mongoose=require('mongoose');
const routes=require("./routes/note.route");
require('dotenv').config();
const app = express()
const cors=require('cors');
// dotenv.config()
const port = process.env.PORT || 4002

// Database Connection Code
try {
   mongoose.connect(process.env.BASE_URI)
   console.log("conntected to MongoDB")
} catch (error) {
    console.log("Error connecting to MongoDB", error)
}

// Routing Middleware
app.use(express.json())
app.use(cors())
app.use("/api/v1",routes)

app.listen(port, () => {
  console.log(`Server is running on ${port}`)
})
