// import express
const express = require('express');
const { embedDocs } = require('../controllers/docController');

// create a new router
const docRouter = express.Router();

docRouter.post('/embed', embedDocs);

// export the router
module.exports = docRouter;