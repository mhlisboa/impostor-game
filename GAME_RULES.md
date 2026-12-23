# GAME_RULES.md — Regras do jogo

> Fonte de verdade: [PROJECT.md](./PROJECT.md). Este documento não pode contradizê-lo.

## Finalidade

Registrar as regras do jogo Impostor **após serem decididas e validadas**, para que a implementação e a documentação permaneçam alinhadas.

## Orientações

- Registrar aqui somente regras confirmadas pelo responsável pelo projeto.
- Decisões ainda abertas estão listadas na seção 15 do PROJECT.md e não devem ser presumidas.
- Ao alterar uma decisão, atualizar este documento e registrar a mudança no DEVELOPMENT_LOG.md.

## Regras confirmadas (PROJECT.md)

- A quantidade de impostores não pode ser superior ao número de jogadores menos um (§4.2).
- Cada participante recebe exatamente um papel (§9).
- A distribuição segue a ordem definida pelo organizador (§4.3, §4.4).
- A palavra anterior nunca fica visível durante a transição entre participantes (§4.4).
- Modalidades do impostor previstas (§4.5): sem palavra; com dica; com palavra diferente, mas relacionada.

## Comportamentos implementados na Etapa 2 (provisórios, sujeitos a validação)

Implementados para viabilizar a distribuição; **não são decisões confirmadas** do PROJECT.md §15:

| Item | Implementação atual |
|---|---|
| Modalidade padrão | "Sem palavra" (apenas valor inicial da configuração) |
| Dica | Uma dica por palavra, texto livre, exibida ao impostor junto de "IMPOSTOR" |
| Palavra diferente | O impostor vê a palavra relacionada como se fosse a sua, **sem** ser informado de que é o impostor |
| Mínimo de participantes | 2 (consequência direta de "impostores ≤ jogadores − 1") |
| Sorteio | Uniforme (`crypto.getRandomValues`) para palavra e impostores |

## Ainda não definido

Regras de vitória em caso de empate, vitória do impostor se não identificado, múltiplos impostores (além do limite acima) e combinação de palavras relacionadas permanecem pendentes (PROJECT.md §15).
