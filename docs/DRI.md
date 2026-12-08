# Documento de Requisitos Iniciais (DRI)

## 1. Identificação

- **Nome da aplicação:** Sistema Web de Seleção e Reserva de Lugares — Evento Acadêmico (IFCE Campus Maranguape)
- **Contexto escolhido:** Evento acadêmico / apresentação em auditório com palco
- **Data de criação:** 08/12/2026
- **Data da última atualização:** 08/12/2026

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| --- | --- | --- |
| Wendel Peterson Canete da Silva | `@wndelix` | Pessoa 1 — Estrutura HTML (`index.html`), documentação (`README.md`, `docs/DRI.md`) e apoio na integração/publicação |
| Eduardo de Sousa Almeida Pontes | `@EduSousaAPontes` | Pessoa 2 — Interface e design (`style.css`, `img/`, `docs/wireframeV1.png`) |
| Francisco Adriel Miranda Martins | `@Adriel12179` | Pessoa 3 — Funcionalidades JavaScript (`script.js`), planejamento JS (`docs/planejamento-js.md`) e relatório de testes (`docs/relatorio-testes.md`) |

> **Observação:** Os papéis definem a responsabilidade principal de cada integrante, mas a definição de requisitos, revisão de código, testes e publicação são atividades compartilhadas por toda a equipe.

---

## 2. Descrição da aplicação

A aplicação consiste em um sistema web interativo desenvolvido com HTML5, CSS3 e JavaScript puros para simular a seleção e a reserva de lugares em um evento acadêmico realizado no auditório do IFCE Campus Maranguape. Seu público-alvo são estudantes, servidores e visitantes interessados em escolher previamente seus assentos no espaço do evento.

Por meio do navegador, o usuário pode visualizar o mapa de lugares posicionados em frente ao palco, identificar quais assentos estão disponíveis, selecionados ou ocupados, clicar para marcar ou desmarcar assentos livres, acompanhar o resumo e a quantidade de lugares escolhidos, limpar a seleção atual ou confirmar uma reserva simulada. Por se tratar de uma simulação client-side, não há persistência em banco de dados, autenticação ou processamento de pagamentos.

---

## 3. Requisitos funcionais

| ID | Descrição | Tipo | Responsável principal |
| --- | --- | --- | --- |
| **RF01** | Apresentar um mapa de lugares identificados individualmente. | Obrigatório | Pessoa 1 + Pessoa 2 |
| **RF02** | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. | Obrigatório | Pessoa 3 |
| **RF03** | Impedir a seleção de lugares previamente ocupados. | Obrigatório | Pessoa 3 |
| **RF04** | Mostrar a quantidade de assentos selecionados em tempo real. | Adicional (JS) | Pessoa 3 |
| **RF05** | Mostrar um resumo com os detalhes dos assentos escolhidos (identificação, fileira e status). | Adicional (JS) | Pessoa 3 |
| **RF06** | Permitir confirmar uma reserva simulada, marcando os assentos escolhidos como ocupados e exibindo confirmação ao usuário. | Adicional (JS) | Pessoa 3 |
| **RF07** | Permitir limpar todos os assentos selecionados de uma só vez, retornando-os ao estado disponível. | Adicional (JS) | Pessoa 3 |

---

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
| --- | --- | --- |
| **RT01** | HTML5 | Utilizar tags semânticas (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`, entre outras) para estruturar e organizar a página. |
| **RT02** | CSS3 | Utilizar Flexbox na construção e organização do mapa de lugares e do layout responsivo. |
| **RT03** | JavaScript | Implementar toda a lógica de funcionamento, validação de estados e interatividade da aplicação. |

### Restrições técnicas adicionais
- Utilizar exclusivamente **HTML5, CSS3 e JavaScript puros**, sem frameworks ou bibliotecas externas (como Bootstrap, Tailwind CSS, React ou similares).
- Manter separação clara entre estrutura (`index.html`), apresentação (`style.css`) e comportamento (`script.js`).
- Adotar boas práticas de indentação, organização de pastas (`img/`, `docs/`) e nomes significativos para classes, IDs, variáveis e funções.

---

## 5. Decisões iniciais da equipe

| Questão | Decisão |
| --- | --- |
| **Quantos lugares haverá no mapa?** | 56 lugares no total, distribuídos em 7 fileiras (A a G) com 8 assentos cada. |
| **Como serão identificados?** | Pela letra da fileira seguida do número do assento com dois dígitos, de `A01` até `G08`. |
| **Como serão organizados?** | Abaixo da representação do palco, divididos em dois blocos laterais separados por um corredor central: primeiro grupo (`01` a `04`) e segundo grupo (`05` a `08`), alinhados com Flexbox. |
| **Como o usuário identificará os estados dos lugares?** | Por meio de diferenciação visual por cores (disponível, selecionado e ocupado), cursor apropriado para assentos indisponíveis e atualização dinâmica do painel de informações do assento. |
| **Quais informações serão apresentadas na página?** | Barra de navegação institucional (IFCE Campus Maranguape), título da página, indicação do palco, mapa interativo de assentos, painel com detalhes da seleção (assento selecionado, fileira, status, quantidade e resumo), botões de confirmar reserva e limpar seleção, e rodapé com os créditos da equipe. |

---

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| --- | --- | --- |
| 08/12/2026 | Criação da versão inicial do DRI (`docs/DRI.md`) com identificação, descrição, requisitos funcionais (RF01–RF07), requisitos técnicos (RT01–RT03) e decisões iniciais alinhadas à estrutura do `index.html`. | Formalizar o planejamento e os requisitos do projeto conforme o enunciado da disciplina. |
