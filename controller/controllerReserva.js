const { Op } = require('sequelize');
const { Participante, Espaco, Reserva } = require('../model/modelos.js');
const Equipamento = require('../model/modeloEquipamento.js');

exports.cria_get = async function (req, res) {
    var id = req.params.id;
    const lista = await Equipamento.find(
        { _id: id },
        ['nome', 'categoria', 'quantidade_disponivel']
    );
    var equipamento = lista[0];

    var disponivel = equipamento && equipamento.quantidade_disponivel > 0;
    var espacos = [];

    if (disponivel) {
        espacos = await Espaco.findAll();
    }

    const contexto = {
        titulo_pagina: 'Realização de Reserva',
        equipamento: equipamento,
        disponivel: disponivel,
        espacos: espacos,
    };

    res.render('criaReserva', contexto);
};

exports.cria_post = async function (req, res) {
    var id = req.params.id;

    const participante = await Participante.findOne({
        where: { email: 'ana.martins@centro.com' },
    });

    var espaco_id = Number(req.body.espaco_id);
    var data_uso = new Date(req.body.data_uso + 'T12:00:00');

    const nova_reserva = await Reserva.create({
        data_uso: data_uso,
        periodo: req.body.periodo,
        quantidade: Number(req.body.quantidade),
        equipamento_mongodb_id: id,
        participante_id: participante.id,
        espaco_id: espaco_id,
    });

    const espaco = await Espaco.findByPk(espaco_id);
    const equipamento = await Equipamento.findById(id);

    const contexto = {
        titulo_pagina: 'Reserva Realizada',
        participante_nome: participante.nome,
        equipamento_nome: equipamento.nome,
        espaco_nome: espaco.nome,
        data_uso: nova_reserva.data_uso.toLocaleDateString('pt-BR'),
        periodo: nova_reserva.periodo,
        quantidade: nova_reserva.quantidade,
        status: nova_reserva.status,
    };

    res.render('confirmaReserva', contexto);
};

exports.gerenciar = async function (req, res) {
    const reservas_bd = await Reserva.findAll({
        where: {
            status: { [Op.in]: ['PENDENTE', 'CONFIRMADA', 'CANCELADA'] },
        },
        order: [['criado_em', 'DESC']],
    });

    var reservas = [];
    for (var i = 0; i < reservas_bd.length; i++) {
        var r = reservas_bd[i];
        var participante = await r.getParticipante();
        var espaco = await r.getEspaco();
        var equipamento = await Equipamento.findById(r.equipamento_mongodb_id);

        reservas.push({
            id: r.id,
            criado_em: r.criado_em.toLocaleDateString('pt-BR'),
            participante_nome: participante ? participante.nome : '',
            espaco_nome: espaco ? espaco.nome : '',
            equipamento_nome: equipamento ? equipamento.nome : '',
            data_uso: r.data_uso.toLocaleDateString('pt-BR'),
            periodo: r.periodo,
            quantidade: r.quantidade,
            status: r.status,
            atualizado_em: r.atualizado_em.toLocaleDateString('pt-BR'),
        });
    }

    const espacos_bd = await Espaco.findAll();
    var reservas_por_espaco = [];
    for (var j = 0; j < espacos_bd.length; j++) {
        var qtd = await espacos_bd[j].countReservas();
        reservas_por_espaco.push({
            nome: espacos_bd[j].nome,
            quantidade: qtd,
        });
    }

    const contexto = {
        titulo_pagina: 'Gerenciamento de Reservas',
        reservas: reservas,
        reservas_por_espaco: reservas_por_espaco,
    };

    res.render('gerenciaReservas', contexto);
};

exports.altera_status = async function (req, res) {
    var id = req.params.id;
    var status = req.params.status;

    await Reserva.update(
        { status: status },
        { where: { id: id } }
    );

    res.redirect('/reserva/gerenciar');
};