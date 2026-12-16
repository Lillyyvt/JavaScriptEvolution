console.log("----------=Loja=de=Tecnologia=----------")

const readline = require("readline-sync");

const valor = readline.questionFloat("Digite o valor da compra ");

const {
    calcularTotal,
    verificarDesconto,
} = require("./lojatech");


const valor = entrada.questionFloat("Preço unitário da peça: R$");


const total = calcularTotal(valor);
const Desconto = verificarDesconto(total);


console.log(`Total: ${total.toFixed(2)}`);
console.log(`Desconto: ${Desconto}`);
console.log("-".repeat(20));