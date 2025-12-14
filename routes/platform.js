const express = require('express');
const platformController = require('../controllers/platformController');
const platformRouter = express.Router();

platformRouter.get('/categories', platformController);

module.exports = platformRouter;
