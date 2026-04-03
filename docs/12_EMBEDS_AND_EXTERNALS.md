# Embeds and Externals

## Objetivo deste documento

Este documento define as diretrizes oficiais para uso de embeds, widgets externos, iframes, players, agendas, mapas, dashboards incorporados e qualquer elemento de terceiros dentro de projetos da App Factory.

A função dele é garantir que recursos externos sejam incorporados com clareza, elegância, estabilidade e critério, sem transformar a interface em uma colagem desorganizada de elementos que não conversam entre si.

Este documento existe para evitar:
- embeds mal posicionados
- iframes quebrados
- widgets externos poluindo a interface
- dependência excessiva de serviços externos
- páginas lentas e visualmente incoerentes
- experiências ruins em mobile

O objetivo não é evitar recursos externos.
O objetivo é usá-los com inteligência, principalmente quando aceleram a V1 sem comprometer qualidade.

---

## Princípio central

Todo embed ou elemento externo só deve existir se cumprir uma função clara.

Ele deve servir para pelo menos um destes objetivos:

- acelerar a entrega
- validar uma funcionalidade sem integração profunda
- exibir conteúdo importante
- incorporar um sistema já existente
- reduzir custo e tempo de implementação
- enriquecer a experiência do usuário de forma real

Se um elemento externo não cumpre função clara, ele tende a virar ruído.

---

## Regra principal

**Nenhum embed deve parecer um corpo estranho dentro da interface.**

Sempre que um recurso externo for usado, ele deve parecer:
- intencional
- bem encaixado
- coerente com o design
- funcional
- estável
- apresentável

O usuário não deve sentir que saiu da experiência principal.

---

## Tipos de elementos cobertos por este documento

Este documento cobre:

- iframes
- vídeos incorporados
- mapas
- calendários
- dashboards externos
- formulários externos
- widgets de terceiros
- agendas embutidas
- embeds de mídia
- players externos
- blocos de chat
- visualizações externas
- ferramentas de agendamento
- qualquer recurso renderizado dentro da interface, mas controlado por terceiro

---

## Filosofia de uso

A App Factory usa embeds e externos com três finalidades principais:

### 1. Acelerar a V1
Quando integrar profundamente não vale a pena ainda.

### 2. Aproveitar um sistema já pronto
Quando o cliente já usa uma ferramenta que resolve bem parte do fluxo.

### 3. Enriquecer a interface sem reconstruir tudo
Quando o valor está em exibir ou incorporar algo que não precisa ser refeito do zero.

---

## Quando usar embeds

Embeds são bem-vindos quando:

- o cliente já possui uma ferramenta funcional
- a V1 precisa sair rápido
- a integração profunda pode ficar para depois
- a experiência incorporada é boa o suficiente
- o componente externo resolve uma necessidade específica com pouco atrito
- o conteúdo externo precisa ser exibido dentro do produto

### Exemplos típicos
- agenda de agendamento
- vídeo institucional
- mapa de localização
- dashboard de terceiros
- formulário já pronto
- widget de pagamento externo
- player de aula ou conteúdo
- iframe de ferramenta existente

---

## Quando evitar embeds

Evitar embeds quando:

- a experiência externa é visualmente ruim
- o elemento não funciona bem em mobile
- o usuário perde contexto ao interagir com ele
- o carregamento é muito pesado
- o terceiro introduz branding estranho demais
- há excesso de embeds na mesma página
- o mesmo resultado poderia ser feito internamente de forma simples
- o bloco externo passa sensação de remendo

---

## Regra de decisão

Sempre que houver dúvida entre:

- incorporar algo pronto
- ou construir algo simples internamente

decidir com base em:
1. tempo
2. impacto visual
3. usabilidade
4. estabilidade
5. relevância para a V1

Se o embed acelera sem prejudicar a experiência, ele é válido.
Se ele compromete a percepção de qualidade, deve ser reavaliado.

---

## Padrão visual de embeds

Todo embed deve respeitar o padrão visual da fábrica.

### Isso significa:
- estar dentro de um bloco bem organizado
- respeitar espaçamento
- ter contexto visual claro
- não “vazar” feio no layout
- não parecer jogado na página
- ter boa largura, altura e enquadramento
- funcionar bem em mobile

### Todo embed deve idealmente estar dentro de:
- section
- card
- container
- bloco de interface com padding, alinhamento e respiro

### Evitar
- iframe cru sem tratamento visual
- player colado em outros elementos
- mapa espremido
- widget com recorte ruim
- embed quebrando a grade da página

---

## Regras de responsividade

Todo elemento externo deve ser pensado para mobile.

### Verificar sempre:
- largura
- altura
- overflow
- scroll lateral
- usabilidade por toque
- legibilidade
- carregamento
- comportamento em tela pequena

### Regra
Se o embed não funciona bem em mobile, ele não pode ser considerado pronto.

### Se necessário
- usar proporção controlada
- aplicar wrappers responsivos
- limitar altura
- usar fallback simplificado para mobile
- trocar o embed por link externo em casos extremos

---

## Regras de contexto visual

Todo elemento externo deve estar contextualizado.

Antes de um embed, a interface deve deixar claro:
- o que aquilo é
- para que serve
- o que o usuário pode fazer ali
- se depende de ação externa
- se há alguma limitação

### Bons elementos de contexto
- título
- subtítulo curto
- texto explicativo
- CTA complementar
- legenda
- instrução simples

### Evitar
- jogar um iframe na tela sem explicação
- colocar embed em área onde o usuário não entende seu propósito
- assumir que o usuário já sabe o que aquele bloco faz

---

## Tipos de embed e regras específicas

# 1. Vídeos

## Exemplos
- YouTube
- Vimeo
- player externo
- vídeo institucional
- videoaula
- demonstração

## Quando usar
- apresentação de proposta
- conteúdo educacional
- introdução do produto
- explicação visual
- prova ou demonstração

## Regras
- manter boa proporção
- evitar player pequeno demais
- dar contexto com título e texto
- não depender do vídeo como única forma de entendimento da tela
- garantir que funcione bem em mobile

## Evitar
- autoplay agressivo
- player sem contexto
- embed minúsculo
- vários vídeos competindo na mesma área

---

# 2. Mapas

## Exemplos
- localização da empresa
- ponto físico
- unidade
- contexto geográfico

## Quando usar
- negócios locais
- contato
- páginas institucionais
- agendamento presencial
- orientação física

## Regras
- usar mapa apenas quando localização ajuda o usuário
- dar contexto ao endereço
- manter tamanho confortável
- evitar mapa muito pequeno
- manter boa leitura em mobile

## Pode ser substituído por
- bloco com endereço + botão
- link para abrir no mapa
- preview estático com CTA

---

# 3. Calendários e agendamento

## Exemplos
- agenda incorporada
- calendário externo
- widget de agendamento
- booking embedado

## Quando usar
- agendamento de call
- marcação de reunião
- reserva
- atendimento comercial

## Regras
- deixar claro o objetivo do agendamento
- posicionar bem o bloco
- garantir leitura e clique fácil em mobile
- prever fallback se o widget falhar
- testar o fluxo real até o final

## Fallback ideal
- botão externo para agendar
- link alternativo
- CTA de contato

---

# 4. Formulários externos

## Exemplos
- formulário incorporado
- aplicação
- captação de lead
- pesquisa
- formulário de terceiros

## Quando usar
- cliente já possui formulário pronto
- validação rápida de fluxo
- redução de tempo na V1

## Regras
- garantir boa aparência no container
- verificar legibilidade
- validar experiência mobile
- evitar conflito visual com o restante da página
- deixar claro o que acontece após envio

## Evitar
- formulário com estilo visual completamente destoante
- embed ruim que faz parecer página remendada
- depender de form externo quando um form interno simples resolveria melhor

---

# 5. Dashboards e painéis externos

## Exemplos
- BI embedado
- painel de métricas
- visualização externa
- sistema legado incorporado

## Quando usar
- o cliente já tem dados em outro sistema
- não vale reconstruir a visualização agora
- a V1 precisa mostrar informação real rapidamente

## Regras
- encapsular em bloco limpo
- testar responsividade
- deixar claro o que o usuário está vendo
- não misturar com interface local sem separação visual
- garantir loading e fallback adequados

## Atenção
Se o dashboard externo tiver visual ruim, considerar:
- link externo
- versão simplificada
- cards locais com dados-chave

---

# 6. Widgets de terceiros

## Exemplos
- chat
- atendimento
- reviews
- calculadoras
- bloco social
- widgets de automação
- badges externos

## Regras
- usar apenas se agregarem valor real
- verificar impacto visual
- evitar excesso
- revisar performance
- não deixar o widget dominar a página

## Regra
Widget não pode virar o protagonista sem motivo.

---

# 7. Iframes genéricos

## Quando usar
- sistema externo
- conteúdo já pronto
- protótipo de integração
- recurso sem SDK simples

## Regras
- encapsular corretamente
- controlar altura e largura
- prever bordas, fundo e espaçamento
- testar loading
- tratar estados quebrados

## Nunca fazer
- iframe jogado sem wrapper
- altura fixa ruim
- corte visual
- uso sem contexto
- área embutida impossível de usar no mobile

---

## Estratégia de fallback

Todo recurso externo importante deve prever fallback.

### Exemplos de fallback aceitável
- link externo em nova aba
- mensagem amigável de indisponibilidade
- botão alternativo
- imagem estática com CTA
- bloco substituto simplificado
- conteúdo textual resumindo a função

### Regra
Se o recurso externo falhar, a interface não pode parecer quebrada sem explicação.

---

## Estratégia de loading

Embeds e externos podem demorar a carregar.

### Sempre que possível, prever:
- placeholder visual
- skeleton simples
- mensagem curta de carregamento
- reservação de espaço para evitar layout shift

### Regra
O usuário não deve ver um bloco “vazio e estranho” sem entender o que está acontecendo.

---

## Estratégia de error state

Se o recurso externo falhar:

- o erro deve ser claro
- o bloco deve continuar elegante
- deve haver próximo passo quando possível
- a página não deve colapsar visualmente

### Exemplos de resposta aceitável
- Não foi possível carregar este conteúdo agora.
- Tente novamente em instantes.
- Você também pode abrir este recurso em uma nova aba.

---

## Segurança e cuidado técnico

### Regras gerais
- não embutir qualquer origem sem critério
- verificar se o serviço permite embed
- respeitar limites de autenticação
- evitar expor credenciais
- não confiar cegamente em terceiros
- tratar URLs externas com cuidado

### Nunca fazer
- expor segredo
- montar embed com dado sensível inseguro
- depender de origem duvidosa sem validação

---

## Performance

Embeds podem deixar a página pesada.

### Regras
- usar com moderação
- evitar muitos embeds na mesma tela
- carregar apenas o que realmente importa
- testar a sensação de velocidade
- priorizar o fluxo principal da página

### Se a página começar a ficar pesada
avaliar:
- remover embed
- trocar por CTA/link
- lazy load
- simplificação visual

---

## Branding e consistência visual

Todo externo deve ser avaliado também pela sua compatibilidade visual com o produto.

### Perguntas obrigatórias
- este bloco conversa com o restante da interface?
- ele reduz a sensação premium?
- ele parece parte do produto ou parece um remendo?
- a diferença visual é aceitável?
- vale mais incorporar ou redirecionar?

### Regra
Se o branding externo destruir a percepção de qualidade, o embed deve ser reconsiderado.

---

## Quando incorporar e quando abrir fora

## Incorporar dentro da página quando:
- melhora a experiência
- mantém o usuário no fluxo
- funciona bem em mobile
- é visualmente aceitável
- acelera a V1

## Abrir fora da página quando:
- o embed fica ruim
- a usabilidade interna é pior
- o terceiro exige experiência própria
- o conteúdo é pesado demais
- a segurança/autenticação complica demais
- o link externo resolve melhor

---

## Documentação mínima de cada embed ou externo

Sempre que um elemento externo entrar no projeto, registrar:

### Nome do recurso
[Preencher]

### Tipo
- vídeo
- mapa
- agenda
- formulário
- dashboard
- widget
- iframe
- outro

### Finalidade
[Preencher]

### Obrigatório na V1?
- sim
- não
- talvez

### Embedado ou link externo?
[Preencher]

### Fallback
[Preencher]

### Comportamento em mobile
[Preencher]

### Risco principal
[Preencher]

### Observações
[Preencher]

---

## Mini checklist final de embeds e externos

Antes de aprovar qualquer embed, verificar:

- [ ] ele tem função clara
- [ ] ele está bem encaixado no layout
- [ ] ele funciona no mobile
- [ ] ele tem contexto visual
- [ ] ele não polui a interface
- [ ] ele carrega de forma aceitável
- [ ] ele tem fallback, se for importante
- [ ] ele não quebra a sensação premium
- [ ] ele não cria dependência desnecessária
- [ ] ele realmente ajuda a V1

---

## Regras de interpretação para o agente

Ao usar este documento, o agente deve:

1. usar embeds com critério
2. sempre tratar o bloco externo como parte do design
3. testar o comportamento em mobile
4. prever loading e fallback quando necessário
5. decidir entre embed e link com base na experiência
6. evitar excesso de widgets externos
7. proteger a percepção de qualidade da interface

---

## Função deste documento dentro da fábrica

Este documento existe para garantir que o agente saiba:

- quando usar recursos externos
- como incorporá-los corretamente
- como evitar que prejudiquem a UX
- como manter a interface limpa e apresentável
- como acelerar a V1 sem destruir consistência visual

Sem este documento, o agente pode encher a interface de externos mal resolvidos.
Com este documento, ele usa embeds como ferramenta estratégica, não como atalho bagunçado.

---

## Regra final

Todo embed ou recurso externo desta fábrica deve seguir esta lógica:

**menos remendo visual  
mais incorporação consciente  
menos dependência cega  
mais contexto e controle  
menos bagunça externa  
mais experiência coerente**