function calcular() {
    const preco = parseFloat(document.getElementById('preco').value);
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value);

    const valorTaxa = preco * (taxaPorcentagem/100);
    const lucroBruto = preco - valorTaxa;

    const lucroArredondado = Math.round(lucroBruto);

    document.getElementById('out-taxa').innerText = "R$" + valorTaxa.toFixed(2);
    document.getElementById('out-lucro').innerText = "R$" + lucroArredondado.toFixed(2);
    document.getElementById('resultado').classList.remove('hidden');
}
function calcular() {
    // Captura dos elementos
    const inputPreco = document.getElementById('preco');
    const inputDesconto = document.getElementById('desconto');
    const inputTaxa = document.getElementById('taxa');
    const divResultado = document.getElementById('resultado');

    // Conversão de valores
    const preco = parseFloat(inputPreco.value);
    const taxaPorcentagem = parseFloat(inputTaxa.value);
    // Se o desconto estiver vazio, assume 0
    const desconto = parseFloat(inputDesconto.value) || 0;

    // Validação básica
    if (isNaN(preco) || isNaN(taxaPorcentagem)) {
        alert("Por favor, preencha o preço e a taxa corretamente.");
        return;
    }

    // Cálculos
    const valorTaxa = preco * (taxaPorcentagem / 100);
    const lucroBruto = (preco - desconto) - valorTaxa;
    
    // Regra: Arredondar para CIMA
    const lucroFinal = Math.ceil(lucroBruto);

    // Exibição
    divResultado.classList.remove('hidden');
    document.getElementById('out-taxa').textContent = valorTaxa.toFixed(2);
    
    const strongLucro = document.getElementById('out-lucro');
    strongLucro.textContent = `R$ ${lucroFinal.toFixed(2)}`;

    // Estilização dinâmica por cor
    if (lucroFinal < 50) {
        strongLucro.className = "lucro-baixo";
    } else {
        strongLucro.className = "lucro-alto";
    }
}
