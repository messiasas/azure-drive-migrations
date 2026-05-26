const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");

const KEYFILEPATH = path.join(__dirname, "../credentials.json");

const SCOPES = ["https://www.googleapis.com/auth/drive.readonly"];

const auth = new google.auth.GoogleAuth({
    keyFile: KEYFILEPATH,
    scopes: SCOPES,
});

const drive = google.drive({
    version: "v3",
    auth,
});

// ID da pasta do Google Drive
const FOLDER_ID = process.env.GOOGLE_FOLDER_ID;

async function listFiles() {
    try {

        const response = await drive.files.list({
            q: `'${FOLDER_ID}' in parents and trashed=false`,
            fields: "files(id, name)",
        });

        return response.data.files;

    } catch (error) {
        console.log("Erro ao listar arquivos:", error.message);
        return [];
    }
}

async function downloadFile(fileId, fileName) {

    const filePath = path.join(__dirname, "../uploads", fileName);

    const dest = fs.createWriteStream(filePath);

    await drive.files.get(
        {
            fileId: fileId,
            alt: "media",
        },
        {
            responseType: "stream",
        }
    ).then(res => {

        return new Promise((resolve, reject) => {

            res.data
                .on("end", () => {
                    console.log(`Download concluído: ${fileName}`);
                    resolve();
                })
                .on("error", err => {
                    console.log("Erro download:", err);
                    reject(err);
                })
                .pipe(dest);

        });

    });

    return filePath;
}

module.exports = {
    listFiles,
    downloadFile,
};