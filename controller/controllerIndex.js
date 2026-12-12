
exports.get_tela_inicial = function(req, res){
    const contexto = {
        titulo_pagina: 'Prova p2 em desenvolvimento', 
    }

    // renderiza a view passando o contexto
    res.render('index', contexto);
}