# Stack Standard

## Objetivo deste documento

Este documento define a stack técnica oficial da App Factory.

A função dele é eliminar improviso técnico, reduzir decisões desnecessárias e garantir que todos os projetos partam da mesma base, com o mesmo padrão de arquitetura, desenvolvimento, manutenção e deploy.

Toda aplicação criada por esta fábrica deve, por padrão, seguir esta stack.

A troca de qualquer item só deve acontecer quando houver justificativa real, registrada no plano de implementação.

---

## Stack oficial da fábrica

### Frontend
- Next.js

### Linguagem
- TypeScript

### Estilo
- Tailwind CSS

### Backend principal
- Supabase

### Banco de dados
- PostgreSQL via Supabase

### Autenticação
- Supabase Auth

### Storage
- Supabase Storage

### Deploy
- Vercel

### Repositório
- GitHub

---

## Por que esta stack foi escolhida

Esta stack foi escolhida porque atende muito bem o objetivo da fábrica:

- rapidez de execução
- padrão repetível
- boa experiência de desenvolvimento
- facilidade de preview deployment
- boa compatibilidade com apps comerciais
- base sólida para MVPs e apps internos
- boa integração com autenticação, banco e storage
- manutenção relativamente simples
- ótima relação entre velocidade e qualidade

Ela também é adequada para o tipo de projeto que esta App Factory quer gerar com frequência:

- landing pages com lógica
- CRMs
- dashboards
- apps internos
- portais de cliente
- MVPs
- interfaces conectadas a banco e autenticação

---

## Regra principal da stack

**Todo novo projeto deve começar com esta stack, salvo exceção muito bem justificada.**

Não é permitido:
- escolher framework diferente por impulso
- trocar stack só porque “parece melhor”
- misturar múltiplos padrões sem necessidade
- introduzir complexidade desnecessária cedo demais

---

## Padrão de frontend

### Framework
Usar **Next.js** como framework principal.

### Regras
- utilizar estrutura moderna baseada em rotas do app
- manter separação clara entre páginas, layouts, componentes e lógica auxiliar
- evitar arquitetura confusa ou excessivamente distribuída
- priorizar renderização simples e manutenção fácil
- usar componentes reutilizáveis sempre que fizer sentido

### Objetivo do frontend
O frontend deve entregar:
- boa apresentação visual
- boa experiência mobile
- velocidade de navegação
- base limpa para evolução futura
- facilidade de deploy no Vercel

---

## Padrão de linguagem

### Linguagem oficial
Usar **TypeScript** em todo projeto.

### Regras
- evitar uso desnecessário de `any`
- tipar props, retornos e entidades principais
- manter types simples e claros
- criar tipos reutilizáveis quando houver repetição
- não complicar a tipagem além do necessário

### Objetivo
TypeScript deve ser usado para:
- reduzir erro
- organizar melhor o projeto
- facilitar manutenção
- ajudar o agente a produzir código mais previsível

---

## Padrão de estilo

### Estilo oficial
Usar **Tailwind CSS** como sistema principal de estilização.

### Regras
- priorizar composição simples e consistente
- manter padrões de espaçamento previsíveis
- evitar classes excessivas sem necessidade
- criar componentes base quando houver repetição de estrutura
- seguir o padrão visual documentado em `/docs/02_UI_SYSTEM.md`

### Objetivo
Tailwind deve acelerar:
- criação de layouts
- consistência visual
- responsividade
- refinamento rápido de interface

---

## Padrão de backend

### Backend principal
Usar **Supabase** como backend padrão.

### O que o Supabase cobre
- banco de dados relacional
- autenticação
- storage
- políticas de acesso
- APIs baseadas em banco

### Regras
- usar Supabase por padrão quando o projeto precisar de dados persistentes
- usar Supabase Auth quando houver login
- usar Supabase Storage quando houver upload
- manter organização entre acesso ao banco, autenticação e regras de domínio
- não espalhar consultas e lógica de dados de forma caótica pelo projeto

### Quando não usar Supabase
Só não usar Supabase quando houver motivo técnico claro, por exemplo:
- integração obrigatória com backend legado já existente
- exigência contratual específica
- arquitetura externa já definida pelo cliente

---

## Banco de dados padrão

### Banco oficial
Usar **PostgreSQL via Supabase**.

### Regras
- modelar entidades com clareza
- evitar tabelas mal nomeadas
- manter nomes consistentes
- documentar entidades principais quando necessário
- preferir simplicidade no modelo inicial

### O banco deve ser usado para
- usuários
- leads
- registros operacionais
- conteúdo estruturado
- status e fluxo de dados
- configurações e relações simples

---

## Autenticação padrão

### Sistema oficial
Usar **Supabase Auth**.

### Regras
- usar autenticação apenas quando fizer sentido para o projeto
- não adicionar login por padrão se o app não precisar
- se o projeto exigir área restrita, começar com auth simples e confiável
- documentar claramente as rotas públicas e privadas
- nunca expor informação sensível no client

### Tipos mais comuns
- e-mail e senha
- magic link
- OAuth, se realmente necessário

---

## Storage padrão

### Sistema oficial
Usar **Supabase Storage** quando houver necessidade de:
- upload de imagem
- upload de documento
- armazenamento de arquivos do app

### Regras
- não criar fluxos de upload complexos sem necessidade
- usar buckets com nomes claros
- separar arquivo público de arquivo privado
- manter organização simples e segura

---

## Deploy padrão

### Plataforma oficial
Usar **Vercel** para deploy.

### Regras
- todo projeto deve estar preparado para preview deployment
- todo projeto deve buildar sem erro antes de deploy
- `main` deve ser tratada como branch de produção
- branches secundárias devem servir para previews
- README e `.env.example` são obrigatórios antes de considerar o projeto pronto

### Objetivo do deploy
Permitir:
- preview URL rápida
- validação com cliente
- publicação organizada
- evolução por branches
- compartilhamento simples por link

---

## Repositório padrão

### Plataforma oficial
Usar **GitHub**.

### Regras
- cada projeto deve ter repositório organizado
- a fábrica deve ter um repo-base
- alterações devem ser versionadas
- commits devem refletir mudanças reais
- evitar trabalhar sem versionamento

### Estrutura de branches sugerida
- `main` para produção
- `preview/nome-do-projeto` para previews
- `feature/nome-da-tarefa` para implementações específicas

---

## Estrutura padrão de pastas

Toda aplicação criada por esta fábrica deve, sempre que possível, seguir uma estrutura próxima desta:

```text
app/
components/
hooks/
lib/
services/
public/
styles/
supabase/
docs/
.agent/


Função de cada pasta
app/

Contém rotas, páginas, layouts e estrutura principal da aplicação.

components/

Contém componentes reutilizáveis de interface.

hooks/

Contém hooks customizados reutilizáveis.

lib/

Contém utilitários, helpers e integrações genéricas.

services/

Contém acesso a serviços externos, APIs e lógica de infraestrutura.

public/

Contém arquivos estáticos públicos.

styles/

Contém estilos globais ou complementares quando necessário.

supabase/

Contém arquivos relacionados à integração com Supabase, quando aplicável.

docs/

Contém os documentos operacionais da fábrica.

.agent/

Contém rules e workflows do workspace.

Convenção de componentes
Regra

Sempre que possível, usar componentes reutilizáveis em vez de repetir estrutura visual muitas vezes.

Padrão esperado

Criar componentes para:

botões
inputs
cards
headers
sections
modals
navegação
tabelas
estados vazios
estados de erro
loaders
Objetivo

Isso melhora:

consistência visual
velocidade de construção
facilidade de manutenção
refinamento posterior
Convenção de responsividade

Todo projeto deve nascer mobile first.

Regra
começar pelo layout mobile
depois adaptar para tablet
depois adaptar para desktop
Nunca fazer
desenhar desktop primeiro e ajustar mobile no fim
deixar menu mobile improvisado
esconder problemas de layout em breakpoints menores
Convenção de variáveis de ambiente

Todo projeto deve conter .env.example.

Campos base esperados

Exemplos comuns:

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
Regras
nunca commitar chaves reais
nunca usar segredo direto no código
manter nomes de env claros
documentar envs relevantes no README
Convenção de documentação mínima

Todo projeto deve ter:

README.md
.env.example
O README deve explicar
o que é o projeto
como instalar dependências
como rodar localmente
como buildar
o que precisa para deploy
principais variáveis de ambiente
Critérios mínimos para considerar a stack corretamente aplicada

A stack só é considerada corretamente aplicada quando:

o projeto usa Next.js
o projeto usa TypeScript
o projeto usa Tailwind
o projeto está organizado em estrutura previsível
o projeto está pronto para deploy no Vercel
o projeto possui .env.example
o projeto possui README
o projeto respeita mobile first
o projeto está alinhado ao padrão visual da fábrica
Situações em que a stack pode ser adaptada

Adaptações são permitidas apenas quando houver justificativa clara.

Exemplos:

cliente já possui backend legado obrigatório
cliente exige integração com arquitetura existente
projeto exige tecnologia incompatível com o padrão
necessidade técnica comprovada no plano

Mesmo nesses casos:

a decisão deve ser registrada
a mudança deve ser justificada
o restante da fábrica deve permanecer o mais consistente possível
O que evitar tecnicamente

Evitar:

múltiplos frameworks no mesmo projeto sem necessidade
dependências demais logo no início
abstrações excessivas
organização confusa de pastas
lógica de negócio espalhada por componentes visuais
queries e integrações sem padrão
tipagem negligenciada
deploy sem build local
stack diferente a cada projeto
Função deste documento dentro da fábrica

Este documento existe para responder, de forma definitiva:

qual stack usar
por que usar essa stack
como organizar o projeto
como manter repetição e previsibilidade
quando uma exceção é aceitável

Sem este documento, a fábrica perde consistência técnica.
Com este documento, o agente trabalha dentro de um trilho claro.

Regra final

Em caso de dúvida técnica, seguir esta ordem de prioridade:

simplicidade
consistência
manutenção
velocidade
expansão futura

A stack desta fábrica não foi escolhida para parecer sofisticada.
Ela foi escolhida para funcionar de forma repetível, rápida e comercialmente útil.