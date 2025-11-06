let filaNormal = [];
let filaPreferencial = [];
let filaAtendimento = [];
let contadorNormal = 0;
let contadorPreferencial = 0;
let atendimentosRealizados = [];
let ultimaSenha = "";
let ordemPreferencial = 0;


function atualizarRelogio() {
    const agora = new Date();
    document.getElementById("relogio").textContent = agora.toLocaleTimeString();
}
setInterval(atualizarRelogio, 1000);


document.getElementById("btnNormal").addEventListener("click", () => {
    contadorNormal++;
    const senha = `N${contadorNormal}`;
    filaNormal.push(senha);
    atualizarFila();
});

document.getElementById("btnPreferencial").addEventListener("click", () => {
    contadorPreferencial++;
    const senha = `P${contadorPreferencial}`;
    filaPreferencial.push(senha);
    atualizarFila();
});


function atualizarFila() {
    const lista = document.getElementById("listaFila");
    lista.innerHTML = "";
    [...filaPreferencial, ...filaNormal].forEach(s => {
        const li = document.createElement("li");
        li.textContent = s;
        lista.appendChild(li);
    });
}


function chamarProximo() {
    let proximaSenha = null;

    if (ordemPreferencial < 3 && filaPreferencial.length > 0) {
        proximaSenha = filaPreferencial.shift();
        ordemPreferencial++;
    } else if (filaNormal.length > 0) {
        proximaSenha = filaNormal.shift();
        ordemPreferencial = 0;
    } else if (filaPreferencial.length > 0) {
        proximaSenha = filaPreferencial.shift();
    }

    if (proximaSenha) {
        ultimaSenha = proximaSenha;
        atendimentosRealizados.push({ senha: proximaSenha, hora: new Date() });
        document.getElementById("ultimaSenha").textContent = proximaSenha;
        atualizarFila();
        atualizarTMA();
    }
}


setInterval(chamarProximo, 5000);

function atualizarTMA() {
    if (atendimentosRealizados.length < 2) return;
    let tempos = [];
    for (let i = 1; i < atendimentosRealizados.length; i++) {
        let anterior = atendimentosRealizados[i - 1].hora;
        let atual = atendimentosRealizados[i].hora;
        tempos.push(atual - anterior);
    }
    const media = tempos.reduce((a, b) => a + b, 0) / tempos.length;
    const minutos = Math.floor(media / 60000);
    const segundos = Math.floor((media % 60000) / 1000);
    document.getElementById("tma").textContent = `${minutos}m ${segundos}s`;
}


document.getElementById("btnVirtual").addEventListener("click", () => {
    const nome = document.getElementById("nomeVirtual").value.trim();
    if (nome === "") return alert("Digite o nome do paciente!");
    const li = document.createElement("li");
    li.textContent = `${nome} - Agendado (Virtual)`;
    document.getElementById("listaVirtual").appendChild(li);
    document.getElementById("nomeVirtual").value = "";
});
