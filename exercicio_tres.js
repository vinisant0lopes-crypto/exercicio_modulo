
import inquirer from "inquirer";

var questions = [
    {
        type: "input",
        name: "peso",
        message: "Digite o peso:"
    },
    {
        type: "input",
        name: "altura",
        message: "Digite a altura:"
    },
]

async function exercicio_tres(peso, altura) {
const resp = await inquirer.prompt(questions);

var peso = parseFloat(resp.peso);
var altura = parseFloat(resp.altura);

var imc = peso / (altura * altura);
var classificacao = "";


     if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else {
    classificacao = "Obesidade";
  }

  // pra que serve o toFixed(2) ? ele limita o numero de casas decimais a 2, ou seja, ele arredonda o numero para 2 casas decimais

  console.log(`IMC: ${imc.toFixed(2)} - Classificação: ${classificacao}`);
}

export { exercicio_tres };