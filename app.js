function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    // Validações
    if (isNaN(quantidade) || isNaN(de) || isNaN(ate)) {
        alert("Por favor, preencha todos os campos com números válidos!");
        return;
    }

    if (de > ate) {
        alert("O número inicial não pode ser maior que o final!");
        return;
    }

    if (quantidade > (ate - de + 1)) {
        alert("Quantidade maior que o intervalo disponível!");
        return;
    }

    // Sorteio sem repetição
    let sorteados = new Set();
    while (sorteados.size < quantidade) {
        sorteados.add(obterNumeroAleatorio(de, ate));
    }

    document.getElementById('resultado').innerHTML = `
        <label class="texto__paragrafo"> Números sorteados: ${[...sorteados].join(', ')}</label>
    `;

    alterarStatusBotao(true);
}

function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao(ativar) {
    let botao = document.getElementById('btn-reiniciar');
    if (ativar) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
        botao.disabled = false;
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
        botao.disabled = true;
    }
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML =
        '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';
    alterarStatusBotao(false);
}
