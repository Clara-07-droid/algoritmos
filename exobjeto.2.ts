let aluno: {nome: string, idade: number, matriculado: boolean} = {
    nome: "Letícia",
    idade: 5,
    matriculado: true
}

console.log(`Nome: ${aluno.nome}\nIdade: ${aluno.idade}`);
if (aluno.matriculado) {
    console.log("Situação: Matriculado");
} else {
    console.log("Situação: Não matriculado");
}

aluno.idade = 6;
console.log(`Idade atualizada: ${aluno.idade}`);
