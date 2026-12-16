console.log("----------=Media=Escolar=----------") 
const readline = require("readline-sync");

const nome = readline.question("Nome:");
const media = readline.questionFloat("Digite a media: ");

let nota;

if (media >= 70 && media <= 100) {
    nota = "APROVADO!"
}

else if (media < 70 && media >= 50 ) {
    nota = "RECUPERAÇAO!"
}

else if (media > 50 && media == 0 ) {
    nota = "REPROVADO!"
}

else {
    nota = "INVALIDO!"
}

console.log (`O aluno ${nome} está ${nota} com a media de ${media}`);
