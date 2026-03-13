
import inquirer from "inquirer";


var questions = [
    {
        type: "list",
        name: "pergunta_um",
        message: "Deseja exibir vetor ou alterar vetor?",
        choices: ["Exibir Vetor", "Alterar Vetor",]
    },


]

async function exercicio_oito(pergunta_um) {
    // Vetor base usado tanto para exibir quanto para alterar
    var vetor = [1, 2, 3, 4, 5];
    const resp = await inquirer.prompt(questions);
    resp.pergunta_um = resp.pergunta_um.toLowerCase(); // Normaliza a resposta para facilitar comparação


    if (resp.pergunta_um == "exibir vetor") {

        console.log(vetor);

    }else if (resp.pergunta_um == "alterar vetor") {

        var vetor_pergunta = [
            {
            type: "input",
            name: "local_alterar_vetor",
            message: "Digite a posição do vetor que deseja alterar (0, 1, 2, 3 ou 4):"
            },
            {
            type: "input",
            name: "numero_inserido",
            message: "Digite o número que deseja inserir:"
            }
        ]

        const resp2 = await inquirer.prompt(vetor_pergunta);

        // Converte entradas para numero inteiro
        var local_alterar_vetor = parseInt(resp2.local_alterar_vetor);
        var numero_inserido = parseInt(resp2.numero_inserido);

         // Valida se a posicao existe no vetor
        if (local_alterar_vetor < 0 || local_alterar_vetor > 4) {
            console.log("Posição inválida. Use um número entre 0 e 4.");
            return;
        }

        // Substitui o valor na posicao informada
        vetor[local_alterar_vetor] = numero_inserido;
        console.log(vetor);
    }else {
        console.log("Opção inválida. Use 'exibir vetor' ou 'alterar vetor'.");
    }
}

export { exercicio_oito };

