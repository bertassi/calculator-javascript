# Inventário de funções da HP 12C Platinum

Este mapa apresenta as famílias de funções e as legendas da HP 12C Platinum para inspirar o desafio. Para pesquisar como uma função funciona e escolher exemplos de teste, consulte o [manual da HP 12c Platinum, quinta edição](../src/hp12c-platinum/manual/hp12c-platinum-user-guide_enUS.pdf), especialmente os índices de funções e programação nas páginas 278–283.

| Família | Itens a levantar e implementar | Referência no manual |
|---|---|---|
| Entrada e operação | Liga/desliga, dígitos, separador decimal, sinal, correção, limpeza, prefixos e indicadores | Seções 1 e 5 |
| RPN e ALG | Quatro registradores da pilha, ENTER, movimentação, LAST X, operações encadeadas, modo algébrico, precedência e parênteses | Seção 1; apêndices A e B |
| Visor e estado | Casas decimais, notação científica, indicadores, formatação, memória contínua, erros e recuperação | Seção 5; apêndice D |
| Memória | Registradores de armazenamento, STO, RCL, aritmética de registradores e limpezas | Seção 1 |
| Matemática | Quatro operações, inverso, raiz, potência, exponencial, logaritmo, fatorial, arredondamento e partes inteira e fracionária | Seção 7; índice de funções |
| Porcentagem | Porcentagem, variação percentual, porcentagem do total e valor líquido, nos modos aplicáveis | Seção 2 |
| Calendário | Formatos de data, data futura/passada e dias entre datas | Seção 2 |
| Finanças básicas | Registradores n, i, PV, PMT e FV; juros simples e compostos; BEGIN/END; período fracionário e amortização | Seção 3 |
| Finanças adicionais | Fluxos de caixa e frequências, revisão e edição, NPV, IRR, preço e rendimento de títulos, métodos de depreciação | Seção 4 |
| Estatística | Acumulação e correção, média, desvio padrão, estimativa linear e média ponderada | Seção 6 |
| Programação | Modo programa/execução, memória, gravação, execução, inspeção, passo, parada, pausa, desvios, condições, edição e múltiplos programas | Seções 8–11; índice de programação |
| Limites e compatibilidade | Precisão, limites de registradores e memória, erros, fórmulas e diferenças de modo | Apêndices A–E |

As soluções da parte III do manual incluem programas e aplicações; não presuma que cada solução seja uma função nativa de uma tecla. Diferencie funcionalidade da máquina, exemplos de uso e limitações físicas fora do escopo web.

## Levantamento por função

Cada caixa representa uma entrega independente do desafio, ainda não uma funcionalidade da calculadora atual. As páginas são da numeração impressa no manual. Sequências completas e exemplos devem ser conferidos nas páginas citadas antes de implementar; não interprete os nomes abaixo como documentação suficiente para reproduzir os efeitos sobre todos os registradores.

### Mapa do teclado da imagem

Na tabela, `f` seleciona a legenda dourada e `g` a azul. As colunas mostram o que está impresso na imagem, não comprovam que as funções estejam implementadas. `—` indica que não há legenda correspondente visível. Conferir o comportamento e as sequências com argumentos no manual; o índice está nas páginas 278–283.

| Tecla principal | `f` + tecla | `g` + tecla |
|---|---|---|
| `n` | AMORT | 12× |
| `i` | INT | 12÷ |
| `PV` | NPV | CF₀ |
| `PMT` | RND | CFⱼ |
| `FV` | IRR | Nⱼ |
| `CHS` | RPN | DATE |
| `7` | formatação: 7 casas | BEG |
| `8` | formatação: 8 casas | END |
| `9` | formatação: 9 casas | MEM |
| `÷` | — | desfazer |
| `yˣ` | PRICE | √x |
| `1/x` | YTM | eˣ |
| `%T` | SL | LN |
| `Δ%` | SOYD | FRAC |
| `%` | DB | INTG |
| `EEX` | ALG | ΔDYS |
| `4` | formatação: 4 casas | D.MY |
| `5` | formatação: 5 casas | M.DY |
| `6` | formatação: 6 casas | média ponderada |
| `×` | — | x² |
| `R/S` | P/R | PSE |
| `SST` | CLEAR Σ | BST |
| `R↓` | CLEAR PRGM | GTO |
| `x↔y` | CLEAR FIN | teste x≤y |
| `CLx` | CLEAR REG | teste x=0 |
| `ENTER` | CLEAR PREFIX | `=` |
| `1` | formatação: 1 casa | estimativa x e correlação |
| `2` | formatação: 2 casas | estimativa y e correlação |
| `3` | formatação: 3 casas | n! |
| `−` | — | apagar último caractere |
| `ON` | OFF | — |
| `f` | prefixo dourado | — |
| `g` | — | prefixo azul |
| `STO` | armazenamento | abrir parêntese |
| `RCL` | recuperação | fechar parêntese |
| `0` | formatação: 0 casas | média |
| `.` | notação científica | desvio padrão |
| `Σ+` | — | Σ− |
| `+` | — | LST x |

O prefixo `f` seguido de uma tecla numérica também seleciona casas decimais; `f` seguido do ponto seleciona notação científica. A disposição das legendas é a da imagem fornecida, que deve ser confrontada com a edição do manual ao detalhar cada operação. A tecla física `ON` também pode participar de combinações documentadas no manual; elas não estão esgotadas nesta tabela.

### Entrada, visor e modos

- [ ] Ligar e desligar; prefixos `f` e `g` e cancelamento — pp. 16–19.
- [ ] Dígitos, separador decimal, CHS e entrada de expoente — pp. 17–18.
- [ ] Apagar último caractere, desfazer e CLX — pp. 18–19.
- [ ] Alternar entre RPN e ALG — p. 19; apêndices A e B.
- [ ] Casas decimais, notação científica, mantissa e indicadores — pp. 86–90.
- [ ] Memória contínua e mensagens de erro, incluindo recuperação — p. 86 e apêndice D.

### Pilha, aritmética e armazenamento

- [ ] ENTER, registradores X/Y/Z/T, entrada e elevação da pilha — pp. 21 e 232–235.
- [ ] Soma, subtração, multiplicação e divisão nos modos RPN e ALG — pp. 21–25.
- [ ] Troca X/Y, rotação da pilha e LAST X — pp. 90 e 234–238.
- [ ] Parênteses e precedência em ALG — apêndice B.
- [ ] STO, RCL, seleção de registradores e aritmética de armazenamento — pp. 27–29.
- [ ] Limpeza dos registradores, pilha e memória estatística/financeira, preservando memória de programa quando aplicável — p. 28.

### Matemática, porcentagem e calendário

- [ ] Raiz quadrada, inverso e quadrado — p. 100.
- [ ] Potência `yˣ`, exponencial `eˣ`, logaritmo natural e fatorial — pp. 100–102.
- [ ] Arredondamento do valor interno, parte inteira e parte fracionária — pp. 100–101.
- [ ] Porcentagem, diferença percentual, porcentagem do total e valor líquido — pp. 31–36.
- [ ] Selecionar formato de data D.MY/M.DY, somar ou subtrair dias e calcular intervalo entre datas — pp. 37–40.

### Finanças

- [ ] Armazenar, recuperar e limpar `n`, `i`, `PV`, `PMT` e `FV` — pp. 41–42.
- [ ] Juros simples e convenção de sinais dos fluxos — pp. 42–46.
- [ ] Alternar pagamentos BEGIN/END; calcular cada uma das cinco variáveis financeiras — pp. 46–62.
- [ ] Conversão anual/periódica por 12 e períodos fracionários — pp. 49 e 63–68.
- [ ] Amortização, incluindo atualização dos registradores — pp. 69–71.
- [ ] Entrada, frequência, revisão e alteração de fluxos de caixa; NPV e IRR — pp. 72–81.
- [ ] Preço e rendimento de títulos — pp. 82–83.
- [ ] Depreciação linear, soma dos dígitos e saldo decrescente — pp. 83–85.

### Estatística

- [ ] Acumular e remover observações e limpar registradores estatísticos — pp. 93–94.
- [ ] Média, desvio padrão amostral e média ponderada — pp. 94–99.
- [ ] Estimar X ou Y por regressão linear e obter coeficiente de correlação — pp. 97–99.

### Programação

- [ ] Alternar modos de programação e execução; limpar programa e consultar alocação de memória — pp. 106–115.
- [ ] Gravar e executar programa, identificar instruções e navegar por linhas — pp. 106–118.
- [ ] Executar passo a passo, interromper, pausar e retomar — pp. 116–126.
- [ ] Desvio incondicional e testes condicionais — pp. 127–140.
- [ ] Alterar, adicionar e substituir instruções; usar desvios na edição — pp. 141–150.
- [ ] Armazenar e executar múltiplos programas — pp. 151–156.
