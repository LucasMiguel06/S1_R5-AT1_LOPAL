let soma = 0;
let quantidade = 0;
let entrada;

do {
entrada = Number(prompt("Escreva um numero:"));

if(!isNaN (entrada) && entrada !== 0) {
soma += entrada;
quantidade += 1;

}
} while (entrada !== 0);

let media = soma / quantidade;

alert(`resultado dos numeros digitados: ${quantidade}; soma dos numeros: ${soma}; média dos numeros: ${media}`);