# Calculadora HP 12C em HTML/CSS/JavaScript

Calculadora web inspirada na HP 12C, com HTML, CSS e JavaScript puro. A implementação principal usa notação polonesa reversa (RPN), sem frameworks e sem `eval`. A calculadora CalcSS3 de referência também está preservada no repositório.

Para retomar o trabalho, consulte o [estado do projeto](control/STATUS.md).

## O que você aprende com este código

- **Notação polonesa reversa (RPN) implementada do zero.** [calculator-model.js](src/hp12c/js/calculator-model.js) guarda uma pilha (`this.stack`) e um valor corrente (`this.x`); `ENTER` empilha, e um operador (`+`, `-`, `*`, `/`) consome o topo da pilha e o valor corrente para calcular. É um exemplo direto de como calculadoras HP funcionam por dentro, sem converter texto em expressão algébrica.
- **Calculadora sem `eval`.** Em vez de montar uma string como `"2+3"` e avaliá-la, cada tecla altera diretamente o estado (`stack`, `x`, `input`, `entering`) e o visor é recalculado a partir desse estado. É a diferença entre "calculadora que interpreta texto" e "calculadora que processa estado", mais segura e mais fácil de testar.
- **MVC também fora do mundo desktop.** O mesmo padrão do projeto Java aparece aqui em HTML/CSS/JS puro: o modelo não sabe que existe um botão na tela, a view (os elementos HTML) não sabe nada de aritmética, e o controller faz a ponte lendo o evento de teclado ou clique e chamando `model.handleKey(key)`.
- **Por que `preventDefault()` e `stopPropagation()` não são a mesma coisa.** O projeto tinha um bug real de Enter duplicado: o botão ENTER focado tratava a tecla, e o mesmo evento, ao se propagar (bubbling) até o `document`, era tratado de novo por outro listener. `preventDefault()` evita a ação padrão do navegador, mas não impede que o evento continue subindo pela árvore — só `stopPropagation()` faz isso. É um exemplo concreto de um erro comum em código de interface com mais de um listener de teclado.
- **Acessibilidade de teclado em elementos que não são `<button>`.** Os botões são `<td role="button" tabindex="0">`, então precisam responder a `Enter` e `Espaço` via `keydown`, imitando o comportamento nativo que um `<button>` já teria de graça. O código mostra o que é preciso reimplementar manualmente quando se usa outro elemento HTML com papel de botão.

## Como executar

A [demonstração online](https://bertassi.github.io/calculator-javascript/) está disponível no GitHub Pages.

Não é preciso instalar dependências nem fazer build. Basta abrir [src/calculator_hp12c.html](src/calculator_hp12c.html) no navegador.

Se preferir servir os arquivos por HTTP, instale o Python 3 (só para isso) e rode, na raiz do repositório:

```bash
python3 -m http.server 8000 --directory src
```

Acesse <http://localhost:8000/calculator_hp12c.html>. A versão de referência fica em <http://localhost:8000/calculator_original.html>.

## Uso

Digite `2`, pressione `ENTER`, digite `3` e pressione `+`: o visor mostra `5`.

A interface oferece operações RPN básicas (`+`, `-`, `*`, `/`, `ENTER`, `CLX`, decimal e `CHS`), memória (`STO`, `RCL`), inverso (`1/x`), raiz quadrada, troca de X e Y e rotação da pilha. Os botões respondem a cliques e toques, e o teclado também funciona de forma básica. As funções financeiras da HP 12C estão fora do escopo; esta implementação não reproduz a calculadora completa.

A calculadora ajusta a escala ao espaço disponível. Seus controles têm nomes acessíveis, foco visível e ativação por teclado; o visor expõe as mudanças para tecnologias assistivas. A árvore de acessibilidade e o teclado foram conferidos no Chromium, e Eduardo confirmou que o teste com leitor de tela funcionou.

Para estudar como a interface foi construída e propor uma calculadora mais completa, consulte [a interface com imagens](specs/INTERFACE_COM_IMAGENS.md), [o desafio HP 12C Platinum](specs/DESAFIO_HP12C_PLATINUM.md) e [o inventário inicial de funções](specs/FUNCOES_HP12C_PLATINUM.md).

### Atalhos de teclado

- `0`–`9`: dígitos; `.` ou `,`: ponto decimal.
- `+`, `-`, `*` ou `x`/`X`, `/`: operações aritméticas.
- `Enter`: ENTER; `Escape`, `Backspace` ou `c`/`C`: CLX (limpa o visor).
- Com um botão em foco, `Enter` ou espaço aciona esse botão; nesse caso, `Enter` aciona o botão focado, não necessariamente a tecla ENTER da calculadora.
- **Recurso oculto:** pressione `f` e depois um dígito de `0` a `9` para escolher quantas casas decimais mostrar nos resultados. Exemplo: `f` e `2` exibem o resultado 5 como `5.00`. A entrada em andamento continua aparecendo como foi digitada; a escolha dura até recarregar a página. Pressionar `f` novamente cancela o prefixo; outra tecla também o cancela e executa sua função normal.

### Testes

Com Node.js instalado, execute na raiz do projeto:

```bash
node --test tests/calculator-model.test.js
```

Os testes exercitam o modelo sem abrir o navegador; eles não substituem a verificação da interface.

As regras de cálculo e os exemplos de referência estão em [specs/calculo.md](specs/calculo.md).

## Como contribuir

O passo a passo está em [CONTRIBUTING.md](CONTRIBUTING.md).

## Estrutura

```text
README.md
AGENTS.md
CLAUDE.md
CONTRIBUTING.md
LICENSE
control/                     # estado do trabalho e histórico
specs/                       # regras de cálculo e convenção de versões
tests/                       # testes do modelo RPN
.github/workflows/           # publicação da calculadora no GitHub Pages
src/
  calculator_hp12c.html       # aplicação principal
  calculator_original.html   # calculadora CalcSS3 de referência
  hp12c/
    css/                     # aparência (estilos)
    font/                    # fonte Segment7 e sua licença
    img/                     # imagens dos botões
    js/                      # modelo, visão, controlador e inicialização
  hp12c-platinum/            # imagens e manual para o desafio didático
  original/                  # código, estilos e ZIP da referência
```

## Licenças

O repositório contém a [GNU GPL v3](LICENSE). A fonte Segment7 tem sua própria [SIL Open Font License 1.1](src/hp12c/font/OFL.txt). A calculadora CalcSS3, de Peter Dematté, é distribuída sob licença MIT; o aviso completo está em [src/original/LICENSE.md](src/original/LICENSE.md). A origem e a licença das imagens da skin HP ainda não foram confirmadas.
