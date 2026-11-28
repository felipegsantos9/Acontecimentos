
const originalEvents = [
    // COTIDIANOS
    ["Objeto perdido", "Um estudante percebe que perdeu um pertence e pede ajuda para procurá-lo.", "Cotidiano"],
    ["Discussão entre estudantes", "Dois NPCs começam a discutir por um motivo aparentemente banal.", "Social"],
    ["Convite inesperado", "Um NPC convida os personagens para participar de uma atividade.", "Social"],
    ["Chuva repentina", "Uma chuva começa a cair, obrigando todos a procurar abrigo.", "Ambientação"],
    ["Desafio entre amigos", "Um grupo de estudantes começa uma competição improvisada.", "Cotidiano"],
    ["Convocação", "A responsável pelo passeio reúne os estudantes para transmitir um aviso.", "Cotidiano"],
    ["Convite para a fogueira", "Um grupo convida os personagens para se reunir ao redor da fogueira.", "Cotidiano"],
    ["Discussão de casal", "Dois NPCs discutem em particular e parecem evitar os demais.", "Social"],
    ["Funcionário irritado", "Um funcionário repreende os estudantes por estarem em uma área restrita.", "Social"],
    ["Cabanas trocadas", "Dois estudantes descobrem que foram colocados em cabanas diferentes das combinadas.", "Social"],

    // ESTRANHOS
    ["Barulho na floresta", "Um estalo alto vem da mata, como se alguém tivesse quebrado um galho.", "Estranho"],
    ["Queda de energia", "As luzes de uma construção piscam e se apagam por alguns segundos.", "Estranho"],
    ["Chamada sem resposta", "Um estudante tenta ligar para alguém, mas a chamada não completa.", "Estranho"],
    ["Grito distante", "Um grito é ouvido de algum ponto do acampamento. Ninguém sabe de onde veio.", "Estranho"],
    ["Interferência no rádio", "Um rádio começa a emitir chiados e fragmentos de uma transmissão.", "Estranho"],
    ["Luzes entre as árvores", "Uma luz parece se movimentar entre as árvores e desaparece.", "Estranho"],
    ["Telefone tocando", "Um telefone toca dentro de uma construção vazia.", "Estranho"],
    ["Barulho no telhado", "Passos ou pancadas são ouvidos no teto de uma das construções.", "Estranho"],
    ["Porta emperrada", "Uma porta não abre, apesar de não parecer estar trancada.", "Estranho"],
    ["Apagão no celular", "O celular de um estudante desliga inesperadamente.", "Estranho"],
    ["Estudante desconhecido", "Alguém afirma ter conversado com um estudante que ninguém reconhece.", "Estranho"],
    ["Lanterna piscando", "Uma lanterna começa a falhar durante uma caminhada.", "Estranho"],
    ["Pessoa observando", "Um estudante percebe alguém observando o grupo de longe.", "Estranho"],
    ["Rádio ligado", "Um rádio começa a funcionar sozinho dentro de uma sala.", "Estranho"],
    ["Voz no corredor", "Uma voz chama pelo nome de um dos personagens, mas não há ninguém por perto.", "Estranho"],
    ["Silêncio repentino", "Os sons da floresta desaparecem por alguns instantes. Até os pássaros parecem ter parado.", "Estranho"],
    ["Batidas na janela", "Três batidas são ouvidas na janela de uma das cabanas. Do lado de fora, não há ninguém.", "Estranho"],
    ["Correria na varanda", "Alguém atravessa correndo a varanda de uma cabana. Quando os personagens olham, não há ninguém.", "Estranho"],
    ["Janela aberta", "Uma janela é encontrada aberta em uma construção vazia.", "Estranho"],
    ["Sombra na parede", "Uma sombra passa rapidamente pela parede de uma construção iluminada.", "Estranho"],

    // PISTAS
    ["Pegadas na lama", "Pegadas recentes aparecem próximas a uma região pouco frequentada.", "Pista"],
    ["Objeto estranho", "Um objeto desconhecido é encontrado em um lugar incomum.", "Pista"],
    ["Fotografia inesperada", "Uma fotografia revela uma pessoa ao fundo que ninguém se lembra de ter visto.", "Pista"],
    ["Chave encontrada", "Uma chave antiga é encontrada perto de uma das trilhas.", "Pista"],
    ["Mapa rabiscado", "Um mapa do acampamento apresenta anotações que não estavam ali antes.", "Pista"],
    ["Objeto quebrado", "Um equipamento do acampamento aparece danificado.", "Pista"],
    ["Aviso no mural", "Um aviso escrito à mão aparece em um mural, sem assinatura.", "Pista"],
    ["Lanterna abandonada", "Uma lanterna ainda ligada é encontrada no meio de uma trilha.", "Pista"],
    ["Porta arrombada", "Uma construção apresenta sinais de que alguém entrou sem autorização.", "Pista"],
    ["Barco deslocado", "Um barco aparece longe do local onde deveria estar guardado.", "Pista"],
    ["Pegadas na varanda", "Marcas de barro aparecem na entrada de uma cabana.", "Pista"],
    ["Pertences desconhecidos", "Uma mochila que não pertence a nenhum dos estudantes é encontrada.", "Pista"],
    ["Rastros na floresta", "Marcas recentes no chão indicam que alguém atravessou a vegetação.", "Pista"],
    ["Registro antigo", "Um documento antigo do acampamento é encontrado em uma gaveta.", "Pista"],

    // PÂNICO E CONFLITOS
    ["Grito na mata", "Um grito desesperado ecoa pela floresta. Segundos depois, um barulho forte vem de dentro da vegetação.", "Tensão"],
    ["Pedido de ajuda", "Uma voz distante pede ajuda, mas parece vir de uma região isolada.", "Tensão"],
    ["Pânico coletivo", "Um estudante começa a gritar que viu alguém na floresta, fazendo outros entrarem em desespero.", "Tensão"],
    ["Fuga desesperada", "Um NPC aparece correndo e insiste que todos precisam sair dali imediatamente.", "Tensão"],
    ["Acusação", "Um NPC acusa outro estudante de esconder alguma coisa.", "Tensão"],
    ["Briga generalizada", "Uma discussão entre dois estudantes acaba envolvendo outras pessoas.", "Tensão"],
    ["Separação", "Uma discussão faz com que um grupo decida seguir por um caminho diferente dos demais.", "Tensão"],
    ["Confissão inesperada", "Um NPC revela que esteve em uma área proibida durante a noite.", "Tensão"],
    ["Informação escondida", "Um estudante admite saber algo sobre o acampamento, mas não quer contar tudo.", "Tensão"],
    ["Testemunha contraditória", "Dois estudantes contam versões completamente diferentes sobre o mesmo acontecimento.", "Tensão"],
    ["Desconfiança", "Um NPC começa a suspeitar de alguém do próprio grupo e tenta convencer os outros.", "Tensão"],
    ["Responsável desaparecido", "Os estudantes percebem que um dos adultos responsáveis não está mais por perto.", "Tensão"],

    // DESAPARECIMENTOS
    ["NPC desaparecido", "Um estudante não aparece no horário combinado. Ninguém sabe onde ele está.", "Desaparecimento"],
    ["Cabana vazia", "Os pertences de um NPC continuam na cabana, mas ele não está mais lá.", "Desaparecimento"],
    ["Última mensagem", "Um personagem recebe uma mensagem de um NPC dizendo que precisa conversar urgentemente. Depois disso, nenhuma resposta.", "Desaparecimento"],
    ["Grupo incompleto", "Durante uma contagem dos estudantes, percebem que alguém está faltando.", "Desaparecimento"],
    ["Desaparecimento durante a atividade", "Um NPC se afasta por alguns minutos e não retorna.", "Desaparecimento"],
    ["Pertences encontrados", "A mochila de um NPC é encontrada abandonada longe das instalações.", "Desaparecimento"],
    ["Último avistamento", "Alguém afirma ter visto o desaparecido próximo à Old Hudson Mine.", "Desaparecimento"],
    ["Lugar vazio", "Um NPC deveria encontrar os personagens em determinado local, mas nunca aparece.", "Desaparecimento"],
    ["Ninguém lembra", "Um estudante afirma que determinada pessoa nunca esteve no acampamento, apesar de todos conhecerem o desaparecido.", "Desaparecimento"],
    ["Chamada interrompida", "Uma ligação de um NPC desaparecido é recebida, mas termina antes que ele consiga explicar onde está.", "Desaparecimento"],

    // EVENTOS FATAIS
    ["Primeira vítima", "Um NPC é encontrado sem vida em uma área afastada do acampamento.", "Fatal"],
    ["Morte confirmada", "Os personagens descobrem que um estudante desaparecido não sobreviveu.", "Fatal"],
    ["Segunda vítima", "Outro NPC é encontrado morto. O clima de segurança desaparece completamente.", "Fatal"],
    ["Desaparecimento fatal", "Um NPC desaparece e, posteriormente, sua morte é confirmada.", "Fatal"],
    ["Corpo encontrado", "Um grupo encontra uma vítima em uma construção aparentemente vazia.", "Fatal"],
    ["Última ligação", "Um celular toca. Ao atender, os personagens percebem que pertence a um NPC que já morreu.", "Fatal"],
    ["Tragédia no acampamento", "Uma nova morte é confirmada e os responsáveis percebem que a situação ultrapassou qualquer brincadeira.", "Fatal"],
    ["Notícia devastadora", "Um grupo encontra evidências de que alguém morreu durante a ausência dos demais.", "Fatal"]
];

const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinButton = document.getElementById("spinButton");
const resultTitle = document.getElementById("resultTitle");
const resultDescription = document.getElementById("resultDescription");
const resultCategory = document.getElementById("resultCategory");
const historyList = document.getElementById("historyList");
const eventCount = document.getElementById("eventCount");

let events = [...originalEvents];
let rotation = 0;
let spinning = false;
let drawn = new Set();
let history = [];

const colors = ["#8e2929", "#25282c", "#a77d43", "#343b40", "#6d2929", "#4b5054"];

function drawWheel() {
    const size = canvas.width;
    const center = size / 2;
    const radius = center - 8;
    const slice = (Math.PI * 2) / events.length;

    ctx.clearRect(0, 0, size, size);

    events.forEach((event, i) => {
        const start = rotation + i * slice;
        const end = start + slice;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, start, end);
        ctx.closePath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.strokeStyle = "#151719";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(start + slice / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#f0e8dc";
        ctx.font = "bold 10px Arial";
        ctx.fillText(event[0].length > 22 ? event[0].slice(0, 20) + "..." : event[0], radius - 15, 4);
        ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "#d8b46b";
    ctx.lineWidth = 5;
    ctx.stroke();
}

function spin() {
    if (spinning || !events.length) return;

    if (drawn.size >= events.length) drawn.clear();

    const available = events
        .map((_, i) => i)
        .filter(i => !drawn.has(i));

    let pool = available.filter(i => events[i][2] !== "Fatal");

    if (pool.length === 0) pool = available;

    const selected = pool[Math.floor(Math.random() * pool.length)];
    const slice = (Math.PI * 2) / events.length;

    const target = (Math.PI * 1.5) - (selected + 0.5) * slice;
    const current = rotation % (Math.PI * 2);
    const extra = (target - current + Math.PI * 2) % (Math.PI * 2);
    const finalRotation = rotation + (Math.PI * 2 * 6) + extra;

    const startRotation = rotation;
    const distance = finalRotation - startRotation;
    const duration = 5000;
    const startTime = performance.now();

    spinning = true;
    spinButton.disabled = true;
    document.getElementById("status").textContent = "Sorteando acontecimento...";

    function animate(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 4);

        rotation = startRotation + distance * ease;
        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            rotation = finalRotation;
            spinning = false;
            spinButton.disabled = false;
            drawn.add(selected);
            showResult(selected);
        }
    }

    requestAnimationFrame(animate);
}

function showResult(index) {
    const event = events[index];

    resultTitle.textContent = event[0];
    resultDescription.textContent = event[1];
    resultCategory.textContent = event[2];

    document.getElementById("status").textContent = "Acontecimento sorteado!";

    history.unshift(event);
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = "";

    if (!history.length) {
        historyList.innerHTML = '<p class="empty">Nenhum acontecimento sorteado.</p>';
        return;
    }

    history.forEach((event, index) => {
        const item = document.createElement("div");
        item.className = "history-item";

        const title = document.createElement("strong");
        title.textContent = `${history.length - index}. ${event[0]}`;

        const description = document.createElement("p");
        description.textContent = event[1];

        const category = document.createElement("small");
        category.textContent = event[2];

        item.append(title, description, category);
        historyList.appendChild(item);
    });
}

document.getElementById("addEvent").addEventListener("click", () => {
    const name = document.getElementById("eventName").value.trim();
    const description = document.getElementById("eventDescription").value.trim();
    const category = document.getElementById("eventCategory").value;

    if (!name || !description) {
        alert("Preencha o nome e a descrição do acontecimento.");
        return;
    }

    events.push([name, description, category]);
    drawn.clear();
    drawWheel();
    updateCount();

    document.getElementById("eventName").value = "";
    document.getElementById("eventDescription").value = "";
});

document.getElementById("clearHistory").addEventListener("click", () => {
    history = [];
    renderHistory();
});

document.getElementById("resetEvents").addEventListener("click", () => {
    if (!confirm("Restaurar os acontecimentos originais? Os personalizados serão perdidos.")) return;

    events = [...originalEvents];
    drawn.clear();
    history = [];
    rotation = 0;
    renderHistory();
    drawWheel();
    updateCount();
    resultTitle.textContent = "???";
    resultDescription.textContent = "Gire a roleta para descobrir o que acontece.";
    resultCategory.textContent = "";
    document.getElementById("status").textContent = "Aguardando sorteio...";
});

function updateCount() {
    eventCount.textContent = `${events.length} acontecimentos cadastrados`;
}

spinButton.addEventListener("click", spin);

drawWheel();
updateCount();
   