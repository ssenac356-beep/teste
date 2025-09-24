const mysql = require("mysql2")

const db = mysql.createPool({
    host: "localhost",
    password: "root",
    user: "root",
    database: "banco"
})

db.getConnection((err) => {
    if (err) {
        console.log("erro ao conectar ao banco ");
    }
    console.log("banco rodando");

})

module.exports =  db 