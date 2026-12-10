export function criarGol(estado) {
    return {
        nome: "Golzinho",
        estado: estado,
        imagemNormal: import.meta.env.BASE_URL + "images/gol-normal.png",
        imagemFeliz: import.meta.env.BASE_URL + "images/gol-feliz.png",
        imagemTriste: import.meta.env.BASE_URL + "images/gol-triste.png"
    };
}