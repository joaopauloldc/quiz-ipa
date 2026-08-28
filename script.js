// VARIÁVEIS E CONSTANTES!
const menu = document.getElementById("tela-menu");
const jogo = document.getElementById("tela-jogo");
const fimDoQuiz = document.getElementById("tela-final")
const btnIniciar = document.getElementById("btn-iniciar");
const mensagemFinal = document.getElementById("mensagem-final");
const elementoSaldoGeral = document.getElementById("saldo-geral");

fimDoQuiz.style.display = "none"; // Tela final do quiz não ser mostrada no início

// SONS!
const somMusica = new Audio("sons/08. Quiz! (DELTARUNE Chapter 34 Soundtrack) - Toby Fox.mp3");
const somAcerto = new Audio("sons/crowd-cheer-deltarune.mp3");
const somErro = new Audio("sons/mario-damage.mp3");
const somEmBranco = new Audio("sons/mario-block-break_xmri4Cz.mp3")

const somFimDoQuiz = new Audio("sons/chaos-emerald.mp3")
const somFahh = new Audio("sons/faaah.mp3")
const somCR7 = new Audio("sons/o-homem-uma-maquina-uma-besta-enjaulada.mp3")
const somMJ = new Audio("sons/michael-jackson-hee-hee.mp3")
const somBrutal = new Audio("sons/brutal-acabou-pro-beta-globo.mp3")
const somSobrouNada = new Audio("sons/nao-sobrou-nada_fZprXSC.mp3")
const somBruh = new Audio("sons/movie_1.mp3")

somMusica.loop = true;
somMusica.volume = 0.3;
somAcerto.volume = 0.3;
somErro.volume = 0.3;
somEmBranco.volume = 0.3;
somFimDoQuiz.volume = 0.3;

// Todas as perguntas! (Nosso array)
const perguntas = [
    // Pergunta 0
    {
        texto: /* ISSO É UMA ETIQUETA*/ "Qual a capital do Brasil?",
        alternativas: {
            A: "Rio de Janeiro",
            B: "Brasília",
            C: "São Paulo"
        },
        respostaCorreta: "B"
    }, // PRESTA ATENÇÃO NA VÍRGULA

    {
        texto: "Em quais anos o Brasil venceu a Copa do Mundo?",
        alternativas: {
            A: "58, 60, 98, 02, 06",
            B: "58, 62, 70, 94, 02",
            C: "74, 82, 94, 06, 18"
        },
        respostaCorreta: "B"
    },

    {
        texto: "Qual presidente foi deposto pelo Golpe Militar de 1964?",
        alternativas: {
            A: "João Goulart",
            B: "Juscelino Kubitschek",
            C: "Fernando Collor"
        },
        respostaCorreta: "A"
    },

    {
        texto: "Quem dirigiu o filme 'Pulp Fiction'?",
        alternativas: {
            A: "Quentin Tarantino",
            B: "Christopher Nolan",
            C: "Brad Bird"
        },
        respostaCorreta: "A"
    },

    {
        texto: "Qual é o/a artista com mais grammys?",
        alternativas: {
            A: "Michael Jackson",
            B: "Kendrick Lamar",
            C: "Beyoncé"
        },
        respostaCorreta: "C"
    },

    {
        texto: "Qual é o time de futebol com mais títulos nacionais no Brasil?",
        alternativas: {
            A: "Palmeiras",
            B: "Cruzeiro",
            C: "Vasco da Gama"
        },
        respostaCorreta: "A"
    },

    {
        texto: "De qual país é originário o famoso pãozinho Croissant?",
        alternativas: {
            A: "França",
            B: "Itália",
            C: "Áustria"
        },
        respostaCorreta: "C"
    },

    {
        texto: "Qual o jogo mais vendido da história?",
        alternativas: {
            A: "Tetris",
            B: "Minecraft",
            C: "GTA 5"
        },
        respostaCorreta: "A"
    },

    {
        texto: "Qual a série de TV com a média mais bem avaliada pela crítica?",
        alternativas: {
            A: "Dexter",
            B: "Breaking Bad",
            C: "Game Of Thrones"
        },
        respostaCorreta: "B"
    },

    {
        texto: "Qual a propriedade intelectual (IP) mais valiosa do mundo?",
        alternativas: {
            A: "Pokemón",
            B: "Homem-Aranha",
            C: "Mickey Mouse"
        },
        respostaCorreta: "A"
    },

    {
        texto: "O que a sigla 'Wi-Fi' oficialmente significa?",
        alternativas: {
            A: "Wireless Fidelity",
            B: "Wide Frequency Internet",
            C: "Absolutamente nada"
        },
        respostaCorreta: "C"
    },

    {
        texto: "Qual a música mais ouvida do Michael Jackson?",
        alternativas: {
            A: "Thriller",
            B: "Billie Jean",
            C: "Beat It"
        },
        respostaCorreta: "B"
    },

    {
        texto: "Qual foi a guerra que durou APENAS 38 minutos?",
        alternativas: {
            A: "Guerra de Zanzibar",
            B: "Guerra das Lagostas",
            C: "Guerra dos 100 Anos"
        },
        respostaCorreta: "A"
    }
];

let indiceRodada = 0;
let tempoRestante;
let cronometro;
let respostaSelecionada = "";
let score = 0;
let acerto = 0;
let erros = 0;
let emBranco = 0;

// BOTÕES
// Botão de começar o jogo
btnIniciar.addEventListener("click", () => {
    // A mágica: troca o display de nenhum para o padrão
    menu.style.display = "none";
    jogo.style.display = "block";

    iniciarRelogio();
    carregarPerguntas();
});


// Outros botões e elementos!
const elementoPergunta = document.getElementById("pergunta");
const botaoA = document.getElementById("btn-a");
const botaoB = document.getElementById("btn-b");
const botaoC = document.getElementById("btn-c");
const elementoTempo = document.getElementById("tempo");
const elementoScore = document.getElementById("acertos");
const elementoEmBranco = document.getElementById("em-branco")
const elementoErros = document.getElementById("erros")
const elementoFeedback = document.getElementById("feedback");

// Tornando os botões clicáveis!
botaoA.addEventListener("click", () => selecionarAlternativa("A", botaoA));
botaoB.addEventListener("click", () => selecionarAlternativa("B", botaoB));
botaoC.addEventListener("click", () => selecionarAlternativa("C", botaoC));


// TODAS AS FUNÇÕES!

// Carrega as perguntas do array para o html
function carregarPerguntas() {
    somMusica.play();

    elementoFeedback.innerText = "";

    botaoA.style.backgroundColor = "";
    botaoB.style.backgroundColor = "";
    botaoC.style.backgroundColor = "";

    respostaSelecionada = ""; // Esvazia a gaveta de cliques para o novo turno

    // Reativa os botões para o jogador poder clicar de novo
    botaoA.disabled = false;
    botaoB.disabled = false;
    botaoC.disabled = false;

    const perguntaNaTela = perguntas[indiceRodada]; // Acessa as perguntas no Array
    // Usamos o "innerText" para "colocar" o contéudo das nossas perguntas, que está no array, no nosso html, que tá só o template.
    elementoPergunta.innerText = perguntaNaTela.texto;
    botaoA.innerText = perguntaNaTela.alternativas.A;
    botaoB.innerText = perguntaNaTela.alternativas.B;
    botaoC.innerText = perguntaNaTela.alternativas.C;

}

// NOSSO TEMPORIZADOR!
function iniciarRelogio() {
    // Regra de ouro: desliga qualquer relógio velho antes de ligar um novo
    clearInterval(cronometro);

    tempoRestante = 10; // Reseta os segundos para o máximo
    elementoTempo.innerText = tempoRestante; // Mostra o "10" na tela imediatamente

    // Liga o motor para rodar a cada 1 segundo
    cronometro = setInterval /* Uso de uma função nativa */(() => {
        tempoRestante -= 1; // Diminui 1 segundo
        elementoTempo.innerText = tempoRestante; // Atualiza o número na tela

        // Checa se o tempo acabou
        if (tempoRestante === 0) {
            clearInterval(cronometro); // Para o relógio
            fimDoTurno(); // Chama o fim do turno para checar se você acertou, errou, deixou em branco e pra próxima!
        }
    }, 1000);
}

// SELECIONAR A ALTERNATIVA!
function selecionarAlternativa(letra, botaoClicado) {
    respostaSelecionada = letra;
    elementoFeedback.innerText = "Você travou a resposta na letra: " + respostaSelecionada;

    // Limpa a cor dos botões quando você seleciona
    botaoA.style.backgroundColor = "";
    botaoB.style.backgroundColor = "";
    botaoC.style.backgroundColor = "";

    botaoClicado.style.backgroundColor = "#90ee90"; // Um verde claro de "selecionado"
}

// CHECAR O GABARITO E IR PRO PRÓXIMO, SE TIVER PRÓXIMO!
function fimDoTurno() {
    // Primeira coisa antes de ir pra próxima pergunta é ver se ela tava certa ou não. Pra isso, comparamos com o gabarito (já criado btw) lá nosso array.
    somMusica.pause(); // Parar a nossa musiquinha

    const gabarito = perguntas[indiceRodada].respostaCorreta; // Pegar o nosso gabarito respectivo da pergunta

    if (respostaSelecionada === gabarito) /*A resposta que foi selecionada e gravada anteriormente*/ {
        elementoFeedback.innerText = "ACERTOU BB! Resposta certa: " + gabarito; // Mensagem de acerto
        somAcerto.play(); // Som de acerto
        score += 1; // O nome aqui tá ao contrário kkkkkkkkk esse é o acerto
        acerto += 1; // E esse é o score!
        elementoScore.innerText = "Acertos: " + score;
    } else if (respostaSelecionada === "") {
        elementoFeedback.innerText = "DEIXOU EM BRANCO BB! Resposta certa: " + gabarito;
        somEmBranco.play();
        emBranco += 1;
        elementoEmBranco.innerText = "Em branco: " + emBranco
    } else if (respostaSelecionada != gabarito) {
        elementoFeedback.innerText = "ERROU BB! Resposta certa: " + gabarito;
        somErro.play();
        erros += 1;
        acerto -= 1;
        elementoErros.innerText = "Erros: " + erros;
    }

    elementoSaldoGeral.innerText = "Score Geral: " + acerto; // Nosso score, baseado no saldo de acertos e respostas

    botaoA.disabled = true; // Desativa os botões no nosso "intervalo"
    botaoB.disabled = true;
    botaoC.disabled = true;

    indiceRodada += 1; // Pula para a próxima pergunta

    // Nosso intervalo!
    setTimeout(() => {

        // Checa se ainda existem perguntas no Array
        if (indiceRodada < perguntas.length) {
            carregarPerguntas(); // Carrega a próxima tela
            iniciarRelogio();    // Só agora o relógio do próximo turno começa!
        } else {
            // Se as perguntas acabaram durante o intervalo, dá a tela de fim de jogo
            elementoPergunta.innerText = "Fim do Quiz!";
            elementoFeedback.innerText = "Você concluiu o desafio, BB!";

            jogo.style.display = "none";
            fimDoQuiz.style.display = "block";
            mensagemFinal.innerText = "Você concluiu o desafio, BB!\n" +
                "Pontuação Final: " + acerto + " pontos.";
            if (acerto === 13) {
                somCR7.play(); // Gabaritou o quiz
            } else if (acerto >= 8) {
                somFimDoQuiz.play();
                somFahh.play();
                // Mandou muito bem
            } else if (acerto >= 6) {
                somMJ.play(); // Média/passou
                somFimDoQuiz.play();
            } else if (acerto < 0) {
                somSobrouNada.play(); // Saldo negativo
            } else if (acerto <= 3) {
                somBrutal.play(); // Fez de 0 a 3 pontos
            } else {
                somBruh.play(); // Sobraram as pontuações 4 e 5
            }

        }

    }, 3000);
}
/*somFimDoQuiz.play();*/