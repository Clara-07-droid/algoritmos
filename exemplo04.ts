const EMPRESA = "Petrobras"; // constante *ps: em uma constante sempre colocar seu nome em maiúsculo
let estado = "Rio de Janeiro"; // variável

console.log("O nome da empresa é", EMPRESA);
console.log(`O estado indicado é ${estado}`);

// EMPRESA = "Senai" -> ERRO (Não é possível alterar o valor de uma constante)

estado = "São Paulo"; // é possível alterar o valor de uma variável
console.log(`Agora o estado indicado é ${estado}`);