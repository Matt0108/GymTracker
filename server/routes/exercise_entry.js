const express = require("express")
const Exercise = require("../models/exercise_entry.js")
const router = express.Router()

router.post("/createExercise", async (req, res) => {
    try {
        const exercise = await Exercise.createExercise(req.body)
        res.send(exercise)
    } catch(err) {
        res.status(400).send({message: err.message})
    }
})

router.get("/getExerciseById/:id", async (req, res) => {
    try {
        const exercise = await Exercise.getExerciseById(req.params.id)

        if (!exercise) {
            return res.status(404).send({message: "Exercise not found"})
        }

        res.send(exercise)
    } catch(err) {
        res.status(500).send({message: err.message})
    }
})

module.exports = router