
let tentativas = 0;
let maquinaPensou = Math.floor(Math.random() * 101); // maquina pensa em um numero entre 0 e 100
let random= Math.floor(Math.random() * 51);


const maxTentativas = 10;
const clas = (className) => document.getElementsByClassName(className);    
const mesa = ["dicas:" + maquinaPensou % 3 === 0 ? " o numero é par" : " o numero é impar",
    "dicas:" + maquinaPensou % 2 === 0 ? " o numero é par" : " o numero é impar",
    "o numero + " + random + " porcentagem 3 é igual a zero? " + ((maquinaPensou + random )% 3 === 0 ? "sim" : "não"),
    "o numero - " + random + " porcentagem 2 é igual a zero? " + ((maquinaPensou - random ) % 2 === 0 ? "sim" : "não")
];



function verificarpalpite() {
    const id = (id) => document.getElementById(id);

    const inputNumero = parseFloat(id('numeroInput').value);



    if(isNaN(inputNumero)){
        id('mensagem').textContent ="não ha numero valido, tente novamente! digite um numero entre 0 e 100 ";
        return;
    }
    if (inputNumero < 0 || inputNumero > 100){
        id('mensagem').textContent ="numero invalido, tente novamente! o numero não pode ser maior que 100 ou menor que 0";
        return
        }

         //contar cada vez que o usuario tenta adivinhar o numero
tentativas++;
id('dica').textContent =  mesa[Math.floor(Math.random() * mesa.length)];
id('tentativ').textContent =   "tentativa: " + tentativas + " de " + maxTentativas;


if(tentativas > maxTentativas){
    id('mensagem').textContent = "suas tentativas acabaram! o numero que a maquina pensou era " + maquinaPensou;
    tentativas = 0;
    maquinaPensou = Math.floor(Math.random() * 101);
    clas('jogo').forEach(element => {
        element.style.display = "none";

    element.style.backgroundColor = "#bd1717";
    });

    return;}
        if(inputNumero < maquinaPensou){
            id('mensagem').textContent =" o numero é maior que " + inputNumero + "      😜😁😁 tentativas restantes: " + (maxTentativas - tentativas);
            id('numeroInput').value = "";
            id('numeroInput').focus();
        }
            
     else if(inputNumero > maquinaPensou){
            id('mensagem').textContent =" o numero é menor que " + inputNumero + "  😜😁😁 tentativas restantes: "+ (maxTentativas - tentativas);
            id('numeroInput').value = "";
        }
        


else if (inputNumero === maquinaPensou){
            let segond = 5;
            const intervalo = setInterval(() => {
                id('mensagem').textContent = `parabéns! você acertou o numero! você é bom! 😍👌👀👀 reiniciando em ${segond} segundos...`;
                segond--;
                if (segond < 0) {
                    clearInterval(intervalo);
                    resetarJogo();
                }
            }, 1000);
        }




}
function resetarJogo(){
    const id = (id) => document.getElementById(id);
    tentativas = 0;
    maquinaPensou = Math.floor(Math.random() * 101);
    id('mensagem').textContent = "Jogo resetado! tente adivinhar o numero que a maquina pensou entre 0 e 100";
    id('dica').textContent = "";
    id('tentativ').textContent = "";
    id('numeroInput').value = "";
    id('numeroInput').focus();
    clas('jogo').forEach(element => {
        element.style.display = "block";
        element.style.backgroundColor = "#17bd5c";
    });
}

























































































