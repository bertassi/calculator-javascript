(function () {
    'use strict';

    // Monta as partes da aplicação e conecta o controlador ao modelo e à visão.
    const model = new window.CalculatorModel();
    const view = new window.CalculatorView();
    const controller = new window.CalculatorController(model, view);

    const calculator = document.querySelector('.calculator');
    function fitCalculator() {
        // Mede a skin no tamanho original e escolhe a escala que cabe na janela.
        // Os 16 pixels deixam uma pequena margem; 0.62 limita o tamanho máximo.
        calculator.style.setProperty('--calculator-scale', '1');
        const scale = Math.min(0.62, (window.innerWidth - 16) / calculator.offsetWidth,
            (window.innerHeight - 16) / calculator.offsetHeight);
        calculator.style.setProperty('--calculator-scale', String(Math.max(0.01, scale)));
    }

    window.addEventListener('resize', fitCalculator);
    fitCalculator();

    // Só depois de ligar os eventos apresentamos o estado inicial do modelo.
    controller.bind();
    view.render(model.getDisplayValue());
}());
