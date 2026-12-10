let instancia;

export function obterEstado() {
    if (!instancia) {
        instancia = {
            combustivel: 100,
            humor: 100,
            saude: 100,
            energia: 100,
            jogoAtivo: true
        };
    }

    return instancia;
}