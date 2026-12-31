// Funcoes de calculo do questionario, separadas da pagina para poderem ser testadas

/**
 * Calcula a pontuacao SUS (System Usability Scale), de 0 a 100.
 * Perguntas impares: resposta - 1. Perguntas pares: 5 - resposta. Soma x 2.5.
 */
function susScore(answers) {
    if (!Array.isArray(answers) || answers.length !== 10) {
        return null;
    }

    let total = 0;

    for (let i = 0; i < answers.length; i++) {
        const value = Number(answers[i]);

        if (!(value >= 1 && value <= 5)) {
            return null;
        }

        total += i % 2 === 0 ? value - 1 : 5 - value;
    }

    return total * 2.5;
}

// Uma resposta valida e um objeto com as respostas SUS. Ignora outras chaves do localStorage
function isResponse(data) {
    return typeof data === "object" && data !== null && Array.isArray(data.susResponses);
}

function readResponses(storage) {
    const responses = [];

    for (let i = 0; i < storage.length; i++) {
        try {
            const data = JSON.parse(storage.getItem(storage.key(i)));

            if (isResponse(data)) {
                responses.push({ ...data, susScore: susScore(data.susResponses) });
            }
        } catch (error) {
            // Chave de outra aplicacao, nao e uma resposta do questionario
        }
    }

    return responses;
}

function averageSus(responses) {
    const scores = responses.map((response) => response.susScore).filter((score) => score !== null);

    if (scores.length === 0) {
        return null;
    }

    return scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

function countBy(responses, field) {
    const total = {};

    responses.forEach((response) => {
        const value = response[field] || "N/A";
        total[value] = (total[value] || 0) + 1;
    });

    return total;
}

// Permite usar as funcoes nos testes (node --test), sem afetar o browser
if (typeof module !== "undefined") {
    module.exports = { susScore, isResponse, readResponses, averageSus, countBy };
}
