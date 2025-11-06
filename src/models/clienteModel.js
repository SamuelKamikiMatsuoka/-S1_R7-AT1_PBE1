
const { pool } = require('../config/db');

const clienteModel = {
    selecionarTodos: async () => {
        const sql = 'SELECT id_cliente, nome_cliente, cpf_cliente FROM clientes ORDER BY id_cliente ASC;';
        const [rows] = await pool.query(sql);
        return rows;
    },

    selecionarPorCpf: async (cpfLimpo) => {
        const sql = 'SELECT id_cliente FROM clientes WHERE cpf_cliente = ? LIMIT 1;';
        const [rows] = await pool.query(sql, [cpfLimpo]);
        return rows[0];
    },

    selecionarPorId: async (idCliente) => {
        const sql = 'SELECT id_cliente, nome_cliente, cpf_cliente FROM clientes WHERE id_cliente = ?;';
        const [rows] = await pool.query(sql, [idCliente]);
        return rows[0] || null;
    },

    criar: async (nome, cpfLimpo) => {
        const sql = 'INSERT INTO clientes (nome_cliente, cpf_cliente) VALUES (?, ?);';
        const [result] = await pool.query(sql, [nome, cpfLimpo]);
        return result;
    },

    atualizar: async (idCliente, nome, cpfLimpo) => {
        const sql = 'UPDATE clientes SET nome_cliente = ?, cpf_cliente = ? WHERE id_cliente = ?;';
        const [result] = await pool.query(sql, [nome, cpfLimpo, idCliente]);
        return result;
    },

    deletar: async (idCliente) => {
        const sql = 'DELETE FROM clientes WHERE id_cliente = ?;';
        const [result] = await pool.query(sql, [idCliente]);
        return result;
    }
};

module.exports = { clienteModel };