const express = require('express');
const healthRouter = require('./routes/health');

const app = express();

app.use(healthRouter);

module.exports = app;
