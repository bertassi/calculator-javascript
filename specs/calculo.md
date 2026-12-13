# Regras de cálculo e escopo

Regras e exemplos preservados do antigo `TODO.md`; escopo financeiro preservado do README anterior à adoção de `control/STATUS.md`.

## Modelo de cálculo

- Usar notação polonesa reversa (RPN), como nas calculadoras HP.
- `ENTER` deve empilhar o valor atual.
- Operadores devem consumir valores da pilha.
- Evitar lógica algébrica tradicional baseada em expressão infixa.
- A implementação HP 12C deve evitar `eval` e usar estado interno controlado. Essa regra não se aplica à CalcSS3 original preservada como referência.
- No teclado físico, `f` seguido de um dígito de `0` a `9` escolhe as casas decimais dos resultados, sem alterar a precisão interna. A entrada em andamento mantém o texto digitado; a escolha dura até recarregar a página. `f` novamente cancela o prefixo; outra tecla o cancela e segue sua função normal. Antes da primeira escolha, permanece a formatação original de até dez algarismos significativos.

## Fora do escopo

- Funções financeiras da HP 12C.
- Atalhos físicos para `STO`, `RCL`, `√x`, `x↔y`, `R↓`, `1/x` e `CHS`.
- Checklist formal de testes manuais.

## Exemplos de referência

- `2 ENTER 3 +` deve mostrar `5`.
- `9 ENTER 3 /` deve mostrar `3`.
- `5 CHS` deve mostrar `-5`.
- `1.5 ENTER 2.25 +` deve mostrar `3.75`.
- `4 √x` deve mostrar `2`.
- `7 STO CLX RCL` deve mostrar `7`.
- `2 ENTER 8 x↔y -` deve mostrar `6`.
- `1 ENTER 2 ENTER 3 ENTER 4 R↓` deve mostrar `3`.
- Divisão por zero deve mostrar `Error` sem quebrar a interface.

Para executar as páginas, consulte o [README](../README.md#como-executar).
