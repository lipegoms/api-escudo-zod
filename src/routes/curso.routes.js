// Importações
const express = require('express'); 
const router = express.Router(); 
const validar = require('../middlewares/validar');

const { cursoSchema } = require('../schemas/escola.schema'); 
const { listarCursos, criarCurso } = require('../controllers/curso.controller');

// ==================== ROTAS ====================
router.get('/', listarCursos); 
router.post('/', validar(cursoSchema), criarCurso);

// Exportação
module.exports = router;