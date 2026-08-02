(function () {
    'use strict';

    const model = new window.CalculatorModel();
    const view = new window.CalculatorView();
    const controller = new window.CalculatorController(model, view);

    controller.bind();
    view.render(model.getDisplayValue());
}());
