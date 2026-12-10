const express = require("express")
const User = require("../models/user.js")
const router = express.Router()

router.post("/register", async (req, res) => {
    try {
        const user = await User.register(req.body)
        req.session.regenerate(err => {
            if (err) return res.status(500).send({message: "Session error"})
            req.session.user_id = user.user_id
            res.send(user)
        })
    } catch (err) {
        res.status(400).send({message: err.code === "ER_DUP_ENTRY" ? "Email already in use" : "Registration failed. Check your fields."})
    }
})

router.post("/login", async (req, res) => {
    try {
        const user = await User.login(req.body)
        req.session.regenerate(err => {
            if (err) return res.status(500).send({message: "Session error"})
            req.session.user_id = user.user_id
            res.send(user)
        })
    } catch (err) {
        res.status(401).send({message: "Incorrect email or password"})
    }
})

router.put("/updateUser/:id", async (req, res) => {
    if (!req.session.user_id) return res.status(401).send({message: "Please log in"})
    if (String(req.session.user_id) !== req.params.id) return res.status(403).send({message: "Access denied"})
    try {
        const result = await User.updateUser(req.params.id, req.body)
        if (!result.affectedRows) return res.status(404).send({message: "User not found"})
        res.send({message: "User updated"})
    } catch (err) {
        res.status(400).send({message: "Unable to update user"})
    }
})

router.delete("/deleteUser/:id", async (req, res) => {
    if (!req.session.user_id) return res.status(401).send({message: "Please log in"})
    if (String(req.session.user_id) !== req.params.id) return res.status(403).send({message: "Access denied"})
    try {
        const result = await User.deleteUser(req.params.id)
        if (!result.affectedRows) return res.status(404).send({message: "User not found"})
        req.session.destroy(err => {
            if (err) return res.status(500).send({message: "Session error"})
            res.clearCookie("connect.sid")
            res.send({message: "User deleted"})
        })
    } catch (err) {
        res.status(500).send({message: "Unable to delete user"})
    }
})

module.exports = router
