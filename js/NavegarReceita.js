const lista = document.getElementById("grid-receitas");

if (receitas.length === 0) {
    lista.innerHTML = "<p>Nenhuma receita cadastrada.</p>";
} 

else {
    receitas.forEach(receitas=>{
        lista.innerHTML += `
        <a class="card-receita" href="${receitas.site}">
        
            <img src="${receitas.imagem}" alt:"${receitas.alt}">

            <h3>${receitas.nome}</h3>

            <p class="descricao">${receitas.descrição}</p>

            <div class="tags">
                <span>${receitas.ingredientes}</span>
            </div>

            <div class="info">
                <div>
                    <img src="../icons/relógio.png" alt="Tempo">
                    <span>${receitas.tempo} min</span>
                </div>

                <div>
                    <img src="../pictures/estrela.png" alt="Estrela">
                    <span>${receitas.nota.toFixed(1)}</span>
                </div>
            </div>
        </a>
        `;
    }); 
}

/*<script>
    (function () {
        const chave = "terraBiteReceitasVisitadas";
        const cards = document.querySelectorAll("[data-receita]");
        let visitadas = [];

        try {
            visitadas = JSON.parse(localStorage.getItem(chave)) || [];
        } catch (erro) {
            visitadas = [];
        }

        cards.forEach(function (card) {
            const id = card.dataset.receita;

            card.appendChild(window.TerraBiteSalvas.criarBotao({
                id: id,
                titulo: card.querySelector("h3").textContent,
                imagem: card.querySelector("img").src
            }));

            if (visitadas.includes(id)) {
                card.classList.add("receita-visitada");
            }

            card.addEventListener("click", function () {
                if (!visitadas.includes(id)) visitadas.push(id);

                try {
                    localStorage.setItem(chave, JSON.stringify(visitadas));
                } catch (erro) {
                    card.classList.add("receita-visitada");
                }

                if (card.tagName !== "A") {
                    window.location.href = "receita.html?receita=" + encodeURIComponent(id);
                }
            });
        });
    })();
</script> */