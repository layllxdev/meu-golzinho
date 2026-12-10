class EstadoAtivo {
    constructor(gerenciador) {
        this.gerenciador = gerenciador;
    }

    podeJogar() {
        return true;
    }
}

class EstadoGameOver {
    constructor(gerenciador) {
        this.gerenciador = gerenciador;
    }

    podeJogar() {
        return false;
    }
}

export class GerenciadorEstado {
    constructor(estado) {
        this.estado = estado;
        this.estadoAtual = new EstadoAtivo(this);
    }

    estaAtivo() {
        return this.estadoAtual.podeJogar();
    }

    verificarFim() {
        if (
            this.estado.combustivel <= 0 ||
            this.estado.saude <= 0 ||
            this.estado.energia <= 0
        ) {
            this.estadoAtual = new EstadoGameOver(this);
            this.estado.jogoAtivo = false;
        }
    }

    reiniciar() {
        this.estado.combustivel = 100;
        this.estado.humor = 100;
        this.estado.saude = 100;
        this.estado.energia = 100;
        this.estado.jogoAtivo = true;

        this.estadoAtual = new EstadoAtivo(this);
    }
}