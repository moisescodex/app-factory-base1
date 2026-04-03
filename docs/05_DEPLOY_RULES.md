# Deploy Rules

## Objetivo deste documento

Este documento define as regras oficiais de deploy da App Factory.

A função dele é garantir que todo projeto seja preparado para publicação e visualização de forma previsível, segura e organizada, evitando improviso, falhas evitáveis e entregas difíceis de compartilhar.

Este documento existe para alinhar o agente e o operador humano sobre o que significa deixar um projeto realmente pronto para preview e, quando necessário, para produção.

---

## Princípio central do deploy

O deploy desta fábrica deve priorizar:

- simplicidade
- repetibilidade
- previsibilidade
- rapidez de compartilhamento
- segurança básica
- validação antes de publicar

O objetivo não é apenas “subir o projeto”.
O objetivo é deixar o projeto confiável o suficiente para ser aberto por outra pessoa por link, sem parecer quebrado ou inacabado.

---

## Estratégia oficial de deploy

A estratégia padrão desta fábrica é:

- desenvolvimento local
- validação local
- versionamento em Git
- push para repositório
- preview deployment automático
- revisão
- publicação final quando necessário

---

## Plataforma oficial de deploy

### Deploy padrão
Usar **Vercel** como plataforma oficial de deploy.

### Repositório padrão
Usar **GitHub** como origem do código.

### Fluxo padrão
- branch principal para produção
- branches secundárias para preview
- preview URL para revisão e compartilhamento
- produção apenas depois de validação

---

## Objetivo operacional do deploy

Todo deploy deve permitir pelo menos um destes objetivos:

- compartilhar uma versão visualizável com cliente
- validar layout e fluxo em ambiente público
- revisar alterações antes de produção
- evoluir o projeto com segurança
- manter histórico de mudanças

---

## Regra principal

**Nenhum projeto deve ser considerado pronto apenas porque roda localmente.**

Para esta fábrica, “pronto” significa, no mínimo:

- build sem erro
- README atualizado
- `.env.example` presente
- preview deployment possível
- validação visual realizada
- erros óbvios corrigidos

---

## Tipos de ambiente

## 1. Ambiente local
É o ambiente de desenvolvimento.

### Objetivo
- construir
- testar
- ajustar
- validar rapidamente

### Regras
- sempre testar localmente antes de preparar deploy
- não confiar apenas em leitura de código
- abrir o projeto no navegador sempre que possível
- validar os fluxos principais

---

## 2. Ambiente de preview
É o ambiente de revisão e compartilhamento.

### Objetivo
- gerar link público ou compartilhável
- revisar com cliente ou equipe
- validar visual e comportamento fora do ambiente local
- evitar que mudanças cheguem direto em produção

### Regra
Todo projeto da fábrica deve ser preparado prioritariamente para preview deployment.

Preview é a etapa padrão de validação externa.

---

## 3. Ambiente de produção
É o ambiente final do projeto.

### Objetivo
- disponibilizar a versão aprovada
- servir usuários reais
- manter versão estável

### Regra
Produção só deve ser atualizada depois de:
- build validado
- preview revisado
- problemas principais corrigidos

---

## Estratégia de branches

### Regra padrão
Usar uma organização simples e previsível.

### Padrão recomendado
- `main` = produção
- `preview/nome-do-projeto` = preview compartilhável
- `feature/nome-da-tarefa` = desenvolvimento pontual

### Objetivo
Separar:
- trabalho em andamento
- versão de revisão
- versão final

### Evitar
- fazer tudo direto na `main`
- misturar múltiplas alterações sem controle
- criar nomes de branch confusos

---

## Requisitos mínimos antes de qualquer preview deployment

Antes de subir um projeto para preview, ele deve atender estes requisitos:

1. abrir localmente sem erro
2. passar por build sem falha
3. não conter secrets hardcoded
4. conter `.env.example`
5. conter `README.md`
6. ter assets básicos funcionando
7. ter rotas principais acessíveis
8. não apresentar quebra visual grave evidente
9. estar minimamente validado em mobile
10. ter CTA e fluxo principal revisados quando aplicável

---

## Requisitos obrigatórios do repositório

Todo projeto deve conter:

- `README.md`
- `.env.example`

### `README.md`
Deve incluir:
- nome do projeto
- objetivo
- como rodar localmente
- como buildar
- variáveis de ambiente esperadas
- observações relevantes

### `.env.example`
Deve listar todas as variáveis necessárias, sem valores reais.

---

## Regras de variáveis de ambiente

### Regra principal
Nunca commitar secrets reais no repositório.

### Sempre fazer
- usar `.env.example`
- manter nomes claros
- usar o painel de environment variables da plataforma de deploy quando necessário
- separar corretamente variáveis públicas e privadas

### Nunca fazer
- colocar segredo direto no código
- subir chaves reais para GitHub
- usar valor sensível dentro de componente client-side sem necessidade

---

## Regra para build

Todo projeto deve buildar antes de ser considerado apto para deploy.

### O que verificar
- erros de compilação
- erros de tipagem relevantes
- imports quebrados
- assets ausentes
- páginas com falhas de renderização
- dependências incorretas

### Regra
Se o build falha, o projeto não está pronto para preview.

---

## Regra para validação visual

Antes do deploy, validar visualmente no navegador:

- home ou tela principal
- principal CTA
- navegação
- menu mobile
- formulários principais
- imagens e ícones
- responsividade básica
- estados principais

### Regra
Não confiar apenas em “parece certo pelo código”.

---

## Regra para validação funcional mínima

Antes do preview, verificar o fluxo mais importante do projeto.

Exemplos:
- abrir a landing page
- preencher um formulário
- navegar entre páginas
- abrir menu
- entrar na área autenticada, se houver
- carregar dados principais, se houver

### Regra
O fluxo principal do app deve funcionar de ponta a ponta, mesmo que com mocks em versões iniciais.

---

## Regras para preview deployment

### O preview deve ser usado para:
- revisão visual
- compartilhamento com cliente
- validação de layout
- validação de comportamento
- comparação entre versões

### O preview não deve ser tratado como:
- ambiente definitivo de produção
- substituto total de QA
- espaço para subir projeto claramente quebrado

### Regra
Toda versão enviada para preview deve ser minimamente apresentável.

---

## Regras para produção

Produção deve receber apenas versões:
- revisadas
- estáveis
- minimamente testadas
- visualmente aprovadas
- sem erros evidentes

### Não publicar em produção
- protótipos brutos
- telas quebradas
- flows incompletos que parecem finalizados
- versões sem validação mínima

---

## Regras para projetos com integração

Se o projeto tiver integração com:
- Supabase
- e-mail
- calendário
- webhook
- embed
- APIs externas

deve-se verificar antes do deploy:

- se as envs existem
- se a ausência de credencial tem fallback seguro
- se o projeto falha com elegância
- se o usuário não fica sem feedback em caso de erro

### Regra
Quando a integração real ainda não estiver pronta, usar:
- mocks
- placeholders
- mensagens claras
- fallback seguro

---

## Regras para assets

Antes do deploy, verificar:
- logos
- ícones
- imagens
- fontes
- arquivos públicos
- placeholders

### Evitar
- links quebrados
- imagens faltando
- favicon ausente sem necessidade
- conteúdo visual improvisado em versão que será compartilhada

---

## Regras para domínio

### Domínio customizado
Só configurar domínio customizado quando:
- o projeto estiver estável
- a estrutura estiver aprovada
- houver necessidade real de apresentação ou produção

### Regra
Para validação inicial, preview URL padrão é suficiente.

Isso reduz fricção e acelera o processo.

---

## Regras para rollback prático

Se uma alteração quebrar o projeto:

- não insistir em publicar a versão defeituosa
- identificar a mudança que causou o problema
- corrigir ou voltar à versão funcional
- manter o fluxo simples

### Regra
Estabilidade mínima é mais importante que pressa cega.

---

## Regras para documentação de deploy

Todo projeto deve registrar minimamente:

- como rodar localmente
- quais envs precisa
- como buildar
- como gerar preview
- o que falta para produção, se houver

### Objetivo
Permitir que o projeto seja retomado ou entregue sem depender de memória.

---

## Regras para QA antes de compartilhar link

Antes de mandar qualquer link para cliente, verificar:

- primeira impressão visual
- menu mobile
- CTA principal
- legibilidade
- imagens
- seções principais
- responsividade
- ausência de erro visual grave
- ausência de console error grave, quando aplicável

### Regra
Se você não abrir o link antes de mandar, o processo está errado.

---

## Regras de segurança mínima

Todo deploy deve respeitar segurança básica.

### Sempre fazer
- ocultar segredos
- usar envs
- evitar expor dados sensíveis
- proteger área autenticada quando necessário
- limitar dano em integrações ainda não finalizadas

### Nunca fazer
- publicar credenciais
- expor dados internos sem necessidade
- tratar preview como ambiente descontrolado

---

## Checklist mínimo de pronto para preview

Um projeto só está pronto para preview quando:

- builda sem erro
- roda localmente
- possui README
- possui `.env.example`
- tem estrutura minimamente estável
- fluxo principal funciona
- interface está apresentável
- mobile foi revisado
- assets principais estão corretos
- link pode ser compartilhado sem constrangimento técnico ou visual

---

## Checklist mínimo de pronto para produção

Um projeto só está pronto para produção quando:

- preview foi revisado
- erros principais foram corrigidos
- envs reais foram configuradas com segurança
- fluxo principal está funcional
- a interface está aprovada
- não há falhas evidentes de navegação
- o projeto tem estabilidade suficiente para uso real

---

## O que deve ser evitado sempre

Evitar sempre:
- deploy direto na produção sem revisão
- preview de projeto claramente quebrado
- commit com secret
- build falhando
- mandar link sem abrir antes
- ignorar mobile
- esquecer `.env.example`
- esquecer README
- depender de memória para setup
- chamar de “pronto” um projeto que só funciona na sua máquina

---

## Função deste documento dentro da fábrica

Este documento existe para garantir que o agente saiba:

- quando um projeto está ou não está pronto para deploy
- quais pré-requisitos devem ser verificados
- como tratar preview e produção
- como evitar falhas simples, mas graves
- como transformar código em entrega compartilhável

Sem este documento, o agente pode “terminar de construir” sem realmente preparar a entrega.
Com este documento, ele entende que deploy é parte da qualidade final do projeto.

---

## Regra final

Toda decisão de deploy deve seguir esta lógica:

**primeiro funcionar  
depois buildar  
depois validar  
depois compartilhar  
só então publicar como definitivo**