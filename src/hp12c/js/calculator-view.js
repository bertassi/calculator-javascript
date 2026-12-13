(function (window) {
    'use strict';

    // A visão conhece os elementos da página, mas não as regras de cálculo.
    function CalculatorView() {
        this.display = document.getElementById('visor');
        this.keys = document.querySelectorAll('[data-key]');
    }

    // textContent apresenta o resultado como texto, inclusive a mensagem de erro.
    CalculatorView.prototype.render = function (value) {
        this.display.textContent = value;
    };

    window.CalculatorView = CalculatorView;
}(window));
