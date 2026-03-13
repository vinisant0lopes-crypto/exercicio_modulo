
import inquirer from "inquirer";

var questions = [
    {
        type: "input",
        name: "nome",
        message: "Digite o nome do objeto:"
    },
]

async function exercicio_um(nome) {

const resp = await inquirer.prompt(questions);
var nome = resp.nome;
console.log(`Resposta do usuário: ${nome}`);

}

export { exercicio_um };