let num: number;
let cont: number = 0;

console.log("Informe o número ao qual você deseja consultar a tabuada:")
num = 5;

do {
    console.log(`${num} x ${cont} = ${num * cont}`);
    cont ++;
} while (cont <= 10);