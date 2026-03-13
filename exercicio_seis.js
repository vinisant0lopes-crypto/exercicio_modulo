import inquirer from "inquirer";

var questions = [
    {
        type: "input",
        name: "mes",
        message: "Digite o mes:"
    },
]

async function exercicio_seis(mes) {
    const resp = await inquirer.prompt(questions);
    var mes = parseInt(resp.mes);

switch (mes) {
    case 1 :
        console.log("Janeiro");
        break;
    case 2 :
        console.log("Fevereiro");
        break;
    case 3 :
        console.log("Março");
        break;
    case 4 :
        console.log("Abril");
        break;
    case 5 :
        console.log("Maio");
        break;
    case 6 :
        console.log("Junho");
        break;
    case 7 :
        console.log("Julho");
        break;
    case 8 :
        console.log("Agosto");
        break;
    case 9 :
        console.log("Setembro");
        break;
    case 10 :
        console.log("Outubro");
        break;
    case 11 :
        console.log("Novembro");
        break;
    case 12 :
        console.log("Dezembro");
        break;
}

}

export { exercicio_seis };

