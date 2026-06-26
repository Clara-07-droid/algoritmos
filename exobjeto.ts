// SPRINT 2 - aula 14; material 7; página 9.

//Criando um objeto
let aluno: { nome: string; idade: number; ativo: boolean } = {
    nome: "João",
    idade: 20,
    ativo: true
};

console.log( aluno );
console.log(`O nome do aluno é ${aluno.nome}`);
console.log(`Nome: ${aluno.nome} \nIdade: ${aluno.idade}`);

if (aluno.ativo === true ) { // ou (aluno.ativo) *funciona do mesmo jeito pois a variável já é true ou false ["!aluno.ativo] -> testa pelo false 
    console.log(`Nome: ${aluno.nome} - Situação: Ativo.`);
} else {
    console.log(`Nome: ${aluno.nome} - Situacão: Inativo.`);
}