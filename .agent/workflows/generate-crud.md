# Generate CRUD

## Objetivo

Este workflow existe para gerar operações de CRUD a partir de um modelo de dados já definido, criando uma base funcional e organizada para listar, criar, editar, visualizar e excluir registros dentro do padrão da App Factory.

A função dele é pegar um projeto que já possui:
- contexto do produto
- estrutura técnica base
- stack definida
- modelo de dados minimamente claro

e transformar isso em:
- telas operacionais utilizáveis
- fluxo básico de dados funcional
- interface coerente com a fábrica
- estados principais tratados
- estrutura pronta para evolução

Este workflow existe para evitar:
- CRUD improvisado
- telas administrativas feias e desorganizadas
- tabelas sem clareza
- formulários sem feedback
- lógica espalhada
- operações quebradas ou sem estado visual

---

## Quando usar

Usar este workflow quando:

- o projeto precisa cadastrar registros
- o projeto precisa listar dados
- o projeto precisa editar registros
- o projeto precisa excluir ou arquivar registros
- existe uma entidade clara no sistema
- o modelo de dados já foi definido ou está suficientemente claro
- você quer criar painel operacional, CRM, dashboard de gestão ou área autenticada com dados

---

## Quando NÃO usar

Não usar este workflow para:

- iniciar o produto do zero sem briefing
- criar landing page institucional
- resolver apenas refinamento visual
- gerar modelagem de dados do nada
- fazer integração complexa antes de definir entidades
- criar fluxo sem saber o que deve ser salvo
- substituir o trabalho de definir a V1

Este workflow assume que o projeto já sabe **quais dados existem** e **por que eles existem**.

---

## Regra principal

Todo CRUD gerado por este workflow deve priorizar:

- clareza operacional
- simplicidade
- legibilidade
- consistência visual
- manutenção fácil
- estados bem tratados
- experiência boa em mobile, dentro do possível
- expansão prática futura

O objetivo não é gerar um “sistema gigante”.
O objetivo é gerar um CRUD sólido e útil para a V1.

---

## O que o agente deve fazer primeiro

Antes de implementar qualquer CRUD, o agente deve:

1. ler os documentos relevantes da fábrica
2. ler o modelo de dados do projeto
3. identificar quais entidades entram na V1
4. identificar quais operações realmente são necessárias
5. entender quem pode acessar esse CRUD
6. entender o fluxo operacional do usuário
7. propor um plano antes de implementar

---

## Documentos que devem ser lidos

Ler obrigatoriamente:

- `@docs/01_STACK_STANDARD.md`
- `@docs/02_UI_SYSTEM.md`
- `@docs/04_APP_ARCHITECTURE.md`
- `@docs/06_QA_CHECKLIST.md`
- `@docs/08_DATA_MODEL_TEMPLATE.md`
- `@docs/10_INTEGRATIONS_CATALOG.md`
- `@docs/11_COPY_GUIDELINES.md`

Quando necessário, também considerar:
- `@docs/07_CLIENT_BRIEF_TEMPLATE.md`
- `@docs/09_PAGE_SPECS_TEMPLATE.md`

---

## O que o agente deve identificar antes de agir

O agente deve responder claramente:

- qual entidade ou entidades entrarão agora
- quais campos são obrigatórios
- quais campos são opcionais
- quem pode listar
- quem pode criar
- quem pode editar
- quem pode excluir ou arquivar
- quais filtros a V1 realmente precisa
- quais status existem
- quais operações podem ser simples nesta etapa
- o que pode ser mockado
- o que precisa ser real

---

## Saída obrigatória antes de implementar

Antes de construir, o agente deve entregar:

### 1. Resumo de entendimento
Explicar:
- qual CRUD será gerado
- para quem ele serve
- o que entra na V1

### 2. Implementation Plan
Plano de implementação do CRUD.

### 3. Task List
Lista objetiva de execução.

Só depois disso começar a implementação.

---

## Estrutura mínima esperada para um CRUD

Quando este workflow gerar um CRUD, ele deve considerar, conforme fizer sentido:

- tela de listagem
- tela ou modal de criação
- tela ou modal de edição
- visualização de detalhe, quando necessário
- ação de exclusão, arquivamento ou inativação, quando fizer sentido
- filtros básicos
- busca básica, quando realmente útil
- status visual
- loading state
- empty state
- error state
- success feedback

---

## Regra de escopo

O agente deve criar apenas o CRUD necessário para a V1.

### Não fazer
- filtros complexos sem necessidade
- permissões avançadas antes da hora
- tabela super sofisticada sem uso real
- histórico complexo sem necessidade
- múltiplas camadas de workflow sem pedido claro

### Fazer
- CRUD simples
- claro
- estável
- funcional
- evolutivo

---

## Estrutura funcional recomendada

## 1. Listagem

A listagem deve responder rapidamente:

- o que estou vendo
- quantos registros existem
- qual o status dos itens
- como criar novo
- como filtrar ou buscar, se existir
- como editar ou abrir um item

### A listagem deve ser
- limpa
- escaneável
- organizada
- fácil de entender
- consistente com o padrão visual da fábrica

### Pode ser em
- tabela
- cards
- lista
- combinação de tabela + detalhes
- versão adaptada para mobile

---

## 2. Criação

A criação deve permitir:

- preencher campos obrigatórios
- entender o que precisa ser enviado
- receber feedback claro
- confirmar sucesso ou erro

### O formulário de criação deve ser
- simples
- direto
- bem rotulado
- com boa ordem de campos
- com botão claro de ação

### Regra
Se o cadastro puder ser simples, mantê-lo simples.

---

## 3. Edição

A edição deve permitir:

- carregar os dados corretos
- alterar os campos relevantes
- salvar com segurança
- mostrar confirmação
- tratar erro

### Regra
A edição deve se parecer com a criação quando fizer sentido, evitando experiência inconsistente.

---

## 4. Exclusão, arquivamento ou inativação

Sempre que possível, pensar com cuidado se a V1 realmente precisa de exclusão definitiva.

### Opções mais seguras para V1
- arquivar
- inativar
- marcar como excluído logicamente
- confirmar antes de remover

### Regra
Não adicionar ação destrutiva sem contexto claro.

Se houver exclusão:
- confirmar a ação
- dar feedback
- evitar comportamento abrupto

---

## Regras de interface do CRUD

Toda interface de CRUD gerada por este workflow deve seguir o padrão da fábrica:

- clean
- funcional
- premium
- organizada
- consistente
- mobile first
- legível
- sem excesso de ornamento

### Evitar
- painel pesado
- tabela visualmente carregada
- excesso de controles
- formulário longo sem agrupamento
- excesso de informação na mesma tela
- densidade visual ruim

---

## Regras para listagem

A listagem deve priorizar:

- leitura rápida
- nomes claros de colunas ou campos
- status visível
- ações compreensíveis
- vazio elegante quando não houver dados
- CTA claro para criar novo registro

### Pode incluir, se fizer sentido
- busca
- filtro
- ordenação
- paginação simples
- badges de status
- métricas rápidas

### Regra
Só incluir o que melhora o uso real.

---

## Regras para formulários

Formulários de criação e edição devem:

- ter labels claras
- agrupar campos logicamente
- ter estados de erro claros
- ter feedback de sucesso claro
- ter botão de envio bem definido
- ser confortáveis em mobile

### Evitar
- placeholder como única instrução
- campos demais sem hierarquia
- ordem ruim
- botão genérico
- erro sem contexto

---

## Regras para dados

Se o CRUD usar dados reais, o agente deve:

- modelar acesso de forma organizada
- manter queries ou operações em camada apropriada
- tratar erros
- tratar loading
- tratar ausência de dados
- não espalhar a lógica de dados em componentes visuais

### Se o CRUD estiver mockado
Isso deve ser claro no contexto técnico e nas pendências.

---

## Regras para autenticação e permissões

Se o CRUD estiver em área autenticada:

- garantir separação entre área pública e privada
- respeitar o tipo de usuário esperado
- manter permissões simples na V1
- documentar qualquer limitação

### Regra
Se permissão refinada ainda não existir, registrar com honestidade.

---

## Regras para status e fluxo operacional

Se a entidade tiver status, o CRUD deve refletir isso visualmente.

### Exemplos
- novo
- ativo
- em andamento
- concluído
- pendente
- arquivado
- inativo

### O que fazer
- mostrar status de forma legível
- permitir transições quando fizer sentido
- não exagerar na lógica de workflow se a V1 não precisa

---

## Regras para filtros e busca

Adicionar filtros e busca apenas quando houver utilidade real.

### Bons casos de uso
- lista com muitos itens
- operação comercial
- CRM
- painéis com status
- registros com nome, e-mail ou identificador

### Não fazer
- busca complexa sem necessidade
- múltiplos filtros que ninguém vai usar
- UX pesada para um volume pequeno de dados

---

## Regras para empty state

Se não houver registros, o CRUD deve continuar útil.

O empty state deve:
- explicar a ausência de dados
- manter boa aparência
- sugerir próximo passo
- apontar para criação, quando fizer sentido

### Regra
Tela vazia não pode parecer tela quebrada.

---

## Regras para error state

Se algo falhar:
- a mensagem deve ser clara
- o usuário deve entender que houve erro
- o layout deve continuar estável
- deve haver tentativa de recuperação quando fizer sentido

### Evitar
- erro técnico cru
- tela quebrada
- silêncio sem feedback

---

## Regras para success state

Ações importantes do CRUD devem confirmar sucesso quando aplicável.

Exemplos:
- registro criado
- alterações salvas
- item arquivado
- status atualizado

### Regra
O usuário precisa sentir que a ação foi concluída.

---

## Regras para responsividade do CRUD

Mesmo sendo interface operacional, o CRUD deve funcionar bem em mobile dentro do razoável.

### Verificar
- leitura da listagem
- adaptação de tabela ou lista
- formulário em tela pequena
- botões tocáveis
- filtros sem esmagamento
- ações compreensíveis

### Regra
Se a tabela larga não funciona bem, adaptar a estratégia:
- cards
- colunas reduzidas
- rolagem horizontal controlada
- detalhe em outra tela

---

## O que este workflow deve entregar

Ao final, o CRUD deve sair com:

- entidade principal tratada
- listagem funcional
- criação funcional
- edição funcional
- exclusão ou arquivamento, quando necessário
- feedbacks visuais
- estados principais
- estrutura técnica organizada
- interface consistente com a App Factory
- documentação mínima atualizada, se necessário

---

## O que este workflow pode gerar

Este workflow pode gerar:

- tela de listagem
- tela de detalhe
- modal de criação
- modal de edição
- tabela ou lista
- filtros simples
- busca simples
- badges de status
- botões de ação
- feedback de sucesso e erro
- base de integração com banco
- mocks quando o dado real ainda não for obrigatório

---

## O que este workflow NÃO deve fazer

Este workflow não deve:

- criar lógica de negócio complexa não definida
- inventar entidades novas sem contexto
- inflar o modelo de dados
- criar permissões sofisticadas sem necessidade
- transformar uma V1 simples em um sistema pesado
- reconstruir toda a arquitetura sem motivo
- mascarar ausência de integração real sem registrar

---

## Regras de honestidade operacional

Ao final, o agente deve deixar claro:

- o que está real
- o que está mockado
- o que está parcial
- o que ainda depende de banco ou credencial
- o que a V1 cobre
- o que ficou para depois

### Nunca fazer
- fingir CRUD real quando é apenas visual
- esconder limitação de dados
- tratar protótipo de tabela como sistema pronto

---

## Checklist interno deste workflow

Antes de concluir, verificar:

- [ ] a entidade da V1 está clara
- [ ] a listagem existe e está legível
- [ ] a criação funciona
- [ ] a edição funciona, quando aplicável
- [ ] exclusão/arquivamento foi tratado corretamente, quando aplicável
- [ ] loading state existe, quando aplicável
- [ ] empty state existe
- [ ] error state existe
- [ ] success feedback existe
- [ ] mobile foi considerado
- [ ] o CRUD segue o padrão visual da fábrica
- [ ] mocks e pendências estão registrados com honestidade

---

## Comando operacional

Quando este workflow for chamado, o agente deve assumir esta instrução prática:

```text
Gere um CRUD funcional para a entidade ou entidades definidas no projeto, seguindo o padrão da App Factory.

Antes de agir:
1. leia o modelo de dados e os documentos relevantes
2. resuma o que será construído
3. gere Implementation Plan
4. gere Task List

Depois:
- implemente a listagem
- implemente criação
- implemente edição
- implemente exclusão ou arquivamento quando fizer sentido
- trate loading, empty, error e success states
- mantenha a interface clean, consistente e mobile first
- use dados reais ou mocks conforme o estágio do projeto
- registre o que está real, mockado ou pendente
Regra final

Este workflow deve seguir esta lógica:

menos CRUD improvisado
mais operação clara
menos painel feio e pesado
mais interface útil
menos lógica espalhada
mais fluxo organizado