# QA Final

## Objetivo

Este workflow existe para executar a revisão final de qualidade de um projeto antes de ele ser tratado como pronto para preview compartilhável, apresentação a cliente ou avanço para produção.

A função dele é pegar um projeto que já foi:
- construído
- refinado
- preparado para preview

e validar se ele realmente está bom o suficiente para ser:
- aberto por outra pessoa
- apresentado com confiança
- usado como base séria para próximos passos

Este workflow existe para impedir o erro clássico:
**“já foi feito, então já está pronto.”**

---

## Quando usar

Usar este workflow quando:

- a V1 já foi construída
- a interface já foi refinada
- o projeto já foi preparado para preview
- você quer fazer a última revisão antes de compartilhar o link
- você quer reduzir o risco de mandar algo cru ou quebrado
- você quer validar o projeto com olhar de apresentação e uso real

---

## Quando NÃO usar

Não usar este workflow para:

- iniciar projeto do zero
- definir arquitetura
- criar funcionalidade grande
- fazer modelagem de dados
- substituir planejamento
- preparar deploy do zero
- fazer apenas um bugfix isolado

Este workflow é de **revisão final**, não de construção inicial.

---

## Regra principal

Nenhum projeto deve ser considerado pronto para ser compartilhado só porque:
- buildou
- abriu localmente
- “parece estar funcionando”

Para esta App Factory, pronto significa:

- parece bom
- funciona bem o suficiente
- está coerente com o padrão da fábrica
- está aceitável no mobile
- tem CTA e fluxo principal claros
- não apresenta erro visual grave
- não passa sensação de projeto improvisado
- pode ser aberto com confiança

---

## O que o agente deve fazer primeiro

Antes de executar ajustes, o agente deve:

1. ler os documentos de QA e qualidade visual
2. revisar o projeto com olhar de usuário final
3. revisar o projeto com olhar de apresentação comercial
4. identificar os problemas mais relevantes
5. classificar o que é:
   - crítico
   - importante
   - melhoria futura

---

## Documentos que devem ser lidos

Ler obrigatoriamente:

- `@docs/05_DEPLOY_RULES.md`
- `@docs/06_QA_CHECKLIST.md`

Também considerar, quando necessário:

- `@docs/02_UI_SYSTEM.md`
- `@docs/03_ANIMATION_GUIDE.md`
- `@docs/11_COPY_GUIDELINES.md`
- `@docs/12_EMBEDS_AND_EXTERNALS.md`

---

## Saída obrigatória antes de agir

Antes de ajustar qualquer coisa, o agente deve entregar:

### 1. Diagnóstico rápido
Explicar:
- o que está bom
- o que está fraco
- o que impede o projeto de parecer realmente pronto

### 2. Lista priorizada de ajustes
Separar o que é:
- crítico
- importante
- opcional

### 3. Plano curto de revisão final
Explicar o que será corrigido agora.

Só depois disso agir.

---

## Áreas obrigatórias de validação

O agente deve revisar obrigatoriamente estas áreas:

## 1. Primeira impressão visual

Verificar:
- a tela principal parece profissional?
- a interface parece limpa?
- há hierarquia clara?
- a dobra inicial está forte?
- o visual transmite produto bem acabado?
- o projeto parece algo que pode ser mostrado com confiança?

### Problemas típicos
- interface crua
- visual genérico demais
- bloco principal fraco
- CTA escondido
- excesso de elementos
- falta de respiro

### Regra
Se a primeira impressão estiver fraca, o projeto ainda não está pronto.

---

## 2. Hierarquia e clareza

Verificar:
- o que é principal está óbvio?
- títulos e subtítulos estão claros?
- o olhar do usuário é guiado corretamente?
- existe excesso de informação competindo?
- a ordem das seções faz sentido?

### Regra
A interface precisa ser entendida rapidamente.

---

## 3. Responsividade

Verificar:
- mobile
- tablet, quando relevante
- desktop

### Em mobile, revisar:
- títulos
- botões
- espaçamento
- seções
- cards
- menu mobile
- formulários
- scroll lateral

### Regra
Mobile ruim reprova o projeto, mesmo que desktop esteja bonito.

---

## 4. Navegação e links

Verificar:
- links principais
- CTA
- header
- menu mobile
- navegação entre páginas
- botões
- rotas

### Regra
Nada importante deve parecer clicável sem funcionar.

---

## 5. Componentes principais

Verificar:
- botões
- inputs
- cards
- tabelas
- listas
- modais
- badges
- headers
- estados vazios
- mensagens de erro e sucesso

### O que analisar
- consistência visual
- consistência de comportamento
- proporção
- padding
- hierarquia
- sensação de sistema único

### Regra
Se os componentes parecem de produtos diferentes, a interface não está madura.

---

## 6. CTA e fluxo principal

Verificar:
- qual é o CTA principal
- se ele está claro
- se ele está visível
- se o texto dele faz sentido
- se ele aparece nos pontos certos
- se ele funciona
- se o fluxo principal realmente pode ser concluído

### Regra
Se o usuário não sabe o próximo passo, a tela ainda não está pronta.

---

## 7. Formulários

Quando houver formulários, revisar:

- labels
- ordem dos campos
- feedback de foco
- mensagens de erro
- mensagens de sucesso
- botão final
- experiência mobile
- clareza do envio

### Regra
Se o usuário pode travar no formulário por falta de clareza, ajustar antes de compartilhar.

---

## 8. Estados da interface

Verificar, quando aplicável:

- loading state
- empty state
- error state
- success state
- disabled state

### O que observar
- se o estado existe
- se é claro
- se mantém elegância
- se orienta o usuário
- se parece bug ou parece comportamento esperado

### Regra
Tela importante sem estados preparados deve ser tratada como pendência relevante.

---

## 9. Copy e conteúdo

Verificar:
- título principal
- subtítulos
- CTA
- textos de apoio
- textos em cards
- mensagens de erro
- mensagens de sucesso
- empty states

### O que observar
- clareza
- objetividade
- escaneabilidade
- tom coerente
- ausência de texto fraco ou genérico
- ausência de placeholder ruim

### Regra
UI boa com copy ruim ainda é experiência fraca.

---

## 10. Animações e microinterações

Verificar:
- hover
- feedback de clique
- transições
- loading
- entradas de elementos
- comportamento geral do movimento

### O que observar
- se está suave
- se está discreto
- se melhora a experiência
- se está exagerado
- se está inconsistente

### Regra
Animação deve elevar a qualidade, não chamar mais atenção que a interface.

---

## 11. Assets, mídia e embeds

Verificar:
- imagens
- logos
- ícones
- vídeos
- iframes
- widgets
- mapas
- calendários
- qualquer embed externo

### O que observar
- carregamento
- enquadramento
- responsividade
- consistência visual
- fallback
- se parece parte do produto

### Regra
Embed ruim ou asset quebrado derruba a percepção de qualidade rapidamente.

---

## 12. Erros visíveis

Verificar:
- mensagens estranhas
- tela quebrada
- componente sem conteúdo
- warning visível
- rota quebrada
- visual quebrado em breakpoint
- comportamento sem resposta

### Regra
Erro visível importante reprova a entrega para compartilhamento.

---

## 13. Coerência geral entre páginas

Verificar:
- o padrão visual se mantém?
- os componentes parecem do mesmo sistema?
- o espaçamento segue a mesma lógica?
- o tom da copy continua coerente?
- alguma tela parece “de outro projeto”?

### Regra
Mesmo uma V1 deve parecer uma unidade.

---

## Classificação de problemas

Ao revisar, o agente deve separar problemas em três grupos:

### Críticos
Impedem compartilhar o projeto com confiança.
Exemplos:
- CTA não funciona
- mobile quebra
- build falha
- interface muito crua
- erro visível
- navegação quebrada

### Importantes
Não impedem totalmente o envio, mas reduzem qualidade.
Exemplos:
- copy fraca
- espaçamento ruim
- hierarquia fraca
- componente inconsistente
- animação mal calibrada

### Opcionais
Melhorias futuras que não bloqueiam a V1.
Exemplos:
- refinamento fino de detalhes
- microinterações adicionais
- ajustes visuais secundários

---

## O que este workflow pode corrigir

Este workflow pode ajustar:

- pequenos problemas visuais
- hierarquia
- espaçamento
- CTA
- copy pontual
- componentes inconsistentes
- ajustes de responsividade
- estados de interface
- pequenos problemas de navegação
- pequenos ajustes em embeds e assets

---

## O que este workflow NÃO deve fazer

Este workflow não deve:

- reinventar o projeto
- inflar escopo
- criar funcionalidade nova grande
- refatorar arquitetura sem necessidade
- tratar uma pendência grande como se fosse pequeno ajuste
- mascarar problema estrutural com maquiagem visual

### Regra
Se o problema for estrutural, registrar. Não fingir que é apenas detalhe.

---

## Resultado esperado ao final

Ao final deste workflow, o projeto deve sair:

- visualmente mais seguro para apresentação
- funcionalmente mais confiável
- coerente com a App Factory
- mais forte em mobile
- com CTA mais claro
- com menos ruído visual
- com menos risco bobo
- com pendências honestamente registradas

---

## Regras de honestidade operacional

Ao concluir, o agente deve dizer claramente:

- o que foi ajustado
- o que continua pendente
- o que ainda é parcial
- o que está mockado
- o que ainda seria ideal revisar antes de produção

### Nunca fazer
- dizer que está “100% pronto” sem estar
- esconder bug conhecido
- esconder dependência crítica
- maquiar pendência importante com linguagem vaga

---

## Checklist interno deste workflow

Antes de concluir, verificar:

- [ ] primeira impressão revisada
- [ ] hierarquia revisada
- [ ] mobile revisado
- [ ] CTA revisado
- [ ] navegação revisada
- [ ] componentes revisados
- [ ] formulários revisados, quando houver
- [ ] estados revisados, quando houver
- [ ] copy revisada
- [ ] assets e embeds revisados
- [ ] erros visíveis corrigidos ou registrados
- [ ] pendências classificadas com honestidade

---

## Comando operacional

Quando este workflow for chamado, o agente deve assumir esta instrução prática:

```text
Execute uma revisão final de qualidade neste projeto.

Antes de agir:
1. faça um diagnóstico rápido do estado atual
2. classifique os problemas em críticos, importantes e opcionais
3. proponha um plano curto de revisão final

Depois:
- revise primeira impressão
- revise hierarquia
- revise responsividade
- revise CTA e fluxo principal
- revise componentes
- revise formulários
- revise estados da interface
- revise copy
- revise assets, embeds e navegação
- corrija o que for crítico e importante dentro do escopo
- registre pendências com honestidade
Regra final

Este workflow deve seguir esta lógica:

menos “acho que está bom”
mais revisão real
menos envio apressado
mais confiança para compartilhar
menos erro bobo
mais acabamento final