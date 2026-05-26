const output = document.getElementById("output");

async function listarOrigem() {

    output.innerText = "Carregando arquivos origem...";

    const response = await fetch("/list-origin");

    const data = await response.json();

    output.innerText = JSON.stringify(data, null, 2);
}

async function listarDestino() {

    output.innerText = "Carregando blobs...";

    const response = await fetch("/list-destination");

    const data = await response.json();

    output.innerText = JSON.stringify(data, null, 2);
}

async function migrarArquivos() {

    output.innerText = "Migrando arquivos...";

    const response = await fetch("/migrate");

    const data = await response.json();

    output.innerText = JSON.stringify(data, null, 2);
}