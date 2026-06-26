let num: number = 10; // Global

function teste(): void {
    let num2: number = 5; //local
    let resultado: number = num + num2; //local
    console.log(`Resultado: ${resultado}`);
}

function outroTeste(): number {
    let num3: number = 20;
    let resultado: number = num + num3;
    return resultado;

}

let resOutroTeste: number = outroTeste();

function teste3(x: number): void {
    console.log(`Argumento: ${x}`);
}

teste();
outroTeste();
teste3(resOutroTeste);