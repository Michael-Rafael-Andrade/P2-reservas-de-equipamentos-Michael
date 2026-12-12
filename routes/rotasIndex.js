var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex');

/* GET home page - página inicial */
router.get('/', controllerIndex.get_tela_inicial);
/* POST pesquisa por indice de texto no MongoDB */
// router.post('/', controllerIndex.post_pesquisa);

/* GET povoamento inicial dos bancos */
router.get('/povoamento', controllerIndex.povoamento);

module.exports = router;
