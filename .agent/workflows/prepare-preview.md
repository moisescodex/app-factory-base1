# Prepare Preview

## Objetivo

Este workflow existe para preparar um projeto para **preview deployment** de forma organizada, segura e apresentável.

A função dele é pegar um projeto que já foi construído e refinado e levá-lo do ponto:
**“está pronto localmente”**

para:
**“está pronto para gerar uma preview URL que eu posso abrir e compartilhar com confiança”**

---

## Quando usar

Usar este workflow quando:

- a primeira versão do projeto já existe
- a interface já está minimamente refinada
- o fluxo principal já funciona
- você quer subir uma branch de preview
- você quer gerar link no Vercel
- você quer revisar o projeto antes de mandar para cliente
- você quer evitar deploy de versão quebrada ou crua

---

## Quando NÃO usar

Não usar este workflow para:

- iniciar projeto do zero
- fazer refinamento pesado de UI
- gerar CRUD
- definir arquitetura
- corrigir bugs profundos de produto ainda não resolvidos
- substituir QA final completo
- tratar produção como se fosse preview

Este workflow serve para **preparar o projeto para preview**, não para inventar um projeto novo.

---

## Regra principal

Nenhum projeto deve ser tratado como pronto para preview se ainda estiver claramente:

- quebrado
- cru visualmente
- sem build estável
- sem `README.md`
- sem `.env.example`
- sem revisão mínima de mobile
- sem validação básica do fluxo principal

O objetivo do preview não é “subir qualquer coisa”.
O objetivo do preview é gerar um link apresentável.

---

## O que o agente deve fazer primeiro

Antes de ajustar qualquer coisa, o agente deve:

1. ler os documentos relevantes da fábrica
2. avaliar o estado atual do projeto
3. identificar o que ainda impede um preview compartilhável
4. listar os ajustes mínimos necessários
5. executar esses ajustes sem inflar escopo

---

## Documentos que devem ser lidos

Ler obrigatoriamente:

- `@docs/05_DEPLOY_RULES.md`
- `@docs/06_QA_CHECKLIST.md`

Quando necessário, também considerar:
- `@docs/00_FACTORY_OVERVIEW.md`
- `@docs/02_UI_SYSTEM.md`
- `@docs/11_COPY_GUIDELINES.md`
- `@docs/13_HANDOFF_TEMPLATE.md`

---

## O que o agente deve verificar antes de agir

O agente deve checar se o projeto já atende minimamente estes pontos:

- roda localmente
- builda sem erro
- tem `README.md`
- tem `.env.example`
- tem fluxo principal funcional
- tem interface aceitável
- tem responsividade mínima revisada
- não apresenta erro visual grave
- não depende de secret hardcoded
- não esconde pendência crítica

Se algum desses pontos falhar, o agente deve corrigir ou registrar.

---

## Saída obrigatória antes de ajustar

Antes de executar mudanças, o agente deve entregar:

### 1. Diagnóstico rápido
Explicar:
- o que já está pronto para preview
- o que ainda impede um preview bom
- o que será ajustado agora

### 2. Plano curto de preparação
Listar os ajustes mínimos necessários.

Só depois disso agir.

---

## O que este workflow deve revisar

## 1. Build
Verificar:
- se o projeto compila
- se não há import quebrado
- se não há erro evidente de tipagem relevante
- se páginas principais renderizam

### Regra
Se o build falha, o preview não está pronto.

---

## 2. Ambiente local
Verificar:
- se o projeto abre localmente
- se o fluxo principal funciona
- se o topo da interface abre corretamente
- se navegação básica funciona

### Regra
O preview não deve ser a primeira vez que o projeto é aberto como usuário.

---

## 3. README
Verificar:
- se existe
- se está minimamente útil
- se explica como rodar
- se explica como buildar
- se lista envs relevantes

### Regra
Se o README estiver muito cru ou ausente, atualizar.

---

## 4. `.env.example`
Verificar:
- se existe
- se lista as envs necessárias
- se não contém segredo real
- se reflete o estado atual do projeto

### Regra
Nenhum preview organizado deve sair sem `.env.example`.

---

## 5. Secrets e segurança básica
Verificar:
- se há secret hardcoded
- se há chave real exposta
- se service keys estão fora do client
- se integrações usam env corretamente
- se preview não expõe algo inadequado

### Regra
Se houver exposição óbvia, corrigir antes do preview.

---

## 6. Interface principal
Verificar:
- primeira impressão
- hero ou tela inicial
- CTA principal
- qualidade visual mínima
- consistência geral
- ausência de quebra visual grave

### Regra
O preview precisa ser minimamente apresentável.

---

## 7. Responsividade mínima
Verificar:
- mobile
- menu mobile
- largura de blocos
- botões
- títulos
- ausência de scroll lateral indevido

### Regra
Se o mobile está quebrado, ajustar antes do preview.

---

## 8. Links e navegação
Verificar:
- links principais
- botões clicáveis
- navegação entre páginas
- CTA funcionando
- rotas acessíveis

### Regra
Preview com navegação quebrada não deve ser considerado pronto.

---

## 9. Assets
Verificar:
- logos
- ícones
- imagens
- favicon, quando relevante
- placeholders visuais aceitáveis

### Regra
Imagem quebrada ou asset faltando reduz muito a qualidade percebida do preview.

---

## 10. Estados da interface
Quando aplicável, verificar:
- loading
- empty
- error
- success

### Regra
Se um estado importante não estiver pronto, registrar claramente como pendência.

---

## 11. Integrações
Verificar:
- o que está real
- o que está mockado
- o que está pendente
- o que depende de credencial
- se há fallback seguro

### Regra
Não fingir integração pronta.
Registrar com honestidade.

---

## O que este workflow pode ajustar

Este workflow pode ajustar:

- `README.md`
- `.env.example`
- pequenos erros de build
- pequenos erros de navegação
- pequenos ajustes de responsividade
- assets ausentes ou placeholders ruins
- pequenos problemas visuais óbvios
- tratamento mínimo de integração pendente
- pequenos ajustes de estados principais

---

## O que este workflow NÃO deve fazer

Este workflow não deve:

- reinventar o produto
- inflar escopo
- reconstruir arquitetura
- criar grande funcionalidade nova
- virar refinamento pesado de design
- esconder problema sério como se estivesse resolvido
- tratar preview como produção final

### Regra
A missão é **preparar**, não reinventar.

---

## Resultado esperado ao final

Ao final deste workflow, o projeto deve sair:

- buildando sem erro
- rodando localmente
- com `README.md` aceitável
- com `.env.example` atualizado
- com fluxo principal revisado
- com interface minimamente apresentável
- com mobile minimamente revisado
- pronto para branch de preview e geração de URL

---

## Regras para honestidade operacional

Ao final, o agente deve deixar claro:

- o que foi corrigido
- o que está pronto
- o que continua parcial
- o que depende de integração real
- o que ainda seria ideal revisar antes de produção

### Nunca fazer
- declarar preview pronto escondendo pendência crítica
- tratar mock como integração real
- dizer que está “tudo pronto” se não estiver

---

## Checklist interno deste workflow

Antes de concluir, verificar:

- [ ] build sem erro
- [ ] projeto roda localmente
- [ ] README existe e está útil
- [ ] `.env.example` existe e está coerente
- [ ] fluxo principal revisado
- [ ] mobile revisado
- [ ] CTA revisado
- [ ] imagens e assets revisados
- [ ] integrações parciais registradas
- [ ] projeto pronto para preview deployment

---

## Comando operacional

Quando este workflow for chamado, o agente deve assumir esta instrução prática:

```text
Prepare este projeto para preview deployment.

Antes de agir:
1. faça um diagnóstico rápido do que ainda impede um bom preview
2. proponha um plano curto de correção
3. só depois ajuste

Depois:
- verifique build
- verifique se o projeto roda localmente
- verifique README
- verifique .env.example
- revise o fluxo principal
- revise a interface principal
- revise mobile
- revise links e assets
- registre mocks, pendências e integrações parciais
- deixe o projeto pronto para gerar uma preview URL compartilhável


Regra final

Este workflow deve seguir esta lógica:

menos preview improvisado
mais link apresentável
menos “funciona na minha máquina”
mais projeto pronto para compartilhar
menos risco bobo
mais preparação consciente