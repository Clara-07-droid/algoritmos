let valor: number; 
let taxa: number; 
let tempo: number;
let prestacao: number;

// perguntando valores ao usuário

console.log("Informe o valor: ");
valor = 10;
console.log("Informe a taxa: ");
taxa = 3.0;
console.log("Informe o tempo: ");
tempo = 30;

prestacao = valor + ( valor * ( taxa/100) * tempo);

console.log(`O valor da prestação é: ${prestacao}. Calculada com base período de ${tempo} dias, com taxa de ${taxa}%.`);