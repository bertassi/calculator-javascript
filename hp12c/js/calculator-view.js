(function (window) {
    'use strict';

    function CalculatorView() {
        this.display = document.getElementById('visor');
        this.keys = document.querySelectorAll('[data-key]');
    }

    CalculatorView.prototype.render = function (value) {
        this.display.textContent = value;
    };

    window.CalculatorView = CalculatorView;
}(window));
