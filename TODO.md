# Todo - Calculadora HP 12C

## Pendente

- Melhorar responsividade da skin para diferentes tamanhos de tela.
- Implementar configuração de casas decimais no visor, seguindo o padrão HP 12C (`f` + número).

## Concluído

- Corrigir a estrutura HTML da tabela no `calculator_hp12c.html`.
- Transformar as células da calculadora em botões clicáveis por mouse/toque.
- Criar JavaScript próprio em camadas: model, view, controller e app.
- Atualizar o visor dinamicamente.
- Implementar operações básicas RPN: `+`, `-`, `*`, `/`, `ENTER`, `CLX`, ponto decimal e `CHS`.
- Implementar funções HP-like iniciais: `STO`, `RCL`, `1/x`, `√x`, `x↔y` e `R↓`.
- Separar estrutura, estilo e lógica em HTML, CSS e JS.
- Evitar `eval`; usar estado interno controlado.
- Revisar acessibilidade mínima: foco por teclado, rótulos e cursor nos botões.
- Rodar validação visual no navegador para a escala atual.
- Criar arquivos de documentação e versionamento.

## Fora do escopo

- Atalhos físicos para `STO`, `RCL`, `√x`, `x↔y`, `R↓`, `1/x` e `CHS`.
- Checklist formal de testes manuais.

## Modelo de cálculo

- Usar notação polonesa reversa (RPN), como nas calculadoras HP.
- `ENTER` deve empilhar o valor atual.
- Operadores devem consumir valores da pilha.
- Evitar lógica algébrica tradicional baseada em expressão infixa.

## Testes manuais de referência

- `2 ENTER 3 +` deve mostrar `5`
- `9 ENTER 3 /` deve mostrar `3`
- `5 CHS` deve mostrar `-5`
- `1.5 ENTER 2.25 +` deve mostrar `3.75`
- `4 √x` deve mostrar `2`
- `7 STO CLX RCL` deve mostrar `7`
- `2 ENTER 8 x↔y -` deve mostrar `6`
- `1 ENTER 2 ENTER 3 ENTER 4 R↓` deve mostrar `3`
- Divisão por zero deve mostrar `Error` sem quebrar a interface.

## Como rodar localmente

```bash
cd /home/eduardo/projects/javascript-calculator
python3 -m http.server 8000
```

Abrir no navegador:

```text
http://localhost:8000/calculator_hp12c.html
```
