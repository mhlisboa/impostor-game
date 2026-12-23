# PROJECT.md — Impostor

> Documento principal de visão, escopo e arquitetura do projeto.

**Status:** Planejamento / início do desenvolvimento  
**Nome:** Impostor (provisório)  
**Tipo:** Party Game Web App  
**Plataforma:** Web responsivo / PWA  
**Público:** Uso pessoal, reuniões entre amigos e familiares.

---

## 1. Visão do projeto

Desenvolver um jogo de festa inspirado no jogo social do impostor, no qual um grupo de pessoas compartilha um único celular para receber palavras secretas e tentar identificar quem é o impostor.

O objetivo é oferecer uma experiência simples, rápida, divertida e personalizável, superando as limitações dos aplicativos existentes, principalmente em relação à variedade do banco de palavras e à personalização das partidas.

O projeto será inicialmente destinado ao uso pessoal, sem necessidade de contas, servidores ou funcionalidades sociais online.

### Princípios fundamentais

1. **Simplicidade:** qualquer pessoa deve conseguir iniciar uma partida sem explicações.
2. **Experiência compartilhada:** o jogo deve funcionar com apenas um celular.
3. **Privacidade:** as palavras e os papéis dos participantes não podem ser revelados acidentalmente.
4. **Personalização:** jogadores, categorias e palavras devem ser administráveis.
5. **Repertório de qualidade:** priorizar palavras e expressões específicas, interessantes e divertidas.
6. **Responsividade:** a experiência principal deve ser otimizada para celulares.

---

## 2. Escopo do MVP

O MVP deve contemplar os seguintes módulos:

- Tela inicial.
- Configuração de partidas.
- Cadastro e gerenciamento de jogadores.
- Organização da ordem de distribuição.
- Sorteio de palavras e impostores.
- Revelação individual das palavras.
- Banco de palavras e categorias.
- Categorias e packs personalizados.
- Votação manual ou pelo celular.
- Resultado e encerramento da partida.
- Persistência local dos dados.

Não implementar outros jogos ou funcionalidades fora desse escopo.

---

## 3. Tecnologias

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

### Persistência
- LocalStorage para configurações simples e preferências.
- IndexedDB para dados estruturados, caso necessário.

### Plataforma
- Aplicação web responsiva.
- Preparação para instalação como PWA.
- Arquitetura compatível com funcionamento offline.

### Restrições técnicas
- Não utilizar backend no MVP.
- Não exigir cadastro ou login.
- Não depender de serviços externos para iniciar partidas.
- Não utilizar APIs pagas.
- Evitar dependências desnecessárias.
- Manter componentes e regras de negócio separados.

---

## 4. Fluxo principal do jogo

### 4.1. Tela inicial

A tela inicial deve apresentar:

- Botão de iniciar partida.
- Acesso ao gerenciamento de palavras.
- Acesso aos jogadores salvos.
- Acesso às configurações.

A navegação deve ser simples e adequada para uso em celulares.

### 4.2. Configuração da partida

O organizador deverá configurar:

- Quantidade de jogadores.
- Seleção dos participantes.
- Quantidade de impostores.
- Categorias de palavras.
- Possibilidade de utilizar mais de uma categoria.
- Modalidade de distribuição das palavras.
- Modalidade de votação.

A quantidade de impostores não poderá ser superior ao número de jogadores menos um.

A partida deverá validar as configurações antes de começar.

### 4.3. Organização dos jogadores

O organizador poderá:

- Adicionar jogadores manualmente.
- Selecionar jogadores favoritos previamente salvos.
- Editar nomes.
- Remover participantes.
- Reorganizar manualmente a ordem dos participantes.
- Arrastar e soltar os jogadores para alterar a sequência.
- Embaralhar a ordem aleatoriamente.
- Restaurar a ordem anterior ou original.

A ordem selecionada deverá ser respeitada durante toda a distribuição.

### 4.4. Distribuição das palavras

Após confirmar a configuração:

1. O sistema sorteia os impostores.
2. O sistema seleciona a palavra ou conjunto de palavras.
3. O sistema associa os papéis aos participantes.
4. A distribuição segue a ordem definida anteriormente.
5. Cada participante recebe acesso individual à sua informação.

A interface deverá apresentar uma tela de transição entre participantes.

O fluxo de distribuição deve incluir:

- Identificação do próximo participante.
- Botão para revelar a informação.
- Exibição da palavra ou do papel.
- Botão para esconder a informação.
- Confirmação de que o celular está pronto para passar ao próximo jogador.

A palavra anterior nunca deverá permanecer visível durante a transição.

Não mostrar informações privadas de outros participantes nas telas de distribuição.

### 4.5. Modos do impostor

O sistema deverá permitir preparar diferentes modalidades:

- Impostor sem palavra.
- Impostor com uma dica.
- Impostor com uma palavra diferente, mas relacionada à palavra principal.

A modalidade deverá ser configurável na partida.

**Pendente:** definir qual será o modo padrão e se todas as modalidades estarão disponíveis já na primeira versão.

### 4.6. Discussão

Após a distribuição, a partida entra na fase de discussão.

A tela poderá apresentar:

- Indicação de que todos já receberam suas palavras.
- Instrução para iniciar a discussão.
- Temporizador opcional.
- Botão para prosseguir à votação ou revelação.

### 4.7. Votação

O usuário poderá escolher entre duas modalidades.

**Votação manual**
- O grupo discute presencialmente.
- Os participantes decidem quem é o impostor.
- O organizador pode registrar o resultado ou seguir diretamente para a revelação.

**Votação pelo celular**
- O celular passa novamente entre os participantes.
- Cada jogador seleciona secretamente um suspeito.
- O voto é confirmado individualmente.
- O voto fica oculto após a confirmação.
- O sistema contabiliza os votos.
- O resultado é exibido ao final.

O sistema deverá contemplar empates e permitir a revelação dos papéis após a votação.

### 4.8. Resultado

A tela final deverá apresentar:

- Identidade dos impostores.
- Palavra ou palavras da rodada.
- Resultado da votação, quando utilizada.
- Indicação dos vencedores.
- Botão para iniciar outra partida.
- Botão para voltar à tela inicial.

---

## 5. Banco de palavras

O banco de palavras é uma das principais prioridades do projeto.

O objetivo é oferecer um repertório amplo e divertido, evitando palavras excessivamente genéricas ou repetitivas.

### 5.1. Direção editorial

Utilizar como referências de repertório os conteúdos de jogos do impostor publicados por:

- Aqueles Jogos.
- Aculturados.
- Pauta Fria.

Esses canais serão referências de estilo e seleção de palavras, não necessariamente fontes exclusivas.

O banco também poderá incorporar referências de:
- Cultura brasileira.
- Cultura da internet.
- Memes.
- Celebridades.
- Entretenimento.
- Filmes e séries.
- Videogames.
- Expressões populares.
- Situações cotidianas.
- Comportamentos e conceitos.
- Piadas e referências culturais.

Não copiar listas completas de terceiros.

Não atribuir uma palavra a um criador sem verificar sua utilização.

### 5.2. Critérios de seleção

Priorizar palavras que:
- Sejam reconhecíveis pelo público.
- Possuam significado suficientemente específico.
- Permitam pistas criativas.
- Gerem discussões e interpretações.
- Sejam divertidas no contexto de uma reunião.
- Não sejam excessivamente óbvias.

Evitar:
- Repertório composto majoritariamente por objetos e animais genéricos.
- Palavras repetidas com pequenas variações.
- Termos desconhecidos apenas para aumentar artificialmente a dificuldade.
- Categorias excessivamente fragmentadas.

### 5.3. Estrutura dos dados

Cada palavra deverá possuir apenas os dados essenciais:

- Identificador.
- Texto da palavra ou expressão.
- Categoria à qual pertence.

Não implementar classificação de dificuldade ou origem editorial das palavras.

### 5.4. Gerenciamento

O usuário deverá conseguir:

- Adicionar palavras.
- Editar palavras.
- Excluir palavras.
- Criar categorias.
- Editar categorias.
- Excluir categorias.
- Ativar e desativar categorias.
- Selecionar várias categorias para uma partida.

### 5.5. Categorias oficiais

O projeto deverá possuir categorias iniciais, com repertório próprio e suficientemente amplo.

Sugestões:
- Internet e memes.
- Cultura brasileira.
- Cultura pop.
- Celebridades.
- Filmes e séries.
- Videogames.
- Música.
- Lugares.
- Comidas e bebidas.
- Situações e expressões.
- Comportamentos e conceitos.
- Esportes.

A lista poderá ser refinada durante a curadoria do banco inicial.

---

## 6. Categorias personalizadas e packs

Além das categorias oficiais, o usuário poderá criar suas próprias coleções.

### Categorias personalizadas
- Criar categoria.
- Adicionar palavras.
- Editar palavras.
- Remover palavras.
- Excluir categoria.
- Ativar ou desativar categoria.

### Packs de palavras

Packs são conjuntos organizados de palavras e categorias que poderão ser importados e exportados.

Exemplos:
- Natal em família.
- Amigos.
- Cultura da internet.
- Cultura brasileira.
- Cultura pop.
- Adulto / +18.

### Importação e exportação

Adotar JSON como formato inicial.

O sistema deverá:
- Exportar packs.
- Importar packs.
- Validar arquivos antes da importação.
- Evitar duplicações desnecessárias.
- Permitir visualizar o conteúdo antes de confirmar.
- Informar erros de formato de maneira compreensível.

---

## 7. Jogadores favoritos

Criar um sistema local de gerenciamento de participantes.

Funcionalidades:
- Salvar nomes favoritos.
- Editar nomes.
- Excluir nomes individualmente.
- Selecionar vários jogadores para uma partida.
- Criar grupos favoritos.
- Adicionar participantes temporários.
- Restaurar ou limpar os dados salvos mediante confirmação.

O cadastro de jogadores não deve exigir contas ou autenticação.

---

## 8. Persistência e dados

Todos os dados deverão permanecer disponíveis entre sessões.

Dados persistidos:
- Categorias oficiais e personalizadas.
- Palavras.
- Packs importados.
- Jogadores favoritos.
- Grupos favoritos.
- Preferências de jogo.

Dados temporários:
- Participantes da partida atual.
- Ordem da distribuição.
- Papéis sorteados.
- Palavras sorteadas.
- Votos.
- Estado atual da partida.

A partida deverá ser reinicializada corretamente ao iniciar uma nova rodada.

Implementar mecanismos para evitar que informações privadas de partidas anteriores sejam exibidas acidentalmente.

---

## 9. Segurança e integridade do jogo

Embora seja um jogo local, a privacidade entre os participantes é fundamental.

Requisitos:
- Não exibir palavras de outros participantes.
- Limpar informações da tela antes da troca de jogador.
- Não apresentar os papéis em componentes compartilhados durante a distribuição.
- Impedir acesso acidental às respostas anteriores pelo fluxo normal de navegação.
- Evitar que votos já registrados sejam visualizados pelos próximos participantes.
- Validar a quantidade de jogadores e impostores.
- Garantir que cada participante receba apenas um papel.

Não considerar o armazenamento local uma proteção contra inspeção técnica do dispositivo. O objetivo é impedir vazamentos acidentais durante o uso presencial.

---

## 10. Design e experiência do usuário

### Direção visual

Criar uma identidade visual moderna, descontraída e com personalidade.

Diretrizes:
- Mobile-first.
- Tema escuro como padrão inicial.
- Contraste adequado.
- Tipografia legível.
- Botões grandes.
- Animações leves.
- Transições entre etapas.
- Interface sem excesso de elementos.
- Hierarquia visual clara.

### Experiência durante a partida

A distribuição das palavras deverá ser especialmente simples.

O jogador precisa entender imediatamente:
1. Quando é sua vez.
2. Onde tocar para revelar.
3. Como esconder a informação.
4. Quando passar o celular.

Evitar elementos visuais que revelem informações privadas.

---

## 11. Arquitetura sugerida

Separar o projeto em módulos:

- `components/`: componentes visuais reutilizáveis.
- `pages/`: telas e rotas.
- `features/game/`: lógica e fluxo das partidas.
- `features/players/`: gerenciamento de jogadores.
- `features/words/`: banco de palavras e categorias.
- `features/packs/`: importação e exportação.
- `features/voting/`: sistema de votação.
- `hooks/`: hooks reutilizáveis.
- `services/`: persistência e operações de dados.
- `types/`: tipos compartilhados.
- `utils/`: funções auxiliares.

A lógica do jogo deve ser independente da interface sempre que possível.

Evitar concentrar toda a aplicação em um único componente.

---

## 12. Fora do escopo do MVP

Não desenvolver nesta fase:

- Outros jogos de festa.
- Multiplayer online.
- Salas e códigos de acesso.
- Contas de usuário.
- Login social.
- Ranking global.
- Sistema de amigos online.
- Chat.
- Backend.
- Sincronização em nuvem.
- Monetização.
- Geração de palavras por IA durante a partida.

Essas possibilidades poderão ser reconsideradas futuramente.

---

## 13. Critérios de conclusão do MVP

O MVP será considerado funcional quando:

1. Uma partida puder ser configurada sem erros.
2. Os jogadores puderem ser cadastrados e reorganizados.
3. A ordem personalizada for respeitada.
4. Os impostores forem sorteados corretamente.
5. As palavras forem distribuídas individualmente.
6. Não houver vazamento acidental de informações.
7. A votação manual funcionar.
8. A votação pelo celular funcionar.
9. O resultado for apresentado corretamente.
10. O banco de palavras permitir operações completas de gerenciamento.
11. Categorias e packs personalizados funcionarem.
12. Os jogadores favoritos forem salvos e reutilizáveis.
13. Os dados permanecerem disponíveis após fechar e reabrir o navegador.
14. A interface funcionar adequadamente em celulares.

---

## 14. Diretrizes de desenvolvimento com IA

Este documento é a fonte principal de verdade do projeto.

Todas as IAs envolvidas devem:

- Consultar este documento antes de implementar funcionalidades.
- Respeitar o escopo definido.
- Não inventar requisitos.
- Não implementar funcionalidades futuras sem autorização.
- Evitar alterações arquiteturais desnecessárias.
- Preservar funcionalidades já implementadas.
- Testar alterações relevantes.
- Comunicar decisões técnicas importantes.
- Atualizar a documentação quando decisões forem modificadas.

### Processo de desenvolvimento

Trabalhar em pequenas etapas.

Para cada etapa:
1. Analisar o estado atual do projeto.
2. Identificar os arquivos envolvidos.
3. Planejar a implementação.
4. Implementar apenas o escopo solicitado.
5. Executar testes e verificações.
6. Corrigir problemas.
7. Registrar o progresso.

Não avançar para outro módulo enquanto o atual apresentar erros relevantes.

---

## 15. Decisões pendentes

As decisões abaixo devem ser definidas antes da implementação dos módulos correspondentes:

- Nome definitivo do jogo.
- Modalidade padrão do impostor.
- Comportamento exato das dicas.
- Regras de vitória em caso de empate.
- Possibilidade de o impostor vencer caso não seja identificado.
- Regras para múltiplos impostores.
- Regras de combinação de palavras relacionadas.
- Quantidade e conteúdo inicial do banco de palavras.

Não presumir decisões pendentes sem validação.

---

**Última atualização:** início do planejamento do MVP.