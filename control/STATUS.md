# Status

## A conferir

- A origem e a licença das imagens da skin e da implementação CalcSS3 ainda precisam ser revisadas antes de publicação ampla. A fonte Segment7 possui licença própria em [OFL.txt](../src/hp12c/font/OFL.txt); isso não confirma os demais recursos — fonte: README anterior, seção “Estado atual”; [CalcSS3](../src/calculator_original.html), metadado de autoria; arquivo preservado em [src/original/](../src/original/).

## Tarefas abertas

| id | título | estado | depende de | indispensável | evidência |
|---|---|---|---|---|---|
| T-001 | Melhorar a responsividade da skin para diferentes tamanhos de tela (Antigo TODO, “Pendente”; [skin](../src/hp12c/css/style.css), `.calculator` usa escala fixa de 0.62) | TODO | | | |
| T-002 | Implementar configuração de casas decimais no visor (`f` + número) (Antigo TODO, “Pendente”; [modelo](../src/hp12c/js/calculator-model.js), `getDisplayValue` usa precisão fixa de 10 algarismos significativos) | TODO | | | |
| T-003 | Documentar atalhos de teclado suportados (README anterior, “Pendências”; [controller](../src/hp12c/js/calculator-controller.js), `mapKeyboardKey` e `isSupportedKeyboardKey`) | TODO | | | |
| T-004 | Adicionar testes permanentes para operações RPN básicas (README anterior, “Pendências”; exemplos preservados em [specs/calculo.md](../specs/calculo.md#exemplos-de-referência)) | TODO | | | |
| T-005 | Revisar acessibilidade dos botões e do visor (README anterior, “Pendências”; [HTML](../src/calculator_hp12c.html), células com `role="button"` e visor) | TODO | | | |
| T-006 | Publicar demonstração com GitHub Pages (README anterior, “Pendências”; não há configuração de publicação no repositório) | TODO | | | |
| T-007 | Corrigir processamento duplo de Enter quando um botão está focado (Diagnóstico da visita em 2026-11-21; reprodução descrita em “Débitos técnicos”) | TODO | | | |

## Verificações pendentes

- Validar visualmente as duas páginas no navegador após a reorganização, incluindo cliques/toques, foco, teclado e renderização dos recursos. A visita verificou sintaxe, recursos locais e os nove cenários RPN no modelo; não executou um navegador. O antigo TODO registrava validação visual apenas para a escala então usada — fonte: antigo TODO, validação visual; verificações da visita em 2026-11-21.
- Conferir responsividade em diferentes tamanhos de tela e acessibilidade do visor/botões. A escala fixa, isoladamente, não comprova defeito visual — fonte: pendências migradas do README e do TODO; tarefas T-001 e T-005.
- Conferir na interface a recuperação após divisão por zero. O resultado `Error` foi confirmado no modelo; o exemplo de [specs/calculo.md](../specs/calculo.md#exemplos-de-referência) também exige que a interface continue funcionando — fonte: [specs/calculo.md](../specs/calculo.md#exemplos-de-referência); verificação do modelo na visita em 2026-11-21.

## Débitos técnicos

- T-007: no [controller](../src/hp12c/js/calculator-controller.js), `bind` registra um `keydown` no botão e outro no documento. `preventDefault` não impede a propagação. Reprodução em Node com eventos simulados: inserir `2`, focar ENTER e enviar o mesmo `keydown` de Enter aos dois listeners resulta em duas entradas na pilha, quando [a regra de ENTER](../specs/calculo.md#modelo-de-cálculo) exige uma. O problema já existia antes da reorganização; a lógica foi preservada — fonte: [controller](../src/hp12c/js/calculator-controller.js), `bind`; reprodução em Node na visita em 2026-11-21; [regra de ENTER](../specs/calculo.md#modelo-de-cálculo).
