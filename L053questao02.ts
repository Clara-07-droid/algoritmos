//let cont: number;
//let acum: number = 0;
//let n: number;

//console.log("Informe um número:");
//n = 10;
//console.log(`O número informado foi: ${n}`);

//for ( cont = 1; cont <= n; cont++ ) {
//acum = acum + cont;
//}
//console.log(`A soma dos números de 1 até ${n} é = ${acum}`);

// Resolução do professor

let n:number = 100;
let soma: number = 0;

for ( let i: number = 1; i <= n; i++ ) {
    soma += i;
}
console.log(`somatório de 1 a ${n} = ${soma}`);