document.addEventListener('DOMContentLoaded', function () {
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');

    botaoDeAcessibilidade.addEventListener('click', function () {
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    });

    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');

    let tamanhoAtualFonte = 1;

    const MAX_FONTE = 2;
    const MIN_FONTE = 0.7;
    const PASSO = 0.1;

    function atualizarFonte() {
        document.body.style.fontSize = `${tamanhoAtualFonte.toFixed(1)}rem`;
    }

    aumentaFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte = Math.min(tamanhoAtualFonte + PASSO, MAX_FONTE);
        atualizarFonte();
    });

    diminuiFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte = Math.max(tamanhoAtualFonte - PASSO, MIN_FONTE);
        atualizarFonte();
    });
});
