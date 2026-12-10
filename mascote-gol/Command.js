export class ComandoAcao {
    constructor(acao) {
        this.acao = acao;
    }

    executar() {
        return this.acao();
    }
}

export class Invocador {
    executar(comando) {
        return comando.executar();
    }
}