const fs = require("fs");
const path = require("path");

// Caminho da pasta que será organizada
const folderPath = "./arquivos";

// Lê todos os arquivos da pasta
fs.readdir(folderPath, (err, files) => {
  if (err) {
    console.error("Erro ao ler a pasta:", err);
    return;
  }

  files.forEach((file) => {
    const ext = path.extname(file).slice(1); // pega extensão sem o ponto
    const extFolder = path.join(folderPath, ext);

    // Cria a pasta da extensão, se não existir
    if (!fs.existsSync(extFolder)) {
      fs.mkdirSync(extFolder);
    }

    // Move o arquivo para a pasta correspondente
    const oldPath = path.join(folderPath, file);
    const newPath = path.join(extFolder, file);

    fs.rename(oldPath, newPath, (err) => {
      if (err) console.error(`Erro ao mover ${file}:`, err);
      else console.log(`Arquivo ${file} movido para /${ext}`);
    });
  });
});
