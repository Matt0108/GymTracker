const express = require("express")
const Exercise = require("../models/exercise_entry.js")
const router = express.Router()

router.use((req, res, next) => {
    if (!req.session.user_id) return res.status(401).send({message: "Please log in"})
    next()
})

router.post("/createExercise", async (req, res) => {
    try {
        const exercise = await Exercise.createExercise({...req.body, user_id: req.session.user_id})
        res.send({exercise_entry_id: exercise.insertId})
    } catch (err) {
        res.status(400).send({message: "Unable to create exercise"})
    }
})

router.get("/getExerciseById/:id", async (req, res) => {
    try {
        const exercise = await Exercise.getExerciseById(req.params.id, req.session.user_id)
        if (!exercise) return res.status(404).send({message: "Exercise not found"})
        res.send(exercise)
    } catch (err) {
        res.status(500).send({message: "Unable to read exercise"})
    }
})

router.put("/updateExercise/:id", async (req, res) => {
    try {
        const result = await Exercise.updateExercise(req.params.id, req.session.user_id, req.body)
        if (!result.affectedRows) return res.status(404).send({message: "Exercise not found"})
        res.send({message: "Exercise updated"})
    } catch (err) {
        res.status(400).send({message: "Unable to update exercise"})
    }
})

router.delete("/deleteExercise/:id", async (req, res) => {
    try {
        const result = await Exercise.deleteExercise(req.params.id, req.session.user_id)
        if (!result.affectedRows) return res.status(404).send({message: "Exercise not found"})
        res.send({message: "Exercise deleted"})
    } catch (err) {
        res.status(500).send({message: "Unable to delete exercise"})
    }
})

module.exports = router
