const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./config/db.js");

app.use(cors());
app.use(express.json());

app.get("/users", (req, res) => {
    let sql = `SELECT * FROM produtos`;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(400).json({ message: "Erro ao buscar os dados", err });
        }
        res.json(results);
    });
});



app.post("/users", (req, res) => {
    let sql = `SELECT * FROM produtos`;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(400).json({ message: "Erro ao buscar os dados", err });
        }
        res.json(results);
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000!");
});
