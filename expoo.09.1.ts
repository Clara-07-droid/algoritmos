class Pessoa { //A classe sempre tem que começar com letra maiúscula
    nome: string;
    idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar(): void {
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
}

// Instanciando um objeto da classe Pessoa
let pessoa1 = new Pessoa("João", 25);
pessoa1.apresentar();
let pessoa2 = new Pessoa("Anna", 19);
pessoa2.apresentar();
