export class Observer {
    constructor() {
        this.observadores = [];
    }

    inscrever(funcao) {
        this.observadores.push(funcao);
    }

    notificar() {
        this.observadores.forEach(funcao => {
            funcao();
        });
    }
}