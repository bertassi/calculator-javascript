# HTML5/CSS3 Calculator

Experimentos de calculadora em HTML, CSS e JavaScript. O repositório combina uma calculadora funcional baseada em CalcSS3 com protótipos visuais de uma calculadora inspirada na HP 12C.

## Sobre o projeto

O projeto possui três páginas principais:

- `index.html`: calculadora funcional em JavaScript usando `CalcSS3.js`, `CalcSS3.css` e `index.css`;
- `calculator_static.html`: protótipo estático da interface HP 12C;
- `calculator_responsive.html`: protótipo responsivo da interface HP 12C.

Os protótipos da HP 12C usam imagens de botões em `img/` e estilos próprios em `css/style_a.css` e `css/style_b.css`.

## Tecnologias

- HTML;
- CSS3;
- JavaScript;
- fonte local `Segment7Standard.otf`;
- assets de imagem para botões da calculadora.

## Como executar

Nenhuma instalação ou build é necessária.

Abra `index.html` diretamente no navegador para usar a calculadora funcional.

Opcionalmente, use um servidor local:

```bash
python -m http.server 8000
```

Depois acesse [http://localhost:8000](http://localhost:8000).

## Estrutura do projeto

```text
calculator/
|-- css/                       # Estilos dos protótipos HP 12C
|-- font/                      # Fonte digital usada na interface
|-- img/                       # Imagens dos botões e preview
|-- src/                       # Arquivo ZIP original de referência
|-- CalcSS3.css                # Estilos da calculadora funcional
|-- CalcSS3.js                 # Lógica da calculadora funcional
|-- calculator_responsive.html # Protótipo responsivo HP 12C
|-- calculator_static.html     # Protótipo estático HP 12C
|-- index.css                  # Estilos complementares da página principal
|-- index.html                 # Entrada principal
`-- README.md
```

## Estado atual

`index.html` é a versão funcional. As páginas `calculator_static.html` e `calculator_responsive.html` ainda são protótipos de interface e não implementam a lógica completa da HP 12C.

Também há metadados genéricos nos protótipos, como descrições herdadas de outro projeto, que devem ser revisados antes de publicação.

## Próximos passos sugeridos

- Concluir a lógica dos protótipos HP 12C;
- remover ou substituir metadados genéricos dos HTMLs;
- documentar quais operações são suportadas em cada versão;
- adicionar testes manuais ou automatizados para operações básicas;
- revisar origem e licença dos assets e da implementação CalcSS3;
- publicar uma demonstração com GitHub Pages.

## Licença

O repositório ainda não possui um arquivo de licença. Até que uma licença seja adicionada, o código e os assets permanecem protegidos pelos direitos autorais do autor e não devem ser considerados software de código aberto.
