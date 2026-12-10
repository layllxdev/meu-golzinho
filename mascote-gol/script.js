
import { criarDependencias } from "./Dependencias.js";

const { estado, gol, observador, facade } = criarDependencias();

const imagemGol = document.getElementById("imagemGol");
const mensagem = document.getElementById("mensagem");
const gameOver = document.getElementById("gameOver");
const mascote = document.querySelector(".mascote");

const elementos = {
    combustivel: {
        valor: document.getElementById("valorCombustivel"),
        barra: document.getElementById("barraCombustivel")
    },
    humor: {
        valor: document.getElementById("valorHumor"),
        barra: document.getElementById("barraHumor")
    },
    saude: {
        valor: document.getElementById("valorSaude"),
        barra: document.getElementById("barraSaude")
    },
    energia: {
        valor: document.getElementById("valorEnergia"),
        barra: document.getElementById("barraEnergia")
    }
};

let temporizadores = [];
let contextoAudio;

function tocarNota(frequencia, duracao = 0.15, tipo = "sine", volume = 0.12, atraso = 0) {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        contextoAudio ??= new AudioContext();

        if (contextoAudio.state === "suspended") {
            contextoAudio.resume();
        }

        const oscilador = contextoAudio.createOscillator();
        const ganho = contextoAudio.createGain();
        const inicio = contextoAudio.currentTime + atraso;

        oscilador.type = tipo;
        oscilador.frequency.setValueAtTime(frequencia, inicio);

        ganho.gain.setValueAtTime(0.001, inicio);
        ganho.gain.exponentialRampToValueAtTime(volume, inicio + 0.02);
        ganho.gain.exponentialRampToValueAtTime(0.001, inicio + duracao);

        oscilador.connect(ganho);
        ganho.connect(contextoAudio.destination);

        oscilador.start(inicio);
        oscilador.stop(inicio + duracao + 0.03);
    } catch (erro) {
        console.warn("Não foi possível reproduzir o som:", erro);
    }
}

function tocarSom(nome) {
    const sons = {
        abastecer: () => {
            tocarNota(440, 0.12, "sine", 0.1);
            tocarNota(660, 0.15, "sine", 0.1, 0.13);
            tocarNota(880, 0.22, "sine", 0.12, 0.28);
        },
        correr: () => {
            tocarNota(180, 0.12, "sawtooth", 0.08);
            tocarNota(240, 0.12, "sawtooth", 0.08, 0.14);
            tocarNota(180, 0.12, "sawtooth", 0.08, 0.28);
            tocarNota(240, 0.12, "sawtooth", 0.08, 0.42);
        },
        lavar: () => {
            tocarNota(900, 0.1, "sine", 0.08);
            tocarNota(1200, 0.12, "sine", 0.08, 0.12);
            tocarNota(1500, 0.16, "sine", 0.1, 0.26);
            tocarNota(1100, 0.2, "sine", 0.08, 0.44);
        },
        consertar: () => {
            tocarNota(300, 0.12, "square", 0.07);
            tocarNota(520, 0.1, "square", 0.08, 0.16);
            tocarNota(380, 0.2, "triangle", 0.1, 0.32);
        },
        descansar: () => {
            tocarNota(500, 0.25, "sine", 0.08);
            tocarNota(400, 0.3, "sine", 0.07, 0.25);
            tocarNota(300, 0.4, "sine", 0.06, 0.55);
        },
        musica: () => {
            tocarNota(523, 0.16, "sine", 0.1);
            tocarNota(659, 0.16, "sine", 0.1, 0.18);
            tocarNota(784, 0.2, "sine", 0.1, 0.36);
            tocarNota(659, 0.16, "sine", 0.1, 0.6);
            tocarNota(784, 0.3, "sine", 0.1, 0.78);
        }
    };

    sons[nome]?.();
}

function efeitoTemporario(classe, duracao) {
    mascote.classList.remove(classe);
    void mascote.offsetWidth;
    mascote.classList.add(classe);

    const temporizador = setTimeout(() => {
        mascote.classList.remove(classe);
    }, duracao);

    temporizadores.push(temporizador);
}

function limparEfeitos() {
    temporizadores.forEach(clearTimeout);
    temporizadores = [];

    mascote.classList.remove(
        "correndo",
        "piscadinha",
        "oleo",
        "lavando",
        "dormindo",
        "quebrado"
    );
}

function atualizarImagem() {
    if (estado.saude <= 30 || estado.combustivel <= 20) {
        imagemGol.src = gol.imagemTriste;
        mensagem.textContent = "Acho que eu não estou muito bem... 😢";
    } else if (estado.humor >= 70 && estado.energia >= 50) {
        imagemGol.src = gol.imagemFeliz;
        mensagem.textContent = "Bora dar uma volta? 😎";
    } else {
        imagemGol.src = gol.imagemNormal;
        mensagem.textContent = "Estou de boa... 🚗";
    }
}

function atualizarTela() {
    Object.keys(elementos).forEach(status => {
        elementos[status].valor.textContent = estado[status];
        elementos[status].barra.style.width = estado[status] + "%";
    });

    if (!facade.estaAtivo()) {
        limparEfeitos();
        mascote.classList.add("quebrado");
        gameOver.classList.remove("escondido");
        mensagem.textContent = "Meu Golzinho não consegue mais continuar... 💔";
    } else {
        mascote.classList.remove("quebrado");
        gameOver.classList.add("escondido");
        atualizarImagem();
    }

    document.querySelectorAll(".acoes button").forEach(botao => {
        botao.disabled = !facade.estaAtivo();
    });
}

function executarAcao(nome) {
    const texto = facade.executarAcao(nome);

    if (!facade.estaAtivo()) {
        return;
    }

    if (texto) {
        mensagem.textContent = texto;
    }

    tocarSom(nome);

    if (nome === "abastecer") {
        imagemGol.src = gol.imagemFeliz;
        efeitoTemporario("piscadinha", 1000);
    }

    if (nome === "correr") {
        efeitoTemporario("correndo", 1200);
    }

    if (nome === "consertar") {
        mascote.classList.add("oleo");
    }

    if (nome === "lavar") {
        mascote.classList.remove("oleo");
        efeitoTemporario("lavando", 1800);
    }

    if (nome === "descansar") {
        efeitoTemporario("dormindo", 2500);
    }
}

observador.inscrever(atualizarTela);

document.getElementById("btnAbastecer").addEventListener("click", () => {
    executarAcao("abastecer");
});

document.getElementById("btnCorrer").addEventListener("click", () => {
    executarAcao("correr");
});

document.getElementById("btnLavar").addEventListener("click", () => {
    executarAcao("lavar");
});

document.getElementById("btnConsertar").addEventListener("click", () => {
    executarAcao("consertar");
});

document.getElementById("btnDescansar").addEventListener("click", () => {
    executarAcao("descansar");
});

document.getElementById("btnMusica").addEventListener("click", () => {
    executarAcao("musica");
});

document.getElementById("btnReiniciar").addEventListener("click", () => {
    limparEfeitos();
    facade.reiniciar();
    mensagem.textContent = "Voltei! Bora cuidar de mim! 🚗💙";
});

setInterval(() => {
    facade.passarTempo();
}, 3000);

facade.atualizar();
