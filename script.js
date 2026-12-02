const perguntas = [
{
    texto: "Nem todos os caminhos são simples, mas cada escolha nos conduz a uma nova história.",
    resposta: "humano"
},
{
    texto: "O conhecimento acumulado ao longo do tempo constitui um recurso estratégico para o desenvolvimento sustentável da sociedade.",
    resposta: "ia"
},
{
    texto: "A integração entre algoritmos avançados e análise preditiva possibilita maior eficiência operacional em diversos cenários.",
    resposta: "ia"
},
{
    texto: "Ao vencedor, as batatas.",
    resposta: "humano"
},
{
    texto: "A implementação de sistemas inteligentes favorece a otimização de recursos e processos organizacionais.",
    resposta: "ia"
},
{
    texto: "Um país se faz com homens e livros.",
    resposta: "humano"
},
{
    texto: "Tecnologias emergentes desempenham papel fundamental na transformação digital da sociedade contemporânea.",
    resposta: "ia"
},
{
    texto: "A liberdade é um dos mais preciosos dons que aos homens deram os céus.",
    resposta: "humano"
},
{
    texto: "A utilização estratégica de dados contribui para tomadas de decisão mais eficientes e assertivas.",
    resposta: "ia"
},
{
    texto: "Só sei que nada sei",
    resposta: "humano"
}
];

let perguntaAtual = 0;
let pontos = 0;

const textoQuiz =
document.getElementById("textoQuiz");

const resultado =
document.getElementById("resultado");

function carregarPergunta() {

    if(textoQuiz){
        textoQuiz.textContent =
        perguntas[perguntaAtual].texto;
    }

    if(resultado){
        resultado.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;
    }
}

function responder(escolha) {

    const correta =
    perguntas[perguntaAtual].resposta;

    if(escolha === correta){

        pontos++;

        resultado.textContent =
        "✅ Correto!";

        resultado.style.color =
        "green";

    }else{

        resultado.textContent =
        "❌ Incorreto!";

        resultado.style.color =
        "red";
    }

    setTimeout(() => {

        perguntaAtual++;

        if(perguntaAtual < perguntas.length){

            carregarPergunta();

        }else{

            document.querySelector(".quiz-card").innerHTML =
            `
            <h2>🏆 Quiz Concluído!</h2>

            <p>
                Você acertou
                ${pontos}
                de
                ${perguntas.length}
                questões.
            </p>

            <button onclick="location.reload()">
                Jogar Novamente
            </button>
            `;
        }

    }, 1200);
}

window.onload = carregarPergunta;
//jogo quebra cabeça
const ordemCorreta = [
    "dados",
    "padroes",
    "treinamento",
    "classificacao",
    "previsao"
];

let tentativa = [];

function selecionarEtapa(etapa){

    tentativa.push(etapa);

    document.getElementById(
        "fluxoMontado"
    ).innerHTML =
    tentativa.join(" ➜ ");

    if(tentativa.length === 5){

        verificarFluxo();
    }
}

function verificarFluxo(){

    const correto =
        JSON.stringify(tentativa) ===
        JSON.stringify(ordemCorreta);

    const resultado =
        document.getElementById(
            "resultadoPuzzle"
        );

    if(correto){

        resultado.innerHTML = `
            ✅ Parabéns! Você montou corretamente o fluxo de aprendizado da IA.

            <br><br>

            📱 Instagram → recomenda conteúdo<br>
            🎬 Netflix → recomenda filmes<br>
            🎵 Spotify → recomenda músicas<br>
            🛒 Shopee → recomenda produtos
        `;

        resultado.style.color = "green";

    }else{

        resultado.innerHTML =
        "❌ Tente novamente. Analise como uma IA aprende antes de fazer previsões.";

        resultado.style.color = "red";
    }
}
function reiniciarPuzzle(){

    tentativa = [];

    document.getElementById(
        "fluxoMontado"
    ).innerHTML = "";

    document.getElementById(
        "resultadoPuzzle"
    ).innerHTML = "";

}