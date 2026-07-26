# Calculadora HP 12C em HTML/CSS/JavaScript

Projeto web de uma calculadora inspirada na HP 12C, implementada com HTML, CSS e JavaScript puro.

O objetivo é preservar a aparência de uma HP 12C simples e implementar o comportamento de cálculo usando notação polonesa reversa (RPN), sem frameworks e sem `eval`.

## Status

Em desenvolvimento inicial, com lógica RPN básica já funcional.

Atualmente, o projeto possui:

- interface visual da calculadora HP 12C;
- cálculo RPN básico;
- suporte a mouse e toque nos botões;
- suporte básico a teclado para números, decimal, `ENTER`, `CLX` e operadores;
- assets visuais organizados em `hp12c/`;
- projeto original de referência preservado em `original/`;
- backlog técnico em `TODO.md`;
- controle de versionamento em `VERSION.md`.

## Estrutura

```text
.
├── calculator_hp12c.html
├── calculator_original.html
├── hp12c/
│   ├── css/
│   ├── font/
│   ├── img/
│   └── js/
├── original/
├── TODO.md
└── VERSION.md
```

## Arquivos principais

- `calculator_hp12c.html`: projeto principal da calculadora HP 12C.
- `hp12c/css/style.css`: estilos e skin visual da HP 12C.
- `hp12c/js/calculator-model.js`: estado RPN e operações da calculadora.
- `hp12c/js/calculator-view.js`: integração com visor e botões.
- `hp12c/js/calculator-controller.js`: eventos de mouse/teclado.
- `hp12c/js/app.js`: inicialização.
- `calculator_original.html`: calculadora original usada como referência visual/técnica.
- `original/`: arquivos do projeto original preservados sem mistura com o novo projeto.

## Funcionalidades

- Entrada numérica.
- Ponto decimal.
- Pilha RPN com `ENTER`.
- Operações `+`, `-`, `*` e `/`.
- `CLX`.
- `CHS`.
- `STO` e `RCL`.
- `1/x`.
- `√x`.
- `x↔y`.
- `R↓`.
- Exibição de `Error` para operações inválidas.

## Como executar

```bash
cd /home/eduardo/projects/javascript-calculator
python3 -m http.server 8000
```

Abrir:

```text
http://localhost:8000/calculator_hp12c.html
```

## Objetivo técnico

Implementar uma calculadora RPN simples, com skin inspirada na HP 12C.

Escopo atual:

- HTML/CSS/JS puro;
- separação em model, view, controller e app;
- estado interno controlado;
- sem avaliação de expressões por texto;
- layout centralizado com background baseado no projeto original.

## Pendências

- Melhorar responsividade da skin.
- Implementar configuração de casas decimais no visor no padrão HP 12C.

## Referência

O projeto-base original está preservado em:

```text
calculator_original.html
original/
```
