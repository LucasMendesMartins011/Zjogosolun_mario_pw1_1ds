document.addEventListener('DOMContentLoaded', function() {
    // Array com as imagens e textos do carrossel
    const conteudoCarrossel = [
        {
            imagem: "img/imgdaelisc.svg",
            texto: "Em Solun, Elis enfrenta o passado para mudar o futuro.<br>Cansada da poluição e do descaso, ela viaja no tempo,<br>encarando parkour e enigmas que testam suacoragem.<br> Ao lado de Jobim, um pombo cego, e Mário, um robô que <br>sonha com liberdade, ela tenta expor a Tibi e salvar o mundo.<br>Solun traz uma jornada de ação e reflexão. Entre<br>desafios e descobertas, Elis busca conscientizar as<br>pessoas sobre o impacto da poluição antes que seja<br>tarde demais — mostrando que até uma só escolha<br>pode mudar o destino de todos."
        },
        {
            imagem: "img/imgdomarioc.svg",
            texto:  "Em Solun, Elis enfrenta o passado para mudar o futuro.<br>Cansada da poluição e do descaso, ela viaja no tempo,<br>encarando parkour e enigmas que testam suacoragem.<br> Ao lado de Jobim, um pombo cego, e Mário, um robô que <br>sonha com liberdade, ela tenta expor a Tibi e salvar o mundo.<br>Solun traz uma jornada de ação e reflexão. Entre<br>desafios e descobertas, Elis busca conscientizar as<br>pessoas sobre o impacto da poluição antes que seja<br>tarde demais — mostrando que até uma só escolha<br>pode mudar o destino de todos."
        },
        {
            imagem: "img/imgdotomc.svg", 
            texto:  "Em Solun, Elis enfrenta o passado para mudar o futuro.<br>Cansada da poluição e do descaso, ela viaja no tempo,<br>encarando parkour e enigmas que testam suacoragem.<br> Ao lado de Jobim, um pombo cego, e Mário, um robô que <br>sonha com liberdade, ela tenta expor a Tibi e salvar o mundo.<br>Solun traz uma jornada de ação e reflexão. Entre<br>desafios e descobertas, Elis busca conscientizar as<br>pessoas sobre o impacto da poluição antes que seja<br>tarde demais — mostrando que até uma só escolha<br>pode mudar o destino de todos."
        }
    ];

    // Elementos
    const imagemAtual = document.querySelector('.imgca img');
    const textoAtual = document.querySelector('.textoc p');
    const botaoEsquerdo = document.querySelector('.bc img:nth-child(1)');
    const botaoDireito = document.querySelector('.bc img:nth-child(2)');

    let indiceAtual = 0;

    // Função para atualizar imagem E texto
    function atualizarConteudo() {
        imagemAtual.src = conteudoCarrossel[indiceAtual].imagem;
        textoAtual.innerHTML = conteudoCarrossel[indiceAtual].texto;
    }

    // Botão direito - próxima imagem
    botaoDireito.addEventListener('click', function() {
        indiceAtual++;
        if (indiceAtual >= conteudoCarrossel.length) {
            indiceAtual = 0;
        }
        atualizarConteudo();
    });

    // Botão esquerdo - imagem anterior
    botaoEsquerdo.addEventListener('click', function() {
        indiceAtual--;
        if (indiceAtual < 0) {
            indiceAtual = conteudoCarrossel.length - 1;
        }
        atualizarConteudo();
    });

    // Iniciar com o primeiro conteúdo
    atualizarConteudo();
});