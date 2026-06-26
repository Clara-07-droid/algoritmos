let numdigitado: number;

console.log("Selecione o mês selecionando um número de 1 à 12:");

numdigitado = 12;

switch (numdigitado) {
    case 1:
    console.log(`A número ${numdigitado} corresponde ao mês de JANEIRO!`);
    break;
    case 2:
    console.log(`A número ${numdigitado} corresponde ao mês de FEVEREIRO!`);
    break;
    case 3:
    console.log(`A número ${numdigitado} corresponde ao mês de MARÇO!`);
    break;
    case 4:
    console.log(`A número ${numdigitado} corresponde ao mês de ABRIL!`);
    break;
    case 5:
    console.log(`A número ${numdigitado} corresponde ao mês de MAIO!`);
    break;
    case 6:
    console.log(`A número ${numdigitado} corresponde ao mês de JUNHO!`);
    break;
    case 7:
    console.log(`A número ${numdigitado} corresponde ao mês de JULHO!`);
    break;
    case 8:
    console.log(`A número ${numdigitado} corresponde ao mês de AGOSTO!`);
    break;
    case 9:
    console.log(`A número ${numdigitado} corresponde ao mês de SETEMBRO!`);
    break;
    case 10:
    console.log(`A número ${numdigitado} corresponde ao mês de OUTUBRO!`);
    break;
    case 11:
    console.log(`A número ${numdigitado} corresponde ao mês de NOVEMBRO!`);
    break;
    case 12:
    console.log(`A número ${numdigitado} corresponde ao mês de DEZEMBRO!`);
    break;
    default:
        console.log("ERRO! Número não encontrado.");
        break;
}