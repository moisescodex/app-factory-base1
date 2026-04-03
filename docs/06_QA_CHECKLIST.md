# QA Checklist

## Objetivo deste documento

Este documento define o checklist oficial de qualidade da App Factory.

A função dele é garantir que todo projeto passe por uma validação prática antes de ser considerado apresentável, compartilhável ou pronto para seguir para produção.

Este checklist existe para evitar erros bobos, quebras visuais, falhas de navegação, problemas de responsividade e entregas que “pareciam prontas”, mas não estavam.

O agente deve usar este documento como referência de validação final antes de considerar qualquer projeto concluído.

---

## Princípio central do QA

O QA desta fábrica deve priorizar:

- clareza
- aparência profissional
- funcionamento real
- consistência visual
- fluidez de uso
- ausência de erros óbvios
- confiança para compartilhar o link

O objetivo não é buscar perfeição absoluta.
O objetivo é garantir que o projeto esteja bom o suficiente para ser mostrado, testado e evoluído sem passar vergonha técnica ou visual.

---

## Regra principal

**Nenhum projeto deve ser considerado pronto apenas porque foi implementado.**

Para esta fábrica, pronto significa:

- construído
- validado
- revisado
- visualmente apresentável
- tecnicamente estável o suficiente para preview

---

## Ordem oficial do QA

Todo QA deve seguir esta ordem:

1. abrir o projeto
2. revisar a primeira impressão visual
3. revisar estrutura geral
4. revisar responsividade
5. revisar navegação
6. revisar componentes principais
7. revisar formulários
8. revisar estados da interface
9. revisar conteúdo e CTA
10. revisar erros visíveis
11. revisar preview final antes de compartilhar

---

## Bloco 1 — Primeira impressão visual

### O que verificar
- a tela inicial parece limpa?
- a interface parece profissional?
- o layout está organizado?
- existe hierarquia clara?
- o produto parece atual ou parece improvisado?
- há respiro visual suficiente?
- o CTA principal aparece com clareza?
- o design está coerente com o padrão premium, clean e minimalista?

### Sinais de problema
- poluição visual
- excesso de elementos
- espaçamento ruim
- aparência genérica demais
- CTA escondido
- elementos desalinhados
- visual “cru” demais

### Regra
Se a primeira impressão já parece fraca, o projeto ainda não está pronto para ser compartilhado.

---

## Bloco 2 — Estrutura e layout

### O que verificar
- as seções fazem sentido?
- há começo, meio e fim visual?
- os blocos estão bem separados?
- o alinhamento está consistente?
- a largura do conteúdo está confortável?
- há ritmo visual entre as seções?

### Sinais de problema
- seções grudadas
- layout quebrado
- grid inconsistente
- blocos muito apertados
- áreas vazias sem intenção
- conteúdo sem hierarquia

### Regra
Toda tela precisa parecer deliberadamente organizada.

---

## Bloco 3 — Responsividade

### Verificar em mobile
- títulos ficam legíveis?
- botões ficam tocáveis?
- cards quebram corretamente?
- há scroll lateral indevido?
- menu mobile funciona?
- formulários estão confortáveis?
- o CTA principal continua visível?
- a interface continua elegante em tela pequena?

### Verificar em tablet
- colunas fazem sentido?
- seções mantêm equilíbrio?
- espaçamento continua bom?

### Verificar em desktop
- a interface não parece apertada?
- a largura está bem controlada?
- o conteúdo não ficou “perdido” em telas largas?

### Sinais de problema
- texto esmagado
- botão pequeno demais
- corte lateral
- seções quebradas
- menu ruim no mobile
- grid mal adaptado

### Regra
Se o mobile está ruim, o projeto está ruim.

---

## Bloco 4 — Navegação

### O que verificar
- o header funciona?
- os links navegam corretamente?
- o menu mobile abre e fecha?
- a navegação é intuitiva?
- o usuário entende onde está?
- há algum item clicável que não responde?

### Sinais de problema
- link quebrado
- menu travado
- navegação confusa
- itens sem feedback
- rota errada
- comportamento inconsistente entre páginas

### Regra
A navegação deve ser simples, previsível e silenciosa.

---

## Bloco 5 — Componentes principais

### O que verificar
- botões estão consistentes?
- inputs estão bem apresentados?
- cards seguem padrão visual?
- modais funcionam?
- tabelas estão legíveis?
- badges, ícones e avisos estão coerentes?
- há componentes visualmente “estranhos” ou fora do padrão?

### Sinais de problema
- botão com estilos diferentes sem lógica
- input despadronizado
- card pesado ou mal alinhado
- componente quebrado em algum breakpoint
- interação sem feedback

### Regra
Componentes repetidos devem parecer parte do mesmo sistema.

---

## Bloco 6 — Formulários

### O que verificar
- labels estão claras?
- os campos estão fáceis de preencher?
- o foco visual funciona?
- há feedback de erro?
- há feedback de sucesso?
- o botão de envio está claro?
- o formulário funciona bem em mobile?
- há validação mínima?

### Sinais de problema
- placeholder como única instrução
- erro invisível
- submissão sem resposta
- botão confuso
- campo pequeno demais
- ordem dos campos ruim

### Regra
Se o usuário não entende como preencher, o formulário não está bom.

---

## Bloco 7 — Estados da interface

Toda tela importante deve prever os estados abaixo.

### 1. Loading state
Verificar:
- existe feedback de carregamento?
- o layout continua elegante enquanto carrega?
- o usuário entende que algo está acontecendo?

### 2. Empty state
Verificar:
- quando não há dados, a tela continua útil?
- existe mensagem clara?
- há próximo passo ou orientação?

### 3. Error state
Verificar:
- o erro é compreensível?
- a interface continua utilizável?
- existe feedback claro?

### 4. Success state
Verificar:
- ações concluídas mostram confirmação?
- o feedback é rápido e claro?

### 5. Disabled state
Verificar:
- o usuário entende que o item está indisponível?
- o estado desabilitado não parece bug?

### Regra
Tela sem estados preparados não está pronta.

---

## Bloco 8 — Conteúdo e copy

### O que verificar
- títulos estão claros?
- subtítulos fazem sentido?
- texto está legível?
- há excesso de texto?
- a copy parece premium e objetiva?
- o CTA está bem escrito?
- a linguagem parece coerente com o projeto?

### Sinais de problema
- texto genérico demais
- texto demais sem escaneabilidade
- CTA fraco
- títulos vagos
- copy desalinhada com o público

### Regra
A interface deve comunicar com clareza, não só “estar bonita”.

---

## Bloco 9 — CTA e conversão

### O que verificar
- o CTA principal está claro?
- ele aparece na hora certa?
- tem contraste?
- o texto do CTA faz sentido?
- há competição entre múltiplos CTAs?
- o próximo passo está evidente?

### Sinais de problema
- CTA escondido
- muitos CTAs disputando atenção
- CTA genérico demais
- CTA visualmente fraco
- caminho do usuário pouco claro

### Regra
Se o usuário não sabe o que fazer depois, a tela ainda não está boa.

---

## Bloco 10 — Imagens, ícones e mídia

### O que verificar
- imagens carregam corretamente?
- estão com boa proporção?
- parecem coerentes com o projeto?
- logos e ícones aparecem?
- há mídia quebrada?
- embeds funcionam, quando aplicável?

### Sinais de problema
- imagem quebrada
- recorte ruim
- mídia desalinhada
- ícone incoerente
- embed quebrado
- visual pobre por falta de asset

### Regra
Uma imagem quebrada ou mal posicionada derruba fortemente a percepção de qualidade.

---

## Bloco 11 — Animações e microinterações

### O que verificar
- a interface parece fluida?
- hover está funcionando?
- feedback de clique existe?
- animações estão suaves?
- existe exagero?
- alguma animação atrapalha leitura ou uso?

### Sinais de problema
- movimento excessivo
- delays irritantes
- transição longa
- hover inconsistente
- animação chamando mais atenção que o conteúdo

### Regra
A animação deve elevar a qualidade, não roubar a cena.

---

## Bloco 12 — Performance visual e comportamento percebido

### O que verificar
- a interface carrega com sensação aceitável?
- o conteúdo aparece de forma estável?
- existe travamento perceptível?
- a tela parece pesada?
- as transições estão razoáveis?

### Sinais de problema
- layout saltando demais
- componentes demorando a aparecer sem feedback
- sensação de lentidão
- comportamento irregular

### Regra
Mesmo um protótipo deve parecer minimamente fluido.

---

## Bloco 13 — Erros visíveis e console

### O que verificar
- há erros visíveis na tela?
- há mensagens estranhas para o usuário?
- há warnings ou erros críticos no console, quando aplicável?
- existe algo que indique quebra técnica evidente?

### Sinais de problema
- tela branca
- componente falhando
- mensagem de erro técnica aparecendo para usuário
- comportamento incompleto sem fallback

### Regra
Projeto com erro visível evidente não deve ser compartilhado.

---

## Bloco 14 — Coerência entre páginas

### O que verificar
- o padrão visual se mantém?
- os componentes parecem do mesmo produto?
- títulos e espaçamentos seguem a mesma lógica?
- há alguma página “solta” visualmente?

### Sinais de problema
- uma página parece de outro projeto
- estilos variam sem lógica
- navegação muda demais de comportamento
- páginas parecem feitas em momentos diferentes sem alinhamento

### Regra
Mesmo versões iniciais devem transmitir unidade.

---

## Bloco 15 — Revisão final antes de compartilhar link

Antes de enviar qualquer preview URL para cliente, verificar:

- o link abre?
- a tela principal está boa?
- mobile foi revisado?
- CTA foi revisado?
- não há erro visual grave?
- não há texto-placeholder feio demais?
- o projeto está minimamente “mostrável”?
- você abriria esse link em uma call com confiança?

### Regra
Se a resposta for “não mandaria isso para alguém importante”, ainda não está pronto.

---

## Critérios mínimos de aprovação

Um projeto só pode ser considerado aprovado para preview quando:

- parece profissional
- está limpo visualmente
- funciona no mobile
- navega corretamente
- os componentes estão consistentes
- formulários estão utilizáveis
- estados principais existem
- CTA está claro
- não há quebras graves
- o link pode ser compartilhado sem constrangimento técnico ou visual

---

## Checklist rápido operacional

### Visual
- [ ] primeira impressão forte
- [ ] layout limpo
- [ ] espaçamento bom
- [ ] hierarquia clara
- [ ] aparência premium

### Responsividade
- [ ] mobile revisado
- [ ] tablet revisado
- [ ] desktop revisado
- [ ] sem scroll lateral indevido

### Navegação
- [ ] links funcionam
- [ ] menu funciona
- [ ] CTA funciona
- [ ] páginas fazem sentido

### Componentes
- [ ] botões consistentes
- [ ] inputs consistentes
- [ ] cards consistentes
- [ ] estados visuais corretos

### Formulários
- [ ] labels claras
- [ ] erro claro
- [ ] sucesso claro
- [ ] envio compreensível

### Estados
- [ ] loading
- [ ] empty
- [ ] error
- [ ] success
- [ ] disabled

### Conteúdo
- [ ] títulos claros
- [ ] copy coerente
- [ ] CTA claro
- [ ] sem texto excessivamente cru ou placeholder ruim

### Final
- [ ] preview abre
- [ ] sem quebra grave
- [ ] pronto para compartilhar

---

## O que deve ser evitado sempre

Evitar sempre:
- considerar pronto sem revisar mobile
- mandar link sem abrir
- ignorar CTA
- aceitar componente desalinhado
- deixar texto ruim só porque “depois ajusta”
- ignorar estados vazios e erro
- confiar só no código
- compartilhar versão visualmente fraca

---

## Função deste documento dentro da fábrica

Este documento existe para garantir que o agente saiba:

- como validar qualidade de forma prática
- o que revisar antes de considerar algo pronto
- como evitar falhas simples e prejudiciais
- como garantir que o link compartilhado tenha nível aceitável

Sem este documento, o agente pode encerrar o trabalho cedo demais.
Com este documento, ele entende que qualidade final exige revisão visual, funcional e contextual.

---

## Regra final

Toda revisão deve seguir esta lógica:

**primeiro parecer bom  
depois funcionar bem  
depois resistir ao uso básico  
só então ser compartilhado**