# Plano de implementação

Este plano descreve como concluir as pendências existentes em [STATUS.md](STATUS.md). O STATUS é a fonte de verdade para o andamento e a sequência acordada; as seções abaixo detalham as tarefas e não alteram as dependências. Não há tarefas marcadas como indispensáveis.

## Retomada

1. Leia `AGENTS.md`, `control/STATUS.md` e este plano. Confira `git status --short --branch` e preserve alterações existentes.
2. Escolha uma tarefa liberada, confira as fontes nela citadas e os arquivos indicados abaixo. Resolva decisões de produto com Eduardo antes de implementar comportamento ainda não definido.
3. Execute a tarefa e os testes pertinentes. Registre resultado e evidências no STATUS e siga a skill `check-project-status`, inclusive quanto ao histórico e à conferência de referências.
4. Não assuma que uma tarefa está concluída apenas porque o código foi alterado. Distinga testes automatizados, testes reais no navegador e verificações não feitas.

## Escopo e ordem sugerida

A aplicação principal é `src/calculator_hp12c.html`, em HTML, CSS e JavaScript puro, sem build. A calculadora original é uma referência preservada. As regras e exemplos estão em `specs/calculo.md`: funções financeiras, novos atalhos físicos para as funções ali listadas e checklist formal de testes manuais estão fora do escopo.

### 1. Testes de cálculo — T-004

- Criar testes permanentes em `tests/`, preferencialmente com o executor nativo do Node.js, sem dependências de produção. Carregar `src/hp12c/js/calculator-model.js` em contexto compatível com `window` ou adaptar a exposição do modelo sem quebrar a abertura direta do HTML.
- Cobrir os nove exemplos de `specs/calculo.md`, inclusive a mensagem `Error`, e os quatro operadores com atenção à ordem dos operandos. Verificar também que a sequência após erro permanece utilizável no modelo; confirmar a recuperação da interface na etapa visual.
- Documentar no README o comando real para rodar os testes e o requisito de ferramenta. Os testes devem retornar código de saída diferente de zero em caso de falha.
- Aceite: os exemplos passam, uma falha provocada em um resultado é detectada e a página continua abrindo diretamente no navegador.

### 2. Verificação inicial no navegador

- Abrir as duas páginas por arquivo local e, quando aplicável, por HTTP conforme o README. Conferir carregamento de imagens, fonte e scripts, erros de console e uma operação básica. Registrar navegador, dimensões e resultado.
- Na aplicação principal, verificar clique/toque quando disponível, foco, teclado e Enter em botão focado, inclusive ausência de processamento duplo. Testar `9 ENTER 0 /`, observar `Error` e executar uma nova operação até obter um resultado correto.
- Registrar problemas confirmados no STATUS; distinguir toque real de emulação. Esta verificação não substitui a revisão de responsividade e acessibilidade abaixo.

### 3. Responsividade — T-001

- Examinar `src/hp12c/css/style.css`, em especial a escala fixa de `.calculator`, o tamanho intrínseco da tabela e o posicionamento do visor. Adaptar a apresentação ao espaço disponível sem alterar as operações ou desalinhar imagens, visor e áreas clicáveis.
- Conferir pelo menos uma janela de desktop, uma viewport estreita de celular e uma orientação horizontal; incluir uma tela curta. Verificar conteúdo acessível sem corte, foco visível e alinhamento dos pontos de clique, registrando medidas e limitações observadas.
- Aceite: calculadora utilizável nos tamanhos verificados, sem corte de controles ou rolagem horizontal desnecessária; testes de cálculo continuam passando. Decidir com Eduardo caso preservar legibilidade exija compromisso de layout relevante.

### 4. Casas decimais — T-002

- A interface atual não possui tecla `f`; Eduardo decidiu preservá-la e usar `f` + 0–9 apenas no teclado físico. As regras implementadas estão em `specs/calculo.md` e o uso no README. Não presumir fidelidade integral à HP 12C.
- Registrar as decisões em `specs/calculo.md` com exemplos observáveis. Implementar estado e formatação em `calculator-model.js`, ligação na interface e controlador conforme decidido, preservando a precisão interna e a abertura direta do HTML.
- Acrescentar testes de seleção, mudança e limites de precisão, entrada em andamento, arredondamento, erro e recuperação; verificar a sequência `f` + número também no navegador.
- Aceite: exemplos acordados passam no modelo e na interface, a formatação não altera resultados internos e operações anteriores continuam funcionando.

### 5. Acessibilidade — T-005

- Revisar `src/calculator_hp12c.html`, `calculator-view.js`, `calculator-controller.js` e CSS. Conferir nomes acessíveis, ordem de foco, indicação visual, ativação única por Enter/Espaço e anúncio do valor e de erros no visor. Considerar elementos nativos quando viável, preservando a skin e o comportamento.
- Testar navegação integral por teclado e inspecionar a árvore de acessibilidade em navegador; usar leitor de tela quando disponível e registrar o que foi efetivamente testado. Verificar o comportamento em tamanhos pequenos após T-001.
- Aceite: cada controle tem nome e foco perceptível, pode ser acionado uma vez por teclado e as mudanças do visor são expostas de forma compreensível; registrar limitações da verificação.

### 6. Atalhos — T-003

- Conferir `mapKeyboardKey` e `isSupportedKeyboardKey` no controlador e documentar no README os atalhos realmente disponíveis, incluindo dígitos, operadores, Enter, ponto/vírgula e limpeza (`Escape`, `Backspace`, `c`/`C`). Mencionar `x`/`X` para multiplicação e a interação de Enter/Espaço com um botão focado.
- Confirmar os exemplos no navegador e atualizar a lista se T-002 tiver introduzido algum atalho aprovado. Não adicionar atalhos excluídos pelo escopo sem decisão explícita.
- Aceite: documentação corresponde ao comportamento observado e não promete funções indisponíveis.

### 7. Licenças e publicação — T-006

- A CalcSS3 possui licença MIT preservada em `src/original/LICENSE.md`. Eduardo retirou do escopo a investigação da origem e licença das imagens da skin HP.
- Preparar a publicação estática no GitHub Pages considerando que a aplicação está em `src/` e não há `index.html` principal. Escolher configuração adequada ao repositório e manter os caminhos relativos funcionando. Verificar permissões e configurações existentes antes de alterá-las.
- Publicar e testar a URL real: carregamento, recursos, operação básica e recuperação após erro. Registrar URL e evidência; não declarar publicação concluída por existir apenas configuração local.

## Encerramento

Conferir que T-001 a T-006 e as verificações pendentes foram resolvidas ou que seus bloqueios estão explícitos no STATUS. Reexecutar os testes permanentes e as verificações de navegador afetadas pelas mudanças finais; conferir README e licenças. Informar o que foi validado, o que depende de teste em dispositivo ou leitor de tela e, se publicada, a URL real. Não ampliar o escopo para funções financeiras ou outros itens explicitamente excluídos sem uma nova decisão.
