(function (window) {
    'use strict';

    function CalculatorController(model, view) {
        this.model = model;
        this.view = view;
    }

    CalculatorController.prototype.binaryOps = {
        '+': true,
        '-': true,
        '*': true,
        '/': true
    };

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

    CalculatorController.prototype.bind = function () {
        this.view.keys.forEach((key) => {
            key.addEventListener('click', () => this.handleKey(key.dataset.key));
            key.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    event.stopPropagation();
                    this.handleKey(key.dataset.key);
                }
            });
        });

        document.addEventListener('keydown', (event) => {
            const mappedKey = this.mapKeyboardKey(event);

            if (this.isSupportedKeyboardKey(mappedKey)) {
                event.preventDefault();
                this.handleKey(mappedKey);
            }
        });
    };

    window.CalculatorController = CalculatorController;
}(window));
