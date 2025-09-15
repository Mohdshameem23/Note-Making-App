// import express from "express"
const express=require("express");
const { createNote, deleteNote, getNotes, updateNote }=require("../controllers/note.controller");

const router = express.Router()

router.post("/createNote", createNote)
router.get("/getAllNotes", getNotes)
router.put("/updateNote/:id", updateNote)
router.delete("/deleteNote/:id", deleteNote)
module.exports=router;