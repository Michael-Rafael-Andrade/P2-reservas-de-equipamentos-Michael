// Importa o Mongoose ja conectado ao MongoDB
const mongoose = require('./serverMongo.js');

// Define o esquema da colecao de equipamentos
const EquipamentoSchema = new mongoose.Schema(
    {
        // Nome do equipamento (obrigatorio)
        nome: {
            type: String,
            required: true,
        },
        // Categoria restrita aos valores do enunciado
        categoria: {
            type: String,
            required: true,
            // enum: ['AUDIO', 'VIDEO', 'INFORMATICA'],
        },
        // Quantidade em estoque (minimo 0)
        quantidade_disponivel: {
            type: Number,
            required: true,
            min: 0,
        },
        // Campo misto para atributos variados em JSON
        detalhes: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },
    },
    {
        // Timestamps com nomes personalizados
        collection: 'equipamento',
        timestamps: {
            createdAt: 'criado_em',
            updatedAt: 'atualizado_em',
        },
    }
);

// Cria indice de texto no campo nome para buscas
EquipamentoSchema.index({ nome: 'text' });

// Compila o modelo Equipamento a partir do schema
const Equipamento = mongoose.model('Equipamento', EquipamentoSchema);

// Exporta o modelo para uso nos controllers
module.exports = Equipamento;