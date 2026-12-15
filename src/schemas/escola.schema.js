const { z } = require('zod');

const cursoSchema = z.object({
    nome: z.string().min(2, "O nome do curso deve ter pelo menos 2 caracteres"),
    cargaHoraria: z.number().int().positive("A carga horária deve ser um número inteiro positivo")
});

const alunoSchema = z.object({
    nome: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
    idade: z.number().positive("A idade deve ser maior que zero"),
    email: z.string().email("Formato de e-mail inválido"),
    senha: z.string({ required_error: "A senha é obrigatória" }).min(6, "A senha deve ter no mínimo 6 caracteres"),
    telefone: z.string().optional(),
    cursoId: z.number().int().positive("Informe um ID de curso válido")
});

const loginSchema = z.object({ email: z.string().email(), senha: z.string().min(6) })

const alunoAtualizacaoParcialSchema = alunoSchema.partial();

module.exports = { cursoSchema, alunoSchema, alunoAtualizacaoParcialSchema, loginSchema };