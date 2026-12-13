(function (window) {
    'use strict';

    // Estado independente da interface: X é o valor atual e stack guarda os valores anteriores.
    // input preserva o texto durante a digitação, inclusive um ponto decimal ainda sem dígitos.
    function CalculatorModel() {
        this.stack = [];
        this.x = 0;
        this.memory = 0;
        this.input = '0';
        this.entering = false;
        // null preserva a formatação original até o usuário escolher casas decimais.
        this.decimalPlaces = null;
    }

    // Nas operações RPN, Y vem da pilha e X é o valor mostrado no visor.
    CalculatorModel.prototype.binaryOps = {
        '+': function (y, x) { return y + x; },
        '-': function (y, x) { return y - x; },
        '*': function (y, x) { return y * x; },
        '/': function (y, x) { return x === 0 ? NaN : y / x; }
    };

    // Um resultado encerra a digitação; a próxima tecla numérica inicia outra entrada.
    CalculatorModel.prototype.setX = function (value) {
        this.x = value;
        this.input = String(value);
        this.entering = false;
    };

    // Conclui a entrada antes de operações que precisam do valor numérico atual.
    CalculatorModel.prototype.commitInput = function () {
        if (this.entering) {
            this.x = Number(this.input);
            this.entering = false;
        }
    };

    // Mantemos a entrada como texto para não perder a sequência digitada pelo usuário.
    CalculatorModel.prototype.inputDigit = function (digit) {
        if (!this.entering || this.input === '0') {
            this.input = digit;
        } else {
            this.input += digit;
        }

        this.entering = true;
        this.x = Number(this.input);
    };

    CalculatorModel.prototype.inputDot = function () {
        if (!this.entering) {
            this.input = '0.';
            // Uma nova entrada decimal começa em zero, inclusive para operações imediatas.
            this.x = 0;
        } else if (!this.input.includes('.')) {
            this.input += '.';
        }

        this.entering = true;
    };

    // ENTER guarda X na pilha; a próxima entrada substitui o valor exibido.
    CalculatorModel.prototype.enter = function () {
        this.commitInput();
        this.stack.push(this.x);
        this.entering = false;
    };

    // Sem um operando guardado, não há operação binária a executar.
    CalculatorModel.prototype.operate = function (operator) {
        this.commitInput();

        if (!this.stack.length) {
            return;
        }

        this.setX(this.binaryOps[operator](this.stack.pop(), this.x));
    };

    CalculatorModel.prototype.clearX = function () {
        this.setX(0);
    };

    // Durante a digitação, alteramos também o texto para o visor refletir o sinal.
    CalculatorModel.prototype.changeSign = function () {
        if (this.entering) {
            this.input = this.input.startsWith('-') ? this.input.slice(1) : '-' + this.input;
            this.x = Number(this.input);
            return;
        }

        this.setX(-this.x);
    };

    // X é o visor; Y é o último valor empilhado.
    CalculatorModel.prototype.swapXY = function () {
        this.commitInput();

        if (!this.stack.length) {
            return;
        }

        const y = this.stack.pop();
        this.stack.push(this.x);
        this.setX(y);
    };

    // A rotação leva X ao início da pilha e traz o último elemento para o visor.
    CalculatorModel.prototype.rollDown = function () {
        this.commitInput();

        if (!this.stack.length) {
            return;
        }

        this.stack.unshift(this.x);
        this.setX(this.stack.pop());
    };

    // Ponto de entrada comum a cliques e teclado: cada tecla modifica este mesmo estado.
    CalculatorModel.prototype.handleKey = function (key) {
        if (/^\d$/.test(key)) {
            this.inputDigit(key);
            return;
        }

        if (key === '.') this.inputDot();
        if (key === 'enter') this.enter();
        if (key === 'clx') this.clearX();
        if (key === 'chs') this.changeSign();
        if (key === 'reciprocal') this.setX(this.x === 0 ? NaN : 1 / this.x);
        if (key === 'sqrt') this.setX(this.x < 0 ? NaN : Math.sqrt(this.x));
        if (key === 'xy') this.swapXY();
        if (key === 'roll') this.rollDown();
        if (key === 'sto') this.memory = this.x;
        if (key === 'rcl') this.setX(this.memory);
        if (this.binaryOps[key]) this.operate(key);
    };

    // A formatação afeta apenas o visor. Enquanto o usuário digita, preservamos o texto.
    CalculatorModel.prototype.getDisplayValue = function () {
        if (this.entering) {
            return this.input;
        }

        if (!Number.isFinite(this.x)) {
            return 'Error';
        }

        // A precisão escolhida muda somente o texto; o valor interno permanece intacto.
        if (this.decimalPlaces !== null) {
            return this.x.toFixed(this.decimalPlaces);
        }

        return String(Number(this.x.toPrecision(10)));
    };

    window.CalculatorModel = CalculatorModel;
}(window));
