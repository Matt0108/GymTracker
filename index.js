const express = require("express")
const app = express()
require("dotenv").config()

app.use(express.json())

const userRoutes = require("./server/routes/user")
const exerciseRoutes = require("./server/routes/exercise_entry")

const User = require("./server/models/user")
const Exercise = require("./server/models/exercise_entry")

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*")
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization")
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS")
    next()
})

app.use("/users", userRoutes)
app.use("/exercises", exerciseRoutes)

const PORT = process.env.PORT || 3001

async function startServer() {
    await User.createTable()
    await Exercise.createTable()

    app.listen(PORT, () => console.log(`Server listening on port ${PORT}!`))
}

startServer().catch(console.error)