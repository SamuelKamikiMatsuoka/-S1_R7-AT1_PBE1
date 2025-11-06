const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'loja_db',
    port: '3306',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});



(async () => {
    try {
        const connection = await pool.getConnection();
        console.log('conexão com MYSQL BEM SUCEDIDA');
        connection.release();

    } catch (error) {
        console.error(`Erro ao conectar com o banco de dados: ${error}`)
    }
})();


module.exports = { pool };