const express = require('express');
const ingestRouter = express.Router();
const ingestController = require('../controllers/ingest.controller');


ingestRouter.post('/',ingestController.ingest);

module.exports = ingestRouter;