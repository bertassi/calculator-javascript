const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// O modelo é carregado como no navegador, sem precisar abrir uma janela nos testes.
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/hp12c/js/calculator-model.js'), 'utf8'), { window });

// Cada sequência representa teclas reais e o resultado esperado no visor.
const cases = [
    ['soma', ['2', 'enter', '3', '+'], '5'],
    ['divisão', ['9', 'enter', '3', '/'], '3'],
    ['subtração', ['9', 'enter', '3', '-'], '6'],
    ['multiplicação', ['9', 'enter', '3', '*'], '27'],
    ['sinal', ['5', 'chs'], '-5'],
    ['decimais', ['1', '.', '5', 'enter', '2', '.', '2', '5', '+'], '3.75'],
    ['raiz', ['4', 'sqrt'], '2'],
    ['memória', ['7', 'sto', 'clx', 'rcl'], '7'],
    ['troca', ['2', 'enter', '8', 'xy', '-'], '6'],
    ['rotação', ['1', 'enter', '2', 'enter', '3', 'enter', '4', 'roll'], '3'],
    ['divisão por zero', ['9', 'enter', '0', '/'], 'Error']
];

for (const [name, keys, expected] of cases) {
    test(name, () => {
        const model = new window.CalculatorModel();
        keys.forEach(key => model.handleKey(key));
        assert.equal(model.getDisplayValue(), expected);
    });
}

// Além de mostrar Error, a calculadora deve aceitar um novo cálculo.
test('recupera cálculo após divisão por zero', () => {
    const model = new window.CalculatorModel();
    ['9', 'enter', '0', '/', 'clx', '2', 'enter', '3', '+'].forEach(key => model.handleKey(key));
    assert.equal(model.getDisplayValue(), '5');
});

test('casas decimais formatam o resultado sem alterar o valor', () => {
    const model = new window.CalculatorModel();
    ['1', 'enter', '8', '/'].forEach(key => model.handleKey(key));
    model.decimalPlaces = 2;
    assert.equal(model.getDisplayValue(), '0.13');
    model.decimalPlaces = 3;
    assert.equal(model.getDisplayValue(), '0.125');
    model.decimalPlaces = 0;
    assert.equal(model.getDisplayValue(), '0');
});

test('entrada e erro não são ocultados pela formatação', () => {
    const model = new window.CalculatorModel();
    model.decimalPlaces = 2;
    ['1', '.'].forEach(key => model.handleKey(key));
    assert.equal(model.getDisplayValue(), '1.');
    ['enter', '0', '/'].forEach(key => model.handleKey(key));
    assert.equal(model.getDisplayValue(), 'Error');
});

// A entrada iniciada por ponto deve substituir o valor anterior também em operações unárias.
test('ponto após ENTER inicia uma nova entrada em zero', () => {
    const model = new window.CalculatorModel();
    ['9', 'enter', '.', 'sqrt'].forEach(key => model.handleKey(key));
    assert.equal(model.getDisplayValue(), '0');
});

test('armazenar uma entrada iniciada por ponto guarda zero', () => {
    const model = new window.CalculatorModel();
    ['9', 'enter', '.', 'sto', 'clx', 'rcl'].forEach(key => model.handleKey(key));
    assert.equal(model.getDisplayValue(), '0');
});
