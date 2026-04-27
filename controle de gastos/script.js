// ========== CLASSE GERENCIADORA ==========
class GerenciadorGastos {
    // Categorias pré-definidas (todas começam com 0)
    constructor() {
        this.categorias = {
            'alimentação': 0,
            'transporte': 0,
            'lazer': 0,
            'outros': 0
        };
    }

    // Adiciona um gasto a uma categoria
    adicionarGasto(categoria, valor) {
        // Validação do valor
        if (typeof valor !== 'number' || isNaN(valor)) {
            throw new Error('Valor inválido. Digite um número.');
        }
        if (valor < 0) {
            throw new Error('Valor não pode ser negativo.');
        }

        // Validação da categoria
        if (!this.categorias.hasOwnProperty(categoria)) {
            throw new Error('Categoria não reconhecida.');
        }

        // Atualiza o valor
        this.categorias[categoria] += valor;
    }

    // Retorna o total de todos os gastos
    getTotal() {
        return Object.values(this.categorias).reduce((acc, val) => acc + val, 0);
    }

    // Retorna o valor de uma categoria específica
    getCategoriaValor(categoria) {
        return this.categorias[categoria] || 0;
    }

    // Retorna um objeto com todas as categorias e seus valores
    getTodosValores() {
        return { ...this.categorias };
    }

    // Reseta todos os valores para zero
    resetar() {
        for (let cat in this.categorias) {
            this.categorias[cat] = 0;
        }
    }
}

// ========== LÓGICA DE INTERFACE (UI) ==========
// Instância do gerenciador
const gastos = new GerenciadorGastos();

// Elementos DOM
const valorInput = document.getElementById('valor');
const categoriaSelect = document.getElementById('categoria');
const adicionarBtn = document.getElementById('adicionarBtn');
const resetBtn = document.getElementById('resetBtn');
const erroDiv = document.getElementById('erro');

// Função para atualizar todos os elementos da interface
function atualizarUI() {
    // Atualiza cada categoria
    for (let [cat, valor] of Object.entries(gastos.getTodosValores())) {
        const elemento = document.getElementById(cat);
        if (elemento) {
            elemento.textContent = `${cat}: R$ ${valor.toFixed(2).replace('.', ',')}`;
        }
    }
    // Atualiza total
    const totalElem = document.getElementById('total');
    if (totalElem) {
        totalElem.textContent = `total: R$ ${gastos.getTotal().toFixed(2).replace('.', ',')}`;
    }
}

// Função para exibir mensagem de erro (some após 3 segundos)
function mostrarErro(mensagem) {
    erroDiv.textContent = mensagem;
    setTimeout(() => {
        if (erroDiv.textContent === mensagem) {
            erroDiv.textContent = '';
        }
    }, 3000);
}

// Evento de adicionar gasto
function adicionarHandler() {
    // Obtém valores
    const valor = parseFloat(valorInput.value);
    const categoria = categoriaSelect.value;

    try {
        gastos.adicionarGasto(categoria, valor);
        atualizarUI();
        valorInput.value = ''; // limpa campo
        erroDiv.textContent = ''; // limpa erro
    } catch (error) {
        mostrarErro(error.message);
    }
}

// Evento de resetar tudo
function resetHandler() {
    gastos.resetar();
    atualizarUI();
    valorInput.value = '';
    erroDiv.textContent = '';
}

// Registra os eventos
adicionarBtn.addEventListener('click', adicionarHandler);
resetBtn.addEventListener('click', resetHandler);

// Opcional: permitir tecla Enter no campo de valor
valorInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        adicionarHandler();
    }
});

// Inicializa a interface com valores zero
atualizarUI();