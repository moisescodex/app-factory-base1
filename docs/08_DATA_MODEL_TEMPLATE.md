# Data Model Template

## Objetivo deste documento

Este documento define o modelo operacional de dados da App Factory.

A função dele é transformar necessidades vagas de “salvar informações”, “ter cadastro”, “ter painel”, “ter status” ou “ter login” em uma estrutura de dados clara o suficiente para o agente construir a base do produto sem improvisar.

Este template existe para evitar:
- tabelas mal pensadas
- entidades confusas
- campos desnecessários
- relações mal definidas
- crescimento caótico do banco
- lógica de dados espalhada sem critério

O objetivo não é modelar um sistema gigantesco.
O objetivo é modelar o suficiente para a primeira versão funcionar bem.

---

## Regra principal

**Não modelar mais do que a versão atual precisa.**

A modelagem desta fábrica deve priorizar:
- clareza
- simplicidade
- utilidade real
- expansão prática
- consistência de nomes

Sempre que houver dúvida entre:
- uma modelagem simples que resolve a V1
- uma modelagem sofisticada para cenários futuros incertos

a V1 deve vencer.

---

## Como usar este template

Este documento deve ser preenchido quando o projeto precisar de:
- banco de dados
- autenticação
- registros persistentes
- entidades com relação
- painel com dados reais
- histórico
- uploads associados
- workflow com status
- área autenticada

Se o projeto não precisar salvar dados, isso deve ser explicitamente marcado, e este documento pode ser deixado como “não aplicável nesta versão”.

---

## Instruções de preenchimento

- Não inventar entidades que não foram pedidas.
- Não criar campos “porque talvez um dia precise”.
- Nomear tudo de forma clara.
- Usar termos do negócio real.
- Explicitar relações entre entidades quando existirem.
- Definir o mínimo viável para a primeira versão.
- Marcar o que é obrigatório agora e o que pode ficar para depois.

---

# MODELO DE DADOS OFICIAL DO PROJETO

## 1. Visão geral

### Este projeto precisa salvar dados?
- sim
- não
- talvez depois

### Se sim, por quê?
[Descrever em até 5 linhas]

### Qual é o objetivo principal do banco nesta primeira versão?
Exemplos:
- guardar leads
- guardar usuários
- guardar conteúdo
- registrar ações
- permitir login
- salvar status operacionais
- organizar relacionamento com clientes
- salvar uploads

[Preencher]

### Observação geral
[Preencher]

---

## 2. Entidades principais

Liste abaixo apenas as entidades realmente necessárias na primeira versão.

### Entidade 1 — Nome
[Preencher]

#### O que esta entidade representa?
[Preencher]

#### Por que ela existe?
[Preencher]

#### Esta entidade é obrigatória na V1?
- sim
- não
- talvez

---

### Entidade 2 — Nome
[Preencher]

#### O que esta entidade representa?
[Preencher]

#### Por que ela existe?
[Preencher]

#### Esta entidade é obrigatória na V1?
- sim
- não
- talvez

---

### Entidade 3 — Nome
[Preencher]

#### O que esta entidade representa?
[Preencher]

#### Por que ela existe?
[Preencher]

#### Esta entidade é obrigatória na V1?
- sim
- não
- talvez

---

### Entidade 4 — Nome
[Preencher]

#### O que esta entidade representa?
[Preencher]

#### Por que ela existe?
[Preencher]

#### Esta entidade é obrigatória na V1?
- sim
- não
- talvez

---

### Entidade 5 — Nome
[Preencher]

#### O que esta entidade representa?
[Preencher]

#### Por que ela existe?
[Preencher]

#### Esta entidade é obrigatória na V1?
- sim
- não
- talvez

---

## 3. Campos por entidade

Preencher abaixo os campos principais de cada entidade.

---

## Entidade: [Nome]

### Campos obrigatórios
Listar:
- nome do campo
- tipo de dado
- descrição
- obrigatório ou opcional

### Exemplo de preenchimento
- id — uuid — identificador único — obrigatório
- name — text — nome do registro — obrigatório
- created_at — timestamp — data de criação — obrigatório

### Campos reais desta entidade
[Preencher]

### Quais campos são obrigatórios na criação?
[Preencher]

### Quais campos podem ser opcionais?
[Preencher]

### Há campos derivados ou calculados?
[Descrever]

### Há campos de status?
[Descrever]

---

## Entidade: [Nome]

### Campos reais desta entidade
[Preencher]

### Quais campos são obrigatórios na criação?
[Preencher]

### Quais campos podem ser opcionais?
[Preencher]

### Há campos derivados ou calculados?
[Descrever]

### Há campos de status?
[Descrever]

---

## Entidade: [Nome]

### Campos reais desta entidade
[Preencher]

### Quais campos são obrigatórios na criação?
[Preencher]

### Quais campos podem ser opcionais?
[Preencher]

### Há campos derivados ou calculados?
[Descrever]

### Há campos de status?
[Descrever]

---

## 4. Relações entre entidades

Descrever apenas relações que realmente importam para a V1.

### Relação 1
- entidade origem:
- entidade destino:
- tipo de relação:
  - 1 para 1
  - 1 para muitos
  - muitos para muitos
- explicação:
[Preencher]

### Relação 2
- entidade origem:
- entidade destino:
- tipo de relação:
- explicação:
[Preencher]

### Relação 3
- entidade origem:
- entidade destino:
- tipo de relação:
- explicação:
[Preencher]

### Observações sobre relações
[Preencher]

---

## 5. Fluxo básico dos dados

### Como os dados entram no sistema?
Exemplos:
- formulário
- cadastro manual
- integração
- upload
- criação por admin
- webhook
- automação externa

[Preencher]

### Como os dados são atualizados?
[Preencher]

### Como os dados são exibidos?
[Preencher]

### Como os dados saem do sistema, se aplicável?
Exemplos:
- exportação
- webhook
- envio por e-mail
- sincronização
- dashboard
- relatório

[Preencher]

---

## 6. Tipos de usuário e permissões

### O projeto tem usuários diferentes?
- sim
- não
- talvez depois

### Tipos de usuário
Exemplos:
- admin
- equipe
- cliente
- aluno
- parceiro
- visitante

[Listar]

### O que cada tipo pode ver?
[Descrever]

### O que cada tipo pode criar?
[Descrever]

### O que cada tipo pode editar?
[Descrever]

### O que cada tipo pode excluir?
[Descrever]

### A V1 realmente precisa dessas permissões diferentes?
- sim
- não
- talvez depois

### Observação
Se a V1 não precisa de permissão complexa, manter simples.

---

## 7. Estados e status

### Quais entidades possuem status?
[Listar]

### Quais status existem?
Exemplos:
- novo
- ativo
- inativo
- em andamento
- concluído
- cancelado
- arquivado
- pendente

[Preencher]

### Quais transições de status importam na V1?
[Descrever]

### Existe histórico de mudança de status?
- sim
- não
- talvez depois

---

## 8. Uploads e arquivos

### O projeto precisa salvar arquivos?
- sim
- não
- talvez depois

### Que tipos de arquivo existem?
Exemplos:
- imagem
- PDF
- vídeo
- documento
- avatar
- anexo

[Preencher]

### Esses arquivos pertencem a qual entidade?
[Preencher]

### O arquivo é público ou privado?
[Preencher]

### O upload é obrigatório na V1?
- sim
- não
- talvez

---

## 9. Regras de negócio ligadas aos dados

Liste regras simples e claras.

### Regra 1
[Preencher]

### Regra 2
[Preencher]

### Regra 3
[Preencher]

### Regra 4
[Preencher]

### Regra 5
[Preencher]

Exemplos:
- um lead precisa ter nome e contato
- apenas admin pode excluir registro
- usuário autenticado só vê os próprios dados
- um item concluído não pode voltar para novo sem ação explícita
- um upload precisa estar associado a um registro principal

---

## 10. Necessidades de busca, filtro e ordenação

### O sistema precisa listar dados?
- sim
- não
- talvez depois

### O sistema precisa filtrar dados?
- sim
- não
- talvez depois

### O sistema precisa ordenar dados?
- sim
- não
- talvez depois

### Quais filtros são realmente necessários na V1?
[Preencher]

### Quais ordenações são realmente necessárias na V1?
[Preencher]

### O sistema precisa busca por texto?
- sim
- não
- talvez depois

### Onde isso será usado?
[Preencher]

---

## 11. Auditoria e histórico

### O projeto precisa histórico de ações?
- sim
- não
- talvez depois

### O projeto precisa registrar criação e atualização?
- sim
- não
- obrigatório

### Campos mínimos recomendados
Quando fizer sentido:
- created_at
- updated_at
- created_by
- updated_by

### O projeto precisa log detalhado de mudanças?
- sim
- não
- depois avaliar

### Observação
Na dúvida, manter o mínimo viável de auditoria.

---

## 12. Integrações ligadas ao modelo de dados

### Alguma entidade depende de integração externa?
- sim
- não
- talvez depois

### Quais entidades?
[Preencher]

### Qual integração?
[Preencher]

### O que entra por integração?
[Preencher]

### O que sai por integração?
[Preencher]

### Há fallback se a integração não estiver disponível?
[Descrever]

---

## 13. O que entra agora e o que fica depois

### Entram na V1
[Listar entidades, campos e relações realmente necessárias]

### Ficam para V2 ou depois
[Listar]

### Não decidir agora
[Listar]

---

## 14. Naming e convenções

### Regra de naming
Todos os nomes devem ser:
- claros
- coerentes com o negócio
- fáceis de entender
- sem abreviações obscuras
- consistentes entre interface e banco

### Evitar
- nomes genéricos demais
- campos ambíguos
- mistura de idiomas sem lógica
- campos duplicados com significados parecidos

### Padrão recomendado para campos técnicos
Exemplos comuns:
- id
- created_at
- updated_at
- status
- user_id
- project_id
- lead_id

---

## 15. Resumo executivo do modelo

### Resuma o modelo de dados em até 10 linhas
[Preencher]

### Qual é o menor modelo possível para a V1 funcionar?
[Preencher]

### O que seria exagero modelar agora?
[Preencher]

---

# Mini checklist final do modelo de dados

Antes de considerar este documento pronto, verificar:

- [ ] está claro se o projeto precisa ou não de banco
- [ ] as entidades principais estão listadas
- [ ] os campos essenciais estão definidos
- [ ] as relações importantes estão descritas
- [ ] os tipos de usuário estão descritos, se aplicável
- [ ] os status importantes estão descritos, se aplicável
- [ ] as regras de negócio ligadas aos dados estão descritas
- [ ] o que entra na V1 está claro
- [ ] o que fica para depois está claro
- [ ] não há modelagem inflada sem necessidade

---

## Regras de interpretação para o agente

Ao usar este documento, o agente deve:

1. modelar apenas o que a V1 precisa
2. evitar inventar entidades ou campos sem necessidade
3. manter o banco simples e legível
4. usar nomes claros
5. respeitar relações reais do negócio
6. manter separação entre dado, interface e integração
7. registrar pendências quando o modelo ainda não estiver fechado

---

## Função deste documento dentro da fábrica

Este documento existe para responder:

- quais dados existem
- por que eles existem
- como se relacionam
- quem pode acessar o quê
- quais campos importam
- o que deve ser salvo agora
- o que pode esperar

Sem este documento, o agente tende a improvisar o modelo.
Com este documento, ele consegue estruturar banco, formulários, tabelas e integrações com mais precisão.

---

## Regra final

Todo modelo de dados desta fábrica deve seguir esta lógica:

**menos excesso  
mais utilidade  
menos hipótese futura  
mais necessidade atual  
menos banco inflado  
mais estrutura clara**