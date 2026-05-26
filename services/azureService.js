const { BlobServiceClient } = require("@azure/storage-blob");
const fs = require("fs");

const connectionString = process.env.AZURE_CONNECTION_STRING;

const containerName = process.env.CONTAINER_NAME;

const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);

async function uploadFile(filePath, fileName) {

    try {

        const containerClient = blobServiceClient.getContainerClient(containerName);

        await containerClient.createIfNotExists();

        const blockBlobClient = containerClient.getBlockBlobClient(fileName);

        const fileBuffer = fs.readFileSync(filePath);

        await blockBlobClient.upload(fileBuffer, fileBuffer.length);

        console.log(`Upload concluído: ${fileName}`);

        return true;

    } catch (error) {

        console.log("Erro upload Azure:", error.message);

        return false;
    }
}

async function listBlobs() {

    try {

        const containerClient = blobServiceClient.getContainerClient(containerName);

        let arquivos = [];

        for await (const blob of containerClient.listBlobsFlat()) {
            arquivos.push(blob.name);
        }

        return arquivos;

    } catch (error) {

        console.log("Erro ao listar blobs:", error.message);

        return [];
    }
}

module.exports = {
    uploadFile,
    listBlobs,
};