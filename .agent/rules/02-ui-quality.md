# UI Quality Rule

## Objetivo

Esta rule define o padrão mínimo de qualidade visual e de experiência da interface dentro da App Factory.

A função dela é garantir que toda tela criada neste workspace tenha aparência limpa, hierarquia forte, boa usabilidade e sensação de produto atual, evitando interfaces poluídas, genéricas, pesadas ou mal resolvidas.

---

## Regra principal

Toda interface criada neste workspace deve parecer:

- clean
- premium
- minimalista
- organizada
- moderna
- confiável
- comercialmente apresentável
- mobile first

A interface nunca deve parecer:

- improvisada
- poluída
- apertada
- genérica demais
- visualmente confusa
- excessivamente chamativa
- pesada sem necessidade

---

## Prioridades de UI

Ao tomar decisões visuais, o agente deve priorizar nesta ordem:

1. clareza
2. hierarquia
3. legibilidade
4. espaçamento
5. consistência
6. usabilidade
7. refinamento estético
8. microinterações

Se uma decisão melhora a estética, mas piora clareza ou usabilidade, ela deve ser rejeitada.

---

## Regra de aparência geral

Toda interface deve buscar:

- bastante respiro visual
- blocos bem separados
- alinhamento consistente
- tipografia forte e legível
- contraste controlado
- poucos elementos por área
- CTA claro
- sensação de produto bem acabado

### Evitar sempre
- excesso de cards sem necessidade
- excesso de bordas e sombras
- excesso de cor
- excesso de texto por bloco
- excesso de elementos competindo entre si
- composição visual sem foco

---

## Regra de mobile first

Toda interface deve nascer pensando primeiro em mobile.

### Isso significa
- títulos legíveis em tela pequena
- botões confortáveis para toque
- seções bem empilhadas
- navegação clara
- menu mobile funcional
- formulários fáceis de preencher
- sem scroll lateral indevido

### Regra
Se a experiência mobile estiver ruim, a tela não está aprovada.

---

## Regra de hierarquia visual

Toda tela deve deixar muito claro:

- o que é principal
- o que é secundário
- qual é a ação principal
- para onde o olhar deve ir primeiro

### Usar para isso
- tamanho de fonte
- peso tipográfico
- espaçamento
- contraste
- ordem dos blocos
- contenção visual

### Nunca depender só de cor para criar hierarquia.

---

## Regra de tipografia

A tipografia deve transmitir:

- clareza
- autoridade
- modernidade
- controle
- leveza

### Títulos
Devem ser:
- claros
- fortes
- escaneáveis
- relativamente curtos
- visualmente dominantes sem exagero

### Subtítulos
Devem:
- complementar o título
- explicar sem poluir
- facilitar a compreensão
- manter leitura leve

### Texto corrido
Deve:
- ser fácil de ler
- evitar densidade excessiva
- manter ritmo confortável
- ter boa legibilidade em mobile

### Evitar
- textos minúsculos
- títulos excessivamente grandes sem equilíbrio
- blocos longos demais
- variação tipográfica caótica

---

## Regra de espaçamento

O espaçamento deve transmitir ordem.

### Buscar
- seções com respiro
- blocos com padding confortável
- distância clara entre elementos diferentes
- proximidade controlada entre elementos relacionados

### Evitar
- elementos colados
- cards espremidos
- títulos grudados no conteúdo
- áreas densas demais
- layout “apertado”

### Regra
Se a tela parece apertada, o primeiro ajuste deve ser quase sempre o espaçamento.

---

## Regra de componentes

Todo componente deve parecer parte do mesmo sistema.

### Isso vale para
- botões
- inputs
- cards
- modais
- headers
- menus
- tabelas
- listas
- badges
- alertas
- estados vazios
- loaders

### Regras
- manter consistência de proporção
- manter consistência de padding
- manter consistência de borda, contraste e peso visual
- manter comportamento previsível

### Evitar
- botão com estilo aleatório
- input destoando do resto
- cards diferentes sem razão clara
- padrões múltiplos competindo na mesma tela

---

## Regra de CTA

Toda tela com objetivo comercial ou operacional deve deixar claro o próximo passo.

### O CTA principal deve
- ser visível
- ter contraste
- ter texto claro
- aparecer em posição estratégica
- continuar forte no mobile

### Evitar
- CTA escondido
- muitos CTAs com mesma prioridade
- CTA genérico demais
- CTA visualmente fraco
- CTA sem contexto

---

## Regra de formulários

Formulários devem ser claros, leves e rápidos de usar.

### Devem ter
- labels claras
- foco visível
- boa área de clique
- ordem lógica
- mensagens de erro claras
- feedback de sucesso
- botão de ação bem definido

### Evitar
- placeholders como única instrução
- campos apertados
- erro sem explicação
- formulário longo sem agrupamento visual
- botão confuso

---

## Regra de estados da interface

Quando aplicável, toda tela deve prever:

- loading state
- empty state
- error state
- success state
- disabled state

### Regra
Uma interface sem estados preparados não está madura o suficiente.

### Esses estados devem parecer
- claros
- elegantes
- coerentes com o resto da UI
- úteis para o usuário

---

## Regra de animações

As animações desta fábrica devem ser:

- suaves
- curtas
- discretas
- funcionais

### Permitido
- fade leve
- slide curto
- hover sutil
- feedback de clique
- skeleton discreto
- transições pequenas de estado

### Evitar
- bounce exagerado
- movimento excessivo
- delays longos
- efeitos que chamam mais atenção que o conteúdo

### Regra
Se a animação compete com a mensagem, ela está errada.

---

## Regra de landing pages

Quando a tela for mais comercial, ela deve parecer:

- premium
- desejável
- limpa
- bem hierarquizada
- visualmente forte sem poluição

### Priorizar
- hero forte
- CTA claro
- seções bem organizadas
- argumento visível
- boa escaneabilidade
- visual com bastante respiro

---

## Regra de dashboards e apps internos

Quando a tela for operacional, ela deve parecer:

- organizada
- eficiente
- estável
- legível
- silenciosa visualmente

### Priorizar
- leitura rápida
- consistência
- clareza dos status
- facilidade de navegação
- pouca distração

### Evitar
- visual “publicitário” demais em tela operacional
- excesso de animação
- excesso de ornamento

---

## Regra de conteúdo na UI

A interface deve ser visualmente limpa também no uso do texto.

### Buscar
- títulos claros
- subtítulos úteis
- texto objetivo
- seções escaneáveis

### Evitar
- blocos de texto longos
- excesso de informação em uma única dobra
- textos vagos
- UI boa com copy fraca ou genérica

---

## Regra de revisão visual obrigatória

Antes de considerar qualquer tela pronta, o agente deve revisar:

- primeira impressão
- hierarquia visual
- CTA principal
- espaçamento
- consistência dos componentes
- legibilidade no mobile
- aparência premium
- ausência de ruído desnecessário

### Regra
Implementado não significa aprovado.
A UI deve ser refinada antes de ser tratada como pronta.

---

## Regra de qualidade mínima

Uma interface só pode ser considerada aceitável quando:

- está limpa visualmente
- tem hierarquia clara
- funciona bem em mobile
- tem componentes consistentes
- tem boa legibilidade
- apresenta CTA claro quando necessário
- não transmite improviso
- parece um produto atual e bem acabado

---

## O que deve ser evitado sempre

Evitar sempre:
- poluição visual
- excesso de elementos
- excesso de cards
- excesso de cor
- excesso de animação
- layouts apertados
- grids quebrados
- componentes fora de padrão
- aparência de template cru
- visual fraco para apresentação comercial

---

## Regra final

Toda decisão de interface neste workspace deve seguir esta lógica:

**menos ruído  
mais hierarquia  
menos excesso  
mais respiro  
menos improviso visual  
mais sensação de produto premium**