// Importa os modelos relacionais do MySQL (Sequelize)
const { Participante, Espaco, Reserva } = require('../model/modelos.js');

// Importa o modelo não relacional do MongoDB
const Equipamento = require('../model/modeloEquipamento.js');

// GET Home page - página principal
exports.get_tela_inicial = async function (req, res) {
    const contexto = {
        titulo_pagina: 'Reserva de Equipamentos',
    };

    res.render('index', contexto);
};


// Povoa os bancos MySQL e MongoDB com dados iniciais
exports.povoamento = async function (req, res) {
    // Insere 3 participantes no MySQL
    const participantes = await Participante.bulkCreate([
        {
            nome: 'Ana Martins',
            email: 'ana.martins@evento.com',
            telefone: '32999001122',
        },
        {
            nome: 'Carla Souza',
            email: 'carla.souza@evento.com',
            telefone: '32999005566',
        },
        {
            nome: 'Bruno Silva',
            email: 'bruno.silva@evento.com',
            telefone: '32999003344',
        },
    ]);

    // Insere 3 espacos no MySQL
    const espacos = await Espaco.bulkCreate([
        {
            nome: 'Auditorio',
            capacidade_pessoas: 150,
        },
        {
            nome: 'Sala de Reuniões',
            capacidade_pessoas: 40,
        },
        {
            nome: 'Laboratorio',
            capacidade_pessoas: 30,
        },
    ]);

    // Insere 10 equipamentos distintos no MongoDB
    const equipamentos = await Equipamento.insertMany([
        {
            nome: 'Projetor Epson PowerLite X49',
            categoria: 'VIDEO',
            quantidade_disponivel: 4,
            detalhes: {
                lumens: '3600 ANSI',
                resolucao: 'XGA 1024x768',
                saidas: 'HDMI e VGA',
            },
        },
        {
            nome: 'Projetor BenQ Full HD MH550',
            categoria: 'VIDEO',
            quantidade_disponivel: 0,
            detalhes: {
                lumens: '3500 ANSI',
                resolucao: '1920x1080',
            },
        },
        {
            nome: 'Camera Sony Handycam 4K',
            categoria: 'VIDEO',
            quantidade_disponivel: 2,
            detalhes: {
                resolucao: '4K UHD',
                zoom_optico: '20x',
            },
        },
        {
            nome: 'Tela de Projecao Retratil',
            categoria: 'VIDEO',
            quantidade_disponivel: 3,
            detalhes: {
                polegadas: 120,
                formato: '16:9',
            },
        },
        {
            nome: 'Caixa de Som JBL EON615',
            categoria: 'AUDIO',
            quantidade_disponivel: 5,
            detalhes: {
                potencia: '1000W RMS',
                conectividade: 'XLR e Bluetooth',
            },
        },
        {
            nome: 'Microfone Sem Fio Shure BLX24',
            categoria: 'AUDIO',
            quantidade_disponivel: 2,
            detalhes: {
                alcance: '90 metros',
                frequencia: 'UHF',
            },
        },
        {
            nome: 'Mesa de Som Yamaha MG12XU',
            categoria: 'AUDIO',
            quantidade_disponivel: 0,
            detalhes: {
                canais: 12,
                efeitos_digitais: true,
            },
        },
        {
            nome: 'Notebook Dell Latitude 5430',
            categoria: 'INFORMATICA',
            quantidade_disponivel: 6,
            detalhes: {
                processador: 'Intel Core i5',
                memoria_ram: '16GB',
                armazenamento: '512GB SSD',
            },
        },
        {
            nome: 'Roteador Wi-Fi 6 TP-Link AX55',
            categoria: 'INFORMATICA',
            quantidade_disponivel: 1,
            detalhes: {
                velocidade: '3000 Mbps',
                bandas: 'Dual Band',
            },
        },
        {
            nome: 'Switch Gigabit 16 Portas',
            categoria: 'INFORMATICA',
            quantidade_disponivel: 3,
            detalhes: {
                portas: 16,
                taxa_transferencia: '1000 Mbps',
            },
        },
    ]);

    // Insere 3 reservas usando os IDs gerados
    await Reserva.bulkCreate([
        {
            data_uso: new Date('2026-12-15T09:00:00'),
            periodo: 'MANHA',
            quantidade: 1,
            status: 'PENDENTE',
            participante_id: participantes[0].id,
            espaco_id: espacos[0].id,
            equipamento_mongodb_id:
                equipamentos[0]._id.toString(),
        },
        {
            data_uso: new Date('2026-12-16T14:00:00'),
            periodo: 'TARDE',
            quantidade: 2,
            status: 'CONFIRMADA',
            participante_id: participantes[1].id,
            espaco_id: espacos[1].id,
            equipamento_mongodb_id:
                equipamentos[4]._id.toString(),
        },
        {
            data_uso: new Date('2026-12-17T19:00:00'),
            periodo: 'NOITE',
            quantidade: 1,
            status: 'CANCELADA',
            participante_id: participantes[2].id,
            espaco_id: espacos[2].id,
            equipamento_mongodb_id:
                equipamentos[7]._id.toString(),
        },
    ]);

    // Redireciona para a tela principal após povoar
    res.redirect('/');
};