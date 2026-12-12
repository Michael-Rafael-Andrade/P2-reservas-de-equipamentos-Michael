var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js');

/* GET detalhes equipamento. */
router.get('/detalhes/:id', controllerEquipamento.detalhes);

/* GET altera quantidade. */
router.get('/altera/:id', controllerEquipamento.altera_get);

/* POST altera quantidade. */
router.post('/altera/:id', controllerEquipamento.altera_post);

/* GET dashboard equipamentos. */
router.get('/dashboard', controllerEquipamento.dashboard);

module.exports = router;