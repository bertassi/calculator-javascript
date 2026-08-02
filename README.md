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
- operações como `+`, `-`, `*`, `/`, `CHS`, `STO`, `RCL`, `1/x`, `sqrt`, `x<>y` e rotação da pilha;
- assets visuais organizados em `hp12c/`;
- projeto original de referência preservado em `original/`;
- backlog técnico em `TODO.md`;
- controle de versionamento em `VERSION.md`.

## Tecnologias

- HTML;
- CSS3;
- JavaScript;
- fonte local `Segment7Standard.otf`;
- assets de imagem para botões e skin da calculadora.

## Como executar

Nenhuma instalação ou build é necessária.

Abra `calculator_hp12c.html` diretamente no navegador ou use um servidor local:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000/calculator_hp12c.html
```

## Estrutura do projeto

```text
calculator/
|-- calculator_hp12c.html       # Aplicação principal
|-- calculator_original.html    # Calculadora original usada como referência
|-- hp12c/
|   |-- css/
|   |   `-- style.css
|   |-- font/
|   |-- img/
|   `-- js/
|       |-- app.js
|       |-- calculator-controller.js
|       |-- calculator-model.js
|       `-- calculator-view.js
|-- original/                   # Arquivos do projeto original preservados
|-- TODO.md
|-- VERSION.md
`-- README.md
```

## Arquivos principais

- `calculator_hp12c.html`: entrada principal da calculadora HP 12C.
- `hp12c/css/style.css`: estilos e skin visual da HP 12C.
- `hp12c/js/calculator-model.js`: estado RPN, pilha e operações da calculadora.
- `hp12c/js/calculator-view.js`: integração com visor e botões.
- `hp12c/js/calculator-controller.js`: eventos de mouse, toque e teclado.
- `hp12c/js/app.js`: inicialização da aplicação.
- `calculator_original.html`: versão original mantida como referência.
- `original/`: arquivos originais preservados fora da implementação nova.

## Estado atual

`calculator_hp12c.html` é a versão principal em desenvolvimento. A implementação já cobre a base da experiência RPN, mas ainda não deve ser tratada como uma reprodução completa da HP 12C.

Pontos de atenção:

- a responsividade da skin ainda precisa ser refinada;
- a configuração de casas decimais no visor ainda está pendente;
- as funções financeiras da HP 12C não fazem parte do escopo atual;
- origem e licença dos assets e da implementação original ainda devem ser revisadas antes de publicação ampla.

## Próximos passos sugeridos

- Melhorar responsividade da interface;
- implementar configuração de casas decimais;
- documentar atalhos de teclado suportados;
- adicionar testes para operações RPN básicas;
- revisar acessibilidade dos botões e do visor;
- publicar uma demonstração com GitHub Pages.

## Licença

O repositório ainda não possui um arquivo de licença. Até que uma licença seja adicionada, o código e os assets permanecem protegidos pelos direitos autorais do autor e não devem ser considerados software de código aberto.
