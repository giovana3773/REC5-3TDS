const cliente = "Gina";
let preco = 89.90;
let quantidade = 2;
let unidade = "camisetas";

// 2. Criar as variáveis de venda

let promocao = true;

let desconto = 0;

let valorFinal = preco - desconto;

// 3. Exibir as informações

console.log(`O produto ${unidade} X ${quantidade}`);
console.log(`Valor de R$ ${preco} reais`);
console.log(`Cliente: ${cliente}`);
console.log(`Valor final: R$ ${valorFinal}`);
console.log(`Está em promoção? ${promocao}`);