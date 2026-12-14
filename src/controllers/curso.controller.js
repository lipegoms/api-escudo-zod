// Importação
const prisma = require('../config/prisma');

// ================== HANDLERS DO CURSO ==================

// Listar cursos com alunos matriculados
const listarCursos = async (req, res) => {
    try {
        const cursos =  await prisma.curso.findMany({ include: { alunos: {omit: { senha: true }} } });
        res.status(200).json(cursos);
    } catch (erro) {
        res.status(500).json({erro: "Erro ao buscar cursos"});
    }
};

// Criar curso
const criarCurso = async (req, res) => {
    try {
        const novoCurso = await prisma.curso.create({ data: req.body });
        res.status(201).json(novoCurso);
    } catch (erro) {
        if (erro.code === 'P2002'){
            return res.status(400).json({erro: "Curso já existe"});
        }
        res.status(500).json({erro: "Erro ao criar curso"});
    }
};

// Exportação
module.exports = {listarCursos, criarCurso};