# De imagens a uma calculadora interativa

Como transformar imagens de teclas em uma calculadora que responde a cliques e mostra resultados? Este projeto faz isso combinando HTML, CSS e JavaScript. O resultado é uma calculadora inspirada na HP 12C, com parte de seu comportamento reproduzida no navegador; não é uma reprodução completa da calculadora física.

Para experimentar, abra [calculator_hp12c.html](../src/calculator_hp12c.html) no navegador. Digite `2`, clique em `ENTER`, digite `3` e clique em `+`: o visor deve mostrar `5`.

## Uma imagem não é uma tecla

A imagem mostra a aparência da tecla. Para que ela responda ao usuário, precisamos de um elemento na página e de código que trate a interação. A tecla `7`, por exemplo, aparece no HTML assim:

```html
<td id="button_7" data-key="7" role="button" tabindex="0" aria-label="7"></td>
```

Esse elemento é uma célula de tabela. O `id` permite associá-la ao estilo; `data-key` informa ao JavaScript qual tecla foi escolhida. Os demais atributos ajudam a expor a célula como botão e a permitir foco pelo teclado. Eles não a transformam automaticamente em um botão HTML nativo: o projeto também precisa programar seu acionamento por teclado.

No [CSS](../src/hp12c/css/style.css), o seletor `#button_7` aplica a imagem `7.gif` como fundo e define as dimensões da célula. As outras teclas seguem a mesma ideia. O conjunto das células e suas imagens compõe a aparência da calculadora.

## Do clique ao número no visor

O caminho da tecla `7` passa por três arquivos:

```mermaid
flowchart LR
    A["Clique na célula: data-key=7"] --> B["Controller: recebe a tecla"]
    B --> C["Model: atualiza o valor"]
    C --> D["View: escreve o texto no visor"]
```

1. A [visão](../src/hp12c/js/calculator-view.js) encontra as células com `data-key` e o elemento do visor.
2. O [controlador](../src/hp12c/js/calculator-controller.js) associa um evento de clique a cada célula. Ao clicar no `7`, ele passa o valor de `data-key` ao modelo.
3. O [modelo](../src/hp12c/js/calculator-model.js) recebe `7` em `handleKey`, atualiza a entrada e disponibiliza o texto do visor.
4. O controlador pede à visão que apresente esse texto; a visão escreve o resultado no elemento `visor`.

O arquivo [app.js](../src/hp12c/js/app.js) cria essas três partes, conecta os eventos e apresenta o valor inicial. As imagens continuam responsáveis pela aparência; a lógica de cálculo fica no modelo.

## E o visor?

O topo da calculadora usa uma imagem de fundo. Sobre ela, o HTML coloca o elemento `visor`, que contém texto de verdade. O CSS posiciona esse texto, aplica a fonte de aparência digital e o alinha à direita. Quando um cálculo muda o resultado, a visão altera o texto; não precisa criar uma imagem nova para cada número.

Essa escolha permite mostrar valores diferentes usando a mesma imagem de fundo. Também cria um desafio: em tamanhos de tela diferentes, texto, fundo e áreas clicáveis precisam continuar alinhados. A escala se ajusta ao espaço disponível; consulte o [estado do projeto](../control/STATUS.md) para as verificações realizadas e pendentes.

## Experimente acompanhar uma tecla

1. Abra [calculator_hp12c.html](../src/calculator_hp12c.html) e encontre `button_7`.
2. Procure `#button_7` no CSS e identifique a imagem usada.
3. No controlador, encontre o evento `click` e veja como ele lê `key.dataset.key`.
4. No modelo, encontre `handleKey` e `inputDigit`. Siga o caminho que altera `input` e `x`.
5. Na visão, encontre `render` e observe como o texto chega ao visor.

Para conferir no navegador, recarregue a página e clique em `7` e depois em `2`: o visor deve mostrar `72`. Tente também navegar com `Tab` até uma tecla e acioná-la com `Enter` ou espaço. O projeto ainda tem uma revisão de acessibilidade pendente; esses testes isolados não comprovam acessibilidade completa.

## Limites e próximos passos

Esta implementação ensina a combinar imagens com elementos e eventos da web. Não demonstra como fotografar, recortar ou produzir os arquivos originais das imagens: sua origem e licença ainda precisam ser verificadas antes de publicação ampla. As regras de cálculo e os exemplos RPN estão em [calculo.md](calculo.md).
