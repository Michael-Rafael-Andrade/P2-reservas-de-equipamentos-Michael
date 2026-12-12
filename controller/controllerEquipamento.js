const Equipamento = require('../model/modeloEquipamento.js');

exports.detalhes = async function (req, res) {
    var id = req.params.id;
    var equipamento = await Equipamento.findById(id);

    var lista_detalhes = [];
    if (equipamento && equipamento.detalhes) {
        var chaves = Object.keys(equipamento.detalhes);
        for (var i = 0; i < chaves.length; i++) {
            var chave = chaves[i];
            lista_detalhes.push({
                chave: chave,
                valor: equipamento.detalhes[chave],
            });
        }
    }

    const contexto = {
        titulo_pagina: 'Detalhes do Equipamento',
        equipamento: equipamento,
        lista_detalhes: lista_detalhes,
    };

    res.render('detalhesEquipamento', contexto);
};

exports.altera_get = async function (req, res) {
    var id = req.params.id;
    var equipamento = await Equipamento.findById(id);

    const contexto = {
        titulo_pagina: 'Alteração de Quantidade Disponível',
        id: equipamento._id,
        nome: equipamento.nome,
        quantidade_disponivel: equipamento.quantidade_disponivel,
    };

    res.render('alteraQuantidade', contexto);
};

exports.altera_post = async function (req, res) {
    var id = req.params.id;

    await Equipamento.updateOne(
        { _id: id },
        { quantidade_disponivel: Number(req.body.quantidade_disponivel) }
    );

    res.redirect('/equipamento/detalhes/' + id);
};

exports.dashboard = async function (req, res) {
    const total = await Equipamento.countDocuments({});
    const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 });
    const baixa_disponibilidade = await Equipamento.countDocuments({
        quantidade_disponivel: { $gt: 0, $lt: 3 },
    });
    const disponiveis_3_ou_mais = await Equipamento.countDocuments({
        quantidade_disponivel: { $gte: 3 },
    });

    const total_audio = await Equipamento.countDocuments({ categoria: 'AUDIO' });
    const total_video = await Equipamento.countDocuments({ categoria: 'VIDEO' });
    const total_informatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' });

    const contexto = {
        titulo_pagina: 'Dashboard de Equipamentos',
        total: total,
        indisponiveis: indisponiveis,
        baixa_disponibilidade: baixa_disponibilidade,
        disponiveis_3_ou_mais: disponiveis_3_ou_mais,
        total_audio: total_audio,
        total_video: total_video,
        total_informatica: total_informatica,
    };

    res.render('dashboardEquipamentos', contexto);
};