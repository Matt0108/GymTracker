const con = require("./db_connect")
const bcrypt = require("bcrypt")

async function createTable() {
    let sql = `
        CREATE TABLE IF NOT EXISTS users (
            user_id INT AUTO_INCREMENT PRIMARY KEY,
            first_name VARCHAR(50) NOT NULL,
            last_name VARCHAR(50) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL
        );
    `

    await con.query(sql)
}

async function register(user) {
    let hashedPassword = await bcrypt.hash(user.password, 10)

    let sql = `
        INSERT INTO users (first_name, last_name, email, password)
        VALUES (?, ?, ?, ?);
    `

    let result = await con.query(sql, [
        user.first_name,
        user.last_name,
        user.email,
        hashedPassword
    ])

    return {
        user_id: result.insertId,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email
    }
}

async function login(user) {
    let sql = "SELECT * FROM users WHERE email = ?;"
    let users = await con.query(sql, [user.email])

    if (!users[0]) {
        throw Error("Email not found")
    }

    let match = await bcrypt.compare(user.password, users[0].password)

    if (!match) {
        throw Error("Incorrect password")
    }

    return {
        user_id: users[0].user_id,
        first_name: users[0].first_name,
        last_name: users[0].last_name,
        email: users[0].email
    }
}

module.exports = { createTable, register, login }