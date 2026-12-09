# Planejamento Inicial — JavaScript

## 1. Identificação

- **Projeto:** Sistema de Seleção e Reserva de Assentos
- **Tema:** Evento acadêmico
- **Responsável:** Francisco Adriel Miranda Martins
- **Área:** Desenvolvimento JavaScript
- **Etapa:** Planejamento inicial

## 2. Objetivo

Desenvolver as funcionalidades JavaScript responsáveis pela interação do usuário com o mapa de assentos do evento acadêmico, permitindo selecionar lugares disponíveis, visualizar os assentos escolhidos e realizar uma simulação de reserva.

## 3. Funcionalidades planejadas

| Requisito | Funcionalidade            | Descrição                                                          |
| --------- | ------------------------- | ------------------------------------------------------------------ |
| RF02      | Selecionar assentos       | Permitir que o usuário selecione e desmarque assentos disponíveis. |
| RF03      | Verificar disponibilidade | Impedir que assentos ocupados sejam selecionados.                  |
| RF04      | Contador                  | Mostrar a quantidade de assentos selecionados.                     |
| RF05      | Resumo da seleção         | Exibir a identificação dos assentos escolhidos.                    |
| RF06      | Confirmar reserva         | Apresentar uma mensagem simulando a confirmação da reserva.        |
| RF07      | Limpar seleção            | Permitir que o usuário desmarque todos os assentos selecionados.   |

## 4. Recursos JavaScript previstos

Durante o desenvolvimento, serão utilizados:

- `addEventListener()` para identificar os cliques do usuário.
- `querySelector()` e `querySelectorAll()` para acessar elementos HTML.
- `classList` para modificar as classes dos assentos.
- `textContent` para atualizar informações na página.
- Condicionais (`if` e `else`) para verificar situações.
- Laços de repetição (`forEach`) para percorrer os assentos.
- `alert()` para apresentar mensagens ao usuário.

## 5. Etapas de desenvolvimento

1. Analisar a estrutura HTML do projeto.
2. Identificar as classes, os IDs e os elementos necessários para o funcionamento do JavaScript.
3. Implementar a seleção e a desmarcação dos assentos.
4. Implementar a verificação de assentos ocupados.
5. Desenvolver o contador e o resumo dos assentos selecionados.
6. Implementar a confirmação simulada da reserva.
7. Desenvolver a funcionalidade de limpar a seleção.
8. Realizar testes e corrigir possíveis erros.
9. Registrar os resultados no relatório de testes.

## 6. Testes previstos

Serão realizados testes para verificar:

- Seleção de um assento disponível.
- Desmarcação de um assento selecionado.
- Bloqueio de assentos ocupados.
- Atualização correta do contador.
- Exibição correta do resumo.
- Confirmação da reserva.
- Limpeza dos assentos selecionados.
- Tentativa de confirmar uma reserva sem selecionar assentos.

## 7. Organização dos arquivos

Os arquivos sob minha responsabilidade serão:

- `script.js`: implementação das funcionalidades JavaScript.
- `docs/planejamento-js.md`: documentação do planejamento inicial.
- `docs/relatorio-testes.md`: registro dos testes realizados e seus resultados.

## 8. Observações

O sistema será apenas uma simulação desenvolvida com HTML, CSS e JavaScript. Não haverá realização de reservas reais, pagamentos, banco de dados ou armazenamento permanente das informações.

Este planejamento poderá ser atualizado durante o desenvolvimento, conforme a integração com os demais arquivos do projeto.
