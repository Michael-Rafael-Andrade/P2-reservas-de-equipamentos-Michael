// Importa o ODM Mongoose para conexao com o MongoDB
const mongoose = require('mongoose');

// Endereco local do banco nao relacional do projeto
const url = 'mongodb://127.0.0.1:27017/reservas_equipamentos';

// Estabelece a conexao assincrona com o MongoDB
mongoose
    .connect(url)
    .then(() => {
        console.log('Conexao com MongoDB estabelecida.');
    })
    .catch((erro) => {
        console.error('Erro ao conectar MongoDB:', erro);
    });

// Exporta a instancia configurada do Mongoose
module.exports = mongoose;