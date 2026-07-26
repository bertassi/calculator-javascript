(function (window) {
    'use strict';

    function CalculatorModel() {
        this.stack = [];
        this.x = 0;
        this.memory = 0;
        this.input = '0';
        this.entering = false;
    }

    CalculatorModel.prototype.binaryOps = {
        '+': function (y, x) { return y + x; },
        '-': function (y, x) { return y - x; },
        '*': function (y, x) { return y * x; },
        '/': function (y, x) { return x === 0 ? NaN : y / x; }
    };

    CalculatorModel.prototype.setX = function (value) {
        this.x = value;
        this.input = String(value);
        this.entering = false;
    };

    CalculatorModel.prototype.commitInput = function () {
        if (this.entering) {
            this.x = Number(this.input);
            this.entering = false;
        }
    };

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
        } else if (!this.input.includes('.')) {
            this.input += '.';
        }

        this.entering = true;
    };

    CalculatorModel.prototype.enter = function () {
        this.commitInput();
        this.stack.push(this.x);
        this.entering = false;
    };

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

    CalculatorModel.prototype.changeSign = function () {
        if (this.entering) {
            this.input = this.input.startsWith('-') ? this.input.slice(1) : '-' + this.input;
            this.x = Number(this.input);
            return;
        }

        this.setX(-this.x);
    };

    CalculatorModel.prototype.swapXY = function () {
        this.commitInput();

        if (!this.stack.length) {
            return;
        }

        const y = this.stack.pop();
        this.stack.push(this.x);
        this.setX(y);
    };

    CalculatorModel.prototype.rollDown = function () {
        this.commitInput();

        if (!this.stack.length) {
            return;
        }

        this.stack.unshift(this.x);
        this.setX(this.stack.pop());
    };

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

    CalculatorModel.prototype.getDisplayValue = function () {
        if (this.entering) {
            return this.input;
        }

        if (!Number.isFinite(this.x)) {
            return 'Error';
        }

        return String(Number(this.x.toPrecision(10)));
    };

    window.CalculatorModel = CalculatorModel;
}(window));
