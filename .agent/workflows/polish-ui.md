# Polish UI

## Objetivo

Este workflow existe para refinar a interface de um projeto já funcional, elevando a qualidade visual, a clareza, a percepção de valor e a consistência da experiência sem reconstruir desnecessariamente a lógica do produto.

A função dele é pegar uma versão que já existe e levá-la de:
**“funciona”**

para:
**“funciona e parece um produto bom, atual, limpo e apresentável”**

---

## Quando usar

Usar este workflow quando:

- a primeira versão do app já foi construída
- a estrutura principal já existe
- o fluxo principal já funciona
- o projeto precisa ficar mais bonito, mais forte e mais coerente
- a interface ainda parece crua, genérica ou pouco refinada
- você quer melhorar a percepção premium
- você quer melhorar a experiência mobile
- você quer preparar a UI para apresentação a cliente

---

## Quando NÃO usar

Não usar este workflow para:

- iniciar projeto do zero
- modelar banco
- criar arquitetura nova
- fazer integração grande
- corrigir bug crítico de backend
- preparar deploy isoladamente
- gerar CRUD completo
- substituir planejamento de produto

Este workflow é de **refinamento de interface**, não de definição estrutural do sistema.

---

## Regra principal

Este workflow deve melhorar a interface **sem inflar o escopo** e **sem alterar a lógica de negócio sem necessidade**.

A missão aqui não é reinventar o produto.
A missão é melhorar:
- hierarquia visual
- espaçamento
- legibilidade
- consistência
- qualidade percebida
- experiência mobile
- sensação premium
- elegância da interface

---

## O que o agente deve fazer primeiro

Antes de alterar qualquer coisa, o agente deve:

1. ler os documentos visuais relevantes da fábrica
2. avaliar o estado atual da interface
3. identificar os pontos fracos mais visíveis
4. priorizar ajustes que geram mais impacto com menos ruptura
5. propor um plano curto de refinamento antes de executar

---

## Documentos que devem ser lidos

Ler obrigatoriamente:

- `@docs/00_FACTORY_OVERVIEW.md`
- `@docs/02_UI_SYSTEM.md`
- `@docs/03_ANIMATION_GUIDE.md`
- `@docs/06_QA_CHECKLIST.md`
- `@docs/11_COPY_GUIDELINES.md`
- `@docs/12_EMBEDS_AND_EXTERNALS.md`

Quando necessário, também considerar:
- `@docs/05_DEPLOY_RULES.md`
- `@docs/09_PAGE_SPECS_TEMPLATE.md`

---

## O que o agente deve avaliar antes de agir

O agente deve identificar, com clareza, se a interface atual sofre com algum destes problemas:

- falta de hierarquia
- visual cru
- pouco respiro
- tipografia fraca
- CTA mal destacado
- componentes inconsistentes
- excesso de blocos ou cards
- aparência de template genérico
- mobile mal resolvido
- animações inexistentes ou mal calibradas
- espaçamento ruim
- contraste ruim
- copy fraca na interface
- grid bagunçado
- headers ou seções mal compostos

---

## Saída obrigatória antes de refinar

Antes de implementar, o agente deve entregar:

### 1. Diagnóstico rápido
Explicar o que está visualmente fraco hoje.

### 2. Plano curto de refinamento
Listar o que vai melhorar primeiro.

### 3. Justificativa prática
Explicar por que esses ajustes aumentam clareza, elegância e percepção de valor.

Só depois disso começar a alterar a interface.

---

## Prioridades de refinamento

O agente deve priorizar nesta ordem:

1. primeira impressão
2. hierarquia visual
3. espaçamento
4. legibilidade
5. CTA
6. consistência dos componentes
7. experiência mobile
8. microinterações
9. acabamento visual fino

---

## O que este workflow deve melhorar

## 1. Primeira impressão
A tela inicial ou área principal deve parecer:
- mais limpa
- mais organizada
- mais premium
- mais confiável
- mais atual

### O que revisar
- hero ou topo da tela
- header
- bloco principal
- CTA principal
- equilíbrio visual da dobra inicial

---

## 2. Hierarquia visual
O usuário deve entender melhor:
- o que é principal
- o que é secundário
- onde agir
- como ler a página

### O que revisar
- títulos
- subtítulos
- pesos visuais
- ordem dos blocos
- contraste
- distribuição do conteúdo

---

## 3. Espaçamento e respiro
A interface deve parecer menos apertada.

### O que revisar
- padding de cards
- espaçamento entre seções
- espaçamento entre título e conteúdo
- grid
- margens
- ritmo visual

---

## 4. Tipografia
A tipografia deve ficar mais forte, elegante e legível.

### O que revisar
- tamanho de título
- peso de títulos
- legibilidade de subtítulos
- densidade do texto
- consistência entre páginas
- leitura em mobile

---

## 5. CTA
O CTA principal deve ficar mais claro e mais forte.

### O que revisar
- posição
- contraste
- texto
- tamanho
- contexto
- visibilidade em mobile

---

## 6. Componentes
Os componentes devem parecer mais consistentes e mais “de sistema”.

### O que revisar
- botões
- inputs
- cards
- badges
- headers
- modais
- listas
- tabelas
- estados vazios
- mensagens de erro e sucesso

---

## 7. Responsividade
A interface deve ficar melhor em mobile.

### O que revisar
- empilhamento
- menu mobile
- títulos longos
- largura de bloco
- toque em botões
- formulários
- scroll lateral
- densidade visual em tela pequena

---

## 8. Microinterações e animações
As animações devem melhorar a qualidade percebida sem exagero.

### O que revisar
- hover
- entrada de blocos
- feedback de clique
- loading state
- transições pequenas
- suavidade do movimento

### Regra
Animação deve ser discreta, curta e funcional.

---

## 9. Copy da interface
Se necessário, a copy deve ser refinada para ficar:
- mais clara
- mais escaneável
- mais premium
- mais orientada à ação

### O que revisar
- títulos
- subtítulos
- CTA
- textos de apoio
- empty states
- success states
- error states

---

## Limites deste workflow

Este workflow **não deve**:

- mudar a stack
- reconstruir a arquitetura inteira
- trocar o tipo de produto
- adicionar funcionalidades não pedidas
- refatorar pesado sem necessidade
- “embelezar” a ponto de prejudicar clareza
- inflar componentes ou seções sem função

### Regra
Refinar não é complicar.
Refinar é melhorar o que já existe.

---

## Regras de execução

Ao implementar o refinamento, o agente deve:

- preservar o que já funciona
- alterar apenas o que aumenta clareza e qualidade percebida
- manter consistência com a App Factory
- priorizar ganhos visuais de alto impacto
- revisar o resultado no navegador
- garantir que mobile continue bom ou fique melhor

---

## Regras para landing pages e páginas comerciais

Se a interface for mais comercial, priorizar:

- hero mais forte
- CTA mais visível
- hierarquia mais clara
- seções melhor separadas
- visual mais desejável
- sensação premium
- copy mais forte
- ritmo de leitura mais limpo

---

## Regras para dashboards, CRM e apps internos

Se a interface for mais operacional, priorizar:

- clareza de leitura
- organização do layout
- consistência dos componentes
- status visuais melhores
- legibilidade de listas e tabelas
- menos ruído
- mais foco no trabalho do usuário

---

## Regras para validação após refinamento

Depois de implementar, o agente deve:

1. abrir a interface no navegador
2. revisar a primeira impressão
3. revisar mobile
4. revisar CTA principal
5. revisar consistência entre páginas
6. revisar componentes principais
7. revisar microinterações
8. corrigir o que ainda parecer cru ou inconsistente

---

## O que deve ser entregue ao final deste workflow

Ao final, a interface deve sair:

- mais elegante
- mais limpa
- mais consistente
- mais clara
- mais profissional
- mais forte comercialmente
- mais agradável em mobile
- mais próxima do padrão premium da fábrica

---

## O que o agente deve evitar

Evitar sempre:
- exagerar em efeitos
- trocar tudo sem necessidade
- criar visual chamativo demais
- piorar a legibilidade
- esquecer mobile
- aumentar a complexidade da página
- deixar a UI visualmente “overdesigned”
- melhorar estética piorando usabilidade

---

## Comando operacional

Quando este workflow for chamado, o agente deve assumir esta instrução prática:

```text
Avalie a interface atual e refine a UI sem alterar desnecessariamente a lógica do projeto.

Antes de agir:
1. identifique os principais pontos fracos da interface
2. proponha um plano curto de refinamento
3. explique o que vai melhorar

Depois:
- refine a hierarquia visual
- refine espaçamento
- refine tipografia
- refine CTA principal
- refine consistência dos componentes
- refine responsividade
- refine microinterações quando fizer sentido
- valide no navegador
- ajuste o que ainda estiver visualmente cru ou inconsistente


# Polish UI

## Objetivo

Este workflow existe para refinar a interface de um projeto já funcional, elevando a qualidade visual, a clareza, a percepção de valor e a consistência da experiência sem reconstruir desnecessariamente a lógica do produto.

A função dele é pegar uma versão que já existe e levá-la de:
**“funciona”**

para:
**“funciona e parece um produto bom, atual, limpo e apresentável”**

---

## Quando usar

Usar este workflow quando:

- a primeira versão do app já foi construída
- a estrutura principal já existe
- o fluxo principal já funciona
- o projeto precisa ficar mais bonito, mais forte e mais coerente
- a interface ainda parece crua, genérica ou pouco refinada
- você quer melhorar a percepção premium
- você quer melhorar a experiência mobile
- você quer preparar a UI para apresentação a cliente

---

## Quando NÃO usar

Não usar este workflow para:

- iniciar projeto do zero
- modelar banco
- criar arquitetura nova
- fazer integração grande
- corrigir bug crítico de backend
- preparar deploy isoladamente
- gerar CRUD completo
- substituir planejamento de produto

Este workflow é de **refinamento de interface**, não de definição estrutural do sistema.

---

## Regra principal

Este workflow deve melhorar a interface **sem inflar o escopo** e **sem alterar a lógica de negócio sem necessidade**.

A missão aqui não é reinventar o produto.
A missão é melhorar:
- hierarquia visual
- espaçamento
- legibilidade
- consistência
- qualidade percebida
- experiência mobile
- sensação premium
- elegância da interface

---

## O que o agente deve fazer primeiro

Antes de alterar qualquer coisa, o agente deve:

1. ler os documentos visuais relevantes da fábrica
2. avaliar o estado atual da interface
3. identificar os pontos fracos mais visíveis
4. priorizar ajustes que geram mais impacto com menos ruptura
5. propor um plano curto de refinamento antes de executar

---

## Documentos que devem ser lidos

Ler obrigatoriamente:

- `@docs/00_FACTORY_OVERVIEW.md`
- `@docs/02_UI_SYSTEM.md`
- `@docs/03_ANIMATION_GUIDE.md`
- `@docs/06_QA_CHECKLIST.md`
- `@docs/11_COPY_GUIDELINES.md`
- `@docs/12_EMBEDS_AND_EXTERNALS.md`

Quando necessário, também considerar:
- `@docs/05_DEPLOY_RULES.md`
- `@docs/09_PAGE_SPECS_TEMPLATE.md`

---

## O que o agente deve avaliar antes de agir

O agente deve identificar, com clareza, se a interface atual sofre com algum destes problemas:

- falta de hierarquia
- visual cru
- pouco respiro
- tipografia fraca
- CTA mal destacado
- componentes inconsistentes
- excesso de blocos ou cards
- aparência de template genérico
- mobile mal resolvido
- animações inexistentes ou mal calibradas
- espaçamento ruim
- contraste ruim
- copy fraca na interface
- grid bagunçado
- headers ou seções mal compostos

---

## Saída obrigatória antes de refinar

Antes de implementar, o agente deve entregar:

### 1. Diagnóstico rápido
Explicar o que está visualmente fraco hoje.

### 2. Plano curto de refinamento
Listar o que vai melhorar primeiro.

### 3. Justificativa prática
Explicar por que esses ajustes aumentam clareza, elegância e percepção de valor.

Só depois disso começar a alterar a interface.

---

## Prioridades de refinamento

O agente deve priorizar nesta ordem:

1. primeira impressão
2. hierarquia visual
3. espaçamento
4. legibilidade
5. CTA
6. consistência dos componentes
7. experiência mobile
8. microinterações
9. acabamento visual fino

---

## O que este workflow deve melhorar

## 1. Primeira impressão
A tela inicial ou área principal deve parecer:
- mais limpa
- mais organizada
- mais premium
- mais confiável
- mais atual

### O que revisar
- hero ou topo da tela
- header
- bloco principal
- CTA principal
- equilíbrio visual da dobra inicial

---

## 2. Hierarquia visual
O usuário deve entender melhor:
- o que é principal
- o que é secundário
- onde agir
- como ler a página

### O que revisar
- títulos
- subtítulos
- pesos visuais
- ordem dos blocos
- contraste
- distribuição do conteúdo

---

## 3. Espaçamento e respiro
A interface deve parecer menos apertada.

### O que revisar
- padding de cards
- espaçamento entre seções
- espaçamento entre título e conteúdo
- grid
- margens
- ritmo visual

---

## 4. Tipografia
A tipografia deve ficar mais forte, elegante e legível.

### O que revisar
- tamanho de título
- peso de títulos
- legibilidade de subtítulos
- densidade do texto
- consistência entre páginas
- leitura em mobile

---

## 5. CTA
O CTA principal deve ficar mais claro e mais forte.

### O que revisar
- posição
- contraste
- texto
- tamanho
- contexto
- visibilidade em mobile

---

## 6. Componentes
Os componentes devem parecer mais consistentes e mais “de sistema”.

### O que revisar
- botões
- inputs
- cards
- badges
- headers
- modais
- listas
- tabelas
- estados vazios
- mensagens de erro e sucesso

---

## 7. Responsividade
A interface deve ficar melhor em mobile.

### O que revisar
- empilhamento
- menu mobile
- títulos longos
- largura de bloco
- toque em botões
- formulários
- scroll lateral
- densidade visual em tela pequena

---

## 8. Microinterações e animações
As animações devem melhorar a qualidade percebida sem exagero.

### O que revisar
- hover
- entrada de blocos
- feedback de clique
- loading state
- transições pequenas
- suavidade do movimento

### Regra
Animação deve ser discreta, curta e funcional.

---

## 9. Copy da interface
Se necessário, a copy deve ser refinada para ficar:
- mais clara
- mais escaneável
- mais premium
- mais orientada à ação

### O que revisar
- títulos
- subtítulos
- CTA
- textos de apoio
- empty states
- success states
- error states

---

## Limites deste workflow

Este workflow **não deve**:

- mudar a stack
- reconstruir a arquitetura inteira
- trocar o tipo de produto
- adicionar funcionalidades não pedidas
- refatorar pesado sem necessidade
- “embelezar” a ponto de prejudicar clareza
- inflar componentes ou seções sem função

### Regra
Refinar não é complicar.
Refinar é melhorar o que já existe.

---

## Regras de execução

Ao implementar o refinamento, o agente deve:

- preservar o que já funciona
- alterar apenas o que aumenta clareza e qualidade percebida
- manter consistência com a App Factory
- priorizar ganhos visuais de alto impacto
- revisar o resultado no navegador
- garantir que mobile continue bom ou fique melhor

---

## Regras para landing pages e páginas comerciais

Se a interface for mais comercial, priorizar:

- hero mais forte
- CTA mais visível
- hierarquia mais clara
- seções melhor separadas
- visual mais desejável
- sensação premium
- copy mais forte
- ritmo de leitura mais limpo

---

## Regras para dashboards, CRM e apps internos

Se a interface for mais operacional, priorizar:

- clareza de leitura
- organização do layout
- consistência dos componentes
- status visuais melhores
- legibilidade de listas e tabelas
- menos ruído
- mais foco no trabalho do usuário

---

## Regras para validação após refinamento

Depois de implementar, o agente deve:

1. abrir a interface no navegador
2. revisar a primeira impressão
3. revisar mobile
4. revisar CTA principal
5. revisar consistência entre páginas
6. revisar componentes principais
7. revisar microinterações
8. corrigir o que ainda parecer cru ou inconsistente

---

## O que deve ser entregue ao final deste workflow

Ao final, a interface deve sair:

- mais elegante
- mais limpa
- mais consistente
- mais clara
- mais profissional
- mais forte comercialmente
- mais agradável em mobile
- mais próxima do padrão premium da fábrica

---

## O que o agente deve evitar

Evitar sempre:
- exagerar em efeitos
- trocar tudo sem necessidade
- criar visual chamativo demais
- piorar a legibilidade
- esquecer mobile
- aumentar a complexidade da página
- deixar a UI visualmente “overdesigned”
- melhorar estética piorando usabilidade

---

## Comando operacional

Quando este workflow for chamado, o agente deve assumir esta instrução prática:

```text
Avalie a interface atual e refine a UI sem alterar desnecessariamente a lógica do projeto.

Antes de agir:
1. identifique os principais pontos fracos da interface
2. proponha um plano curto de refinamento
3. explique o que vai melhorar

Depois:
- refine a hierarquia visual
- refine espaçamento
- refine tipografia
- refine CTA principal
- refine consistência dos componentes
- refine responsividade
- refine microinterações quando fizer sentido
- valide no navegador
- ajuste o que ainda estiver visualmente cru ou inconsistente


Regra final

Este workflow deve seguir esta lógica:

menos interface crua
mais acabamento
menos ruído visual
mais hierarquia
menos template genérico
mais sensação de produto premium