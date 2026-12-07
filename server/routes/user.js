const express = require("express")
const User = require("../models/user.js")
const router = express.Router()

router.post("/register", async (req, res) => {
    try {
        const user = await User.register(req.body)
        res.send(user)
    } catch(err) {
        res.status(400).send({message: err.message})
    }
})

router.post("/login", async (req, res) => {
    try {
        const user = await User.login(req.body)
        res.send(user)
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

module.exports = router