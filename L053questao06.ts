let i: number;
let b: number;// base
let e: number;// expoente
let result: number = 1;

//qual o valor da base?
b = 5;
console.log(`O valor da base escolhida foi ${b}`);
e = 3;
console.log(`O valor do expoente escolhido foi ${e}`);

for (i = 1; i<= e; i++) {
result*=b;
}
console.log(`${b} elevado a ${e} = ${result}`);