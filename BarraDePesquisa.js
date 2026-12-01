const pesquisa = document.getElementById("pesquisa");
const resultado = document.querySelector(".resultados");

pesquisa.addEventListener("input", () => {

    const termo = pesquisa.value.toLowerCase();

    if (termo === "") {
        resultado.innerHTML="";
    } else {
        const encontrados = receitas.filter(receita => 
            receita.ingredientes.some( ingredientes =>
                ingredientes.toLowerCase().includes(termo)
            )
        );
        console.log(encontrados);

        resultado.innerHTML = "";

        encontrados.forEach(receitas => { 
            resultado.innerHTML += `<a class="resultadosreceitas" href="${receitas.site}">${receitas.nome}</a>`;
        });
    }
});
