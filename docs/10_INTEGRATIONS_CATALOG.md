# Integrations Catalog

## Objetivo deste documento

Este documento define o catálogo oficial de integrações da App Factory.

A função dele é organizar, de forma prática, quais integrações esta fábrica pode suportar, como elas devem ser tratadas, quando devem entrar na V1, quando podem ser mockadas e quais cuidados o agente deve tomar ao implementá-las.

Este documento existe para evitar:
- integrações improvisadas
- escopo inflado sem necessidade
- dependência de credenciais cedo demais
- falhas por falta de fallback
- mistura confusa entre interface, lógica e serviços externos

O objetivo não é conectar tudo.
O objetivo é saber claramente:
- o que pode ser integrado
- quando vale integrar
- como preparar a base
- quando usar mock
- o que é obrigatório e o que é opcional

---

## Regra principal

**Nenhuma integração deve entrar só porque “seria legal ter”.**

Toda integração desta fábrica deve responder a pelo menos uma destas perguntas:

- isso é necessário para a V1 funcionar?
- isso é necessário para validar o fluxo principal?
- isso aumenta claramente o valor percebido do projeto?
- isso é necessário para o usuário concluir a ação principal?
- isso destrava uma operação real do cliente?

Se a resposta for não, a integração deve ficar para depois.

---

## Filosofia de integrações da fábrica

Esta fábrica trabalha com três níveis de integração:

### Nível 1 — Obrigatória na V1
Sem ela, o fluxo principal do produto não existe ou perde função central.

### Nível 2 — Preparada, mas mockada
A estrutura fica pronta, mas a conexão real pode entrar depois.

### Nível 3 — Adiada para V2
Não é necessária para validar a primeira versão.

---

## Regras gerais para qualquer integração

Toda integração deve seguir estas regras:

1. não expor secrets no client
2. usar variáveis de ambiente
3. separar a integração da camada visual
4. prever fallback quando possível
5. prever estado de erro
6. prever estado de loading
7. não travar a V1 se a integração ainda puder ser simulada
8. documentar no README e no handoff quando aplicável
9. manter nomes claros
10. não misturar múltiplas integrações sem necessidade real

---

## Classificação oficial de integrações

Este catálogo divide integrações em grupos:

- autenticação
- banco de dados
- storage e uploads
- comunicação
- agenda e calendário
- pagamentos e checkout
- analytics e rastreamento
- embeds e mídia externa
- webhooks e automações
- CRM e operações comerciais
- mapas e geolocalização
- IA e serviços inteligentes
- integrações customizadas

---

# 1. Autenticação

## Integração padrão
**Supabase Auth**

## Quando usar
- áreas privadas
- login de cliente
- portal autenticado
- dashboard com acesso restrito
- painel administrativo
- área de membros

## Quando não usar
- landing pages simples
- páginas institucionais
- MVPs que ainda não precisam de login
- protótipos visuais sem necessidade de acesso

## O que a integração pode cobrir
- login por e-mail e senha
- magic link
- recuperação de senha
- sessões
- controle básico de acesso

## O que pode ser mockado na V1
- fluxo visual de login
- tela de autenticação
- proteção simulada em ambiente de protótipo
- sessão fake para validar UX

## O que exige cuidado
- proteção de rotas
- envs corretas
- distinção entre áreas públicas e privadas
- tratamento de estados de usuário

## Regra
Só adicionar autenticação quando o produto realmente precisar.

---

# 2. Banco de dados

## Integração padrão
**Supabase Database / PostgreSQL**

## Quando usar
- cadastro de usuários
- leads
- formulários persistentes
- status operacionais
- conteúdo dinâmico
- CRM
- dashboards com dados
- histórico

## Quando não usar
- landing page estática
- apresentação visual sem persistência
- protótipo sem lógica de dados real

## O que pode ser salvo
- usuários
- leads
- formulários
- itens operacionais
- status
- uploads relacionados
- conteúdo

## O que pode ser mockado na V1
- listagens
- dashboards
- cards de métricas
- dados de teste
- registros iniciais para demo

## O que exige cuidado
- modelagem simples
- nomes claros
- queries organizadas
- loading, empty e error states

## Regra
Usar banco apenas quando houver necessidade de persistência real ou de validação convincente do fluxo.

---

# 3. Storage e uploads

## Integração padrão
**Supabase Storage**

## Quando usar
- upload de imagem
- avatar
- documento
- anexo
- mídia de cliente
- arquivos vinculados a registros

## Quando não usar
- V1 sem upload
- app cujo fluxo principal não depende de arquivo
- MVP onde imagem pode ser estática

## O que pode ser mockado na V1
- upload simulado
- placeholder de arquivo
- cards representando anexos
- lista de arquivos fake

## O que exige cuidado
- bucket público vs privado
- associação com entidade correta
- feedback de upload
- erro de envio
- tamanho e formato de arquivo

## Regra
Se upload não for parte central da primeira entrega, preparar a estrutura e deixar a conexão real para depois.

---

# 4. Comunicação

## 4.1 E-mail

### Exemplos de uso
- confirmação
- convite
- notificação
- recuperação de senha
- envio operacional

### Quando usar
- apps com cadastro
- convite para acesso
- fluxo de comunicação básica

### Quando pode ser mockado
- notificações simuladas
- tela de sucesso no lugar do e-mail real

### O que exige cuidado
- credenciais
- templates
- estado de erro
- fallback quando o envio falhar

---

## 4.2 WhatsApp

### Exemplos de uso
- CTA comercial
- redirecionamento
- contato direto
- envio para atendimento humano
- integração com fluxo comercial

### Quando usar
- landing pages comerciais
- páginas de captação
- apps com CTA conversacional
- produtos com venda via WhatsApp

### Formas de uso
- link direto
- botão com mensagem pré-preenchida
- webhook/integração posterior

### O que pode ser mockado
- link simples
- botão visual
- roteamento inicial sem API oficial

### O que exige cuidado
- mensagem clara
- CTA visível
- mobile experience
- não depender da API oficial sem necessidade

## Regra
Na V1, link ou deep link de WhatsApp quase sempre é suficiente.

---

# 5. Agenda e calendário

## Integrações comuns
- Google Calendar
- embed de agenda
- fluxo de agendamento externo

## Quando usar
- agendamento de call
- reserva de horário
- fluxo comercial com reunião
- confirmação de disponibilidade

## Quando pode ser mockado
- botão “agendar”
- embed placeholder
- tela de fluxo simulada

## O que exige cuidado
- timezone
- autenticação
- estados de sucesso e erro
- UX do agendamento em mobile

## Regra
Se a agenda for importante, preferir primeiro embed ou redirecionamento simples antes de integração profunda.

---

# 6. Pagamentos e checkout

## Integrações possíveis
- checkout externo
- link de pagamento
- Stripe
- gateways locais
- plataformas de pagamento do cliente

## Quando usar
- venda direta
- assinatura
- cobrança recorrente
- produto digital
- taxa de adesão
- pagamento por serviço

## Quando pode ser mockado
- botão “comprar”
- CTA levando para checkout futuro
- etapa visual da compra sem transação real

## O que exige cuidado
- credenciais
- webhooks
- estados de pagamento
- sucesso, falha e cancelamento
- segurança

## Regra
Se o pagamento não for o coração da V1, usar link/checkout externo primeiro e adiar lógica profunda.

---

# 7. Analytics e rastreamento

## Integrações comuns
- analytics de tráfego
- eventos de conversão
- pixels
- rastreamento de comportamento
- métricas operacionais

## Quando usar
- landing page comercial
- página de captação
- funil
- produto que precisa medir uso
- MVP com hipótese de conversão

## Quando pode ser adiado
- protótipos internos
- V1 focada em visualização
- sistema operacional sem necessidade imediata de marketing

## O que pode ser mockado
- espaço preparado no layout
- camada pronta para eventos
- documentação do que será rastreado

## O que exige cuidado
- IDs e envs
- privacidade
- consistência de eventos
- não poluir o projeto com scripts cedo demais

## Regra
Só rastrear o que será realmente usado para decisão.

---

# 8. Embeds e mídia externa

## Integrações comuns
- YouTube
- Vimeo
- iframe externo
- dashboard embedado
- formulário externo
- agenda externa
- mapa
- widget

## Quando usar
- apresentação de conteúdo
- vídeo institucional
- página comercial
- incorporação de sistema externo
- validação rápida de experiência

## Quando usar com força
Embeds são ótimos para acelerar V1 quando:
- a funcionalidade já existe fora do app
- o cliente quer validar rápido
- a integração profunda ainda não vale o custo

## O que exige cuidado
- responsividade
- fallback se o embed falhar
- segurança do iframe
- carregamento
- estética do bloco embedado

## Regra
Sempre que possível, encapsular embed dentro de um componente organizado e bem apresentado.

---

# 9. Webhooks e automações

## Integrações comuns
- entrada de lead
- notificação
- sincronização com CRM
- gatilho para automação
- integração com n8n
- integração com Make
- integração com fluxos internos

## Quando usar
- processos comerciais
- captura de formulário
- sincronização entre sistemas
- notificações operacionais
- automação de status

## Quando pode ser mockado
- simulação de envio
- log local
- retorno de sucesso fake
- fila visual sem integração real

## O que exige cuidado
- endpoint correto
- segurança básica
- tratamento de falha
- reenvio
- idempotência quando necessário

## Regra
Na V1, o importante é validar o ponto de entrada e saída da automação, não necessariamente toda a malha final.

---

# 10. CRM e operações comerciais

## Integrações comuns
- CRM do cliente
- captura de lead
- WhatsApp comercial
- ferramentas de pipeline
- formulários conectados
- sincronização com sistemas de vendas

## Quando usar
- operação comercial ativa
- fluxo de lead
- página de aplicação
- CRM interno
- SDR/closer/operação de atendimento

## Quando pode ser mockado
- lead salvo no banco local
- pipeline visual local
- formulário sem sincronização externa inicial

## O que exige cuidado
- mapeamento de campos
- nomenclatura consistente
- duplicidade de dados
- momento do envio
- feedback ao usuário

## Regra
Se o cliente já tem CRM, começar pelo mínimo acoplamento necessário.
Se não tem, um banco simples da própria aplicação já resolve a V1.

---

# 11. Mapas e geolocalização

## Integrações comuns
- mapa incorporado
- endereço
- localização de unidade
- rota
- contexto geográfico

## Quando usar
- negócios locais
- páginas institucionais
- fichas de local
- jornada presencial

## Quando pode ser mockado
- mapa estático
- endereço clicável
- bloco visual com localização

## O que exige cuidado
- responsividade
- carregamento
- relevância real
- não inserir mapa só por “completude”

## Regra
Só usar mapa quando localização ajuda a conversão ou a utilidade do produto.

---

# 12. IA e serviços inteligentes

## Integrações possíveis
- geração de texto
- recomendação
- classificação
- automação assistida
- resumo
- interpretação de dados
- agentes internos

## Quando usar
- a IA é parte real do valor do produto
- a IA reduz trabalho manual
- a IA melhora decisão ou produtividade
- a IA é elemento central da proposta

## Quando não usar
- apenas para parecer moderno
- quando o fluxo funciona melhor sem IA
- quando adiciona custo sem benefício claro

## O que pode ser mockado
- caixa de interface da IA
- exemplos de saída
- fluxo visual de conversa
- resposta simulada

## O que exige cuidado
- custo
- latência
- clareza de UX
- fallback
- limitação de expectativa

## Regra
Na V1, a IA deve ser usada como acelerador real, não como enfeite.

---

# 13. Integrações customizadas

## Quando entram
Quando o cliente já possui:
- API própria
- sistema legado
- base externa
- ERP
- CRM customizado
- dashboard próprio
- backend existente

## Regras
- documentar o que entra e o que sai
- mapear campos
- mapear autenticação
- mapear erros possíveis
- decidir o que será real e o que será mockado

## Regra
Se a integração customizada ameaçar travar a V1, isolar a interface e validar com mock primeiro.

---

# Critérios para decidir se a integração entra na V1

Uma integração entra na V1 quando atende pelo menos uma destas condições:

- sem ela o fluxo principal não existe
- sem ela o usuário não consegue completar a ação principal
- sem ela a validação comercial ou operacional fica fraca demais
- ela é simples o suficiente para ser implementada agora
- ela agrega valor claro sem comprometer prazo

Se não atender, ela deve:
- ser mockada
- ser preparada
- ou ser adiada

---

# Regras de fallback

Toda integração relevante deve prever pelo menos um destes caminhos:

- mensagem clara de indisponibilidade
- mock funcional
- placeholder elegante
- CTA alternativo
- fluxo manual temporário
- estado de erro amigável

## Regra
Se a integração falhar, o produto não deve parecer quebrado sem explicação.

---

# Regras de segurança

Toda integração deve respeitar:

- uso de variáveis de ambiente
- separação de secrets
- não exposição de credenciais no client
- tratamento seguro de tokens e chaves
- cuidado com permissões

## Nunca fazer
- chave hardcoded
- credencial em componente client-side sem proteção
- integração “só para testar” commitada de forma insegura

---

# Regras de documentação

Toda integração usada no projeto deve ser documentada minimamente com:

- nome da integração
- finalidade
- obrigatória ou opcional
- V1 ou depois
- envs necessárias
- fallback existente
- status atual:
  - real
  - mockada
  - preparada
  - adiada

---

# Formato operacional para cada integração do projeto

Sempre que uma integração entrar no projeto, registrar assim:

## Nome da integração
[Preencher]

### Finalidade
[Preencher]

### Obrigatoriedade
- obrigatória na V1
- preparada
- adiada

### Status atual
- real
- mockada
- parcial
- pendente

### Entrada
[O que entra no sistema]

### Saída
[O que sai do sistema]

### Env necessária
[Preencher]

### Risco principal
[Preencher]

### Fallback
[Preencher]

### Observações
[Preencher]

---

# Mini checklist final de integrações

Antes de considerar o catálogo aplicado ao projeto, verificar:

- [ ] as integrações obrigatórias da V1 estão claras
- [ ] o que pode ser mockado está claro
- [ ] o que fica para depois está claro
- [ ] envs necessárias estão identificadas
- [ ] há fallback para integrações críticas
- [ ] não há integração inflada sem necessidade
- [ ] a UI não depende cegamente de integrações não prontas
- [ ] a separação entre interface e serviço está respeitada

---

## Regras de interpretação para o agente

Ao usar este documento, o agente deve:

1. escolher apenas integrações coerentes com a V1
2. evitar adicionar dependências externas sem motivo
3. preferir validação rápida com mock quando possível
4. separar visual de integração real
5. documentar a presença e o estado da integração
6. preparar fallback quando a experiência depender dela
7. proteger credenciais e variáveis sensíveis

---

## Função deste documento dentro da fábrica

Este documento existe para responder:

- quais integrações a fábrica suporta
- quando cada uma faz sentido
- quando usar integração real ou mock
- quais cuidados devem ser tomados
- como evitar complexidade prematura

Sem este documento, o agente tende a plugar serviços cedo demais ou de forma desorganizada.
Com este documento, ele consegue integrar com mais critério, segurança e previsibilidade.

---

## Regra final

Toda integração desta fábrica deve seguir esta lógica:

**menos plugin por impulso  
mais integração com função  
menos acoplamento cedo demais  
mais validação prática  
menos dependência desnecessária  
mais caminho claro para a V1**