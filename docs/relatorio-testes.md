# Relatório de Validação e Testes

- **Aplicação:** Sistema Web de Seleção e Reserva de Lugares — Evento Acadêmico (IFCE Campus Maranguape)
- **Data da última atualização:** 14/12/2026

---

## 1. Registro dos testes da equipe

> **Legenda de situação:**
> - **Aprovado:** o resultado obtido corresponde ao esperado.
> - **Reprovado:** o resultado obtido é diferente do esperado.
> - **Não executado:** o teste ainda não foi realizado no navegador.

| ID | RF | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **T01** | RF01 | 14/12/2026 | Abrir o `index.html` no navegador e verificar todos os assentos exibidos no mapa. | Exibição de 56 assentos identificados individualmente de `A01` a `G08`, organizados em 7 fileiras e 2 blocos. | Exibidos exatamente 56 assentos (`A01` a `G08`), sendo `A02`, `B05` e `D04` inicialmente ocupados (`ocupado`) e os outros 53 disponíveis; painel no estado inicial. | Aprovado | Wendel / Equipe |
| **T02** | RF02 | 14/12/2026 | Clicar em um assento disponível (ex.: `A01`). | O assento recebe a classe `selecionado` e passa a constar no painel de informações. | `A01` recebeu a classe `selecionado` e o painel exibiu `A01`, fileira `A`, quantidade `1`, resumo `A01` e botões habilitados. | Aprovado | Adriel |
| **T03** | RF02 | 14/12/2026 | Clicar novamente no assento `A01` que já está selecionado. | O assento perde a classe `selecionado`, retorna ao estado disponível e é removido do painel. | `A01` retornou à classe `assento` (disponível) e o painel voltou ao estado inicial (`Nenhum`, `--`, `0`, botões desabilitados). | Aprovado | Adriel |
| **T04** | RF03 | 14/12/2026 | Clicar em um assento previamente ocupado (ex.: `A02`). | O assento permanece com a classe `ocupado`, não é selecionado e o status exibe `"Assento ocupado"`. | `A02` permaneceu com `ocupado`, não entrou na seleção (`0`) e o status exibiu `"Assento ocupado"`. | Aprovado | Adriel |
| **T05** | RF04 | 14/12/2026 | Selecionar três assentos disponíveis (`C01`, `C02` e `C03`) e depois desmarcar `C02`. | O contador `#quantidade-assentos` atualiza para `3` e, após desmarcar, atualiza para `2`. | Quantidade atualizou para `3` (`C01, C02, C03`) e, após desmarcar `C02`, atualizou para `2` (`C01, C03`). | Aprovado | Adriel |
| **T06** | RF05 | 14/12/2026 | Selecionar assentos de fileiras diferentes (`A01` e `E06`) e observar o painel de detalhes. | O painel exibe os assentos (`A01, E06`), as fileiras (`A, E`), o resumo da seleção e habilita os botões. | Painel exibiu `A01, E06`, fileiras `A, E`, quantidade `2` e resumo `A01, E06` com botões habilitados. | Aprovado | Eduardo |
| **T07** | RF06 | 14/12/2026 | Com `A01` e `E06` selecionados, clicar no botão `CONFIRMAR RESERVA`. | Exibe `alert` de confirmação com os assentos, marca-os como `ocupado`, limpa a seleção e desabilita os botões. | Exibiu `alert` `"Reserva simulada com sucesso! Assentos: A01, E06"`; após confirmar, `A01` e `E06` ficaram `ocupado` e o painel resetou. | Aprovado | Adriel |
| **T08** | RF07 | 14/12/2026 | Selecionar `F02` e `F03` e clicar no botão `LIMPAR SELEÇÃO`. | Todos os assentos voltam ao estado disponível, o painel retorna ao estado inicial e os botões são desabilitados. | `F02` e `F03` voltaram para `assento` (disponível), painel retornou ao estado inicial e botões foram desabilitados. | Aprovado | Eduardo |
| **T09** *(Limite)* | RF02 / RF04 | 14/12/2026 | Clicar repetidamente (4 vezes seguidas) no mesmo assento disponível (`F01`). | O assento alterna de forma consistente (selecionado → disponível → selecionado → disponível) e o contador acompanha sem duplicar o assento. | Alternou corretamente em todos os 4 cliques (`1` → `0` → `1` → `0`), finalizando disponível com quantidade `0`. | Aprovado | Wendel |
| **T10** *(Limite)* | RF03 / RF06 / RF07 | 14/12/2026 | Selecionar `G01` e `G02`, clicar em `LIMPAR SELEÇÃO`, selecionar `G03`, clicar em `CONFIRMAR RESERVA` e tentar clicar novamente em `G03`. | Após limpar, a seleção zera; após confirmar, `G03` torna-se `ocupado` e não pode mais ser selecionado no clique seguinte. | Limpeza zerou `G01`/`G02`; confirmação exibiu `alert` para `G03` e o marcou como `ocupado`; clique seguinte em `G03` manteve bloqueado com status `"Assento ocupado"`. | Aprovado | Equipe |

---

## 2. Problemas e correções

> Nenhum problema foi encontrado durante a execução dos testes `T01` a `T10` na versão atual da aplicação.

| Teste | Problema | Causa | Correção | Commit |
| --- | --- | --- | --- | --- |
| — | Nenhum problema identificado na execução dos testes. | — | — | — |

---

## 3. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
| --- | --- | --- | --- |
| — | — | Não foi necessária reexecução, pois todos os testes foram aprovados na primeira execução. | — |

---

## 4. Conclusão da equipe

- **Quais foram as principais dificuldades encontradas?**
  Alinhar a estrutura HTML com os seletores esperados pelo JavaScript e organizar o layout lado a lado (mapa e painel de informações) de forma responsiva com Flexbox.

- **Quais problemas foram identificados e corrigidos?**
  Durante o desenvolvimento, foram ajustados detalhes como a inclusão de tags semânticas (`<main>` e `<section>`), a adição de assentos inicialmente ocupados e legenda visual no HTML, além de `flex-wrap` no painel de detalhes para evitar quebra visual quando vários assentos são selecionados. Nos testes finais (`T01`–`T10`), todos os comportamentos funcionaram conforme esperado.

- **Existem funcionalidades com limitações ou ainda não completamente implementadas?**
  Por ser uma simulação client-side (conforme o escopo do trabalho), as reservas confirmadas não persistem após recarregar a página, o que é esperado pelo enunciado.

- **O que a equipe aprendeu durante a construção e validação da aplicação?**
  A equipe praticou a divisão de tarefas com Git/GitHub, estruturação semântica em HTML5, layout responsivo com Flexbox, manipulação do DOM e controle de estado em JavaScript puro, além da importância de planejar e testar sistematicamente cada requisito.
