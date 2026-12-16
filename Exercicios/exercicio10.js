const entrada = require('readline-sync');
console.log("------==Cadastro=de=Alunos==------");
const alunos = [];

for (let i = 0; i < 5; i++) {
const nome = entrada.question(`Digite o nome dos alunos ${i + 1}:`);
alunos.push(nome);
}


for (let i =0; i < alunos.length; i++){
    console.log(`${i+1} - ${alunos[i]}`);
}