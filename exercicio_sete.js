import inquirer from "inquirer";

var questions = [
    {
        type: "input",
        name: "valor",
        message: "Digite o valor:"
    },
    {
        type: "input",
        name: "elevado",
        message: "Digite quantas vezes ele deve ser elevado:"
    },
]

async function exercicio_sete(valor, elevado) {
    
    const resp = await inquirer.prompt(questions);
    var valor = parseInt(resp.valor);
    var elevado = parseInt(resp.elevado);
    var resultado = valor;

    for (let i = 1; i < elevado; i++) {
        resultado = resultado * valor;
    }

    console.log(`${valor} elevado a ${elevado} é: ${resultado}`);
}

export { exercicio_sete };