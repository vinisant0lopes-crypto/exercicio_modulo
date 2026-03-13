
import inquirer from "inquirer";

var questions = [
    {
        type: "input",
        name: "operacao",
        message: "Digite a operação aritmetica:"
    },
    {
        type: "input",
        name: "valor1",
        message: "Digite o primeiro valor:"
    },
    {
        type: "input",
        name: "valor2",
        message: "Digite o segundo valor:"
    }
]

async function exercicio_dois(operacao, valor1, valor2) {

    const resp = await inquirer.prompt(questions);

    var operacao = resp.operacao;
    var valor1 = parseInt(resp.valor1);
    var valor2 = parseInt(resp.valor2);

    switch (operacao) {
        case "+":
            console.log(`Resultado: ${valor1 + valor2}`);
            break;
        case "-":
            console.log(`Resultado: ${valor1 - valor2}`);
            break;
        case "*":
            console.log(`Resultado: ${valor1 * valor2}`);
            break;
        case "/":
            console.log(`Resultado: ${valor1 / valor2}`);
            break;
        default:
            console.log("Operação inválida.");
    }

}

export { exercicio_dois };