let numUm;
let mensagem = "";
numUm = Number(prompt("digite um numero para fazer a tabuada do 1 ao 10"));

for (let i = 1; i <= 10; i++) {
    mensagem = `${mensagem}${i} * ${numUm} = ${i * numUm}
`;
    alert(mensagem);
}
 