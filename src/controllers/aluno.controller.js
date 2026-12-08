// Importação
const prisma = require('../config/prisma');

// ================== HANDLERS DE ALUNOS ==================

// Listar alunos
const listarAlunos = async (req, res) => {
    try {
        const alunos = await prisma.aluno.findMany({ include: { curso: true } });
        res.status(200).json(alunos);
    } catch (erro) {
        res.status(500).json({erro: "Erro ao listar alunos"});
    }
};

// Buscar aluno por ID
const buscarAlunoPorId = async (req, res) => {
    try {
        const aluno = await prisma.aluno.findUnique({ 
            where: { id: Number(req.params.id) }, 
            include: { curso: true } 
        });
        
        if (!aluno){
            return res.status(404).json({erro: "Aluno não encontrado"})
        }

        res.status(200).json(aluno);
    } catch (erro) {
        res.status(500).json({erro: "Erro ao buscar aluno"});
    }
};

// Criar Aluno
const criarAluno = async (req, res) => {
    try {
        const aluno = await prisma.aluno.create({ 
            data: req.body, 
            include: { curso: true } 
        });

        res.status(201).json(aluno);

    } catch (erro) {
        if(erro.code === 'P2003'){
            return res.status(400).json({erro: "O cursoId informado não existe"});
        }
        if(erro.code === 'P2002'){
            return res.status(400).json({erro: "O email está duplicado"});
        }
        res.status(500).json({erro: "Erro ao criar aluno"});
    }
};

// Atualizar aluno
const atualizarAluno = async (req, res) => {
    try {
        const alunoAtualizado = await prisma.aluno.update({ 
            where: { id: Number(req.params.id) }, 
            data: req.body, 
            include: { curso: true } 
        });

        res.status(200).json(alunoAtualizado);

    } catch (erro) {
        if(erro.code === 'P2025'){
            return res.status(404).json({erro: "Aluno não encontrado"});
        }
        if(erro.code === 'P2002'){
            return res.status(400).json({erro: "O email está duplicado"});
        }
        if(erro.code === 'P2003'){
            return res.status(400).json({erro: "O cursoId informado não existe"});
        }
        res.status(500).json({erro: "Erro ao atualizar aluno"});
    }
};

// Deletar aluno
const deletarAluno = async (req, res) => {
    try {
        await prisma.aluno.delete({ where: { id: Number(req.params.id) } });
        res.status(200).json({mensagem: "Aluno removido com sucesso"});
    } catch (erro) {
        if(erro.code === 'P2025'){
            return res.status(404).json({erro: "Aluno não encontrado"});
        }
        res.status(500).json({erro: "Erro ao deletar aluno"});
    }
};

// Exportação
module.exports = {listarAlunos, buscarAlunoPorId, criarAluno, atualizarAluno, deletarAluno};