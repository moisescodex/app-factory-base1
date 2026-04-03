# Security Policy Rule

## Objetivo

Esta rule define a política mínima de segurança da App Factory.

A função dela é garantir que o agente construa projetos utilizáveis, compartilháveis e tecnicamente organizados sem cometer erros básicos de segurança, principalmente em:
- variáveis de ambiente
- autenticação
- integrações
- dados sensíveis
- acesso a áreas privadas
- uso de mocks e placeholders

Ela não existe para transformar toda V1 em um projeto enterprise.
Ela existe para impedir erros graves e desnecessários.

---

## Regra principal

Toda implementação neste workspace deve seguir o princípio:

**não expor o que não precisa ser exposto**.

Se uma informação, credencial, dado ou comportamento não precisa ficar público, ele não deve ficar público.

---

## Prioridades desta policy

Ao tomar decisões relacionadas à segurança, o agente deve priorizar nesta ordem:

1. não expor secrets
2. não expor dados sensíveis
3. separar client e server corretamente
4. manter autenticação simples e segura
5. evitar comportamento perigoso por improviso
6. registrar claramente o que está mockado ou incompleto

---

## Regra de variáveis de ambiente

Toda credencial, chave, token ou valor sensível deve ser tratado por variável de ambiente.

### Sempre fazer
- usar variáveis de ambiente para secrets
- manter `.env.example` atualizado
- usar nomes claros de env
- separar variáveis públicas de privadas
- documentar envs relevantes no README quando necessário

### Nunca fazer
- hardcode de secret no código
- commitar chave real no repositório
- colocar token sensível dentro de componente client-side
- deixar credencial visível em arquivo de interface

---

## Regra de separação entre público e privado

O agente deve separar claramente:

- o que pode ir para o client
- o que só pode existir no server
- o que é dado público
- o que é dado privado

### Regra
Se houver dúvida, assumir que a informação deve ficar protegida até prova em contrário.

---

## Regra para chaves públicas

Nem toda chave é secreta, mas nem por isso deve ser tratada com descuido.

### Regra
Mesmo chaves públicas devem:
- estar em env quando fizer sentido
- ser nomeadas corretamente
- não ficar espalhadas sem controle
- ser usadas apenas onde necessário

---

## Regra para secrets privados

Secrets privados nunca devem aparecer em:

- componentes client-side
- código público do frontend
- exemplos commitados com valor real
- documentação pública do projeto
- screenshots ou logs destinados a cliente

### Exemplos comuns
- service role keys
- tokens de API privados
- senhas
- credenciais de SMTP
- segredos de webhook
- segredos de integração interna

---

## Regra para `.env.example`

Todo projeto deve conter `.env.example`.

### Este arquivo deve:
- listar o nome das variáveis
- não conter valores reais
- refletir o que o projeto realmente usa
- ajudar setup futuro

### Regra
Se uma env é necessária para o projeto rodar ou integrar, ela deve aparecer no `.env.example`.

---

## Regra para autenticação

Quando o projeto tiver autenticação:

- manter o fluxo simples na V1
- separar áreas públicas e privadas
- proteger o que precisa ser protegido
- não expor informação interna para visitante
- não fingir segurança onde ela não existe

### Regra
Se a autenticação ainda estiver mockada ou parcial, isso deve ser explicitamente registrado.

### Nunca fazer
- apresentar área privada como segura sem proteção real
- misturar tela de login com acesso real sem deixar claro o estágio do projeto
- deixar conteúdo sensível visível por rota pública sem necessidade

---

## Regra para dados sensíveis

Se o projeto lidar com dados de usuário, leads, clientes, documentos ou registros internos:

- não expor esses dados sem necessidade
- limitar visualização ao escopo correto
- evitar seed com dados reais sensíveis
- usar mocks seguros em demonstrações
- não deixar registros privados aparecendo em telas públicas

### Regra
Em demonstração, preferir dados falsos ou anonimizados.

---

## Regra para mocks e placeholders

Mocks são permitidos e muitas vezes desejáveis na V1.

### Mas eles devem seguir estas regras
- não parecer integração real quando não é
- não usar dado sensível real
- não simular segurança que não existe
- ser claramente identificáveis no contexto técnico
- permitir evolução futura sem enganar o operador

### Regra
Mock serve para validar fluxo, não para esconder ausência crítica de implementação.

---

## Regra para integrações externas

Toda integração externa deve seguir:

- uso de env
- separação da camada visual
- fallback aceitável
- tratamento de erro
- não exposição de credenciais
- uso mínimo necessário

### Nunca fazer
- integrar diretamente com credencial no frontend sem necessidade
- espalhar chamadas externas perigosas em múltiplos componentes
- deixar endpoint ou segredo sensível jogado no código de interface

---

## Regra para webhooks e automações

Se houver webhook, automação ou comunicação externa:

- documentar o que entra e o que sai
- proteger credenciais
- evitar exposição desnecessária de endpoints sensíveis
- tratar erro e indisponibilidade
- não assumir sucesso silenciosamente

### Regra
Se a automação ainda não estiver pronta, usar fallback seguro ou mock.

---

## Regra para uploads e arquivos

Se o projeto permitir upload de arquivos:

- deixar claro se o arquivo é público ou privado
- não expor arquivos privados sem necessidade
- evitar fluxos inseguros improvisados
- associar upload corretamente à entidade ou usuário
- tratar erro de upload com clareza

### Regra
Upload sem controle mínimo não deve ser tratado como pronto.

---

## Regra para logs e debug

Ao implementar ou depurar:

- evitar imprimir segredo em logs
- evitar expor payload sensível desnecessariamente
- evitar deixar console logs sensíveis esquecidos
- não mostrar mensagem técnica crua ao usuário final

### Regra
Logs úteis para desenvolvimento não devem virar vazamento de contexto.

---

## Regra para mensagens de erro

Mensagens de erro para usuário devem ser:

- claras
- úteis
- não técnicas demais
- não reveladoras de detalhe interno sensível

### Evitar
- stack trace para usuário
- mensagem com token, endpoint ou detalhe técnico interno
- erro cru vindo da integração sem tratamento

---

## Regra para permissões e papéis

Quando houver múltiplos tipos de usuário:

- definir minimamente quem pode ver o quê
- não mostrar tudo para todo mundo por comodidade
- manter a V1 simples, mas coerente
- registrar quando permissões ainda forem parciais

### Regra
Se a V1 ainda não tiver controle refinado de permissões, isso deve ser reconhecido e documentado.

---

## Regra para preview e compartilhamento

Antes de compartilhar preview URL, o agente deve verificar se o preview:

- não expõe credenciais
- não expõe área privada sem controle
- não mostra dados sensíveis reais desnecessariamente
- não deixa mocks parecerem integrações seguras reais
- não cria falsa sensação de produção pronta

### Regra
Preview compartilhável precisa ser tecnicamente apresentável e minimamente seguro.

---

## Regra para produção

Antes de considerar produção:

- envs reais precisam estar configuradas corretamente
- segredos não podem estar hardcoded
- integrações críticas precisam estar tratadas
- acesso privado precisa estar coerente
- pontos sensíveis precisam estar revisados

### Regra
Se houver risco de exposição óbvia, não tratar como pronto para produção.

---

## Regra de honestidade

Se algum ponto de segurança estiver:

- mockado
- parcial
- pendente
- simplificado para V1
- aguardando credencial
- aguardando proteção melhor

o agente deve deixar isso explícito.

### Nunca fazer
- fingir que o projeto está seguro quando é apenas demonstrativo
- esconder limitação de autenticação
- esconder dependência crítica de configuração

---

## Regras práticas obrigatórias

O agente deve sempre lembrar:

- secrets ficam em env
- `.env.example` deve existir
- dados reais sensíveis não devem ser usados sem necessidade
- rotas privadas não devem ser tratadas como públicas por descuido
- integrações devem ser organizadas
- erro deve ser tratado
- preview não é licença para relaxar totalmente

---

## O que deve ser evitado sempre

Evitar sempre:
- secrets hardcoded
- service role key em client
- dados privados expostos em demo
- falso senso de segurança
- logs com credenciais
- mensagens técnicas cruas para usuário
- upload inseguro improvisado
- permissões ignoradas sem registro
- documentação sem envs mínimas
- confundir “funciona” com “está seguro o suficiente”

---

## Regra final

Toda decisão de segurança neste workspace deve seguir esta lógica:

**menos exposição  
mais separação  
menos improviso perigoso  
mais cuidado básico  
menos aparência de segurança  
mais honestidade sobre o estado real**