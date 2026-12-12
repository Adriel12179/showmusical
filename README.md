# Sistema Web de Seleção e Reserva de Lugares

Projeto Final da disciplina **Desenvolvimento Web I** — IFCE Campus Maranguape (2026), ministrada pelo Prof. Thomaz Maia.

## Sobre o projeto

Aplicação web interativa de simulação de seleção e reserva de assentos para um evento acadêmico realizado no auditório do IFCE Campus Maranguape.

O sistema apresenta um mapa com 56 lugares (`A01` a `G08`) organizados em frente ao palco, permitindo ao usuário visualizar assentos disponíveis e ocupados, selecionar e desmarcar lugares por meio de cliques, acompanhar o resumo da seleção, limpar a seleção e confirmar uma reserva simulada diretamente no navegador.

## Publicação (GitHub Pages)

- **Link da aplicação:** https://adriel12179.github.io/showmusical/ *(disponível após ativação do GitHub Pages na entrega final)*

## Tecnologias utilizadas

- **HTML5** — estrutura semântica da página.
- **CSS3** — estilização, identidade visual e organização do mapa com Flexbox.
- **JavaScript (puro)** — lógica de seleção, validação de assentos ocupados, contador, resumo e simulação de reserva.

> Desenvolvido sem frameworks ou bibliotecas externas, conforme os requisitos técnicos da disciplina.

## Estrutura do repositório

```text
showmusical/
├── README.md                 # Apresentação do projeto, equipe e instruções
├── index.html                # Estrutura HTML semântica da aplicação
├── style.css                 # Estilização e layout com Flexbox
├── script.js                 # Lógica de interatividade em JavaScript
├── img/                      # Imagens e recursos visuais
└── docs/
    ├── DRI.md                # Documento de Requisitos Iniciais
    ├── wireframeV1.png       # Wireframe da interface
    ├── planejamento-js.md    # Planejamento das funcionalidades JavaScript
    └── relatorio-testes.md   # Relatório de validação, testes e correções
```

## Integrantes e responsabilidades

| Integrante | GitHub | Papel e responsabilidades principais |
| --- | --- | --- |
| **Wendel Peterson Canete da Silva** | [@wndelix](https://github.com/wndelix) | **Pessoa 1 — Estrutura e documentação:** estrutura semântica do `index.html`, elaboração e atualização do `README.md` e `docs/DRI.md`, apoio na integração e publicação. |
| **Eduardo de Sousa Almeida Pontes** | [@EduSousaAPontes](https://github.com/EduSousaAPontes) | **Pessoa 2 — Interface e design:** identidade visual e `style.css`, organização do mapa com Flexbox, recursos em `img/` e criação do wireframe (`docs/wireframeV1.png`). |
| **Francisco Adriel Miranda Martins** | [@Adriel12179](https://github.com/Adriel12179) | **Pessoa 3 — Funcionalidades e planejamento JS:** desenvolvimento do `script.js`, elaboração do `docs/planejamento-js.md` e manutenção do `docs/relatorio-testes.md` com a equipe. |

## Documentação do projeto

- [Documento de Requisitos Iniciais (DRI)](docs/DRI.md)
- [Wireframe da interface](docs/wireframeV1.png)
- [Planejamento JavaScript](docs/planejamento-js.md)
- [Relatório de validação e testes](docs/relatorio-testes.md)

## Como executar localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/Adriel12179/showmusical.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd showmusical
   ```
3. Abra o arquivo `index.html` diretamente no navegador.

## Disciplina

- **Curso / Instituição:** IFCE — Campus Maranguape
- **Disciplina:** Desenvolvimento Web I (2026)
- **Professor:** Thomaz Maia
