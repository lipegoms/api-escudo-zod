// Importação
const express = require('express'); 
const router = express.Router(); 
const validar = require('../middlewares/validar');
const verificarToken = require('../middlewares/auth');

const { alunoSchema, alunoAtualizacaoParcialSchema } = require('../schemas/escola.schema'); 
const { listarAlunos, buscarAlunoPorId, criarAluno, atualizarAluno, deletarAluno, verificarLogin } = require('../controllers/aluno.controller');

// ==================== ROTAS ====================

// Públicas
router.post('/', validar(alunoSchema), criarAluno);

// Privadas
router.get('/', verificarToken, listarAlunos); 
router.get('/:id', verificarToken, buscarAlunoPorId);
router.put('/:id', verificarToken, validar(alunoSchema), atualizarAluno);
router.patch('/:id', verificarToken, validar(alunoAtualizacaoParcialSchema), atualizarAluno);
router.delete('/:id', verificarToken, deletarAluno);

// Exportação
module.exports = router;