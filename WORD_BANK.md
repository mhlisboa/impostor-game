# WORD_BANK.md — Banco de palavras

> Fonte de verdade: [PROJECT.md](./PROJECT.md), seção 5.

## Finalidade

Documentar a direção editorial, as categorias e os critérios de curadoria do banco de palavras.

## Orientações

- Priorizar palavras reconhecíveis, específicas, que permitam pistas criativas e gerem discussão.
- Evitar objetos e animais genéricos em excesso, variações repetidas e termos obscuros.
- Não copiar listas completas de terceiros.
- Não atribuir uma palavra a um criador sem verificar sua utilização. Aqueles Jogos, Aculturados e Pauta Fria são referências de estilo, **não** categorias nem fontes de palavras específicas.
- Não classificar dificuldade nem registrar origem editorial.

## Estrutura de dados

Implementada em `src/types/index.ts`:

- `Category`: `id`, `name`, `enabled`, `official`.
- `Word`: `id`, `text`, `categoryId` + campos **opcionais** `hint` (dica, modalidade "com dica") e `relatedText` (palavra relacionada, modalidade "palavra diferente").

Uma palavra só é sorteada numa modalidade se tiver o campo exigido por ela (dica ou palavra relacionada).

## Banco inicial (Etapa 2)

Definido em `src/features/words/seed.ts` (versão 3: limpeza do banco inicial em todas as categorias oficiais, incluindo o esvaziamento de "Situações e expressões"; bancos salvos por versões anteriores são migrados automaticamente, preservando as palavras e categorias do usuário e desativando categorias oficiais que ficarem vazias). É um **conjunto inicial de amostra** (52 palavras), de redação própria, com dica e palavra relacionada em todas as entradas. Não é o banco final.

| Categoria | Palavras |
|---|---|
| Internet e memes | 4 |
| Cultura brasileira | 12 |
| Filmes e séries | 13 |
| Videogames | 10 |
| Situações e expressões | 0 |
| Comidas e bebidas | 13 |

Categorias sugeridas no PROJECT.md §5.5 ainda sem conteúdo: Cultura pop, Celebridades, Música, Lugares, Comportamentos e conceitos, Esportes.

## Pendências de curadoria

- Definir a quantidade e o conteúdo do banco inicial definitivo (PROJECT.md §15).
- Revisar dicas e palavras relacionadas do conjunto atual.
- Preencher dicas/relacionadas de qualquer palavra nova que deva funcionar em todas as modalidades.

## Gerenciamento pelo usuário

Pela tela **Palavras**: ativar/desativar categorias, criar/excluir categorias personalizadas (oficiais não podem ser excluídas), adicionar/editar/excluir palavras. Restauração do banco inicial em **Configurações**.
