const fs = require('fs');
const path = require('path');

class DeleteFileController {
  handle(req, res) {
    const { name } = req.params;

    const filePath = path.resolve(__dirname, '../../storage', name);

    fs.unlink(filePath, (err) => {
      if (err) {
        return res.status(404).json({
          error: 'Arquivo não encontrado'
        });
      }

      return res.json({
        message: 'Arquivo deletado com sucesso'
      });
    });
  }
}

module.exports = new DeleteFileController();