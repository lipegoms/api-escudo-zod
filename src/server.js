const express = require('express'); 
const cors = require('cors');
const cursoRoutes = require('./routes/curso.routes'); 
const alunoRoutes = require('./routes/aluno.routes');

const app = express();
const PORTA = 3000;
app.use(cors());
app.use(express.json());

// Conectando os grupos de rotas
app.use('/cursos', cursoRoutes);
app.use('/alunos', alunoRoutes);
app.listen(PORTA, () => {
    console.log(`Servidor MVC rodando na porta ${PORTA}`);
});