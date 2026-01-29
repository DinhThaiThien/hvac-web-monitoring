const express = require('express');
const monitorRouter = express.Router();
const monitorController = require('../controllers/monitor.controller');


monitorRouter.get('/live',monitorController.live);

module.exports = monitorRouter;