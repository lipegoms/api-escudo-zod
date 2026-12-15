// Importação
const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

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
        erro: 'Aluno não encontrado.',
        codigo: 'NAO_ENCONTRADO',
    });

// ================== HANDLERS DE ALUNOS ==================

// Listar alunos
const listarAlunos = async (req, res, next) => {
    try {
        const alunos = await prisma.aluno.findMany({ include: { curso: true }, omit: { senha: true } });
        res.status(200).json(alunos);
    } catch (erro) {
        next(erro);
    }
};

// Buscar aluno por ID
const buscarAlunoPorId = async (req, res, next) => {
    try {
        // Recebendo e verificando ID
        const id = Number(req.params.id); 
        if (!Number.isInteger(id) || id <= 0) { 
            return idInvalido(res);
        }

        const aluno = await prisma.aluno.findUnique({ 
            where: { id }, 
            include: { curso: true },
            omit: { senha: true }
        });

        if (!aluno){
            return res.status(404).json({erro: "Aluno não encontrado"});
        }

        res.status(201).json(aluno);
    } catch (erro) {
        next(erro);
    }
};

// Criar Aluno
const criarAluno = async (req, res, next) => {
    try {
        const { nome, idade, email, senha, telefone, cursoId } = req.body;
        const senhaHash = await bcrypt.hash(senha, 10);
        const aluno = await prisma.aluno.create({ data: {nome, idade, email, senha: senhaHash, telefone, cursoId}, include: {curso: true}});

        const { senha: _, ...alunoSemSenha } = aluno;

        res.status(201).json(alunoSemSenha);

    } catch (erro) { 
        if(erro.code === 'P2003'){
            return res.status(400).json({erro: "O cursoId informado não existe"});
        }
        if(erro.code === 'P2002'){
            return res.status(400).json({erro: "O email está duplicado"});
        }
        next(erro);
    }
};

// Atualizar aluno
const atualizarAluno = async (req, res, next) => {
    try {
        // Recebendo e verificando ID
        const id = Number(req.params.id); 
        if (!Number.isInteger(id) || id <= 0) { 
            return idInvalido(res);
        }

        //Verificando se existe registro
        const existente = await prisma.aluno.findUnique({
            where: { id }
        });
        if (!existente) {
            return naoEncontrado(res);
        }

        const dados = { ...req.body };
        // Só criptografa se uma NOVA senha foi enviada; senão a senha atual é preservada
        if (dados.senha) {
            dados.senha = await bcrypt.hash(dados.senha, 10);
        }

        const alunoAtualizado = await prisma.aluno.update({
            where: { id },
            data: dados,
            omit: { senha: true },
            include: { curso: true },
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
        next(erro);
    }
};

// Deletar aluno
const deletarAluno = async (req, res, next) => {
    try {
        // Recebendo e verificando ID
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) { 
            return idInvalido(res);
        }

        // Verificando se existe registro
        const existente = await prisma.aluno.findUnique({
            where: { id }
        });
        if (!existente) {
            return naoEncontrado(res);
        }
        
        // Deletando aluno
        await prisma.aluno.delete({ 
            where: { id } 
        });

        res.status(200).json({mensagem: "Aluno removido com sucesso"});

    } catch (erro) {
        if(erro.code === 'P2025'){
            return res.status(404).json({erro: "Aluno não encontrado"});
        }
        next(erro);
    }
};

// Verificando login
const verificarLogin = async (req, res, next) => {
    const { email, senha } = req.body;
    try {
        const aluno = await prisma.aluno.findUnique({ where: { email } });

        if (!aluno) {
            return res.status(401).json({ erro: "E-mail ou senha inválidos." });
        }

        // Compara a senha em texto puro enviada com o hash salvo no MySQL
        const senhaValida = await bcrypt.compare(senha, aluno.senha);

        if (!senhaValida) {
            return res.status(401).json({ erro: "E-mail ou senha inválidos." });
        }

        // Gerando token
        const token = jwt.sign( 
                { id: aluno.id, email: aluno.email },
                process.env.JWT_SECRET, 
                { expiresIn: '1h' } 
            );
            
        res.status(200).json({ 
            sucesso: true, 
            mensagem: `Bem-vindo(a), ${aluno.nome}!`, 
            token
            });

    } catch (erro) {
        next(erro);
    }
};

// Exportação
module.exports = {listarAlunos, buscarAlunoPorId, criarAluno, atualizarAluno, deletarAluno, verificarLogin};