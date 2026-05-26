const express = require("express");
require("dotenv").config();
const path = require("path");

const { listFiles, downloadFile } = require("./services/googleService");

const { uploadFile, listBlobs } = require("./services/azureService");

const app = express();

app.use(express.static("public"));

app.get("/list-origin", async (req, res) => {

    const files = await listFiles();

    res.json(files);
});

app.get("/list-destination", async (req, res) => {

    const blobs = await listBlobs();

    res.json(blobs);
});

app.get("/migrate", async (req, res) => {

    try {

        const files = await listFiles();

        let resultados = [];

        for (const file of files) {

            console.log(`Processando: ${file.name}`);

            const filePath = await downloadFile(file.id, file.name);

            const uploaded = await uploadFile(filePath, file.name);

            resultados.push({
                arquivo: file.name,
                status: uploaded ? "sucesso" : "erro"
            });
        }

        res.json(resultados);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            erro: error.message
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});