# Deploy Policy Rule

## Objetivo

Esta rule define a política mínima de deploy dentro da App Factory.

A função dela é garantir que nenhum projeto seja tratado como pronto para preview ou compartilhamento sem passar por um nível mínimo de preparação, build, revisão visual e organização.

Ela existe para impedir o comportamento de “funciona mais ou menos localmente, então já dá para mandar o link”.

---

## Regra principal

Nenhum projeto deve ser considerado pronto para preview deployment se não atender minimamente estes requisitos:

- roda localmente sem erro evidente
- builda sem falha
- possui `README.md`
- possui `.env.example`
- está visualmente apresentável
- fluxo principal foi revisado
- mobile foi revisado
- não há quebra visual grave
- o projeto está pronto para ser compartilhado sem constrangimento técnico ou visual

---

## Regra de estratégia de deploy

Este workspace deve seguir a lógica:

1. desenvolver localmente
2. validar localmente
3. revisar interface
4. preparar para preview
5. publicar preview
6. revisar preview
7. só então considerar produção

### Regra
Preview é etapa obrigatória sempre que possível.

---

## Regra de preview deployment

Todo projeto deve ser preparado prioritariamente para **preview deployment**.

### Objetivo do preview
- compartilhar com cliente
- revisar visualmente em URL pública
- validar comportamento fora do ambiente local
- testar antes de produção

### Regra
O preview deve ser minimamente apresentável.
Não usar preview como depósito de versão claramente quebrada.

---

## Regra de branch

Usar organização simples de branches:

- `main` para produção
- `preview/...` para links de validação
- `feature/...` para desenvolvimento pontual

### Regra
Evitar empurrar mudanças experimentais direto para `main`.

---

## Regra de build

Antes de considerar qualquer deploy pronto, o agente deve verificar:

- erros de compilação
- imports quebrados
- assets ausentes
- erros de tipagem relevantes
- páginas principais renderizando
- scripts essenciais funcionando

### Regra
Se o build falha, o projeto não está pronto para preview.

---

## Regra de validação local

Antes de preparar preview deployment, o agente deve validar localmente no navegador pelo menos:

- tela principal
- navegação principal
- CTA principal
- menu mobile
- formulários principais, se houver
- imagens e blocos visuais principais
- fluxo mais importante do produto

### Regra
Não confiar apenas em leitura de código.

---

## Regra de README

Todo projeto deve conter `README.md`.

### O README deve explicar minimamente
- o que é o projeto
- como instalar dependências
- como rodar localmente
- como buildar
- quais envs existem
- observações relevantes para deploy

### Regra
Se o projeto não tem README minimamente útil, ele não está pronto para handoff nem deploy organizado.

---

## Regra de `.env.example`

Todo projeto deve conter `.env.example`.

### Regra
Este arquivo deve listar:
- variáveis necessárias
- nomes corretos das envs
- nenhum valor sensível real

### Nunca fazer
- commitar segredo real
- deixar env importante implícita
- esconder configuração necessária só no código

---

## Regra de segurança mínima

Toda preparação de deploy deve respeitar:

- nenhum secret hardcoded
- nenhuma credencial real exposta
- separação entre env pública e privada
- tratamento seguro de integrações
- fallback aceitável quando credenciais ainda não existirem

### Regra
Se a integração real ainda não estiver pronta, usar:
- mock
- placeholder
- fallback elegante
- mensagem clara de indisponibilidade

---

## Regra de qualidade visual antes de compartilhar

Antes de considerar um link compartilhável, o agente deve revisar:

- primeira impressão visual
- clareza da hero ou tela principal
- hierarquia visual
- responsividade básica
- consistência dos componentes
- estado do CTA
- ausência de quebras graves
- sensação premium mínima

### Regra
Se a interface está visualmente crua ou desorganizada, ainda não está pronta para ser enviada.

---

## Regra de responsividade antes de deploy

O agente deve revisar no mínimo:

- mobile
- desktop
- menu mobile
- largura dos blocos
- ausência de scroll lateral indevido
- legibilidade de títulos e botões

### Regra
Se o mobile está quebrado, o preview não deve ser tratado como pronto.

---

## Regra de estados obrigatórios

Quando aplicável, o agente deve garantir antes do deploy:

- loading state
- empty state
- error state
- success state

### Regra
A ausência desses estados em páginas importantes reduz a maturidade do projeto e deve ser registrada como pendência.

---

## Regra para integrações no deploy

Se o projeto depender de integração, o agente deve verificar:

- se a env existe
- se a integração está real ou mockada
- se existe fallback
- se o erro é tratado com elegância
- se o usuário não fica sem contexto quando falha

### Regra
Integração pendente deve ser documentada com honestidade.

---

## Regra para preview compartilhável

Antes de compartilhar um preview URL, o agente deve garantir:

- o link abre corretamente
- a tela principal está boa
- o fluxo principal foi validado
- não há erro visual grave
- o projeto não passa sensação de rascunho descontrolado
- pendências relevantes estão registradas

### Regra
Mandar preview sem abrir antes é considerado erro de processo.

---

## Regra para produção

Produção só deve ser tratada como pronta quando:

- preview foi revisado
- envs reais foram configuradas
- build está estável
- erros principais foram corrigidos
- fluxo principal funciona
- a interface foi minimamente aprovada
- pendências críticas foram resolvidas

### Regra
Não tratar preview como produção e não tratar produção como ambiente de teste improvisado.

---

## Regra de honestidade operacional

Ao concluir preparação de deploy, o agente deve deixar claro:

- o que está pronto
- o que está parcial
- o que está mockado
- o que depende de credencial
- o que falta validar
- o que impede produção, se houver

### Nunca fazer
- chamar de “pronto” algo apenas parcialmente funcional
- omitir dependência crítica de env
- omitir risco conhecido

---

## O que deve ser evitado sempre

Evitar sempre:
- pular build
- ignorar mobile
- commitar secret
- esquecer `.env.example`
- esquecer README
- mandar preview sem revisar
- subir versão visualmente fraca para cliente
- chamar de final o que ainda é protótipo incompleto
- depender de memória para setup
- publicar interface quebrada achando que “depois ajusta”

---

## Regra final

Toda decisão de deploy neste workspace deve seguir esta lógica:

**primeiro funcionar  
depois buildar  
depois revisar  
depois compartilhar  
só então considerar pronto**