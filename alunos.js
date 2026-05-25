const mongoose = require("mongoose");

const DisciplinaSchema = new mongoose.Schema({
    codigo: String,
    nome: String,
    professor: String
});

const AlunoSchema = new mongoose.Schema({
    ra: {
        type: String,
        required: true,
        unique: true
    },
    nome: {
        type: String,
        required: true
    },
    disciplinas: [DisciplinaSchema]
});

module.exports = mongoose.model("Aluno", AlunoSchema);