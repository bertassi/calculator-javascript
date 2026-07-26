# HP 12C Calculator

Projeto HTML/CSS/JavaScript para construção de uma calculadora simples com interface inspirada na HP 12C.

## Status

Em desenvolvimento inicial.

Atualmente, o projeto possui:

- interface estática da calculadora HP 12C;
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

## Como executar

```bash
cd /home/eduardo/projects/calculator
python3 -m http.server 8000
```

Abrir:

```text
http://localhost:8000/calculator_hp12c.html
```

## Objetivo técnico

Implementar uma calculadora comum, com operações básicas e skin inspirada na HP 12C.

Escopo inicial:

- entrada numérica;
- ponto decimal;
- operações `+`, `-`, `*`, `/`;
- resultado;
- limpar visor;
- troca de sinal;
- suporte básico a teclado.

## Referência

O projeto-base original está preservado em:

```text
calculator_original.html
original/
```
