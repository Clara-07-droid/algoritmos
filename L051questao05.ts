//let cont: number = 0;
//let resultado: number;

//while ( cont <= 9 ) {
  //  cont = cont + 1;
  //  resultado = cont * 2;
  //  console.log(`2 x ${cont} = ${resultado} `);
//}

// correção do professor v

let  num : number;
let cont : number = 1;

console.log("Informe um número: ");
num = 2; // resposta do usuário
console.log(`Valor inserido: ${num}`);

while ( cont <= 10 ) {
    console.log(`${num} . ${cont} = ${num * cont}`);
    cont ++; // é o mesmo que cont = cont + 1
}