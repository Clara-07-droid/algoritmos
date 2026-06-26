let cont: number = 0;
let acum: number = 0;

do {
    acum = acum + cont;
    cont = cont + 1;
} while ( cont <= 5);

console.log(`A soma dos cinco primeiros números inteiros é = ${acum}`);