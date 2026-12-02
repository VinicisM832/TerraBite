// =========================================================
// boasvindas.js — Mostra "Bem-Vindo(a) Nome!" na Home
// O nome é salvo pelo script.js quando o cadastro é concluído.
// =========================================================

const USAR_APENAS_PRIMEIRO_NOME = true;

const caixaBoasVindas = document.getElementById("boas-vindas");

if (caixaBoasVindas) {

    let nome = "";

    try {
        nome = (localStorage.getItem("terrabite_nome") || "").trim();
    } catch (erro) {
        nome = "";
    }

    if (nome) {

        if (USAR_APENAS_PRIMEIRO_NOME) {
            nome = nome.split(/\s+/)[0];
        }

        // Primeira letra de cada palavra maiúscula (maria -> Maria)
        nome = nome
            .toLowerCase()
            .replace(/(^|\s)\S/g, letra => letra.toUpperCase());

        // textContent (e não innerHTML) evita que o nome digitado
        // seja interpretado como código HTML
        caixaBoasVindas.textContent = "Bem-Vindo(a) " + nome + "!";
        caixaBoasVindas.hidden = false;
    }
}
