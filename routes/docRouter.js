// import express
const express = require('express');
const { embedDocs, askQuestion } = require('../controllers/docController');

// create a new router
const docRouter = express.Router();

docRouter.post('/embed', embedDocs);
docRouter.post('/ask', askQuestion);

// export the router
module.exports = docRouter;