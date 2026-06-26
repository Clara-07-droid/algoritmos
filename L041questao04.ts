let num: number;
let div4: number; // vou testar nessa variável se num é divisivel por 4
let div5: number; // vou testar nessa variável se num é divisivel por 5

//perguntar um valor numérico inteiro
num = 20; //resposta do usuário

div4 = num % 4; //div4 recebe o RESTO da divisao de num por 4
div5 = num % 5; //div4 recebe o RESTO da divisao de num por 5

//console.log(`div4 = ${div4} e div5 = ${div5}`);

if (div4 === 0 && div5 === 0) {
    console.log(`O número ${num} é divisível por 4 e 5.`);
} else {
    console.log(`O número ${num} não é divisível por 4 e 5.`);
}

