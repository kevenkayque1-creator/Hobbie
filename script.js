const quiz = [
{
    question: "Como você prefere passar seu tempo livre?",
    answers: [
        { text: "Relaxando sozinho", type: "calmo" },
        { text: "Explorando", type: "aventura" },
        { text: "Criando algo", type: "criativo" },
        { text: "Com pessoas", type: "social" },
        { text: "Aprendendo", type: "produtivo" },
        { text: "Jogando", type: "digital" }
    ]
},
{
    question: "Qual ambiente você prefere?",
    answers: [
        { text: "Lugar tranquilo", type: "calmo" },
        { text: "Natureza", type: "aventura" },
        { text: "Ateliê ou estúdio", type: "criativo" },
        { text: "Ambiente social", type: "social" },
        { text: "Escritório ou estudo", type: "produtivo" },
        { text: "Computador/gaming", type: "digital" }
    ]
},
{
    question: "O que te deixa mais animado?",
    answers: [
        { text: "Descansar", type: "calmo" },
        { text: "Aventura", type: "aventura" },
        { text: "Criar algo novo", type: "criativo" },
        { text: "Estar com amigos", type: "social" },
        { text: "Evoluir", type: "produtivo" },
        { text: "Tecnologia", type: "digital" }
    ]
},
{
    question: "Qual dessas atividades você escolheria agora?",
    answers: [
        { text: "Assistir algo", type: "calmo" },
        { text: "Viajar", type: "aventura" },
        { text: "Desenhar", type: "criativo" },
        { text: "Sair com amigos", type: "social" },
        { text: "Estudar", type: "produtivo" },
        { text: "Jogar", type: "digital" }
    ]
},
{
    question: "Você prefere atividades:",
    answers: [
        { text: "Calmas", type: "calmo" },
        { text: "Intensas", type: "aventura" },
        { text: "Criativas", type: "criativo" },
        { text: "Sociais", type: "social" },
        { text: "Produtivas", type: "produtivo" },
        { text: "Digitais", type: "digital" }
    ]
},
{
    question: "O que mais combina com você?",
    answers: [
        { text: "Silêncio", type: "calmo" },
        { text: "Desafio", type: "aventura" },
        { text: "Expressão", type: "criativo" },
        { text: "Interação", type: "social" },
        { text: "Disciplina", type: "produtivo" },
        { text: "Diversão digital", type: "digital" }
    ]
},
{
    question: "Qual dessas opções te atrai mais?",
    answers: [
        { text: "Meditação", type: "calmo" },
        { text: "Trilha", type: "aventura" },
        { text: "Desenho", type: "criativo" },
        { text: "Eventos", type: "social" },
        { text: "Cursos", type: "produtivo" },
        { text: "Games", type: "digital" }
    ]
},
{
    question: "O que você faria em um fim de semana ideal?",
    answers: [
        { text: "Descansar em casa", type: "calmo" },
        { text: "Fazer algo radical", type: "aventura" },
        { text: "Criar algo novo", type: "criativo" },
        { text: "Encontrar amigos", type: "social" },
        { text: "Estudar ou evoluir", type: "produtivo" },
        { text: "Jogar por horas", type: "digital" }
    ]
},
{
    question: "Qual dessas frases combina mais com você?",
    answers: [
        { text: "Prefiro paz", type: "calmo" },
        { text: "Quero emoção", type: "aventura" },
        { text: "Quero criar", type: "criativo" },
        { text: "Quero me conectar", type: "social" },
        { text: "Quero crescer", type: "produtivo" },
        { text: "Quero me divertir", type: "digital" }
    ]
},
{
    question: "Como você reage ao tédio?",
    answers: [
        { text: "Descanso", type: "calmo" },
        { text: "Procuro aventura", type: "aventura" },
        { text: "Crio algo", type: "criativo" },
        { text: "Chamo alguém", type: "social" },
        { text: "Aprendo algo", type: "produtivo" },
        { text: "Jogo ou uso tecnologia", type: "digital" }
    ]
}
];

let scores = {
    calmo: 0,
    aventura: 0,
    criativo: 0,
    social: 0,
    produtivo: 0,
    digital: 0
};

const descricoes = {
    calmo: "Você valoriza tranquilidade, equilíbrio e momentos de paz.",
    aventura: "Você busca emoção, desafios e novas experiências.",
    criativo: "Você gosta de criar e se expressar.",
    social: "Você se energiza com pessoas e conexões.",
    produtivo: "Você busca evolução constante.",
    digital: "Você ama tecnologia e o mundo digital."
};

let current = 0;

function loadQuestion() {
    const card = document.querySelector(".card");
    card.classList.remove("fade");

    setTimeout(() => {
        card.classList.add("fade");

        const q = quiz[current];
        document.getElementById("question").innerText = q.question;

        const answersDiv = document.getElementById("answers");
        answersDiv.innerHTML = "";

        q.answers.forEach(ans => {
            const btn = document.createElement("button");
            btn.classList.add("btn");
            btn.innerText = ans.text;

            btn.onclick = () => {
                scores[ans.type]++;
                current++;

                if (current < quiz.length) {
                    loadQuestion();
                } else {
                    showLoading();
                }
            };

            answersDiv.appendChild(btn);
        });

    }, 150);
}

/* LOADING */
function showLoading() {
    document.querySelector(".card").innerHTML = `
        <div class="fade">
            <div class="spinner"></div>
            <p>Analisando seu perfil...</p>
        </div>
    `;

    setTimeout(showResult, 2500);
}

/* RESULTADO */
function showResult() {
    const sorted = Object.entries(scores).sort((a,b) => b[1] - a[1]);

    const primary = sorted[0][0];
    const secondary = sorted[1][0];

    const hobbies = {
        calmo: "Leitura, meditação, música relaxante, jardinagem",
        aventura: "Trilhas, esportes radicais, viagens, desafios",
        criativo: "Desenho, escrita, música, criação de conteúdo",
        social: "Eventos, networking, grupos, festas",
        produtivo: "Cursos, negócios, desenvolvimento pessoal",
        digital: "Games, programação, edição de vídeo/design"
    };

    document.querySelector(".card").innerHTML = `
        <div class="fade">
            <h2>Seu Perfil</h2>

            <p>
            Principal: <strong>${primary}</strong><br>
            Secundário: <strong>${secondary}</strong>
            </p>

            <p>${descricoes[primary]}</p>

            <p><strong>Hobbies ideais:</strong><br>
            ${hobbies[primary]}
            </p>

            <button class="btn" onclick="location.reload()">Refazer</button>
        </div>
    `;
}

loadQuestion();