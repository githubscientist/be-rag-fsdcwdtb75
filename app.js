// create an Express application
const express = require('express');
const docRouter = require('./routes/docRouter');

const app = express();

// parse the incoming JSON requests
app.use(express.json());

app.use('/api/v1/docs', docRouter);

// export the Express application
module.exports = app;