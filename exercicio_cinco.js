
import inquirer from "inquirer";

var questions = [
    {
        type: "input",
        name: "idade",
        message: "Digite a sua idade:"
    },
]

async function exercicio_cinco(idade) {
    const resp = await inquirer.prompt(questions);

       if (resp.idade < 9) {
    console.log("Criança");
    }else if (resp.idade < 14) {
    console.log("Pré-adolescente");
    } else if (resp.idade < 18) {
    console.log("Adolescente");
    } else if (resp.idade < 60) {
    console.log("Adulto");
    } else {
    console.log("Idoso");
    }
}


export { exercicio_cinco };