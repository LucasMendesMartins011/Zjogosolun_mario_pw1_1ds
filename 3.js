document.addEventListener('DOMContentLoaded', function() {
    // Array com as imagens do carrossel do mapa
    const imagensMapa = [
        "img/fotocmapa1 (1).svg",
        "img/fotocmapa2 (1).svg", 
        "img/fotocmapa3 (1).svg"
    ];

    // Array com os textos para cada mapa
    const textosMapa = [
        "misteriosa máquina revela um universo<br>cheio de enigmas. Cada engrenagem brilha e muda,<br>pois o tempo se distorce conforme Elis avança,<br>resolvendo segredos pra salvar o mundo.",
        "resolva puzzles e enigmas para obter dados<br>secretos escondidos nos sistemas. Cada código<br>revela senhas e sequências que devem ser ligadas<br>com precisão para salvar o planeta.",
        "viaje no tempo para tentar conscientizar todos<br>mas cuidado durante a jornada espacial. A cada<br>salto, o universo muda e pode te fazer perder na<br>imensidão — siga atento ao caminho certo."
    ];

    // Elementos
    const imagemAtual = document.querySelector('.fcfotos img');
    const textoAtual = document.querySelector('.pmapa p');
    const botaoDireita = document.querySelector('.seta1 img'); // seta direita
    const botaoEsquerda = document.querySelector('.seta2 img'); // seta esquerda

    let indiceAtual = 0;

    // Função para atualizar imagem E texto
    function atualizarMapa() {
        imagemAtual.src = imagensMapa[indiceAtual];
        textoAtual.innerHTML = textosMapa[indiceAtual];
    }

    // Botão DIREITA - próxima imagem
    botaoDireita.addEventListener('click', function() {
        indiceAtual++;
        if (indiceAtual >= imagensMapa.length) {
            indiceAtual = 0; // Volta para a primeira
        }
        atualizarMapa();
    });

    // Botão ESQUERDA - imagem anterior
    botaoEsquerda.addEventListener('click', function() {
        indiceAtual--;
        if (indiceAtual < 0) {
            indiceAtual = imagensMapa.length - 1; // Vai para a última
        }
        atualizarMapa();
    });

    // Iniciar com a primeira imagem e texto
    atualizarMapa();
});

