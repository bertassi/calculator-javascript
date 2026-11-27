# Calculadora HP 12C em HTML/CSS/JavaScript

Calculadora web inspirada na HP 12C, com HTML, CSS e JavaScript puro. A implementação principal usa notação polonesa reversa (RPN), sem frameworks e sem `eval`. A calculadora CalcSS3 de referência também está preservada no repositório.

Para retomar o trabalho, consulte o [estado do projeto](control/STATUS.md).

## Como executar

Não é preciso instalar dependências nem fazer build. Basta abrir [src/calculator_hp12c.html](src/calculator_hp12c.html) no navegador.

Se preferir servir os arquivos por HTTP, instale o Python 3 (só para isso) e rode, na raiz do repositório:

```bash
python3 -m http.server 8000 --directory src
```

Acesse <http://localhost:8000/calculator_hp12c.html>. A versão de referência fica em <http://localhost:8000/calculator_original.html>.

## Uso

Digite `2`, pressione `ENTER`, digite `3` e pressione `+`: o visor mostra `5`.

A interface oferece operações RPN básicas (`+`, `-`, `*`, `/`, `ENTER`, `CLX`, decimal e `CHS`), memória (`STO`, `RCL`), inverso (`1/x`), raiz quadrada, troca de X e Y e rotação da pilha. Os botões respondem a cliques e toques, e o teclado também funciona de forma básica. As funções financeiras da HP 12C estão fora do escopo; esta implementação não reproduz a calculadora completa.

As regras de cálculo e os exemplos de referência estão em [specs/calculo.md](specs/calculo.md).

## Estrutura

```text
README.md
AGENTS.md
CLAUDE.md
LICENSE
control/                     # estado do trabalho e histórico
specs/                       # regras de cálculo e convenção de versões
src/
  calculator_hp12c.html       # aplicação principal
  calculator_original.html   # calculadora CalcSS3 de referência
  hp12c/
    css/                     # aparência (estilos)
    font/                    # fonte Segment7 e sua licença
    img/                     # imagens dos botões
    js/                      # modelo, visão, controlador e inicialização
  original/                  # código, estilos e ZIP da referência
```

## Licenças

O repositório contém a [GNU GPL v3](LICENSE). A fonte Segment7 tem sua própria [SIL Open Font License 1.1](src/hp12c/font/OFL.txt). A calculadora CalcSS3, usada como referência, é de Peter Dematté. O ZIP original (`src/original/CalcSS3-master.zip`) guarda o `LICENSE.md` dela, que vale para esse código.
