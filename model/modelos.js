const { DataTypes, Model } = require('sequelize');
const sequelize = require('./server.js');

class Participante extends Model { } // classe herdando de model

Participante.init( // construtor com a definição dos atributos
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nome: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        telefone: {
            type: DataTypes.STRING,
            allowNull: true, // opcional (permite nulo)
        },
    },
    {
        // configurações adicionais do modelo
        sequelize, // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual o nome da classe
        createdAt: 'criado_em', // nome do atributo 'createdAt'
        updatedAt: 'atualizado_em' // nome do atributo 'updatedAt'
    },

);

class Espaco extends Model { } // classe herdando de model

Espaco.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nome: {
            type: DataTypes.STRING,
            allowNull: false, // obrigatório
        },
        localizacao: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        capacidade_pessoas: {
            type: DataTypes.INTEGER,
            allowNull: false, // obrigatório
        },
    },
    {
        // configurações aidicionais do modelo
        sequelize, // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual ao nome da classe
        createdAt: 'criado_em', // nome do atributo 'createdAt'
        updatedAt: 'atualizado_em', // nome do atributo 'updatedAt'
    },
);

class Reserva extends Model { } // classe herdando de model

Reserva.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        data_uso: {
            type: DataTypes.DATE,
            allowNull: false, // obrigatório
        },
        periodo: {
            type: DataTypes.ENUM('MANHA', 'TARDE', 'NOITE'),
            allowNull: false,
            // valores utilizados na aplicação: MANHA, TARDE, NOITE
        },
        quantidade: {
            type: DataTypes.INTEGER,
            allowNull: false, // obrigatório
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false, // obrigatório
            // valor padrão PENDENTE
            defaultValue: "PENDENTE",
        },
        equipamento_mongodb_id: {
            type: DataTypes.STRING,
            allowNull: false, // obrigatório
            // armazenar o _id do equipamento do MongoDB convertido para texto
            comment: "Armazena o _id do equipamento do MongoDB convertido para texto",
        },
    },
    {
        // configurações aidicionais do modelo
        sequelize, // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual ao nome da classe
        createdAt: 'criada_em', // nome do atributo 'createdAt'
        updatedAt: 'atualizada_em', // nome do atributo 'updatedAt'
    },
);

// Relacionamentos:
// Relacionamento 1:N (Participante -> Reserva)
Participante.hasMany(Reserva, {
    foreignKey: {
        name: 'participante_id',
        allowNull: false,
    },
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});

Reserva.belongsTo(Participante, {
    foreignKey: {
        name: 'participante_id',
        allowNull: false,
    },
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});

// Relacionamento 1:N (Espaco -> Reserva)
Espaco.hasMany(Reserva, {
    foreignKey: {
        name: 'espaco_id',
        allowNull: false,
    },
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});

Reserva.belongsTo(Espaco, {
    foreignKey: {
        name: 'espaco_id',
        allowNull: false,
    },
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});



// sincronizar o modelo criado com o banco de dados
sequelize.sync({ alter: true }).then(() => {
    // alter true, para aplicar alterações de código no BD
    console.log('Modelos sincronizados com o banco de dados.');
}).catch((error) => {
    console.error('Erro ao sincronizar modelos com o banco de dados: ', error);
})

module.exports = { Participante, Espaco, Reserva };