const con = require("./db_connect")

async function getAllUsers() {
    let sql = "SELECT * FROM users;"

    return await con.query(sql)
}

module.exports = { getAllUsers }