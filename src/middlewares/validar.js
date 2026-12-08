const validarDados = (schema) => (req, res, next) => {
    const resultado = schema.safeParse(req.body);
    if (!resultado.success) {
        const errosAmigaveis = resultado.error.issues.map((erro) => ({
            campo: erro.path[0],
            mensagem: erro.message,
        }));
        return res.status(400).json({erro: "Falha na validação dos dados", detalhes: errosAmigaveis});
    }
    req.body = resultado.data;
    next();
};

module.exports = validarDados;