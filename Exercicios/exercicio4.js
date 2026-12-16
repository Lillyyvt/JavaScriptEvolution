console.log("----------=Media=Escolar=----------") 
const readline = require("readline-sync");

const nome = readline.question("Nome:");
console.log("Digite o numero de 0 a 100");
const nota1 = readline.questionFloat("Digite a nota1: ");
const nota2 = readline.questionFloat("Digite a nota2: ");
const nota3 = readline.questionFloat("Digite a nota3: ");
const nota4 = readline.questionFloat("Digite a nota4: ");

const media =  (nota1 + nota2 + nota3 + nota4) / 4

console.log (`Nome: ${nome} | Media: ${media.toFixed(2)}`);


