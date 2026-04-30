const express = require('express');
const routes = express.Router();

const CreateFileController = require('../app/Controllers/CreateFileController');
const DeleteFileController = require('../app/Controllers/DeleteFileController');

// teste
routes.get('/', (req, res) => {
  res.send('API funcionando');
});

// rota para criar arquivo
routes.post('/files', (req, res) => {
  return CreateFileController.handle(req, res);
});

// rota para deletar arquivo
routes.delete('/files/:name', (req, res) => {
  return DeleteFileController.handle(req, res);
});

module.exports = routes;