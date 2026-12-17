// eslint-disable-next-line no-undef
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Works on my machine.');
});

// eslint-disable-next-line no-undef
module.exports = app;
