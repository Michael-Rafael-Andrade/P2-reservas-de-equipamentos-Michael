var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex');

/* GET home page. */
router.get('/', controllerIndex.get_tela_inicial);
/* GET povoamento inicial dos bancos */
router.get('/povoamento', controllerIndex.povoamento);

module.exports = router;
