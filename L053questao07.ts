let i: number;
let soma: number = 0;

for ( i = 3; i <= 21; i++ ) {
    if ( i % 2 === 0) {
        soma += i;
    }
}
 console.log(`A soma dos números pares de 3 até 21 é ${soma}`);
