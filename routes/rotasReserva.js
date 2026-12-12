var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js');

/* GET cria reserva. */
router.get('/cria/:id', controllerReserva.cria_get);

/* POST cria reserva. */
router.post('/cria/:id', controllerReserva.cria_post);

/* GET gerenciar reservas. */
router.get('/gerenciar', controllerReserva.gerenciar);

/* GET altera status reserva. */
router.get('/status/:id/:status', controllerReserva.altera_status);

module.exports = router;