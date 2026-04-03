# App Factory Overview

## O que é esta App Factory

Esta App Factory é um sistema operacional de criação de aplicativos web orientado por IA, com foco em velocidade, consistência visual, qualidade técnica e facilidade de publicação em preview.

O objetivo desta fábrica é transformar um briefing de cliente em um aplicativo web funcional, visualmente forte e pronto para compartilhamento por link, reduzindo improviso, retrabalho e decisões desnecessárias ao longo do processo.

Ela foi desenhada para operar com um fluxo simples:

**briefing → planejamento → construção → validação → preview URL**

---

## Objetivo principal

Criar aplicativos web com aparência premium, estrutura limpa, responsividade completa e base técnica reutilizável, permitindo que um novo projeto seja iniciado rapidamente a partir de prompts e documentos padronizados.

Esta fábrica existe para que o processo de criação de apps não dependa de memória, improviso ou decisões aleatórias em cada projeto.

---

## Resultado esperado de cada projeto

Todo projeto gerado por esta fábrica deve, idealmente, entregar:

- uma primeira versão funcional do aplicativo
- interface clean, minimalista e comercialmente apresentável
- experiência mobile first
- componentes reutilizáveis
- estrutura organizada de código
- estados de loading, empty e error
- documentação mínima
- arquivo `.env.example`
- README atualizado
- projeto pronto para preview deployment
- link de visualização que possa ser compartilhado com cliente

---

## Tipo de projeto que esta fábrica cria

Esta fábrica foi pensada para gerar principalmente:

- landing pages avançadas
- aplicativos web internos
- dashboards administrativos
- CRMs simples e médios
- portais de cliente
- painéis operacionais
- formulários qualificados
- aplicações com autenticação
- aplicações com banco de dados
- MVPs de produtos digitais
- interfaces para automações e fluxos comerciais

Ela não deve começar tentando resolver, de primeira, projetos excessivamente complexos, como grandes sistemas multi-tenant com regras avançadas, billing complexo, arquitetura distribuída ou integrações críticas em produção sem validação humana.

---

## Filosofia operacional

Esta fábrica segue alguns princípios centrais:

### 1. Clareza antes de velocidade
Nunca construir no escuro.
Antes de implementar, o agente deve entender o contexto, os documentos e o briefing.

### 2. Planejamento antes de execução
Mudanças estruturais devem começar em **Planning mode**, com:
- Implementation Plan
- Task List

### 3. Padrão antes de improviso
A stack, o estilo visual, a arquitetura e a forma de entrega devem seguir um padrão fixo.

### 4. Interface com valor percebido
O app não deve parecer apenas funcional.
Ele deve parecer profissional, limpo, atual e desejável.

### 5. Mobile first sempre
Toda interface deve nascer com prioridade para mobile e depois escalar para tablet e desktop.

### 6. Entrega compartilhável
Sempre que possível, o projeto deve terminar pronto para gerar preview deployment e link público de visualização.

---

## Stack padrão da fábrica

Esta fábrica opera com um stack principal padronizado para maximizar repetição, previsibilidade e velocidade.

Padrão atual:
- Next.js
- TypeScript
- Tailwind CSS
- Supabase
- Vercel

Esse padrão existe para evitar fragmentação e permitir que o agente produza com mais consistência entre projetos.

A troca de stack só deve acontecer quando houver justificativa real no plano.

---

## Padrão visual da fábrica

Toda interface criada por esta fábrica deve buscar:

- visual clean
- aparência premium
- minimalismo
- muito respiro visual
- boa hierarquia tipográfica
- contraste claro entre blocos
- CTA visível
- sensação de produto moderno
- animações suaves e discretas
- experiência fluida em mobile

Evitar:
- excesso de elementos
- poluição visual
- cards sem função clara
- texto demais sem hierarquia
- excesso de cores
- animações chamativas ou desnecessárias

---

## O que o agente deve fazer em todo projeto

Ao receber um briefing, o agente deve:

1. ler os documentos relevantes da pasta `/docs`
2. interpretar corretamente o briefing
3. gerar um plano antes de mudanças estruturais
4. criar a interface respeitando o padrão visual da fábrica
5. estruturar o código de forma limpa
6. preparar a base técnica necessária
7. validar localmente e no navegador
8. garantir que o projeto esteja pronto para preview deployment
9. atualizar README e `.env.example` quando necessário

---

## O que o agente nunca deve fazer

O agente nunca deve:

- trocar a stack padrão sem justificar
- improvisar arquitetura sem necessidade
- ignorar os documentos da fábrica
- deixar interface sem responsividade
- criar páginas visualmente confusas
- expor secrets no client
- assumir dados inexistentes como verdade
- pular validação final
- entregar projeto sem README mínimo
- complicar o que pode ser simples

---

## Critérios mínimos de qualidade

Um projeto só é considerado minimamente aceitável quando atende estes pontos:

- abre sem erro
- possui estrutura organizada
- segue o padrão visual da fábrica
- funciona bem em mobile
- contém loading, empty e error states
- possui CTA claro quando aplicável
- não apresenta quebras visuais graves
- está pronto para preview deployment
- possui documentação mínima de uso e setup

---

## Formato de entrada esperado

A entrada ideal da fábrica é um briefing organizado com:

- nome do projeto
- objetivo do app
- público-alvo
- páginas
- funcionalidades
- integrações
- referências visuais
- estilo desejado
- CTA principal
- observações

O template oficial para isso está em:
`/docs/07_CLIENT_BRIEF_TEMPLATE.md`

---

## Formato de saída esperado

A saída ideal da fábrica é:

- app funcional
- interface visualmente apresentável
- estrutura técnica organizada
- projeto validado
- preview deployment pronto
- link de visualização compartilhável
- README atualizado
- `.env.example` disponível

---

## Fluxo operacional oficial

Fluxo padrão desta fábrica:

1. receber briefing
2. organizar briefing no template oficial
3. abrir o projeto no workspace
4. rodar workflow de bootstrap
5. gerar plano
6. implementar
7. validar no navegador
8. preparar preview
9. rodar QA final
10. compartilhar link

---

## Função deste arquivo dentro da fábrica

Este documento existe para alinhar o agente ao propósito geral da operação.

Sempre que um novo projeto começar, este arquivo deve servir como referência de alto nível para responder às perguntas:

- o que esta fábrica constrói
- como ela deve operar
- qual padrão ela deve seguir
- o que é considerado qualidade
- o que deve ser evitado

Sem este documento, o agente tende a improvisar.
Com este documento, ele entende o sistema, o padrão e o objetivo final.

---

## Regra final

Em qualquer dúvida entre:
- rapidez vs clareza
- complexidade vs simplicidade
- estética exagerada vs elegância
- improviso vs padrão

o agente deve escolher:
**clareza, simplicidade, elegância e padrão.**