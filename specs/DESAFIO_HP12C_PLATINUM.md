# Desafio: construa uma HP 12C Platinum para a web

Crie, por etapas, uma reprodução funcional da HP 12C Platinum. A imagem abaixo é uma referência visual; a pasta contém também outra imagem. A versão parcial existente neste repositório pode ser estudada, mas não é uma implementação completa da Platinum.

![Referência visual da HP 12C Platinum](../src/hp12c-platinum/images/hp12c-platinum.jpg)

O [manual da HP 12c Platinum, quinta edição](../src/hp12c-platinum/manual/hp12c-platinum-user-guide_enUS.pdf) é a referência de comportamento. Consulte-o para teclas, estados, limites, fórmulas, erros e exemplos; confirme a origem e licença das imagens antes de redistribuí-las. O [mapa de funções](FUNCOES_HP12C_PLATINUM.md) ajuda a escolher o que implementar a seguir.

## Como avançar

Cada etapa pode ocupar um ou mais dias ou semanas. Escolha uma unidade pequena, estude a parte correspondente do manual, implemente e acrescente testes com sequências de teclas e resultados esperados. Rode também os testes anteriores. Registre o que funciona e o que ainda falta; não marque uma família inteira como concluída por implementar uma única função.

1. **Interface:** desenhe visor e teclas usando a imagem como referência. Mostre quais teclas ainda não funcionam; mantenha áreas clicáveis alinhadas.
2. **Entrada:** implemente dígitos, ponto decimal, sinal, limpeza e visor. Verifique entrada por mouse e teclado.
3. **RPN básico:** modele os registradores X, Y, Z e T e implemente ENTER e operações básicas. Teste `2 ENTER 3 +` e a ordem de `9 ENTER 3 /`; estude no apêndice A as regras reais de movimentação da pilha, não apenas esses dois exemplos.
4. **Navegação e apresentação:** implemente troca e rotação da pilha, recuperação do último X, precisão, notação e indicadores. Teste transições e valores que não cabem no visor.
5. **Prefixos e memória:** implemente `f`, `g`, armazenamento e recuperação por registrador, limpeza e aritmética de registradores. Teste sequências completas e interação entre prefixos e teclas.
6. **Matemática, porcentagens e calendário:** escolha uma função por vez no inventário; inclua entradas inválidas, formatos de data e casos limite.
7. **Finanças básicas:** crie registradores `n`, `i`, `PV`, `PMT` e `FV`; comece com armazenamento e recálculo, depois juros compostos, modos BEGIN/END e amortização. Confira sinais e exemplos do manual.
8. **Finanças avançadas:** implemente fluxos de caixa, VPL/NPV, TIR/IRR, títulos e depreciação em unidades menores. Teste convergência e erros previstos no manual.
9. **Estatística:** adicione acumulação e correção de dados, média, desvio padrão, estimativa e média ponderada; teste com conjuntos conhecidos.
10. **Modo algébrico:** implemente seleção ALG/RPN, precedência e parênteses conforme o manual; execute a mesma bateria nos dois modos quando aplicável.
11. **Programação:** implemente gravação, memória e execução de instruções; depois navegação, edição, pausas, desvios e condições. Teste programas curtos e seus estados intermediários.
12. **Acabamento:** revise persistência, comportamento de erros, acessibilidade, foco, toque, responsividade e carregamento. Compare os resultados com exemplos da versão selecionada do manual.

## Arquitetura para crescer

### Marcos pequenos para organizar dias ou semanas

Use o mapa do [inventário](FUNCOES_HP12C_PLATINUM.md#mapa-do-teclado-da-imagem) para escolher as próximas teclas. Uma caixa pode ocupar mais de um dia; marque-a apenas depois de executar os testes anteriores e os critérios indicados.

- [ ] **Entrada e visor:** implementar `0`–`9`, ponto, CHS, CLx e correção; verificar entrada negativa, ponto repetido e limpeza.
- [ ] **Primeiro cálculo RPN:** implementar pilha e `ENTER`, `+`, `−`, `×`, `÷`; verificar `2 ENTER 3 + = 5` e `9 ENTER 3 ÷ = 3`, sem exigir que a tecla `=` seja pressionada em RPN.
- [ ] **Pilha completa:** testar X/Y/Z/T, elevação, troca, rotação e LAST x nas sequências do apêndice A. Compare todos os registradores, não apenas o visor.
- [ ] **Prefixos e visor:** fazer `f` e `g` selecionarem a próxima função, permitir cancelamento e verificar casas decimais, notação e indicadores segundo as pp. 16–19 e 86–90.
- [ ] **Primeira função matemática:** implementar raiz e entradas inválidas; `4 √x` deve resultar em 2. Depois adicionar uma função de cada vez conforme pp. 100–102.
- [ ] **Primeira porcentagem:** em RPN, `300 ENTER 14 %` resulta em 42; confira que o valor-base continua em Y. O manual apresenta esse exemplo na p. 31. Implemente depois `Δ%` e `%T`, cada uma com seus próprios testes.
- [ ] **Memória:** começar com um registrador STO/RCL, expandir para os demais e depois para aritmética de registradores; conferir limites e limpeza nas pp. 27–29.
- [ ] **Calendário:** selecionar formato, somar dias e calcular intervalos; usar exemplos das pp. 37–40, inclusive mudança de mês e ano.
- [ ] **Finanças básicas:** adicionar registradores `n`, `i`, `PV`, `PMT`, `FV`, modos BEGIN/END e uma variável calculada por vez. Usar exemplos das pp. 41–71, testando sinais e períodos fracionários.
- [ ] **Fluxos e títulos:** implementar entrada e revisão de fluxos antes de NPV/IRR; depois preço, rendimento e depreciação. Usar exemplos das pp. 72–85 e testes de erro e convergência.
- [ ] **Estatística:** acumular e remover dados antes de média, desvio, regressão e média ponderada; reproduzir os exemplos das pp. 93–99.
- [ ] **ALG:** acrescentar modo algébrico, precedência e parênteses; em ALG, `300 × 14 % =` resulta em 42 (p. 32). Testar a mudança entre os dois modos.
- [ ] **Programação:** começar gravando e executando poucas teclas; adicionar inspeção por linha, pausa e parada; depois desvios, condições, edição e múltiplos programas conforme pp. 106–156.
- [ ] **Revisão final:** percorrer todos os itens do inventário, conferir erros e limites dos apêndices, testar teclado, toque e acessibilidade, e documentar diferenças que ainda existirem.

Use MVC como ponto de partida: a **visão** apresenta teclas e visor, o **controlador** traduz interações em ações, e o **modelo** guarda estado e regras. Um registro de comandos pode associar ações a implementações pequenas, por exemplo `somar` e `raiz`, sem colocar fórmulas nos botões. Prefixos e modos precisam de estado explícito para resolver a próxima tecla. As operações financeiras compartilham registradores, por isso testes de integração são tão importantes quanto os testes isolados.

Comece com estruturas simples; introduza objetos de comando ou outro padrão quando ajudarem a registrar, executar ou testar operações. Programas gravados devem passar pelas mesmas regras que as teclas, respeitando as diferenças documentadas entre execução e gravação. O objetivo é poder adicionar uma função e executar a suíte anterior para detectar regressões, não garantir isolamento apenas pelo nome do padrão.

### Exemplo de uma entrega pequena

Para acrescentar a raiz quadrada, primeiro registre no inventário a sequência e as regras obtidas no manual, incluindo entrada negativa. Escreva testes para `4 √x`, para entrada inválida e para uma operação anterior como `2 ENTER 3 +`. Depois implemente a operação no modelo, conecte a tecla no controlador e apresente o resultado na visão. Rode todos os testes e confira a sequência no navegador. Só então marque a função como testada.

Para uma função financeira, faça o mesmo por partes: primeiro armazene e recupere os registradores, depois calcule uma variável com exemplos do manual. Acrescente casos de sinais, modo BEGIN/END e erros antes de avançar. Uma etapa é concluída quando os exemplos novos e anteriores passam; as demais funções continuam explicitamente pendentes no inventário.

## Critério de conclusão

Para avaliar sua reprodução, compare as funções implementadas com o manual e teste sequências, limites, erros e modos. Registre as diferenças que encontrar; hardware físico, bateria e assistência técnica podem ficar fora do escopo de uma aplicação web.
