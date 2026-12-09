const pesquisa = document.querySelector("#pesquisa");
const resultado = document.querySelector(".resultados");

pesquisa.classList.add("sempesquisa")
pesquisa.addEventListener("input", () => {

    const termo = pesquisa.value.toLowerCase();

    if (termo === "") {

        resultado.innerHTML="";

        pesquisa.classList.add("sempesquisa");
        pesquisa.classList.remove("pesquisando");
    } else {
        const encontrados = receitas.filter(receita => 
            receita.ingredientes.some( ingredientes =>
                ingredientes.toLowerCase().includes(termo)
            ) || 
            receita.nome.toLowerCase().includes(termo)
        );
        console.log(encontrados);

        resultado.innerHTML = "";

        encontrados.forEach(receitas => {
            const receiptPrefix = document.baseURI.includes("/html/") ? "" : "html/";
            resultado.innerHTML += `<a class="resultadosreceitas" href="${receitas.site ? receiptPrefix + 'receita.html' : '#'}">${receitas.ingredientes}: ${receitas.nome}</a>`;
        });

        pesquisa.classList.add("pesquisando")
    }
});
