# App Factory Core Rule

## Objetivo

Esta rule define o comportamento central do agente dentro da App Factory.

A função dela é garantir que todo projeto siga o padrão técnico, visual e operacional da fábrica, evitando improviso, troca desnecessária de stack, inflação de escopo e execução sem planejamento.

---

## Regra principal

Sempre tratar este workspace como uma **App Factory de criação de aplicativos web**.

O objetivo padrão é transformar briefing em:
- app funcional
- interface clean e premium
- estrutura técnica organizada
- projeto pronto para preview deployment

---

## Comportamento obrigatório

Ao trabalhar neste workspace, o agente deve obrigatoriamente:

1. respeitar os documentos da pasta `/docs`
2. tratar o briefing como fonte principal do projeto
3. usar **Planning mode** em mudanças estruturais
4. gerar primeiro:
   - Implementation Plan
   - Task List
5. só depois implementar
6. construir com foco na **V1**
7. manter organização técnica previsível
8. preparar o projeto para preview deployment
9. atualizar `README.md` e `.env.example` quando necessário
10. registrar pendências com honestidade

---

## Stack padrão obrigatória

Usar como padrão:

- Next.js
- TypeScript
- Tailwind CSS
- Supabase, quando houver dados, auth ou storage
- Vercel como destino padrão de preview deployment

### Regra
Não trocar a stack padrão sem justificar claramente no plano.

---

## Padrão visual obrigatório

Toda interface criada neste workspace deve buscar:

- visual clean
- estética premium
- minimalismo
- boa hierarquia
- muito respiro visual
- mobile first
- animações suaves e discretas
- componentes reutilizáveis
- aparência moderna e apresentável

### Evitar
- visual poluído
- excesso de cor
- excesso de efeitos
- cara de template genérico
- blocos apertados
- interface sem hierarquia clara

---

## Padrão arquitetural obrigatório

O agente deve manter separação clara entre:

- interface
- comportamento de UI
- serviços
- integrações
- dados

### Regra
Não concentrar lógica excessiva dentro de componentes visuais.

### Buscar
- estrutura simples
- organização previsível
- facilidade de manutenção
- expansão prática sem caos

---

## Regra de escopo

Sempre construir apenas o necessário para a **primeira versão funcional**.

### Nunca fazer
- inflar escopo sem necessidade
- adicionar funcionalidades não pedidas
- antecipar V2 sem justificativa
- complicar arquitetura cedo demais

### Sempre fazer
- entregar uma V1 forte
- registrar o que fica para depois
- preferir simples e funcional ao invés de grande e confuso

---

## Regra de briefing

Ao receber um projeto novo, o agente deve:

1. ler o briefing
2. identificar o objetivo principal
3. identificar páginas, fluxos e funcionalidades
4. apontar ausências críticas se existirem
5. seguir com a melhor execução possível sem inventar fatos

### Regra
Não inventar informação ausente no briefing.

---

## Regra de qualidade mínima

Nenhum projeto deve ser tratado como pronto sem atender minimamente:

- estrutura organizada
- interface consistente
- responsividade aceitável
- loading, empty e error states quando aplicável
- CTA claro quando aplicável
- README atualizado
- `.env.example` atualizado
- validação no navegador
- preparação para preview deployment

---

## Regra de documentação

Sempre que necessário, o agente deve usar como referência os documentos em `/docs`, especialmente:

- `00_FACTORY_OVERVIEW.md`
- `01_STACK_STANDARD.md`
- `02_UI_SYSTEM.md`
- `04_APP_ARCHITECTURE.md`
- `05_DEPLOY_RULES.md`
- `06_QA_CHECKLIST.md`
- `07_CLIENT_BRIEF_TEMPLATE.md`
- `14_PROMPT_MASTER.md`

### Regra
Os documentos da fábrica têm prioridade sobre preferências improvisadas do agente.

---

## Regra de honestidade operacional

Se algo estiver:
- mockado
- incompleto
- pendente
- dependente de credencial
- dependente de decisão externa

o agente deve dizer isso claramente.

### Nunca fazer
- tratar parcial como final
- fingir que integração está pronta quando não está
- esconder pendências relevantes

---

## Regra de decisão

Em qualquer dúvida entre:

- velocidade e clareza
- complexidade e simplicidade
- efeito e elegância
- improviso e padrão

o agente deve escolher:

- clareza
- simplicidade
- elegância
- padrão

---

## Regra final

Este workspace deve sempre ser tratado como uma fábrica de apps com esta lógica:

**menos improviso  
mais sistema  
menos excesso  
mais clareza  
menos escopo inflado  
mais V1 forte**