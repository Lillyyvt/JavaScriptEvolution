console.log("----------=Loja=de=Tecnologia=----------")

const readline = require("readline-sync");

const valor = readline.questionFloat("Digite o valor da compra ");

let verificarDesconto;
    if (valor <= 100){
        return "DESCONTO 0%";
    } 
    
    else if (valor <= 300 ) {
        return "DESCONTO 5%";
    }


     else if (valor <= 500 ) {
        return "DESCONTO 10%";
    } 

   
     else if (valor == 500 ) {
        return "DESCONTO 15%";
    } 
  

const Desconto = verificarDesconto;


const total = valor / verificarDesconto;

console.log(`Valor: ${valor}`);
console.log(`Total: ${total.toFixed(2)}`);
console.log(`Desconto: ${Desconto}`);
console.log("-".repeat(20));