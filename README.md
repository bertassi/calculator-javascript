# Calculadora HP 12C em HTML/CSS/JavaScript

Calculadora web inspirada na HP 12C, com HTML, CSS e JavaScript puro. A implementação principal usa notação polonesa reversa (RPN), sem frameworks e sem `eval`. A calculadora CalcSS3 de referência também está preservada no repositório.

Para retomar o trabalho, consulte o [estado do projeto](control/STATUS.md).

## Como executar

Não é necessário instalar dependências nem fazer build. Abra [src/calculator_hp12c.html](src/calculator_hp12c.html) no navegador ou, na raiz do repositório, execute:

```bash
python3 -m http.server 8000 --directory src
```

Acesse <http://localhost:8000/calculator_hp12c.html>. A versão de referência fica em <http://localhost:8000/calculator_original.html>.

## Uso

Digite `2`, pressione `ENTER`, digite `3` e pressione `+`: o visor mostra `5`.

A interface oferece operações RPN básicas (`+`, `-`, `*`, `/`, `ENTER`, `CLX`, decimal e `CHS`), memória (`STO`, `RCL`), inverso (`1/x`), raiz quadrada, troca de X e Y e rotação da pilha. Os botões recebem cliques/toques e há suporte básico a teclado. As funções financeiras da HP 12C estão fora do escopo; esta implementação não reproduz a calculadora completa.

As regras de cálculo e os exemplos de referência estão em [specs/calculo.md](specs/calculo.md).

## Estrutura

```text
README.md
AGENTS.md
CLAUDE.md
LICENSE
control/                     # Estado do trabalho e histórico
specs/                       # Regras de cálculo e convenção de versões
src/
  calculator_hp12c.html       # Aplicação principal
  calculator_original.html   # Calculadora CalcSS3 de referência
  hp12c/
    css/                     # Skin visual
    font/                    # Fonte Segment7 e sua licença
    img/                     # Imagens dos botões
    js/                      # Model, view, controller e inicialização
  original/                  # Código, estilos e arquivo ZIP da referência
```

## Licenças

O repositório contém a [GNU GPL v3](LICENSE). A fonte Segment7 tem sua própria [SIL Open Font License 1.1](src/hp12c/font/OFL.txt). O HTML da CalcSS3 identifica Peter Dematté como autor.
