let cont: number;
let num: number;

console.log("Informe o número que você deseja consultar a tabuada");
num = 6;

console.log(`Tabuada de ${num}:`);

for (cont = 1; cont <= 10 ; cont++) {
    console.log(`${cont} x ${num} = ${cont*num}`);
}