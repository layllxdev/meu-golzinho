export function adicionarBrilho(gol) {
    return {
        ...gol,

        lavar: function() {
            gol.estado.humor += 20;
            return "Olha esse brilho! ✨🚗";
        }
    };
}