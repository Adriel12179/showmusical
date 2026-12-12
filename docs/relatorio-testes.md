# Relatório de Validação e Testes

- **Aplicação:** Sistema Web de Seleção e Reserva de Lugares — Evento Acadêmico (IFCE Campus Maranguape)
- **Data da última atualização:** 12/12/2026

---

## 1. Registro dos testes da equipe

> **Legenda de situação:**
> - **Aprovado:** o resultado obtido corresponde ao esperado.
> - **Reprovado:** o resultado obtido é diferente do esperado.
> - **Não executado:** o teste ainda não foi realizado no navegador.

| ID | RF | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **T01** | RF01 | 12/12/2026 | Abrir o `index.html` no navegador e verificar todos os assentos exibidos no mapa. | Exibição de 56 assentos identificados individualmente de `A01` a `G08`, organizados em 7 fileiras e 2 blocos. | *[Executar e registrar]* | Não executado | Wendel / Equipe |
| **T02** | RF02 | 12/12/2026 | Clicar em um assento disponível (ex.: `A01`). | O assento recebe a classe `selecionado` e passa a constar no painel de informações. | *[Executar e registrar]* | Não executado | Adriel |
| **T03** | RF02 | 12/12/2026 | Clicar novamente no assento `A01` que já está selecionado. | O assento perde a classe `selecionado`, retorna ao estado disponível e é removido do painel. | *[Executar e registrar]* | Não executado | Adriel |
| **T04** | RF03 | 12/12/2026 | Clicar em um assento previamente ocupado (ex.: `A02`, `B05` ou `D04`). | O assento permanece com a classe `ocupado`, não é selecionado e o status exibe `"Assento ocupado"`. | *[Executar e registrar]* | Não executado | Adriel |
| **T05** | RF04 | 12/12/2026 | Selecionar três assentos disponíveis (ex.: `C01`, `C02` e `C03`) e depois desmarcar um deles. | O contador `#quantidade-assentos` atualiza para `3` e, após desmarcar, atualiza para `2`. | *[Executar e registrar]* | Não executado | Adriel |
| **T06** | RF05 | 12/12/2026 | Selecionar assentos de fileiras diferentes (ex.: `A01` e `E06`) e observar o painel de detalhes. | O painel exibe os assentos (`A01, E06`), as fileiras (`A, E`), o resumo da seleção e habilita os botões. | *[Executar e registrar]* | Não executado | Eduardo |
| **T07** | RF06 | 12/12/2026 | Com assentos selecionados, clicar no botão `CONFIRMAR RESERVA`. | Exibe `alert` de confirmação com os assentos, marca-os como `ocupado`, limpa a seleção e desabilita os botões. | *[Executar e registrar]* | Não executado | Adriel |
| **T08** | RF07 | 12/12/2026 | Selecionar dois ou mais assentos e clicar no botão `LIMPAR SELEÇÃO`. | Todos os assentos voltam ao estado disponível, o painel retorna ao estado inicial e os botões são desabilitados. | *[Executar e registrar]* | Não executado | Eduardo |
| **T09** *(Limite)* | RF02 / RF04 | 12/12/2026 | Clicar repetidamente (4 vezes seguidas) no mesmo assento disponível (`F01`). | O assento alterna de forma consistente (selecionado → disponível → selecionado → disponível) e o contador acompanha sem duplicar o assento. | *[Executar e registrar]* | Não executado | Wendel |
| **T10** *(Limite)* | RF03 / RF06 / RF07 | 12/12/2026 | Executar sequência completa: selecionar `G01` e `G02`, clicar em `LIMPAR SELEÇÃO`, selecionar `G03`, clicar em `CONFIRMAR RESERVA` e tentar clicar novamente em `G03`. | Após limpar, a seleção zera; após confirmar, `G03` torna-se `ocupado` e não pode mais ser selecionado no clique seguinte. | *[Executar e registrar]* | Não executado | Equipe |

---

## 2. Problemas e correções

> Caso algum teste acima seja **Reprovado** durante a execução, registrar o problema, a causa, a correção aplicada e o hash/identificador do commit correspondente. Se nenhum problema for encontrado, manter o registro real sem inventar erros.

| Teste | Problema | Causa | Correção | Commit |
| --- | --- | --- | --- | --- |
| — | *Nenhum problema registrado até o momento (aguardando execução dos testes).* | — | — | — |

---

## 3. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
| --- | --- | --- | --- |
| — | — | *A preencher caso haja testes reprovados e corrigidos.* | — |

---

## 4. Conclusão da equipe

- **Quais foram as principais dificuldades encontradas?**
  *[Preencher após a execução dos testes e finalização do CSS.]*

- **Quais problemas foram identificados e corrigidos?**
  *[Preencher após a execução dos testes.]*

- **Existem funcionalidades com limitações ou ainda não completamente implementadas?**
  *[Preencher após a execução dos testes — ex.: verificar estado do `style.css` e responsividade.]*

- **O que a equipe aprendeu durante a construção e validação da aplicação?**
  *[Preencher em conjunto pela equipe até a entrega final em 15/12/2026.]*
