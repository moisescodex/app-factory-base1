# Handoff Template

## Objetivo deste documento

Este documento define o modelo oficial de handoff da App Factory.

A função dele é organizar, de forma clara e prática, o que foi construído, como o projeto funciona, o que já está pronto, o que ainda falta, quais variáveis existem, quais integrações estão ativas e o que a próxima pessoa precisa saber para continuar, revisar ou operar o projeto.

Este documento existe para evitar:
- dependência de memória
- entrega confusa
- projeto “sem contexto”
- handoff verbal demais
- perda de informação entre etapas
- dificuldade para retomar o trabalho depois
- confusão entre o que está pronto e o que ainda é pendência

O objetivo não é escrever um relatório longo.
O objetivo é fazer uma passagem de bastão clara, objetiva e operacional.

---

## Regra principal

**Nenhum projeto deve ser entregue apenas com “o link e o código”.**

Para esta fábrica, entregar bem significa deixar claro:

- o que foi construído
- o que funciona
- o que ainda não funciona
- como rodar
- como publicar
- quais envs existem
- quais integrações estão reais, mockadas ou pendentes
- quais são os próximos passos recomendados

Sem isso, o projeto fica dependente de contexto invisível.

---

## Como usar este template

Este template deve ser preenchido sempre que acontecer pelo menos uma destas situações:

- finalizar uma V1
- compartilhar com cliente
- passar para outro desenvolvedor
- retomar depois de alguns dias
- apresentar internamente
- encerrar uma etapa
- entregar preview com contexto
- preparar avanço para produção

### Regra
Mesmo em projetos pequenos, este documento deve existir de forma resumida.

---

## Instruções de preenchimento

- Escrever de forma prática.
- Não usar linguagem vaga.
- Não exagerar na explicação.
- Dizer claramente o que está pronto e o que não está.
- Separar fato de pendência.
- Facilitar retomada do projeto sem precisar perguntar tudo de novo.

---

# HANDOFF OFICIAL DO PROJETO

## 1. Identificação do projeto

### Nome do projeto
[Preencher]

### Cliente ou marca
[Preencher]

### Tipo de projeto
[Preencher]

### Data deste handoff
[Preencher]

### Responsável por este handoff
[Preencher]

### Status atual do projeto
Escolher o mais próximo:
- V1 concluída
- V1 funcional
- em validação
- em preview
- aguardando ajustes
- pronto para próxima fase
- pronto para produção
- parcial

---

## 2. Resumo executivo

### O que foi construído neste projeto?
[Descrever em até 10 linhas]

### Qual é a finalidade principal do projeto?
[Preencher]

### O que já está funcionando?
[Preencher]

### O que ainda não está finalizado?
[Preencher]

### O que define o estado atual do projeto?
[Preencher]

---

## 3. Entregáveis realizados

Liste abaixo o que foi efetivamente entregue.

### Itens entregues
Exemplos:
- landing page
- dashboard
- tela de login
- formulário
- integração com banco
- estrutura de auth
- preview URL
- fluxo de navegação
- UI refinada
- componentes base
- estados de loading/error/empty

[Listar]

### O que foi construído de forma real?
[Listar]

### O que foi construído com mock?
[Listar]

### O que foi apenas preparado para futura implementação?
[Listar]

---

## 4. Estrutura do projeto

### Stack usada
[Preencher]

Exemplo:
- Next.js
- TypeScript
- Tailwind
- Supabase
- Vercel

### Estrutura principal de pastas
[Descrever]

Exemplo:
- app/
- components/
- hooks/
- lib/
- services/
- supabase/
- docs/

### Observações arquiteturais importantes
[Preencher]

### Há algum ponto da arquitetura que merece atenção?
[Preencher]

---

## 5. Páginas e fluxos principais

Liste as páginas importantes e o que cada uma faz.

### Página / fluxo 1
- nome:
- função:
- status:
- observações:

### Página / fluxo 2
- nome:
- função:
- status:
- observações:

### Página / fluxo 3
- nome:
- função:
- status:
- observações:

### Página / fluxo 4
- nome:
- função:
- status:
- observações:

### Página / fluxo 5
- nome:
- função:
- status:
- observações:

### Fluxo principal validado
[Descrever]

### Fluxos ainda não validados
[Descrever]

---

## 6. UI e experiência

### Como a interface foi construída?
[Descrever brevemente]

### Qual padrão visual foi seguido?
[Preencher]

Exemplos:
- clean
- premium
- minimalista
- mobile first
- comercial
- operacional

### O mobile foi revisado?
- sim
- não
- parcialmente

### O que foi refinado visualmente?
[Preencher]

### Há pontos de UI ainda pendentes?
[Preencher]

---

## 7. Dados, banco e autenticação

### O projeto usa banco de dados?
- sim
- não
- parcialmente

### O projeto usa autenticação?
- sim
- não
- preparada apenas
- mockada

### Quais entidades principais existem?
[Listar]

### O que está realmente conectado?
[Preencher]

### O que ainda está mockado?
[Preencher]

### Há alguma regra importante de acesso ou permissões?
[Descrever]

---

## 8. Integrações

Liste as integrações relevantes.

### Integração 1
- nome:
- finalidade:
- status:
  - real
  - mockada
  - parcial
  - pendente
- observações:

### Integração 2
- nome:
- finalidade:
- status:
- observações:

### Integração 3
- nome:
- finalidade:
- status:
- observações:

### O que já está integrado de verdade?
[Preencher]

### O que ainda depende de credencial, chave ou setup externo?
[Preencher]

### Há fallback implementado?
[Descrever]

---

## 9. Variáveis de ambiente

### O projeto usa variáveis de ambiente?
- sim
- não

### Quais envs existem?
[Listar]

Exemplo:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY

### O `.env.example` está atualizado?
- sim
- não
- parcialmente

### Há env crítica ainda faltando?
[Preencher]

### Há risco de configuração incorreta?
[Descrever]

---

## 10. Deploy e links

### O projeto roda localmente?
- sim
- não
- parcialmente

### O projeto builda sem erro?
- sim
- não
- parcialmente

### O projeto já foi publicado?
- sim
- não
- apenas preview

### Link de preview
[Preencher]

### Link de produção, se houver
[Preencher]

### Plataforma de deploy
[Preencher]

### Observações sobre deploy
[Preencher]

### Há algo que precisa ser ajustado antes de produção?
[Preencher]

---

## 11. QA e validação

### O projeto passou por QA?
- sim
- não
- parcialmente

### O que foi validado?
[Listar]

Exemplos:
- abertura da home
- menu mobile
- navegação
- formulário
- layout mobile
- estados principais
- preview URL

### O que ainda precisa ser validado?
[Listar]

### Há bugs conhecidos?
[Descrever]

### Há limitações conhecidas?
[Descrever]

---

## 12. Pendências

### Pendências técnicas
[Listar]

### Pendências visuais
[Listar]

### Pendências de conteúdo
[Listar]

### Pendências de integração
[Listar]

### Pendências de decisão do cliente
[Listar]

### O que impede considerar o projeto finalizado?
[Descrever]

---

## 13. Próximos passos recomendados

### Próximo passo imediato
[Preencher]

### Próximos passos de curto prazo
[Listar]

### Próximos passos de evolução
[Listar]

### O que deve entrar em V2, não agora?
[Listar]

---

## 14. Materiais relacionados

### Documentos importantes deste projeto
[Listar]

Exemplos:
- briefing
- page specs
- data model
- prompt mestre
- documentação de integração

### Onde esses materiais estão?
[Preencher]

### Há links úteis de referência?
[Preencher]

---

## 15. Instruções de retomada

### Se alguém for retomar este projeto, por onde deve começar?
[Descrever]

### O que deve ser lido primeiro?
[Listar]

### O que deve ser verificado primeiro?
[Listar]

### O que não pode ser ignorado?
[Listar]

### O que está mais sensível ou mais fácil de quebrar?
[Descrever]

---

## 16. Resumo final em linguagem direta

### Este projeto hoje está em que ponto?
[Preencher]

### O que já dá para mostrar ou usar?
[Preencher]

### O que ainda é parcial ou provisório?
[Preencher]

### Qual seria a próxima ação mais inteligente?
[Preencher]

---

# Mini checklist final do handoff

Antes de considerar este handoff pronto, verificar:

- [ ] está claro o que foi construído
- [ ] está claro o que funciona
- [ ] está claro o que ainda não funciona
- [ ] a stack está documentada
- [ ] as integrações estão com status definido
- [ ] as envs estão listadas
- [ ] os links estão registrados
- [ ] as pendências estão listadas
- [ ] os próximos passos estão claros
- [ ] alguém conseguiria retomar o projeto só lendo este documento

---

## Regras de interpretação para o agente

Ao gerar ou usar este handoff, o agente deve:

1. diferenciar claramente o que está pronto do que é pendência
2. não inflar a entrega além do que existe
3. registrar mocks, parciais e integrações pendentes com honestidade
4. facilitar a retomada por outra pessoa
5. deixar claros os próximos passos
6. deixar claro o estado real do projeto
7. evitar handoff genérico ou excessivamente verbal

---

## Função deste documento dentro da fábrica

Este documento existe para garantir que o projeto não fique preso na cabeça de quem construiu.

Ele responde:
- o que foi feito
- como está estruturado
- o que já roda
- o que ainda falta
- como continuar
- o que revisar
- onde estão os pontos de atenção

Sem este documento, a passagem de contexto é fraca.
Com este documento, o projeto se torna mais operacional, retomável e entregável.

---

## Regra final

Todo handoff desta fábrica deve seguir esta lógica:

**menos memória informal  
mais contexto registrado  
menos “acho que está pronto”  
mais estado real do projeto  
menos ambiguidade  
mais passagem de bastão clara**