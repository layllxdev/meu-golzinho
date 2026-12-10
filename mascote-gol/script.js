
import { criarDependencias } from "./Dependencias.js";

const { estado, gol, observador, facade } = criarDependencias();

const imagemGol = document.getElementById("imagemGol");
const mensagem = document.getElementById("mensagem");
const gameOver = document.getElementById("gameOver");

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
        gameOver.classList.remove("escondido");
        mensagem.textContent = "Meu Golzinho não consegue mais continuar... 💔";
    } else {
        gameOver.classList.add("escondido");
        atualizarImagem();
    }

    document.querySelectorAll(".acoes button").forEach(botao => {
        botao.disabled = !facade.estaAtivo();
    });
}

function executarAcao(nome) {
    const texto = facade.executarAcao(nome);

    if (texto && facade.estaAtivo()) {
        mensagem.textContent = texto;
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
    facade.reiniciar();
    mensagem.textContent = "Voltei! Bora cuidar de mim! 🚗💙";
});

setInterval(() => {
    facade.passarTempo();
}, 3000);

facade.atualizar();
