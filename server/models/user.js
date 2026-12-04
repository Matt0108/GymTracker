const con = require("./db_connect")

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

createTable().catch(console.error)

async function getAllUsers() {
    let sql = "SELECT user_id, first_name, last_name, email FROM users;"

    return await con.query(sql)
}

module.exports = { getAllUsers }