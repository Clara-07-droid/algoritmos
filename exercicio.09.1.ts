class Carro {
    marca: string;
    modelo: string;
    ano: number

    constructor( marca: string, modelo: string, ano: number) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    exibirDetalhes(): void {
        console.log(`Marca: ${this.marca}\nModelo: ${this.modelo}\nAno: ${this.ano}`);
    }
}

let carro1 = new Carro ("Honda", "civic", 1999);
carro1.exibirDetalhes();
console.log()
let carro2 = new Carro ("Honda", "Fit", 2014);
carro2.exibirDetalhes();
console.log();

