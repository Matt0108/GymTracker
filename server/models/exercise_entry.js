const con = require("./db_connect")

async function createTable() {
    let sql = `
        CREATE TABLE IF NOT EXISTS exercise_entries (
            exercise_entry_id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            exercise_name VARCHAR(100) NOT NULL,
            weight DECIMAL(6,2) NOT NULL DEFAULT 0.00,
            sets INT NOT NULL DEFAULT 1,
            repetitions INT NOT NULL DEFAULT 1,
            CONSTRAINT fk_exercise_user
                FOREIGN KEY (user_id)
                REFERENCES users(user_id)
        );
    `
    await con.query(sql)
}

async function createExercise(exercise) {
    let sql = `INSERT INTO exercise_entries
               (user_id, exercise_name, weight, sets, repetitions)
               VALUES (?, ?, ?, ?, ?);`
    return await con.query(sql, [exercise.user_id, exercise.exercise_name, exercise.weight, exercise.sets, exercise.repetitions])
}

async function getExerciseById(id, userId) {
    let sql = "SELECT * FROM exercise_entries WHERE exercise_entry_id = ? AND user_id = ?;"
    let exercises = await con.query(sql, [id, userId])
    return exercises[0]
}

async function updateExercise(id, userId, exercise) {
    let sql = `UPDATE exercise_entries
               SET exercise_name = ?, weight = ?, sets = ?, repetitions = ?
               WHERE exercise_entry_id = ? AND user_id = ?;`
    return await con.query(sql, [exercise.exercise_name, exercise.weight, exercise.sets, exercise.repetitions, id, userId])
}

async function deleteExercise(id, userId) {
    let sql = "DELETE FROM exercise_entries WHERE exercise_entry_id = ? AND user_id = ?;"
    return await con.query(sql, [id, userId])
}

module.exports = { createTable, createExercise, getExerciseById, updateExercise, deleteExercise }
