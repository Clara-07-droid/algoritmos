let codigo: number;

console.log("   Menu de opções:   ");
console.log(" - Código -  Opção  - ");
console.log(" -   1    -  Incluir   - ");
console.log(" -   2    -  Alterar   - ");
console.log(" -   3    -  Excluir   - ");
console.log(" -   4    -  Pesquisar - ");
console.log(" -   5    -  Sair      - ");
console.log("\nSelecione o código da opção desejada: ");

//Usuário insere o código desejado
codigo = 1;

switch (codigo) {
    case 1: 
        console.log("\nOpção selecionada: 1 - Incluir");
        break;
case 2: 
        console.log("\nOpção selecionada: 2 - Alterar");
        break;
case 3: 
        console.log("\nOpção selecionada: 3 - Excluir");
        break;
case 4: 
        console.log("\nOpção selecionada: 4 - Pesquisar");
        break;
case 5: 
        console.log("\nOpção selecionada: 5 - Sair");
        break;

default:
    console.log("#ERRO Opção não encontrada");
    break;

}