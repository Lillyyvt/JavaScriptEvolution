console.log("------=Lista=de=Compras=------");
const entrada = require('readline-sync');

const compras = [];

for (let i = 0; i < 5; i++) {
const produtos = entrada.question(`Digite o nome do produto ${i + 1}:`);
compras.push(produtos);
}


for (let i =0; i < compras.length; i++){
    console.log(`${i+1} - ${compras[i]}`);
}

const 