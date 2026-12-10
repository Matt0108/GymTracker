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
    if (!user.first_name || !user.last_name || !user.email || typeof user.password !== "string" || !user.password || Buffer.byteLength(user.password) > 72) {
        throw Error("Enter all fields and a password of 1 to 72 bytes")
    }
    let hashedPassword = await bcrypt.hash(user.password, 10)
    let sql = `INSERT INTO users (first_name, last_name, email, password)
               VALUES (?, ?, ?, ?);`
    let result = await con.query(sql, [user.first_name, user.last_name, user.email, hashedPassword])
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
    if (!users[0] || typeof user.password !== "string" || Buffer.byteLength(user.password) > 72 || !(await bcrypt.compare(user.password, users[0].password))) {
        throw Error("Incorrect email or password")
    }
    return {
        user_id: users[0].user_id,
        first_name: users[0].first_name,
        last_name: users[0].last_name,
        email: users[0].email
    }
}

async function updateUser(id, user) {
    let sql = "UPDATE users SET first_name = ?, last_name = ?, email = ? WHERE user_id = ?;"
    return await con.query(sql, [user.first_name, user.last_name, user.email, id])
}

async function deleteUser(id) {
    // Delete related exercises first because of the foreign key.
    const connection = await con.con.promise().getConnection()
    try {
        await connection.beginTransaction()
        await connection.query("DELETE FROM exercise_entries WHERE user_id = ?;", [id])
        const [result] = await connection.query("DELETE FROM users WHERE user_id = ?;", [id])
        await connection.commit()
        return result
    } catch (err) {
        await connection.rollback()
        throw err
    } finally {
        connection.release()
    }
}

module.exports = { createTable, register, login, updateUser, deleteUser }
