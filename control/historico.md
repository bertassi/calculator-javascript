# Histórico

## 2026-12-13

### Verificação de coerência

**Mudou:** retirada tarefa concluída da seção de tarefas abertas; plano identificado como registro do trabalho concluído; texto didático alinhado ao status e à decisão sobre a skin. Corrigidos entrada decimal após ENTER e cancelamento do prefixo `f` ao acionar botão focado.

**Conferido:** duas rodadas sobre status, plano, README, especificações, código principal e publicação; 16 testes do modelo, sintaxe dos scripts, caminhos Markdown e dois cenários no Chromium. Não houve auditoria integral do código CalcSS3 nem dos recursos binários.

**Divergências:** nenhuma remanescente nos pontos conferidos.

### Validação com leitor de tela

**Mudou:** encerrada a verificação pendente de acessibilidade.

**Conferido:** Eduardo informou que testou o leitor de tela e que tudo funcionou; não foram fornecidos detalhes adicionais do teste.

**Divergências:** nenhuma.

### Escopo do desafio Platinum

**Mudou:** o mapa de funções e o roteiro passam a ser apresentados como apoio a um convite didático; Eduardo dispensou uma especificação completa de cada tecla e etapa.

**Conferido:** documentos do desafio, mapa de funções e status alinhados à decisão; README mantém os links para ambos.

**Divergências:** nenhuma.

### Mapa de teclas e marcos do desafio

**Mudou:** inventário ganhou mapa das teclas e legendas da imagem Platinum; desafio recebeu marcos incrementais e exemplos de porcentagem em RPN e ALG.

**Conferido:** legenda confrontada com a imagem fornecida; exemplos de porcentagem confrontados com as páginas 31 e 32 do manual. Sequências completas, exemplos de todas as funções e combinações adicionais ainda precisam de conferência.

**Divergências:** nenhuma identificada.

### Publicação da demonstração

**Mudou:** publicada a calculadora no GitHub Pages a partir do commit `bd988c7`.

**Conferido:** workflow concluído com sucesso, URL respondeu HTTP 200 e Chromium verificou cálculo e configuração `f` + dígito na página publicada.

**Divergências:** nenhuma.

### Casas decimais pelo teclado

**Mudou:** implementado recurso oculto `f` + 0–9, sem alterar a aparência da calculadora, e documentados uso, cancelamento e duração da configuração.

**Conferido:** Chromium executou `f 2`, `f 0` e cancelamento; 14 testes do modelo passaram, incluindo precisão interna e erro.

**Divergências:** nenhuma.

### Preservação da interface

**Mudou:** registrada a decisão de Eduardo de não alterar a interface exibida em `calculator_hp12c.html`; acesso à configuração de casas decimais permanece em aberto.

**Conferido:** a interface atual não possui tecla `f`.

**Divergências:** nenhuma.

### Descrição e desafio Platinum

**Mudou:** README passou a descrever escala, acessibilidade e documentos didáticos; inventário Platinum foi dividido em funções menores e o desafio ganhou exemplos de entregas incrementais.

**Conferido:** descrição confrontada com HTML, CSS, controlador e registros de testes; famílias e páginas confrontadas com o índice do manual. A conferência das sequências e exemplos de cada tecla permanece pendente.

**Divergências:** nenhuma identificada.

### Preparação do GitHub Pages

**Mudou:** criado workflow local para publicar a calculadora atual como site estático, sem incluir o manual Platinum no artefato.

**Conferido:** repositório público consultado; Pages habilitado para GitHub Actions. O workflow ainda não foi executado e o site não foi publicado.

**Divergências:** nenhuma identificada.

### Acessibilidade da calculadora

**Mudou:** visor exposto como região de status com anúncio de mudanças; tabela marcada como apresentação e cor de foco adaptada ao alto contraste.

**Conferido:** árvore de acessibilidade do Chromium, foco nos 24 botões, ativação por Enter e espaço, cálculo sem Enter duplicado e 12 testes do modelo. Leitor de tela real não foi testado.

**Divergências:** nenhuma.

### Comentários no código

**Mudou:** adicionados comentários explicativos à implementação HP, testes e arquivos da CalcSS3; registrada no AGENTS.md a preferência por comentários em código criado ou alterado.

**Conferido:** 12 testes do modelo passaram e `git diff --check` não apontou erros de espaço; mudanças nos arquivos de referência limitadas a comentários.

**Divergências:** nenhuma.

### Responsividade da calculadora

**Mudou:** a escala acompanha a janela e respeita as dimensões originais da skin, corrigindo o corte inferior.

**Conferido:** Chromium em 1280 × 720, 375 × 667, 667 × 375 e 1920 × 1080; limites da calculadora e cálculo por cliques em cada tamanho, além de captura visual em 375 × 667. Testes do modelo executados novamente.

**Divergências:** nenhuma.

### Verificação das calculadoras

**Mudou:** item 2 verificado e investigação da origem das imagens da skin HP retirada a pedido de Eduardo; registrado corte da calculadora para o item 5.

**Conferido:** Chromium em 1280 × 720, captura visual das duas páginas, foco por Tab, operação RPN pelo teclado, cálculo por cliques nas duas páginas e toque emulado na HP. Toque físico não foi testado.

**Divergências:** nenhuma.

### Atalhos, testes e revisão inicial de licenças

**Mudou:** documentados os atalhos, adicionados testes do modelo e preservada a licença MIT da CalcSS3 fora do ZIP; registrada a sequência de dez itens e o ponto de pausa. A origem da skin HP permanece pendente.

**Conferido:** 12 testes Node passaram; Chromium via HTTP abriu as duas páginas e confirmou por cliques o erro de divisão por zero e recuperação na HP; licença comparada ao ZIP. A validação visual, toque e teclado completo continuam pendentes.

**Divergências:** nenhuma identificada.

### Plano de implementação

**Mudou:** criado plano de implementação e retomada, referenciado no STATUS

**Conferido:** STATUS, regras de cálculo, modelo, controlador, HTML, CSS e README quanto às tarefas e ao escopo; README conferido, sem mudança

**Divergências:** nenhuma

## 2026-12-12

**Mudou:** T-007 corrigido (processamento duplo de Enter); `bind()` em calculator-controller.js passou a chamar `event.stopPropagation()` no listener de `keydown` do botão, impedindo que o mesmo evento seja tratado de novo pelo listener global do `document`

**Conferido:** reprodução em Node com eventos simulados confirmou o bug antes da correção (pilha `[2,2]`) e a correção depois (pilha `[2]`); os nove cenários RPN de specs/calculo.md continuam passando no modelo

**Divergências:** nenhuma

## 2026-11-26

**Mudou:** .gitignore mínimo criado (lixo de Python, editor e sistema)

**Conferido:** nenhum arquivo rastreado passou a ser ignorado

**Divergências:** nenhuma

## 2026-11-21

**Mudou:** adoção de control/STATUS.md, migração das pendências do README e TODO, regras em specs/, fontes e referência em src/, README e instruções para agentes ajustados; registrado débito preexistente de Enter duplicado

**Conferido:** antes e depois, sintaxe dos 5 JavaScripts e 9 cenários RPN no modelo; referências locais de Markdown, HTML e CSS; README confrontado com HTML, CSS, JS, TODO, VERSION e licença da fonte; auditoria documental e dos caminhos, sem validação visual no navegador

**Divergências:** nenhuma identificada entre fontes sobre o mesmo fato

## 2026-07-26

**Mudou:** Eduardo Bertassi registrou a versão 0.1.0: separação entre original e HP 12C, renomeação dos HTMLs, reorganização dos assets, remoção de experiments/, documentação e implementação inicial RPN em model/view/controller; o antigo TODO também registrou correção da tabela HTML, botões clicáveis, visor dinâmico, operações básicas e HP-like, separação HTML/CSS/JS, ausência de eval na implementação HP, acessibilidade mínima e validação visual na escala então usada

**Conferido:** transcrição dos registros de VERSION.md e TODO.md; a validação visual histórica não foi repetida nesta visita

**Divergências:** nenhuma identificada entre esses registros
