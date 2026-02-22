function calcularopeso() {

    let peso = parseFloat(document.getElementById("peso").value) || 0;
    let altura = parseFloat(document.getElementById("altura").value) || 0;
//verifica a altura e o peso se é maior que 0
    if (altura <= 0 || peso <= 0) {
        document.getElementById("resultado").textContent = "Por favor, insira valores válidos! (Peso e altura devem ser maiores que zero)";
        document.getElementById("resultado").style.color = "red";
        document.getElementById("resultado").style.backgroundColor = "#ffe6e6";
        return;
    }
    
    if (altura > 3) {
        document.getElementById("resultado").textContent = "Altura inválida! Digite um valor em metros (ex: 1.75)";
        document.getElementById("resultado").style.color = "red";
        document.getElementById("resultado").style.backgroundColor = "#ffe6e6";
        return;
    }

    let imc = peso / (altura * altura);
    let imcFormatado = imc.toFixed(2);
    
    let classificacao = "";
    let cor = "";
    
    if (imc < 18.5) {
        classificacao = "Magreza";
        cor = "#ff9900"; 
    } else if (imc < 25) {
        classificacao = "Normal";
        cor = "#4CAF50";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        cor = "#ffcc00";
    } else if (imc < 35) {
        classificacao = "Obesidade Grau I";
        cor = "#ff6600"; 
    } else if (imc < 40) {
        classificacao = "Obesidade Grau II";
        cor = "#ff3300"; 
    } else {
        classificacao = "Obesidade Grau III";
        cor = "#cc0000";
    }
    
 
    document.getElementById("resultado").innerHTML = 
        `<strong>Seu IMC é: ${imcFormatado}</strong><br>
         <span style="color: ${cor}; font-size: 18px;">Classificação: ${classificacao}</span>`;
    
    document.getElementById("resultado").style.backgroundColor = "#f0f8ff";
    document.getElementById("resultado").style.color = "#333";
    document.getElementById("resultado").style.border = `2px solid ${cor}`;
}