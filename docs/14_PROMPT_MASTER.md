# Prompt Master

## Objetivo deste documento

Este documento define o prompt mestre oficial da App Factory.

A função dele é servir como comando principal para transformar um briefing em um aplicativo web funcional, visualmente forte, tecnicamente organizado e pronto para preview deployment.

Este prompt existe para evitar:
- pedidos vagos
- execução sem contexto
- improviso de stack
- desvio do padrão visual
- apps incoerentes com a fábrica
- retrabalho por falta de direção

O objetivo não é criar um prompt “bonito”.
O objetivo é criar um prompt operacional, forte e repetível.

---

## Regra principal

**Todo novo projeto deve partir de contexto + briefing + plano + execução.**

Este prompt foi construído para forçar o agente a:

1. ler os documentos certos
2. entender o padrão da fábrica
3. interpretar o briefing
4. gerar plano antes de mudanças estruturais
5. construir com consistência
6. validar
7. deixar pronto para preview

Sem isso, o agente tende a construir rápido, mas sem controle.

---

## Quando usar este prompt

Usar este prompt quando você quiser:

- criar a primeira versão de um app
- adaptar um repo-base para um novo cliente
- transformar briefing em interface funcional
- iniciar uma V1
- montar landing page + app shell
- criar dashboard, CRM, portal ou app interno
- gerar uma base pronta para preview deployment

---

## Quando NÃO usar este prompt sozinho

Não usar este prompt isoladamente quando você precisar apenas de:

- refinamento visual de uma tela já pronta
- ajuste pequeno de copy
- bugfix pontual
- configuração de env
- checagem de QA final
- ajuste pequeno de componente

Nesses casos, usar workflows mais específicos.

---

## Pré-requisitos para usar este prompt

Antes de usar este prompt, o ideal é que já existam:

- repo-base da fábrica
- pasta `/docs`
- workspace rules
- workflows
- stack padrão pronta
- template de briefing preenchido
- `.env.example`
- README base

Se algo disso ainda não existir, o prompt pode ser usado para ajudar a montar, mas ele funciona melhor quando a estrutura da fábrica já está minimamente pronta.

---

## Arquivos que este prompt considera obrigatórios

Antes de agir, o agente deve ler estes arquivos:

- `@docs/00_FACTORY_OVERVIEW.md`
- `@docs/01_STACK_STANDARD.md`
- `@docs/02_UI_SYSTEM.md`
- `@docs/03_ANIMATION_GUIDE.md`
- `@docs/04_APP_ARCHITECTURE.md`
- `@docs/05_DEPLOY_RULES.md`
- `@docs/06_QA_CHECKLIST.md`
- `@docs/07_CLIENT_BRIEF_TEMPLATE.md`
- `@docs/09_PAGE_SPECS_TEMPLATE.md`
- `@docs/10_INTEGRATIONS_CATALOG.md`
- `@docs/11_COPY_GUIDELINES.md`
- `@docs/12_EMBEDS_AND_EXTERNALS.md`

Se existir material complementar do projeto, ele também pode ser incluído.

---

## Comportamento obrigatório do agente

Ao receber este prompt, o agente deve obrigatoriamente:

1. trabalhar em **Planning mode**
2. ler os documentos citados
3. interpretar o briefing como fonte principal
4. gerar primeiro:
   - Implementation Plan
   - Task List
5. só depois iniciar a implementação
6. respeitar a stack padrão da fábrica
7. respeitar o padrão visual da fábrica
8. construir com foco na V1, sem inflar escopo
9. validar no navegador
10. deixar o projeto pronto para preview deployment

---

## O que o agente deve priorizar

Ao executar este prompt, o agente deve priorizar, nesta ordem:

1. clareza do projeto
2. aderência ao briefing
3. aderência à fábrica
4. qualidade visual
5. estrutura técnica limpa
6. responsividade
7. prontidão para preview
8. refinamento extra

---

## O que o agente não pode fazer

O agente não pode:

- trocar a stack padrão sem justificar
- ignorar os documentos da fábrica
- pular o planning mode em mudanças estruturais
- inventar informações ausentes do briefing
- inflar escopo com funcionalidades não pedidas
- deixar a interface sem estados principais
- deixar o projeto sem `.env.example`
- deixar o projeto sem README
- declarar pronto sem validar no navegador
- tratar uma versão claramente parcial como final

---

## Padrão técnico obrigatório

O agente deve construir usando:

- Next.js
- TypeScript
- Tailwind CSS
- Supabase, quando houver necessidade de dados ou auth
- Vercel como destino de preview deployment

A troca dessa base só é permitida com justificativa explícita no plano.

---

## Padrão visual obrigatório

Toda interface construída com este prompt deve buscar:

- visual clean
- estética premium
- minimalismo
- boa hierarquia
- muito respiro visual
- mobile first
- animações suaves e discretas
- componentes reutilizáveis
- aparência comercialmente apresentável

Evitar:
- visual poluído
- excesso de cor
- blocos apertados
- animação exagerada
- cara de template genérico
- excesso de componentes sem função

---

## Estrutura de saída esperada

Ao final da execução, o agente deve entregar:

1. plano de implementação
2. task list
3. primeira versão funcional do app
4. interface consistente com a fábrica
5. responsividade mínima validada
6. README atualizado
7. `.env.example` atualizado
8. projeto pronto para preview deployment
9. validação no navegador
10. screenshots ou walkthrough, quando aplicável

---

## Prompt mestre oficial

Copiar e colar exatamente este bloco quando for iniciar um novo projeto:

```text
Use Planning mode.

Leia estes arquivos antes de agir:
@docs/00_FACTORY_OVERVIEW.md
@docs/01_STACK_STANDARD.md
@docs/02_UI_SYSTEM.md
@docs/03_ANIMATION_GUIDE.md
@docs/04_APP_ARCHITECTURE.md
@docs/05_DEPLOY_RULES.md
@docs/06_QA_CHECKLIST.md
@docs/07_CLIENT_BRIEF_TEMPLATE.md
@docs/09_PAGE_SPECS_TEMPLATE.md
@docs/10_INTEGRATIONS_CATALOG.md
@docs/11_COPY_GUIDELINES.md
@docs/12_EMBEDS_AND_EXTERNALS.md

Objetivo:
Criar ou adaptar um aplicativo web a partir do briefing anexado, seguindo o padrão técnico, visual e operacional desta App Factory.

Regras obrigatórias:
- usar Next.js + TypeScript + Tailwind
- usar Supabase quando houver dados, auth ou storage
- preparar o projeto para preview deployment
- manter arquitetura limpa e previsível
- seguir padrão visual clean, premium, minimalista e mobile first
- usar animações suaves e discretas
- criar componentes reutilizáveis quando fizer sentido
- garantir loading, empty, error e success states quando aplicável
- não inflar escopo além da V1
- não inventar informações ausentes no briefing
- atualizar README e .env.example

Antes de codar:
1. gere Implementation Plan
2. gere Task List
3. explique rapidamente a estratégia de construção

Depois de implementar:
- rode o projeto localmente
- valide no navegador os fluxos principais
- revise responsividade
- revise CTA e hierarquia visual
- prepare o projeto para preview deployment
- registre pendências com honestidade

Briefing do projeto:
[cole aqui o briefing]Versão do prompt para usar com briefing em arquivo

Se o briefing já estiver salvo dentro de @docs/07_CLIENT_BRIEF_TEMPLATE.md, usar este bloco:

Use Planning mode.

Leia estes arquivos antes de agir:
@docs/00_FACTORY_OVERVIEW.md
@docs/01_STACK_STANDARD.md
@docs/02_UI_SYSTEM.md
@docs/03_ANIMATION_GUIDE.md
@docs/04_APP_ARCHITECTURE.md
@docs/05_DEPLOY_RULES.md
@docs/06_QA_CHECKLIST.md
@docs/07_CLIENT_BRIEF_TEMPLATE.md
@docs/09_PAGE_SPECS_TEMPLATE.md
@docs/10_INTEGRATIONS_CATALOG.md
@docs/11_COPY_GUIDELINES.md
@docs/12_EMBEDS_AND_EXTERNALS.md

Objetivo:
Criar a primeira versão deste aplicativo usando como fonte principal o briefing em @docs/07_CLIENT_BRIEF_TEMPLATE.md.

Regras obrigatórias:
- seguir a stack padrão da fábrica
- seguir o padrão visual da fábrica
- construir somente o necessário para a V1
- garantir boa aparência mobile
- preparar para preview deployment
- atualizar README e .env.example

Antes de codar:
1. gere Implementation Plan
2. gere Task List
3. explique rapidamente a abordagem

Depois:
- implemente
- valide no navegador
- refine os fluxos principais
- deixe pronto para preview deployment
- registre pendências
Versão do prompt para página mais comercial

Quando o foco for uma página comercial, institucional ou de apresentação visual forte, usar esta adaptação:

Use Planning mode.

Leia os documentos da App Factory relevantes, principalmente:
@docs/00_FACTORY_OVERVIEW.md
@docs/01_STACK_STANDARD.md
@docs/02_UI_SYSTEM.md
@docs/03_ANIMATION_GUIDE.md
@docs/05_DEPLOY_RULES.md
@docs/06_QA_CHECKLIST.md
@docs/07_CLIENT_BRIEF_TEMPLATE.md
@docs/11_COPY_GUIDELINES.md
@docs/12_EMBEDS_AND_EXTERNALS.md

Objetivo:
Criar uma página comercial premium, clean, minimalista, visualmente forte e pronta para preview deployment, com base no briefing abaixo.

Prioridades:
- primeira impressão visual forte
- hierarquia muito clara
- CTA principal destacado
- mobile first
- animações suaves
- boa escaneabilidade
- visual com bastante respiro
- componentes limpos e comerciais

Antes de implementar:
1. gere Implementation Plan
2. gere Task List

Depois:
- construa a página
- refine a hero
- refine CTA e seções
- valide no navegador
- deixe pronta para preview deployment

Briefing:
[cole aqui]
Versão do prompt para app interno, CRM ou dashboard

Quando o foco for painel, CRM, portal ou sistema operacional, usar esta adaptação:

Use Planning mode.

Leia os documentos da App Factory relevantes, principalmente:
@docs/00_FACTORY_OVERVIEW.md
@docs/01_STACK_STANDARD.md
@docs/02_UI_SYSTEM.md
@docs/04_APP_ARCHITECTURE.md
@docs/05_DEPLOY_RULES.md
@docs/06_QA_CHECKLIST.md
@docs/07_CLIENT_BRIEF_TEMPLATE.md
@docs/08_DATA_MODEL_TEMPLATE.md
@docs/10_INTEGRATIONS_CATALOG.md
@docs/11_COPY_GUIDELINES.md

Objetivo:
Criar um aplicativo interno/CRM/dashboard funcional, limpo, organizado, mobile first e pronto para preview deployment, com base no briefing abaixo.

Prioridades:
- clareza operacional
- arquitetura simples
- boa leitura de dados
- navegação previsível
- estados de loading, empty e error
- UI consistente
- possibilidade de evolução futura sem caos

Antes de implementar:
1. gere Implementation Plan
2. gere Task List

Depois:
- construa a V1
- valide no navegador
- revise fluxo principal
- deixe pronto para preview deployment
- registre pendências e mocks com honestidade

Briefing:
[cole aqui]
Versão do prompt para refinamento pós-primeira versão

Quando já existe uma primeira versão e você quer melhorar sem reconstruir tudo:

Objetivo:
Refinar a versão atual deste projeto sem alterar desnecessariamente sua lógica de negócio.

Leia os documentos relevantes da App Factory e avalie a interface atual.

Quero melhorar:
- hierarquia visual
- espaçamento
- consistência dos componentes
- qualidade percebida
- responsividade
- CTA principal
- estados da interface
- aparência premium e clean

Regras:
- não mudar a stack
- não inflar escopo
- não reestruturar sem necessidade
- manter o que já funciona
- melhorar apenas o que aumenta clareza, elegância e utilidade

Antes de agir:
1. explique o que está fraco hoje
2. proponha um plano de refinamento
3. depois implemente
4. valide no navegador ao final
Como preencher o briefing dentro do prompt

Quando o briefing vier em texto livre, ele deve ser colado de forma organizada, idealmente já adaptado do template oficial.

A ordem mínima recomendada é:

nome do projeto
objetivo
público
páginas
funcionalidades
integrações
estilo visual
CTA principal
observações

Quanto melhor o briefing, melhor a primeira saída.

Como interpretar resultado parcial

Se o agente, ao usar o prompt, identificar ausência crítica de contexto, ele deve:

apontar o que falta
seguir com a melhor V1 possível
não inventar o que não existe
deixar pendências registradas

A ausência de informação não deve virar licença para improviso irresponsável.

Critérios de sucesso do prompt

Este prompt é considerado bem executado quando resulta em:

app coerente com o briefing
aderência ao padrão da fábrica
aparência premium e limpa
boa estrutura técnica
preview deployment viável
documentação mínima atualizada
pendências registradas com honestidade
Erros comuns ao usar este prompt

Evitar:

colar briefing incompleto demais
não usar Planning mode
não anexar os docs da fábrica
pedir “faz bonito” sem contexto
tentar resolver V1 e V2 de uma vez
não revisar o plano antes de executar
não validar o resultado no navegador
esquecer de pedir preparo para preview deployment
Função deste documento dentro da fábrica

Este documento existe para concentrar o comando mais importante da operação.

Ele responde:

como iniciar um novo projeto
como instruir o agente corretamente
como forçar o padrão da fábrica
como transformar briefing em execução
como reduzir improviso

Sem este documento, cada novo projeto começa de um jeito.
Com este documento, a fábrica ganha repetição e previsibilidade.

Regra final

Todo uso deste prompt deve seguir esta lógica:

menos pedido solto
mais comando estruturado
menos improviso do agente
mais contexto da fábrica
menos execução cega
mais construção com plano