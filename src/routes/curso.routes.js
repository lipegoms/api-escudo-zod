// Importações
const express = require('express'); 
const router = express.Router(); 
const validar = require('../middlewares/validar');
const verificarToken = require('../middlewares/auth');

const { cursoSchema } = require('../schemas/escola.schema'); 
const { listarCursos, listarCursoPorId, criarCurso, deletarCurso, atualizarCurso } = require('../controllers/curso.controller');

// ==================== ROTAS ====================

// Públicas
router.get('/', listarCursos);
router.get('/:id', listarCursoPorId);

// Privadas
router.post('/', verificarToken, validar(cursoSchema), criarCurso);
router.put('/:id', verificarToken, validar(cursoSchema), atualizarCurso); 
router.delete('/:id', verificarToken, deletarCurso);

// Exportação
module.exports = router;