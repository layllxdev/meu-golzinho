export const estrategias = {
    abastecer: {
        executar(estado) {
            estado.combustivel += 30;
            estado.humor -= 5;
            return "Ufa! Agora estou abastecido! ⛽";
        }
    },

    correr: {
        executar(estado) {
            estado.combustivel -= 20;
            estado.energia -= 15;
            estado.saude -= 5;
            estado.humor += 25;
            return "Vruuuum! Foi bom demais! 🏁";
        }
    },

    consertar: {
        executar(estado) {
            estado.saude += 30;
            estado.energia -= 10;
            return "Agora estou novinho em folha! 🔧";
        }
    },

    descansar: {
        executar(estado) {
            estado.energia += 30;
            estado.humor += 10;
            estado.combustivel -= 5;
            return "Zzzzz... preciso descansar um pouco. 😴";
        }
    },

    musica: {
        executar(estado) {
            estado.humor += 20;
            estado.energia -= 5;
            return "Essa música é boa demais! 🎵😎";
        }
    }
};