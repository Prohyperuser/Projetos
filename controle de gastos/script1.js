// Matriz de gastos: cada categoria e seu valor
const matrizGastos = [
    ["alimentação", 0],
    ["transporte", 0],
    ["lazer", 0],
    ["outros", 0],
    ["total", 0],
];

// Funções utilitárias
const obterElemento = (id) => document.getElementById(id);
const valorNegativo = (valor) => valor < 0;
const somaValor = (total, valor) => total + valor;
const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

// Obter valores do formulário
const obterValorInformado = () => parseFloat(obterElemento('valor').value);
const obterCategoriaInformado = () => obterElemento('categoria').value;

// Encontrar categoria na matriz pelo nome
const obterCategoria = (matriz, nomeCategoria) =>
    matriz.find((item) => item[0] === nomeCategoria);

// Atualizar valor de uma categoria (soma)
const atualizarValorCategoria = (categoria, valor) => {
    categoria[1] = somaValor(categoria[1], valor);
};

// Atualizar todos os elementos HTML com os valores da matriz
const atualizarInterface = () => {
    matrizGastos.forEach(([nome, valor]) => {
        const elemento = obterElemento(nome);
        if (elemento) { // segurança caso o id não exista
            elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`;
        }
    });
};

// Limpar o campo de valor após adicionar
const limparCampos = () => {
    obterElemento('valor').value = '';
};


function zerarTudo(){
    if(confirm('Tem certeza que deseja resetar todos os gastos?')) {
        matrizGastos.forEach((i) => i[1] = 0);
        atualizarInterface();
        limparCampos();
        obterElemento('erro').textContent = "";
        obterElemento('selectLimpar').textContent = "";
        grafica();
        saveData();
    }
}
// Função principal chamada pelo botão
function adicionarGastos() {
    const valorInformado = obterValorInformado();
    const categoriaInformado = obterCategoriaInformado();

    // Validação
    if (isNaN(valorInformado)) {
        alert("Digite um valor numérico.");
        return;
    }
    if (valorNegativo(valorInformado)) {
        alert("Valor inválido. O valor não pode ser negativo.");
        return;
    }

    // Localiza a categoria selecionada e o total
    const categoria = obterCategoria(matrizGastos, categoriaInformado);
    const total = obterCategoria(matrizGastos, "total");

    if (!categoria || !total) {
        alert("Categoria não encontrada.");
        return;
    }

    // Atualiza os valores
    atualizarValorCategoria(categoria, valorInformado);
    atualizarValorCategoria(total, valorInformado);

    // Reflete na tela e limpa o campo
    atualizarInterface();
    limparCampos();
}