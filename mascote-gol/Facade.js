import { ComandoAcao } from "./Command.js";

export class JogoFacade {
    constructor(dependencias) {
        this.estado = dependencias.estado;
        this.gol = dependencias.gol;
        this.estrategias = dependencias.estrategias;
        this.observador = dependencias.observador;
        this.gerenciadorEstado = dependencias.gerenciadorEstado;
        this.invocador = dependencias.invocador;
    }

    limitarStatus() {
        Object.keys(this.estado).forEach(status => {
            if (["combustivel", "humor", "saude", "energia"].includes(status)) {
                this.estado[status] = Math.max(
                    0,
                    Math.min(100, this.estado[status])
                );
            }
        });
    }

    executarAcao(nome) {
        if (!this.gerenciadorEstado.estaAtivo()) {
            return null;
        }

        let acao;

        if (nome === "lavar") {
            acao = () => this.gol.lavar();
        } else {
            const estrategia = this.estrategias[nome];

            if (!estrategia) {
                return null;
            }

            acao = () => estrategia.executar(this.estado);
        }

        const comando = new ComandoAcao(acao);
        const mensagem = this.invocador.executar(comando);

        this.atualizar();

        return mensagem;
    }

    passarTempo() {
        if (!this.gerenciadorEstado.estaAtivo()) {
            return;
        }

        this.estado.combustivel -= 2;
        this.estado.humor -= 1;
        this.estado.energia -= 1;

        this.atualizar();
    }

    atualizar() {
        this.limitarStatus();
        this.gerenciadorEstado.verificarFim();
        this.observador.notificar();
    }

    estaAtivo() {
        return this.gerenciadorEstado.estaAtivo();
    }

    reiniciar() {
        this.gerenciadorEstado.reiniciar();
        this.observador.notificar();
    }
}