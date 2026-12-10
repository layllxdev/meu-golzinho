import { obterEstado } from "./Singleton.js";
import { criarGol } from "./GolFactory.js";
import { Observer } from "./OBserver.js";
import { adicionarBrilho } from "./Decorator.js";
import { estrategias } from "./Strategy.js";
import { Invocador } from "./Command.js";
import { GerenciadorEstado } from "./State.js";
import { JogoFacade } from "./Facade.js";

export function criarDependencias() {
    const estado = obterEstado();

    const observador = new Observer();

    const gol = adicionarBrilho(criarGol(estado));

    const invocador = new Invocador();

    const gerenciadorEstado = new GerenciadorEstado(estado);

    const facade = new JogoFacade({
        estado,
        gol,
        estrategias,
        observador,
        gerenciadorEstado,
        invocador
    });

    return {
        estado,
        gol,
        observador,
        facade
    };
}