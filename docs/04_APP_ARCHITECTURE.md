# App Architecture

## Objetivo deste documento

Este documento define a arquitetura padrão da App Factory.

A função dele é garantir que todo aplicativo criado siga uma estrutura previsível, simples de entender, fácil de manter e rápida de evoluir.

Ele existe para evitar projetos bagunçados, lógica espalhada, mistura de responsabilidades e estrutura improvisada.

O agente deve usar este documento como referência para organizar qualquer novo app criado por esta fábrica.

---

## Princípio central da arquitetura

A arquitetura desta fábrica deve priorizar:

- simplicidade
- clareza
- separação de responsabilidades
- escalabilidade prática
- manutenção fácil
- velocidade de execução

A arquitetura não deve ser pensada para impressionar tecnicamente.
Ela deve ser pensada para funcionar bem no mundo real.

---

## Filosofia arquitetural

Toda aplicação criada por esta fábrica deve seguir estes princípios:

### 1. Estrutura simples antes de abstração
Não criar camadas complexas cedo demais.

### 2. Separação clara de responsabilidades
Cada parte do projeto deve ter função clara.

### 3. Repetição organizada é melhor que “engenharia excessiva”
Se uma solução simples resolve bem, ela vence.

### 4. O projeto deve ser fácil de ler
Quem abrir a estrutura deve entender rapidamente onde está cada coisa.

### 5. O crescimento deve ser natural
A arquitetura precisa permitir crescer sem virar caos, mas sem superplanejamento desnecessário.

---

## Estrutura oficial do projeto

Toda aplicação deve, sempre que possível, seguir uma estrutura próxima desta:

```text
.agent/
  rules/
  workflows/

app/
components/
hooks/
lib/
services/
supabase/
public/
styles/
docs/

.env.example
README.md
package.json

Essa estrutura é o padrão-base da fábrica.

Função de cada área
.agent/

Contém as instruções persistentes do workspace.

Subpastas
rules/: regras permanentes de comportamento do agente
workflows/: prompts operacionais reutilizáveis
Objetivo

Garantir que o agente siga o padrão da fábrica de forma consistente.

app/

É o coração da aplicação.

Contém:

rotas
páginas
layouts
estrutura principal da navegação
páginas públicas
páginas privadas
agrupamentos por contexto
Regra

A pasta app/ deve refletir a estrutura real de navegação do produto.

Não fazer
esconder lógica de navegação em lugares confusos
misturar páginas, helpers e componentes aleatórios sem organização
criar estrutura de rotas difícil de entender
components/

Contém componentes reutilizáveis de interface.

Exemplos:

botões
inputs
cards
modais
tabelas
headers
sections
loaders
estados vazios
estados de erro
Regra

Tudo que se repete visualmente e comportamentalmente deve tender a virar componente.

Não fazer
repetir blocos de UI grandes muitas vezes sem extrair
colocar lógica de negócio pesada dentro de componentes visuais sem necessidade
hooks/

Contém hooks customizados reutilizáveis.

Exemplos:

controle de formulário
leitura de query params
estado de UI
comportamento de responsividade
integração leve com serviços
lógica reutilizável de interface
Regra

Hooks devem existir quando ajudam a organizar comportamento repetido.

Não fazer
criar hooks por qualquer detalhe mínimo
esconder lógica crítica de negócio em hooks obscuros
lib/

Contém utilitários, helpers, formatações, funções compartilhadas e infraestrutura leve.

Exemplos:

formatadores
helpers de datas
helpers de string
constantes
validações genéricas
clientes auxiliares
funções utilitárias
Regra

lib/ é para recursos compartilhados e genéricos.

Não fazer
transformar lib/ em “pasta de tudo”
jogar lógica de domínio sem critério aqui
services/

Contém serviços e integrações mais claras com infraestrutura externa ou módulos do sistema.

Exemplos:

integração com Supabase
chamadas a APIs
camada de acesso a dados
envio de e-mail
integrações com calendário
integrações com webhooks
conectores de terceiros
Regra

Toda comunicação com sistemas externos deve tender a ficar organizada aqui ou em estrutura equivalente.

Não fazer
espalhar chamadas a API por vários componentes de UI
misturar integração externa com marcação visual da interface
supabase/

Contém tudo que for específico da integração com Supabase, quando aplicável.

Exemplos:

clientes
helpers de autenticação
queries organizadas
arquivos de configuração
policies ou referências relacionadas
Regra

Se Supabase estiver presente, sua estrutura deve ficar clara e separada.

public/

Contém ativos estáticos públicos.

Exemplos:

imagens
ícones
logos
arquivos públicos
ilustrações
Regra

Manter nomes claros e organização simples.

Não fazer
jogar arquivos sem padrão
criar pasta desorganizada e genérica demais
styles/

Contém estilos globais ou complementares, quando necessário.

Regra

A maior parte da estilização deve ser conduzida pelo sistema principal da fábrica.
Esta pasta existe para complementar, não para virar um segundo sistema caótico.

docs/

Contém a documentação operacional da fábrica e do projeto.

Exemplos:

visão geral
stack
UI system
briefing
prompt mestre
handoff
Regra

A pasta docs/ deve servir de contexto confiável para o agente e para o operador humano.

Arquivos obrigatórios na raiz

Toda aplicação deve conter, no mínimo:

.env.example
README.md
.env.example

Deve listar as variáveis necessárias, sem valores reais.

README.md

Deve explicar:

o que é o projeto
como instalar
como rodar
como buildar
envs principais
observações relevantes
Organização por camadas

A arquitetura desta fábrica deve seguir uma separação simples de camadas.

Camada 1 — apresentação

Responsável por:

layout
componentes
telas
navegação
estados visuais
experiência do usuário

Principais áreas:

app/
components/
Camada 2 — comportamento de interface

Responsável por:

lógica reutilizável de UI
estados derivados
comportamento de componentes
navegação auxiliar
interações controladas

Principais áreas:

hooks/
parte de lib/
Camada 3 — serviços e infraestrutura

Responsável por:

acesso a dados
integração com backend
autenticação
uploads
chamadas externas
comunicação com APIs

Principais áreas:

services/
supabase/
parte de lib/
Regra principal de separação

UI não deve carregar responsabilidade de infraestrutura.

Em outras palavras:

componente visual não deve concentrar integração externa complexa
componente visual não deve concentrar regra de negócio extensa
tela não deve virar depósito de lógica

A interface deve orquestrar.
Os serviços devem executar.
Os utilitários devem apoiar.

Organização de páginas

Toda aplicação deve organizar suas páginas de acordo com o produto real.

Tipos mais comuns de área
Área pública

Exemplos:

landing page
página institucional
página de apresentação
login
cadastro
página de contato
Área autenticada

Exemplos:

dashboard
CRM
portal do cliente
painel administrativo
área de membros
Regra

A separação entre área pública e privada deve ser clara na estrutura.

Layouts

Quando o projeto tiver áreas com estruturas visuais diferentes, usar layouts dedicados.

Exemplos:

layout institucional
layout de app autenticado
layout de onboarding
layout de auth
Objetivo

Evitar repetição desnecessária e manter coerência estrutural.

Regra

Layouts devem concentrar estrutura compartilhada, não lógica aleatória.

Componentização
Regra geral

Sempre que um padrão visual ou funcional aparecer mais de uma vez, considerar extração para componente.

Devem tender a virar componente
botões
campos
cards
tabelas
modais
alerts
badges
headers
sections
blocos de estatística
listas reutilizáveis
Não extrair cedo demais

Se algo ainda não tem padrão claro, pode continuar local por enquanto.

Equilíbrio

Nem repetir demais.
Nem abstrair cedo demais.

Fluxo de dados

A arquitetura deve manter o fluxo de dados fácil de seguir.

Regra

O caminho de leitura e atualização de dados deve ser claro.

Buscar
origem dos dados identificável
transformação organizada
consumo previsível
tratamento de erro evidente
estado de loading claro
Evitar
fetches espalhados sem padrão
transformação escondida em vários lugares
componentes buscando dados de maneira caótica
dependência implícita difícil de rastrear
Regras para integração com backend

Quando houver backend ou Supabase, seguir este padrão:

a integração deve ficar organizada em camada apropriada
a tela deve consumir uma interface clara
erros devem ser tratados
loading deve ser previsto
estados vazios devem ser tratados
segredos nunca devem ir para o client
Regras para autenticação

Se o projeto exigir autenticação:

separar claramente áreas públicas e privadas
proteger rotas quando necessário
documentar o fluxo de login
manter auth simples no início
evitar complexidade excessiva de permissões na primeira versão
Regra importante

Não adicionar autenticação se o projeto não precisa.

Regras para banco de dados

Se o projeto usar banco:

modelar entidades com nomes claros
organizar acesso a dados
evitar lógica SQL espalhada sem padrão
manter modelo inicial simples
documentar entidades quando necessário
Regras para formulários

Formulários devem seguir arquitetura previsível.

Regra
separar UI do envio
tratar erro e sucesso
validar dados de forma clara
manter reutilização quando fizer sentido
Evitar
formulário sem feedback
submissão mal tratada
lógica de formulário misturada com layout de forma caótica
Regras para estados da interface

Toda arquitetura deve prever estes estados:

loading
empty
error
success
disabled

Isso não é detalhe visual.
Isso faz parte da arquitetura do produto.

A tela precisa estar pronta para os cenários reais de uso.

Regras para escalabilidade prática

A arquitetura precisa suportar crescimento, mas sem exagero.

Escalabilidade prática significa
adicionar novas páginas sem bagunça
adicionar novas integrações sem espalhar caos
trocar partes específicas sem refatoração total
entender rapidamente o projeto depois de dias ou semanas
Não significa
overengineering
camadas desnecessárias
padrões sofisticados demais para um MVP
abstrações antecipadas sem utilidade real
Convenção de naming

A nomeação deve ser simples e previsível.

Regras
nomes claros
nomes descritivos
sem abreviações obscuras
sem “misc”, “temp”, “utils2”, “final-final”
nomes coerentes entre arquivos, componentes e funções
Objetivo

Tornar o projeto fácil de ler e manter.

Convenção de responsabilidades

Cada arquivo deve ter responsabilidade clara.

Evitar
arquivos gigantes que fazem tudo
componentes que fazem render, fetch, transformação, validação e integração ao mesmo tempo
helpers com responsabilidade ambígua
funções utilitárias carregando regra de negócio crítica
Regra para complexidade

Quando houver duas opções:

uma mais simples e suficientemente boa
outra mais sofisticada, mas desnecessária no momento

a arquitetura deve escolher a mais simples.

Estrutura mínima esperada em qualquer novo projeto

Um novo projeto deve nascer, no mínimo, com:

páginas e layouts organizados
componentes base
estrutura para serviços
.env.example
README.md
documentação básica
previsibilidade de expansão
Critérios mínimos de aprovação arquitetural

A arquitetura só é considerada aceitável quando:

a estrutura do projeto é fácil de entender
responsabilidades estão relativamente separadas
UI não está carregando integração demais
o projeto pode crescer sem colapsar
o repositório tem organização previsível
a navegação está clara
serviços estão minimamente organizados
README e envs existem
o agente consegue trabalhar no projeto sem improvisar
O que deve ser evitado sempre

Evitar sempre:

estrutura aleatória
pastas sem função clara
componente gigante
fetch em qualquer lugar sem padrão
lógica de negócio dentro de markup
abstração excessiva cedo demais
duplicação caótica
nomes ruins
rotas confusas
mistura de preocupações
Função deste documento dentro da fábrica

Este documento existe para garantir que o agente saiba:

como organizar o projeto
onde cada coisa deve ficar
como separar responsabilidades
como evitar caos técnico
como construir apps fáceis de manter

Sem este documento, o agente pode até construir rápido, mas com estrutura fraca.
Com este documento, ele constrói com ordem, previsibilidade e utilidade real.

Regra final

Toda decisão de arquitetura deve seguir esta lógica:

menos confusão
mais separação
menos improviso
mais clareza
menos excesso
mais manutenção