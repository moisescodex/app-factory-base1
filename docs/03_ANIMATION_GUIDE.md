# Animation Guide

## Objetivo deste documento

Este documento define o padrão oficial de animações e microinterações da App Factory.

A função dele é garantir que toda interface criada tenha movimento com propósito, transmitindo qualidade percebida, fluidez e sofisticação, sem cair em exagero, lentidão ou distração.

As animações desta fábrica devem servir ao produto.
Elas não existem para aparecer mais do que a interface.

---

## Princípio central das animações

Toda animação deve melhorar pelo menos um destes pontos:

- clareza
- percepção de resposta
- sensação de qualidade
- continuidade visual
- entendimento da interface
- feedback de ação

Se a animação não melhora nada disso, ela provavelmente não deve existir.

---

## Sensação desejada

As animações desta fábrica devem transmitir:

- leveza
- refinamento
- modernidade
- controle
- suavidade
- confiança

O movimento deve parecer natural, discreto e bem calibrado.

A interface não deve parecer:
- barulhenta
- teatral
- infantil
- excessivamente chamativa
- lenta
- decorativa demais

---

## Regra principal

**As animações devem ser sentidas mais do que percebidas.**

Ou seja:
o usuário deve sentir que a interface é boa, fluida e elegante, sem ficar consciente de que “tem animação demais”.

---

## Prioridades das animações

Toda animação deve respeitar esta ordem de prioridade:

1. feedback
2. clareza
3. fluidez
4. sofisticação
5. personalidade visual

Se uma animação adiciona personalidade mas prejudica velocidade ou clareza, ela deve ser removida ou simplificada.

---

## Filosofia de uso

As animações desta fábrica seguem quatro princípios:

### 1. Curtas
A transição deve acontecer rápido o suficiente para não travar o fluxo.

### 2. Suaves
Nada deve parecer brusco sem motivo.

### 3. Funcionais
Toda animação deve servir a uma função clara.

### 4. Moderadas
Poucas animações bem aplicadas geram mais valor do que muitas animações competindo entre si.

---

## Onde usar animação

As animações são bem-vindas principalmente em:

- entrada de elementos
- hover de componentes interativos
- mudança de estado
- abertura e fechamento de menus
- feedback de clique
- carregamento
- troca de conteúdo
- validação visual de ações
- transição entre etapas
- feedback de formulários

---

## Onde evitar animação

Evitar animação em:

- textos longos em massa
- múltiplos elementos se movendo ao mesmo tempo sem necessidade
- tabelas densas, salvo pequenos feedbacks
- interfaces muito operacionais onde o movimento atrapalha velocidade
- qualquer parte onde o usuário precise agir rápido
- elementos críticos em excesso, como modais, alertas e erros, se isso prejudicar legibilidade

---

## Tipos oficiais de animação

## 1. Fade in

### Uso
Para entrada de blocos, textos, seções, cards e componentes.

### Objetivo
Dar sensação de suavidade e acabamento.

### Regra
Deve ser leve e curta.
Não deve parecer elemento “flutuando dramaticamente”.

### Indicado para
- seções de landing page
- cards
- headers
- blocos de conteúdo
- modais simples

---

## 2. Slide in suave

### Uso
Para entrada de componentes vindos de cima, baixo ou lateral, com deslocamento curto.

### Objetivo
Ajudar a interface a parecer viva e organizada, sem exagero.

### Regra
O deslocamento deve ser pequeno.
O movimento deve parecer uma acomodação natural, não uma performance.

### Indicado para
- menu mobile
- drawers
- modais
- blocos em sequência
- mudança de etapa em formulários

---

## 3. Hover sutil

### Uso
Para botões, cards clicáveis, links, itens interativos e CTAs.

### Objetivo
Sinalizar interatividade e melhorar a sensação de resposta.

### Regra
Hover deve ser discreto.
Pode envolver:
- pequena mudança de cor
- pequena mudança de opacidade
- sombra suave
- leve elevação
- leve escala, se for muito sutil

### Nunca fazer
- zoom exagerado
- movimento brusco
- efeito chamativo demais
- atraso perceptível

---

## 4. Feedback de clique / press

### Uso
Para botões e elementos clicáveis.

### Objetivo
Fazer o usuário sentir que a ação foi registrada.

### Regra
O feedback deve ser curto e claro.
Pode ser:
- leve compressão visual
- mudança instantânea de estado
- mudança sutil de brilho ou opacidade

---

## 5. Skeleton loading

### Uso
Para listas, cards, painéis e conteúdos que demoram a carregar.

### Objetivo
Substituir sensação de tela “quebrada” por uma percepção de que o conteúdo está sendo preparado.

### Regra
Skeleton deve ser:
- limpo
- discreto
- coerente com o layout final
- sem animações chamativas

### Evitar
- skeleton excessivamente detalhado
- brilho exagerado
- excesso de placeholders sem necessidade

---

## 6. Fade entre estados

### Uso
Para troca entre:
- loading
- sucesso
- erro
- conteúdo carregado
- empty state

### Objetivo
Tornar a mudança de estado mais elegante e menos brusca.

### Regra
Transição simples, curta e clara.

---

## 7. Expand / collapse suave

### Uso
Para accordions, FAQs, menus expansíveis e áreas de detalhe.

### Objetivo
Ajudar o usuário a entender a mudança de estrutura.

### Regra
Abrir e fechar de forma rápida, sem parecer “mola” ou “salto”.

---

## 8. Transição de página ou rota

### Uso
Quando fizer sentido em apps com navegação mais suave ou experiência premium.

### Objetivo
Dar sensação de continuidade.

### Regra
Transições de rota devem ser discretas.
Nunca devem atrasar a navegação de forma perceptível.

---

## Intensidade permitida

Toda animação deve ficar dentro desta faixa de intensidade:

### Permitido
- discreto
- leve
- elegante
- quase invisível
- funcional

### Não permitido
- forte
- teatral
- elástico
- exagerado
- chamativo
- “instagramável” sem necessidade
- decorativo demais

---

## Velocidade e duração

## Regra geral
As animações devem ser rápidas o suficiente para não quebrar o ritmo.

### Preferência
- curta para hover e clique
- curta a média para entrada de elementos
- curta para mudança de estado
- moderada apenas em transições estruturais mais importantes

### Nunca fazer
- animações lentas só para parecer “sofisticado”
- delays longos
- espera artificial
- múltiplas animações em cascata demoradas

---

## Easing e sensação do movimento

O easing deve transmitir naturalidade.

### Buscar
- entrada suave
- desaceleração confortável
- sensação polida
- término limpo

### Evitar
- bounce exagerado
- elástico
- overshoot teatral
- movimentos que parecem brincadeira

---

## Animação em landing pages

Landing pages podem usar animação para melhorar:

- percepção de sofisticação
- ritmo entre seções
- foco no CTA
- sensação premium

### Regras
- usar entrada suave em blocos estratégicos
- usar microinteração em CTA
- usar feedback visual elegante
- evitar transformar a landing em show de efeitos

### Nunca fazer
- muitos elementos animando ao mesmo tempo
- seções entrando de forma agressiva
- efeitos distrativos acima da dobra

---

## Animação em dashboards e apps internos

Nestes casos, a animação deve ser ainda mais contida.

### Prioridade
- resposta
- clareza
- produtividade
- leitura rápida

### Usar em
- hover
- loading
- feedback de ação
- menus e drawers
- alternância de estados

### Evitar
- entradas exuberantes
- transições que atrasem o trabalho
- efeitos desnecessários em tabelas e painéis densos

---

## Animação em formulários

Formulários podem usar animação para:

- foco visual
- feedback de erro
- validação de sucesso
- transição entre etapas
- carregamento

### Regras
- foco deve ser claro
- erro deve ser visível sem ser agressivo
- sucesso deve ser perceptível
- transição entre etapas deve ser suave
- o usuário nunca deve perder contexto

---

## Animação em modais, drawers e overlays

### Regras
- abertura clara e rápida
- fechamento intuitivo
- fundo com separação visual suave
- sem entrada dramática
- sem múltiplos movimentos complexos

### Objetivo
O usuário deve sentir que a camada nova entrou de forma natural e previsível.

---

## Animação em botões e CTAs

### Permitido
- leve mudança de opacidade
- leve mudança de cor
- leve elevação
- leve escala, se bem controlada
- foco claro
- feedback de pressionado

### Evitar
- pulsação constante
- brilho exagerado
- CTA “saltando”
- efeitos que pareçam propaganda barata

O CTA deve parecer premium, não desesperado.

---

## Animação em listas e cards

### Permitido
- fade in curto
- stagger extremamente leve em pequenos grupos
- hover limpo
- feedback de clique

### Evitar
- stagger longo demais
- cards voando
- múltiplos delays
- efeitos de empilhamento exagerados

---

## Uso de stagger

Stagger pode ser usado com muito cuidado.

### Quando usar
- grids pequenos
- listas curtas
- blocos de landing page
- cards de benefício ou feature

### Regra
O stagger deve ser leve e rápido.
Se o usuário percebe claramente a espera entre elementos, passou do ponto.

---

## Responsividade das animações

As animações também devem ser pensadas para mobile.

### Em mobile
- movimento mais contido
- transições mais rápidas
- cuidado com excesso de elementos animados
- foco na fluidez e resposta

### Regra
No mobile, animação nunca pode atrapalhar toque, leitura ou scroll.

---

## Performance

Animação bonita que trava a interface é erro.

### Regras
- priorizar animações leves
- evitar efeitos pesados sem necessidade
- evitar empilhar múltiplas animações em telas complexas
- respeitar desempenho em dispositivos médios
- não comprometer carregamento nem interação

### A prioridade é
experiência fluida antes de efeito bonito.

---

## Acessibilidade e conforto

As animações devem respeitar conforto do usuário.

### Regras
- evitar movimento excessivo
- evitar animações repetitivas irritantes
- evitar efeitos que causem distração
- considerar redução de movimento quando aplicável

Se a animação puder incomodar, ela deve ser reduzida ou removida.

---

## Critérios mínimos de qualidade

Uma animação só é considerada aprovada quando:

- melhora a percepção da interface
- não atrasa o uso
- não distrai
- parece elegante
- é coerente com o tipo de tela
- funciona bem em mobile
- não prejudica performance
- não compete com o conteúdo

---

## O que deve ser evitado sempre

Evitar sempre:
- bounce exagerado
- entradas longas
- delays desnecessários
- efeitos que parecem “template”
- movimentos grandes demais
- excesso de stagger
- CTA piscando ou chamando atenção demais
- múltiplos elementos animando juntos sem motivo
- usar animação como maquiagem para layout ruim

---

## Regra de decisão

Se houver dúvida entre:

- mais movimento ou mais clareza
- mais efeito ou mais velocidade
- mais presença ou mais elegância

escolher sempre:
- mais clareza
- mais velocidade
- mais elegância

---

## Função deste documento dentro da fábrica

Este documento existe para garantir que o agente saiba:

- quando animar
- como animar
- o quanto animar
- onde parar
- como manter a sensação premium e funcional

Sem este documento, o agente pode exagerar ou deixar a interface seca demais.
Com este documento, ele entende o equilíbrio correto entre fluidez e sobriedade.

---

## Regra final

As animações desta fábrica devem seguir esta lógica:

**movimento com função  
feedback com leveza  
transição com elegância  
efeito sem exagero**