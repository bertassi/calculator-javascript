# Status

Orientação de execução e retomada: [plano de implementação](plano-implementacao.md). O andamento das tarefas permanece neste arquivo.

## Sequência de retomada acordada

Retomar pelo primeiro item não concluído. A sequência é uma ordem de trabalho e não elimina verificações específicas pendentes.

| Item | Trabalho | Estado |
|---|---|---|
| 1 | Documentar atalhos de teclado (T-003) | Concluído: README confrontado com controlador |
| 2 | Verificar as duas páginas e recuperação após divisão por zero | Concluído: visual, cliques e teclado básico; toque emulado na HP. Corte da HP encaminhado ao item 5 |
| 3 | Testes permanentes RPN (T-004) | Concluído: 14 testes do modelo passam com `node --test tests/calculator-model.test.js` |
| 4 | Revisar licenças | Concluído no escopo solicitado: CalcSS3 MIT, licença extraída do ZIP; investigação da skin HP retirada a pedido de Eduardo |
| 5 | Responsividade (T-001) | Concluído: Chromium, 1280×720, 375×667, 667×375 e 1920×1080; calculadora inteira e operação por cliques |
| 6 | Acessibilidade (T-005) | Concluído: teclado e árvore de acessibilidade testados; Eduardo confirmou teste com leitor de tela |
| 7 | Casas decimais (T-002) | Concluído: `f` + 0–9 pelo teclado, sem alterar a interface; testado no Chromium e no modelo |
| 8 | Publicar demonstração (T-006) | Concluído: [demonstração](https://bertassi.github.io/calculator-javascript/), workflow executado e cálculo testado no navegador |
| 9 | Apresentar funções Platinum | Concluído: mapa de funções e teclas disponível como apoio ao desafio; especificação completa dispensada por Eduardo |
| 10 | Apresentar etapas do desafio Platinum | Concluído: roteiro incremental disponível; especificação completa dispensada por Eduardo |

## Tarefas abertas

| id | título | estado | depende de | indispensável | evidência |
|---|---|---|---|---|---|
| T-007 | Corrigir processamento duplo de Enter quando um botão está focado (Diagnóstico da visita em 2026-11-21; reprodução descrita em “Débitos técnicos”) | FEITO | | | corrigido em 2026-12-12: `stopPropagation()` no listener de `keydown` do botão |

## Débitos técnicos

Nenhum no momento.
