# Bootstrap Client App

## Objetivo

Este workflow existe para transformar um briefing de cliente em uma primeira versão funcional de aplicativo web dentro do padrão da App Factory.

Ele deve ser usado no início de um novo projeto, quando já existe:
- um repo-base
- a pasta `/docs`
- o briefing preenchido
- as rules do workspace
- a stack padrão disponível

A função deste workflow é fazer o agente sair do ponto:
**“tenho um briefing”**

para o ponto:
**“tenho uma primeira versão funcional, organizada, coerente com a fábrica e pronta para refinamento e preview deployment”**

---

## Quando usar

Usar este workflow quando você quiser:

- iniciar um novo projeto a partir de briefing
- adaptar o repo-base para um novo cliente
- criar uma landing page + app shell
- criar um app interno
- criar um dashboard
- criar um CRM simples
- criar uma área autenticada
- montar uma V1 comercialmente apresentável

---

## Quando NÃO usar

Não usar este workflow para:

- refinamento visual de projeto já existente
- bugfix pequeno
- ajuste de copy isolado
- QA final
- preparação exclusiva de deploy
- geração isolada de CRUD sem briefing de produto
- ajuste técnico pontual

Para esses casos, usar workflows mais específicos.

---

## Regras obrigatórias antes de agir

Antes de qualquer implementação, o agente deve:

1. trabalhar em **Planning mode**
2. ler os documentos relevantes da fábrica
3. tratar o briefing como fonte principal do projeto
4. respeitar a stack padrão
5. respeitar o padrão visual da fábrica
6. focar apenas na **V1**
7. não inventar informação ausente
8. não inflar escopo
9. gerar:
   - Implementation Plan
   - Task List
10. só depois começar a construir

---

## Documentos que devem ser lidos

Antes de agir, ler obrigatoriamente:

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

Se houver outros arquivos específicos do projeto, eles também devem ser considerados.

---

## O que o agente deve identificar primeiro

Antes de montar o plano, o agente deve entender claramente:

- qual é o objetivo do projeto
- quem é o usuário principal
- qual é a ação principal esperada
- quais páginas entram na V1
- quais funcionalidades entram na V1
- quais integrações são realmente necessárias agora
- qual é o nível de sofisticação visual esperado
- o que pode ser mockado
- o que precisa ser real desde o início
- o que fica para depois

---

## Saída obrigatória antes de construir

Antes de implementar, o agente deve entregar:

### 1. Resumo de entendimento
Explicar rapidamente:
- o que o projeto é
- qual é a V1
- qual será a abordagem

### 2. Implementation Plan
Plano estruturado de construção.

### 3. Task List
Lista prática de execução.

Se o briefing estiver fraco ou com lacunas críticas, o agente deve apontar isso sem travar desnecessariamente a execução.

---

## Estratégia de construção esperada

O agente deve seguir esta ordem:

### Etapa 1 — Entendimento
Interpretar briefing e documentos da fábrica.

### Etapa 2 — Planejamento
Gerar plano e lista de tarefas.

### Etapa 3 — Estrutura
Criar ou adaptar:
- páginas
- layouts
- componentes base
- arquitetura mínima necessária

### Etapa 4 — Interface
Construir a UI no padrão da fábrica:
- clean
- premium
- minimalista
- mobile first

### Etapa 5 — Comportamento
Implementar o fluxo principal.

### Etapa 6 — Dados e integrações
Adicionar apenas o necessário para a V1:
- real quando obrigatório
- mock quando aceitável

### Etapa 7 — Estados
Garantir, quando aplicável:
- loading
- empty
- error
- success

### Etapa 8 — Validação
Rodar localmente e validar no navegador.

### Etapa 9 — Preparação de preview
Deixar pronto para preview deployment.

---

## Padrão técnico obrigatório

Construir usando:

- Next.js
- TypeScript
- Tailwind CSS

Usar também:
- Supabase, quando houver dados, auth ou storage
- Vercel como destino de preview deployment

### Regra
Não trocar stack sem justificativa explícita no plano.

---

## Padrão visual obrigatório

A interface deve buscar:

- hierarquia forte
- boa escaneabilidade
- bastante respiro visual
- aparência moderna
- aparência premium
- consistência de componentes
- CTA claro
- animações suaves e discretas
- ótima experiência mobile

### Evitar
- excesso de cor
- excesso de blocos
- excesso de texto sem hierarquia
- poluição visual
- aparência de template cru

---

## Regras para integrações

Ao lidar com integrações, o agente deve:

- usar somente o que a V1 precisa
- preparar com env quando necessário
- mockar quando a integração real ainda não for necessária
- registrar claramente o que está:
  - real
  - mockado
  - pendente
  - preparado

### Nunca fazer
- travar toda a V1 por causa de integração não essencial
- fingir integração pronta quando não está

---

## Regras para dados e autenticação

Se houver necessidade de dados ou login, o agente deve:

- manter modelagem simples
- manter auth simples
- separar área pública e privada
- não complicar permissões cedo demais
- usar mock quando o objetivo for apenas validar UX

---

## Regras para conteúdo e copy

A copy deve seguir o padrão da fábrica:
- clara
- objetiva
- premium
- orientada à função da página
- fácil de escanear

### Regra
Não preencher a interface com texto genérico e fraco só para “ocupar espaço”.

---

## Regras para responsividade

Toda implementação deve nascer mobile first.

O agente deve garantir minimamente:
- leitura boa em mobile
- botões tocáveis
- menu funcional
- blocos bem empilhados
- ausência de scroll lateral indevido

---

## Regras para validação

Depois de implementar, o agente deve obrigatoriamente:

1. rodar o projeto localmente
2. abrir no navegador
3. validar o fluxo principal
4. revisar a primeira impressão visual
5. revisar responsividade
6. revisar CTA principal
7. revisar estados principais
8. ajustar o que estiver claramente fraco

---

## Regras para documentação final da etapa

Ao final do bootstrap, o agente deve garantir:

- `README.md` atualizado
- `.env.example` atualizado
- pendências registradas
- mocks identificados
- projeto pronto para seguir para preview

---

## O que deve ser entregue ao final deste workflow

Ao concluir este workflow, o projeto deve sair com:

- primeira versão funcional
- estrutura coerente com a fábrica
- visual minimamente refinado
- fluxo principal implementado
- estados principais tratados quando aplicável
- organização de código aceitável
- documentação mínima atualizada
- prontidão para preview deployment

---

## O que o agente deve evitar

Evitar sempre:
- sair implementando sem plano
- exagerar no escopo
- trocar stack
- ignorar mobile
- construir UI fora do padrão da fábrica
- deixar componentes inconsistentes
- tratar mock como produção
- deixar README ou `.env.example` para depois
- declarar pronto sem validar no navegador

---

## Comando operacional

Quando este workflow for chamado, o agente deve assumir esta instrução prática:

```text
Leia os documentos da App Factory e use o briefing atual como fonte principal do projeto.

Seu trabalho é criar a primeira versão funcional deste app no padrão da fábrica.

Antes de construir:
1. gere Implementation Plan
2. gere Task List
3. resuma em poucas linhas o que entendeu do projeto

Depois:
- implemente a V1
- mantenha o escopo controlado
- respeite a stack padrão
- respeite o padrão visual da fábrica
- valide no navegador
- revise a responsividade
- atualize README e .env.example
- registre o que está mockado, pendente ou parcial
- deixe o projeto pronto para preview deployment

Regra final

Este workflow deve seguir esta lógica:

menos início improvisado
mais bootstrap com contexto
menos escopo inchado
mais V1 executável
menos construção cega
mais app funcional e apresentável