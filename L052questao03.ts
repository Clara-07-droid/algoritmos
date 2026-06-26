let cont: number = 1;
let acum: number = 0;

do {
acum = acum + cont; 
cont ++
} while ( cont <= 5 );

console.log(`A soma dos cinco primeiros números inteiros é ${acum}`);