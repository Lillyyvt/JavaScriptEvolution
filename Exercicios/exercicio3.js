console.log("----------=Compras=Na=Cantina=----------")

const readline = require("readline-sync");

const nome = readline.question("Nome:");
const preco = readline.questionFloat("Digite o preco: ");
const quantidade = readline.questionInt("Digite a quantidade:")

const total = quantidade * preco

console.log (`Nome: ${nome} | Quantidade: ${quantidade} | Total R$ ${total}`);
