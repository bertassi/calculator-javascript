(function (window) {
    'use strict';

    // Traduz interações em teclas do modelo e pede à visão que atualize o visor.
    function CalculatorController(model, view) {
        this.model = model;
        this.view = view;
        // Prefixo usado somente no teclado físico; a skin não tem uma tecla f.
        this.awaitingPrecision = false;
    }

    CalculatorController.prototype.binaryOps = {
        '+': true,
        '-': true,
        '*': true,
        '/': true
    };

    // Aceita alternativas comuns do teclado sem mudar os nomes usados pelo modelo.
    CalculatorController.prototype.mapKeyboardKey = function (event) {
        const keyMap = {
            Enter: 'enter',
            Escape: 'clx',
            Backspace: 'clx',
            ',': '.',
            x: '*',
            X: '*',
            c: 'clx',
            C: 'clx'
        };

        return keyMap[event.key] || event.key;
    };

    CalculatorController.prototype.isSupportedKeyboardKey = function (key) {
        return /^\d$/.test(key) || key === '.' || key === 'enter' ||
            key === 'clx' || this.binaryOps[key];
    };

    CalculatorController.prototype.handleKey = function (key) {
        this.model.handleKey(key);
        this.view.render(this.model.getDisplayValue());
    };

    // As células da tabela imitam botões: clique, Enter e espaço precisam ser tratados.
    CalculatorController.prototype.bind = function () {
        this.view.keys.forEach((key) => {
            key.addEventListener('click', () => this.handleKey(key.dataset.key));
            key.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    // A ativação de um botão focado também cancela o prefixo pendente.
                    this.awaitingPrecision = false;
                    // Sem isto, o listener do documento processaria o mesmo Enter de novo.
                    event.stopPropagation();
                    this.handleKey(key.dataset.key);
                }
            });
        });

        // Teclas físicas funcionam mesmo quando nenhum botão da calculadora está focado.
        document.addEventListener('keydown', (event) => {
            if (event.key === 'f' || event.key === 'F') {
                event.preventDefault();
                this.awaitingPrecision = !this.awaitingPrecision;
                return;
            }

            if (this.awaitingPrecision) {
                this.awaitingPrecision = false;
                if (/^\d$/.test(event.key)) {
                    event.preventDefault();
                    this.model.decimalPlaces = Number(event.key);
                    this.view.render(this.model.getDisplayValue());
                    return;
                }
                // Outra tecla cancela o prefixo e segue seu comportamento normal.
            }

            const mappedKey = this.mapKeyboardKey(event);

            if (this.isSupportedKeyboardKey(mappedKey)) {
                event.preventDefault();
                this.handleKey(mappedKey);
            }
        });
    };

    window.CalculatorController = CalculatorController;
}(window));
