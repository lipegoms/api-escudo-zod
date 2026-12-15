// Importação
const prisma = require('../config/prisma');

// ================== FUNÇÕES ==================

// Resposta padrão para ID inválido na URL
const idInvalido = (res) =>
    res.status(400).json({
        sucesso: false,
        erro: 'O ID informado na URL deve ser um número inteiro positivo.',
        codigo: 'ID_INVALIDO',
    });

// Resposta padrão para registro inexistente
const naoEncontrado = (res) =>
    res.status(404).json({
        sucesso: false,
        erro: 'Curso não encontrado.',
        codigo: 'NAO_ENCONTRADO',
    });

// ================== HANDLERS DO CURSO ==================

// Listar cursos com alunos matriculados
const listarCursos = async (req, res, next) => {
    try {
        const cursos =  await prisma.curso.findMany({ include: { alunos: {omit: { senha: true }} } });
        res.status(200).json(cursos);
    } catch (erro) {
        next(erro);
    }
};

// Listar curso por ID
const listarCursoPorId = async (req, res, next) => {
    try {
        // Recebendo e verificando ID
        const id = Number(req.params.id); 
        if (!Number.isInteger(id) || id <= 0) { 
            return idInvalido(res);
        }
        //Verificando se existe registro e listando
        const curso = await prisma.curso.findUnique({
            where: { id }
        });
        if (!curso) {
            return naoEncontrado(res);
        }
        res.status(200).json(curso);

    } catch (erro) {
        next(erro);
    }
};

// Criar curso
const criarCurso = async (req, res, next) => {
    try {
        const novoCurso = await prisma.curso.create({ data: req.body });
        res.status(201).json(novoCurso);
    } catch (erro) {
        if (erro.code === 'P2002'){
            return res.status(400).json({erro: "Curso já existe"});
        }
        next(erro);
    }
};

// Atualizar Curso
const atualizarCurso = async (req, res, next) => {
    try {
        // Recebendo e verificando ID
        const id = Number(req.params.id); 
        if (!Number.isInteger(id) || id <= 0) { 
            return idInvalido(res);
        }
        //Verificando se existe registro
        const existente = await prisma.curso.findUnique({
            where: { id }
        });
        if (!existente) {
            return naoEncontrado(res);
        }

        //Atualizando registro
        const cursoAtualizado = await prisma.curso.update({ 
            where: { id }, 
            data: req.body
        });

        res.status(200).json(cursoAtualizado);

    } catch (erro) {
        next(erro);
    }
};

// Deletar Curso
const deletarCurso = async (req, res, next) => {
    try {
        // Recebendo e verificando ID
        const id = Number(req.params.id); 
        if (!Number.isInteger(id) || id <= 0) { 
            return idInvalido(res);
        }
        //Verificando se existe registro
        const existente = await prisma.curso.findUnique({
            where: { id }
        });
        if (!existente) {
            return naoEncontrado(res);
        }
        // Deletando curso
        await prisma.curso.delete({ 
            where: { id } 
        });
        res.status(200).json({mensagem: "Curso removido com sucesso"});

    } catch (erro) {
        next(erro);
    }
};

// Exportação
module.exports = {listarCursos, listarCursoPorId, criarCurso, deletarCurso, atualizarCurso};