// Importação
const express = require('express'); 
const router = express.Router(); 
const validar = require('../middlewares/validar');

const { alunoSchema } = require('../schemas/escola.schema'); 
const { listarAlunos, buscarAlunoPorId, criarAluno, atualizarAluno, deletarAluno, verificarLogin } = require('../controllers/aluno.controller');

// ==================== ROTAS ====================
router.get('/', listarAlunos); 
router.get('/:id', buscarAlunoPorId);
router.post('/', validar(alunoSchema), criarAluno); 
router.put('/:id', validar(alunoSchema), atualizarAluno); 
router.delete('/:id', deletarAluno);
router.post('/login', verificarLogin);

// Exportação
module.exports = router;