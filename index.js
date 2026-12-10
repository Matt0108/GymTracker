const express = require("express")
const session = require("express-session")
const path = require("path")
const app = express()
require("dotenv").config()

app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", secure: false }
}))

const userRoutes = require("./server/routes/user")
const exerciseRoutes = require("./server/routes/exercise_entry")
const User = require("./server/models/user")
const Exercise = require("./server/models/exercise_entry")

app.use("/users", userRoutes)
app.use("/exercises", exerciseRoutes)

const PORT = process.env.PORT || 3001

async function startServer() {
    if (!process.env.SESSION_SECRET) throw Error("Set SESSION_SECRET in .env")
    await User.createTable()
    await Exercise.createTable()
    app.listen(PORT, "127.0.0.1", () => console.log(`Server listening on port ${PORT}!`))
}

startServer().catch(console.error)
