function calcularDesconto() {
    // digite os numeros
    let valorOriginal = parseFloat(document.getElementById("valor").value) || 0;
    let porcentagemDesconto = parseFloat(document.getElementById("desconto").value) || 0;
    
    // verifica os numeros
    if (valorOriginal <= 0 || porcentagemDesconto < 0) {
        document.getElementById("resultado").textContent = "Por favor, insira valores válidos!";
        document.getElementById("resultado").style.color = "red";
        return;
    }
    
    //fazer a logica basica
    let valorDoDesconto = (valorOriginal * porcentagemDesconto) / 100;
    let valorFinal = valorOriginal - valorDoDesconto;
    
    //converte para moeda brasileira
    document.getElementById("resultado").textContent = 
        `Valor original: R$ ${valorOriginal.toFixed(2)}\n` +
        `Desconto: R$ ${valorDoDesconto.toFixed(2)} (${porcentagemDesconto}%)\n` +
        `Valor final: R$ ${valorFinal.toFixed(2)}`;
    document.getElementById("resultado") .opacity="1" .style.color = "green";
}