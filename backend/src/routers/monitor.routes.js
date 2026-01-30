const express = require('express');
const monitorRouter = express.Router();
const monitorController = require('../controllers/monitor.controller');


monitorRouter.get('/live',monitorController.live);
monitorRouter.get('/date',monitorController.day);


module.exports = monitorRouter;