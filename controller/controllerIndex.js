const { Participante, Espaco, Reserva } = require('../model/modelos.js');
const Equipamento = require('../model/modeloEquipamento.js');

exports.get_tela_principal = async function (req, res) {
    const equipamentos = await Equipamento.find({},
        ['nome', 'categoria', 'quantidade_disponivel'],
        { sort: { nome: 1 }, limit: 6 }
    );

    const contexto = {
        titulo_pagina: 'Centro de Atividades',
        equipamentos: equipamentos,
        pesquisa: false,
        termo: '',
    };

    res.render('index', contexto);
};

exports.pesquisa = async function (req, res) {
    var termo = req.body.termo ? req.body.termo.trim() : '';

    if (termo == '') {
        return res.redirect('/');
    }

    const equipamentos = await Equipamento.find(
        { $text: { $search: termo } },
        ['nome', 'categoria', 'quantidade_disponivel'],
        { sort: { nome: 1 }, limit: 6 }
    );

    const contexto = {
        titulo_pagina: 'Resultados para "' + termo + '"',
        equipamentos: equipamentos,
        pesquisa: true,
        termo: termo,
    };

    res.render('index', contexto);
};

exports.povoamento = async function (req, res) {

    // Garantir que não seja criado duplicatas
    await Reserva.destroy({ where: {} });
    await Participante.destroy({ where: {} });
    await Espaco.destroy({ where: {} });
    // await Equipamento.deleteMany({});

    const equipamentos_existentes = await Equipamento.find({});
    for (var i = 0; i < equipamentos_existentes.length; i++) {
        await Equipamento.deleteOne({ _id: equipamentos_existentes[i]._id });
    }

    // 3 Participantes
    const participante1 = await Participante.create({
        nome: 'Ana Martins',
        email: 'ana.martins@centro.com',
        telefone: '32999001122',
    });

    const participante2 = await Participante.create({
        nome: 'Bruno Silva',
        email: 'bruno.silva@centro.com',
        telefone: '32999003344',
    });

    const participante3 = await Participante.create({
        nome: 'Carla Souza',
        email: 'carla.souza@centro.com',
        telefone: '32999005566',
    });

    // 3 Espaços
    const espaco1 = await Espaco.create({
        nome: 'Auditório',
        localizacao: 'Térreo',
        capacidade_pessoas: 150,
    });

    const espaco2 = await Espaco.create({
        nome: 'Laboratório',
        localizacao: '1º Andar',
        capacidade_pessoas: 30,
    });

    const espaco3 = await Espaco.create({
        nome: 'Sala de Reuniões',
        localizacao: '2º Andar',
        capacidade_pessoas: 40,
    });

    // 10 Equipamentos distintos (AUDIO, VIDEO, INFORMATICA; >= 2 detalhes; qtd 0, 1..2, >= 3)
    await Equipamento.create({
        nome: 'Caixa de Som Portátil',
        categoria: 'AUDIO',
        quantidade_disponivel: 0,
        detalhes: {
            potencia: '150W RMS',
            bateria: '8 horas',
        },
    });

    await Equipamento.create({
        nome: 'Computador Desktop',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 3,
        detalhes: {
            processador: 'Intel Core i5',
            memoria: '16 GB',
            armazenamento: 'SSD 512 GB',
        },
    });

    await Equipamento.create({
        nome: 'Câmera de Vídeo',
        categoria: 'VIDEO',
        quantidade_disponivel: 4,
        detalhes: {
            resolucao: '4K Ultra HD',
            zoom: '20x',
        },
    });

    const eqMesaSom = await Equipamento.create({
        nome: 'Mesa de Som',
        categoria: 'AUDIO',
        quantidade_disponivel: 3,
        detalhes: {
            canais: '12 canais',
            efeitos: 'Reverb e Delay',
        },
    });

    const eqMicrofone = await Equipamento.create({
        nome: 'Microfone sem Fio',
        categoria: 'AUDIO',
        quantidade_disponivel: 2,
        detalhes: {
            frequencia: 'UHF',
            alcance: '50 metros',
        },
    });

    await Equipamento.create({
        nome: 'Monitor',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 6,
        detalhes: {
            tela: '24 polegadas',
            conexao: 'HDMI',
        },
    });

    const eqProjetor = await Equipamento.create({
        nome: 'Projetor Multimídia',
        categoria: 'VIDEO',
        quantidade_disponivel: 2,
        detalhes: {
            lumens: '3600 ANSI Lumens',
            resolucao: 'Full HD 1080p',
            saidas: 'HDMI e VGA',
        },
    });

    await Equipamento.create({
        nome: 'Tela de Projeção',
        categoria: 'VIDEO',
        quantidade_disponivel: 0,
        detalhes: {
            dimensoes: '2,00m x 1,50m',
            tipo: 'Retrátil',
        },
    });

    await Equipamento.create({
        nome: 'Notebook',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 5,
        detalhes: {
            processador: 'AMD Ryzen 5',
            memoria: '16 GB',
            armazenamento: 'SSD 512 GB',
        },
    });

    await Equipamento.create({
        nome: 'Roteador Wi-Fi',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 1,
        detalhes: {
            padrao: 'Wi-Fi 6',
            portas: '4 portas Gigabit',
        },
    });

    // Reservas de exemplo (1 em cada espaço, 1 equipamento por reserva, 3 status)
    await Reserva.create({
        data_uso: new Date('2026-12-10T12:00:00'),
        periodo: 'MANHA',
        quantidade: 1,
        status: 'PENDENTE',
        equipamento_mongodb_id: eqMicrofone._id.toString(),
        participante_id: participante1.id,
        espaco_id: espaco1.id,
    });

    await Reserva.create({
        data_uso: new Date('2026-12-11T12:00:00'),
        periodo: 'TARDE',
        quantidade: 1,
        status: 'CONFIRMADA',
        equipamento_mongodb_id: eqMesaSom._id.toString(),
        participante_id: participante2.id,
        espaco_id: espaco3.id,
    });

    await Reserva.create({
        data_uso: new Date('2026-12-12T12:00:00'),
        periodo: 'NOITE',
        quantidade: 1,
        status: 'CANCELADA',
        equipamento_mongodb_id: eqProjetor._id.toString(),
        participante_id: participante3.id,
        espaco_id: espaco2.id,
    });

    res.redirect('/');
};