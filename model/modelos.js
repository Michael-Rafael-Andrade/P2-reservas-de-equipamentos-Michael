const { DataTypes, Model } = require('sequelize');
const sequelize = require('./server.js');

class Participante extends Model { } // classe herdando de model

Participante.init( // construtor com a definição dos atributos
    {

    },
    {
        // configurações adicionais do modelo
        sequelize, // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual o nome da classe
        createdAt: 'criado_em', // nome do atributo 'createdAt'
        updatetAt: 'atualizado_em' // nome do atributo 'updatedAt'
    },

);

class Espaco extends Model { } // classe herdando de model

Espaco.init(
    {

    },
    {
        // configurações aidicionais do modelo
        sequelize, // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual ao nome da classe
        createdAt: 'criado_em', // nome do atributo 'createdAt'
        updatedAt: 'atualizado_em', // nome do atributo 'updatedAt'
    },
);

// Relacionamento





// sincronizar o modelo criado com o banco de dados
sequelize.sync({ alter: true }).then(() => {
    // alter true, para aplicar alterações de código no BD
    console.log('Modelos sincronizados com o banco de dados.');
}).catch((error) => {
    console.error('Erro ao sincronizar modelos com o banco de dados: ', error);
})

module.exports = { Participante, Espaco };