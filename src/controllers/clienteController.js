const { clienteModel } = require('../models/clienteModel');


const clienteController = {
    buscarTodos: async (_req, res) => {
        try {
            const data = await clienteModel.selecionarTodos();
            return res.status(200).json({ data });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    },

    criar: async (req, res) => {
        try {
            const { nome_cliente, cpf_cliente } = req.body;
            const nome = (nome_cliente || '').trim();
            const cpfLimpo = limparCpf(cpf_cliente);

            if (!validarNome(nome)) {
                return res.status(400).json({ message: 'nome_cliente inválido. Mínimo 3 caracteres.' });
            }
            if (!validarCpf11Digitos(cpfLimpo)) {
                return res.status(400).json({ message: 'cpf_cliente inválido. Envie 11 dígitos (com ou sem máscara).' });
            }

            const existente = await clienteModel.selecionarPorCpf(cpfLimpo);
            if (existente) {
                return res.status(409).json({ message: 'CPF já cadastrado.' });
            }

            const result = await clienteModel.criar(nome, cpfLimpo);
            return res.status(201).json({
                message: 'Cliente criado com sucesso.',
                data: { id_cliente: result.insertId, nome_cliente: nome, cpf_cliente: cpfLimpo }
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    },

    atualizar: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const { nome_cliente, cpf_cliente } = req.body;

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ message: 'ID inválido.' });
            }

            const atual = await clienteModel.selecionarPorId(id);
            if (!atual) {
                return res.status(404).json({ message: 'Cliente não encontrado.' });
            }

            const nome = (nome_cliente ?? atual.nome_cliente).trim();
            const cpfLimpo = limparCpf(cpf_cliente ?? atual.cpf_cliente);

            if (!validarNome(nome)) {
                return res.status(400).json({ message: 'nome_cliente inválido. Mínimo 3 caracteres.' });
            }
            if (!validarCpf11Digitos(cpfLimpo)) {
                return res.status(400).json({ message: 'cpf_cliente inválido. Envie 11 dígitos.' });
            }

            const cpfAlterado = cpfLimpo !== limparCpf(atual.cpf_cliente);
            if (cpfAlterado) {
                const existente = await clienteModel.selecionarPorCpf(cpfLimpo);
                if (existente && existente.id_cliente !== id) {
                    return res.status(409).json({ message: 'CPF já cadastrado.' });
                }
            }

            const result = await clienteModel.atualizar(id, nome, cpfLimpo);


            return res.status(200).json({
                message: result.affectedRows ? 'Cliente atualizado com sucesso.' : 'Nenhuma alteração realizada.',
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    },


    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id);
            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ message: 'ID inválido.' });
            }

            const atual = await clienteModel.selecionarPorId(id);
            if (!atual) {
                return res.status(404).json({ message: 'Cliente não encontrado.' });
            }

            const result = await clienteModel.deletar(id);
            return res.status(200).json({
                message: result.affectedRows ? 'Cliente excluído com sucesso.' : 'Nada a excluir.'
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    }
};

module.exports = { clienteController };