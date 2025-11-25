function teste() {
    return fetch("https://www.sanrio.com.br/")
        .then((response) => {
            if (!response.ok) {
                throw new Error("Chamada HTTP falhou");
            }
            return response.text();
        })
        .then((dados) => {
            let parser = new DOMParser();
            let doc = parser.parseFromString(dados, "text/html");
            return doc;
        })
        .catch((erro) => {
            alert("Erro ao buscar dados: " + erro);
        });
}

function raspar(doc) {
    if (!doc) return;

    let personagens = doc.querySelectorAll(".character-text");
    let menu = document.getElementById("menu");
    let tela = document.getElementById("tela");

    menu.innerHTML = "";

    personagens.forEach((elem) => {
        let titulo = elem.querySelector("h3") || elem.querySelector("strong");
        let nomePersonagem = titulo ? titulo.innerText : "Personagem";

        let botao = document.createElement("button");
        botao.className = "btn-personagem";
        botao.innerText = nomePersonagem;
        botao.addEventListener("click", () => {
            tela.innerHTML = elem.innerHTML;
            document.querySelectorAll(".btn-personagem").forEach(b => b.classList.remove("ativo"));
            botao.classList.add("ativo");
        });

        menu.appendChild(botao);
    });
}

teste().then((doc) => raspar(doc));