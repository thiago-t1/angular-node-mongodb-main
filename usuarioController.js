const UsuarioModel = require('../models/usuario');


exports.obterTodos = async (req, res) => {
    const usuarios = await UsuarioModel.find();
    return res.json(usuarios);
}

exports.inserir = async (req, res) => {
    const usuario = req.body;
    try {
        const usuarioCriado = await UsuarioModel.create(usuario);
        return res.status(201).json(usuarioCriado);
    } catch (error) {
        console.error(error);
        return res.status(400).json({ error: 'Erro ao criar usuário' });
    }
}

exports.obterPorEmail = async (req, res) => {
    try {
        const usuario = await UsuarioModel.findOne({ email: req.params.email });
        if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
        return res.json(usuario);
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao buscar usuário' });
    }
}

exports.obterPorId = async (req, res) => {
    try {
        const usuario = await UsuarioModel.findById(req.params.id);
        if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
        return res.json(usuario);
    } catch (error) {
        return res.status(400).json({ error: 'ID inválido' });
    }
}

exports.atualizar = async (req, res) => {
    try {
        const usuario = await UsuarioModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
        return res.json(usuario);
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao atualizar usuário' });
    }
}

exports.deletar = async (req, res) => {
    try {
        const usuario = await UsuarioModel.findByIdAndDelete(req.params.id);
        if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
        return res.status(204).send();
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao deletar usuário' });
    }
}