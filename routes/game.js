const express = require('express');
const gameController = require('../controllers/gameController');
const gameRouter = express.Router();


gameRouter.get('/games', gameController.gameController);


module.exports = gameRouter;