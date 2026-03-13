import inquirer from "inquirer";

var questions = [
    {
        type: "input",
        name: "pergunta",
        message: "qual o numero da pergunta (entre 0 e 2):"
    },
    {
        type: "input",
        name: "pergunta_um",
        message: ""
    },
    {
        type: "list",
        name: "pergunta_dois",
        message: "",
        choices: ["Sim", "Não"]
    },
]

async function exercicio_quatro() {

// Pergunta inicial para escolher o cenário
const respPergunta = await inquirer.prompt([questions[0]]);
const pergunta = parseInt(respPergunta.pergunta);

// Configura as mensagens das perguntas com base na escolha do usuário
if (pergunta === 0) {
    // questions[1].message define a mensagem da primeira pergunta, e questions[2].message define a mensagem da segunda pergunta
    questions[1].message = "Qual a sua idade?";
    questions[2].message = "Você tem carteira de motorista?";
} else if (pergunta === 1) {
    questions[1].message = "Você gosta de pizza?";
    questions[1].choices = ["Sim", "Não"]; // Define as opções para a pergunta sobre pizza que não tinha opções antes.
    questions[2].message = "Você gosta de hambúrguer?";
} else if (pergunta === 2) {
    questions[1].message = "Você gosta de sushi?";
    questions.splice(2, 1); // splice é usado para remover a segunda pergunta, já que o cenário 2 só precisa de uma pergunta. O primeiro argumento (2) é o índice onde a remoção começa, e o segundo argumento (1) é o número de elementos a serem removidos。
} else {
    console.log("Pergunta invalida. Use 0, 1 ou 2.");
    return;
}

// faz as perguntas restantes com base na escolha do usuário
// questions.slice(1) cria um novo array que contém apenas as perguntas a partir do índice 1, ou seja, as perguntas que o usuário precisa responder após escolher o cenário.
const perguntasParaFazer = questions.slice(1);
const resp = await inquirer.prompt(perguntasParaFazer);

// switch case para avaliar a resposta do usuário com base na escolha inicial e executar a lógica correspondente.
switch (pergunta) {
    case 0:
        // 1. AND (&&) - Retorna true se ambos forem verdadeiros
        let idade = parseInt(resp.pergunta_um);
        let temCarteira = resp.pergunta_dois === "sim";
        if (idade >= 18 && temCarteira) {
            console.log("Pode dirigir!");
    } else {
        console.log("Não pode dirigir!");
    }
    break;


    case 1:
    // 2. OR (||) - Retorna true se pelo menos um for verdadeiro
    let gostaDePizza = resp.pergunta_um === "Sim";
    let gostaDeHamburguer = resp.pergunta_dois === "Sim";
    if (gostaDePizza || gostaDeHamburguer) {
        console.log("Você gosta de comida rápida!");
    } else {
        console.log("Você não gosta de comida rápida!"); 
    }
    break;


    case 2:
        // 3. NOT (!) - Inverte o valor lógico de uma expressão
        let gostaDeSushi = resp.pergunta_um.toLowerCase() === "sim";
        // ! significa "não", então se gostaDeSushi for true, !gostaDeSushi será false, e vice-versa.
        if (!gostaDeSushi) {
            console.log("Você não gosta de sushi!");
    } else {
        console.log("Você gosta de sushi!"); 
    }
    break;

    default:
        console.log("Opção inválida. Use 0, 1 ou 2.");

}

}

export { exercicio_quatro };


/*
importante: 0 é equivalente a primeira pergunta, 1 é equivalente a segunda pergunta e 2 é equivalente a terceira pergunta.




partes importantes para inserir, alterar ou remover perguntas no inquirer:




questions[valor].message altera a mensagem da pergunta, onde valor é o índice da pergunta que deseja alterar. 

ex: questions[1].message = "Qual a sua idade?" altera a mensagem da segunda pergunta para "Qual a sua idade?".

////////////

questions[valor].choices altera as opções de resposta para perguntas do tipo "list", onde valor é o índice da pergunta que deseja alterar.

ex:questions[1].choices = ["Sim", "Não"] altera as opções da segunda pergunta para "Sim" e "Não".

////////////

questions.splice(valor, 1) remove a pergunta do índice valor, onde valor é o índice da pergunta que deseja remover. O primeiro argumento (valor) é o índice onde a remoção começa, e o segundo argumento (1) é o número de elementos a serem removidos (neste caso, apenas uma pergunta).

ex: questions.splice(0, 1) remove a primeira pergunta do array.

////////////

questions.slice(valor) cria um novo array que contém apenas as perguntas a partir do índice valor, onde valor é o índice a partir do qual as perguntas devem ser incluídas. Isso é útil para fazer perguntas condicionais com base na escolha do usuário, permitindo que você faça apenas as perguntas relevantes para o cenário escolhido.

ex: questions.slice(1)

////////////

extra:

questions.splice(index, 0, newQuestion) é usado para inserir uma nova pergunta em um índice específico sem remover nenhuma pergunta existente. O primeiro argumento (index) é o índice onde a nova pergunta deve ser inserida, o segundo argumento (0) indica que nenhuma pergunta deve ser removida, e o terceiro argumento (newQuestion) é a nova pergunta que você deseja adicionar.

ex: 

questions.splice(1, 0, {
    type: "input",
    name: "nova_pergunta",
    message: "Digite a nova pergunta:"
});



*/


