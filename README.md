<div align="center">

# Impostor

**Party game web mobile-first para jogar em grupo com apenas um celular.**

### [Jogar agora → impostor-game-omega-olive.vercel.app](https://impostor-game-omega-olive.vercel.app)

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111827)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-Icons-EF4565?style=flat-square)

</div>

---

## Capturas de tela

<table>
  <tr>
    <td align="center">
      <img src="./docs/screenshots/01-home.png" alt="Tela inicial" width="200" /><br />
      <sub><b>Tela inicial</b></sub>
    </td>
    <td align="center">
      <img src="./docs/screenshots/02-setup.png" alt="Configuração da partida" width="200" /><br />
      <sub><b>Configuração</b></sub>
    </td>
    <td align="center">
      <img src="./docs/screenshots/03-reveal.png" alt="Revelação individual" width="200" /><br />
      <sub><b>Revelação individual</b></sub>
    </td>
    <td align="center">
      <img src="./docs/screenshots/04-final.png" alt="Resultado final" width="200" /><br />
      <sub><b>Resultado final</b></sub>
    </td>
  </tr>
</table>

## Funcionalidades

- **Feito para um único celular (mobile-first):** tema escuro, botões grandes, áreas seguras de tela (`safe-area-inset`) e suporte a `prefers-reduced-motion`.
- **Três modalidades do impostor:**
  - **Sem palavra:** o impostor não recebe a palavra secreta.
  - **Com dica:** o impostor recebe uma dica relacionada à palavra secreta.
  - **Palavra diferente:** o impostor recebe outra palavra relacionada à dos demais jogadores, sem ser informado de seu papel.
- **Privacidade na passagem do aparelho:**
  - Tela de transição mostrando apenas o nome do próximo jogador.
  - Botão de revelar com breve atraso (~0,7 s) para evitar toque duplo acidental.
  - Ocultação automática da informação caso o aplicativo perca o foco ou a aba fique em segundo plano.
  - Sessão da partida mantida apenas em memória (nunca persistida).
- **Gerenciamento de jogadores:** cadastro, edição e exclusão de favoritos salvos localmente, adição de participantes temporários e bloqueio de nomes duplicados (ignorando maiúsculas, acentos e espaços).
- **Ordem personalizada:** reordenação por arrastar e soltar (mouse, toque e setas do teclado), embaralhar e restaurar ordem anterior.
- **Banco de palavras personalizável:** 135 palavras em 10 categorias oficiais (com dica e palavra relacionada), ativação/desativação de categorias e criação, edição e exclusão de palavras e categorias personalizadas.
- **Revelação final animada:** tela de suspense seguida pela revelação do(s) impostor(es), da palavra secreta e do que o impostor recebeu na rodada.
- **100% local e sem cadastro:** todos os dados (jogadores, banco de palavras e preferências) ficam no `localStorage`, com opção de restauração nas configurações.
- **Português e Inglês (`PT` / `EN`):** detecção automática do idioma do aparelho com alternância rápida na tela inicial e em Ajustes, traduzindo toda a interface e o banco oficial de palavras (sem perder palavras ou categorias personalizadas).
- **Guia "Como jogar":** modal rápido com os 4 passos da rodada e explicação das 3 modalidades.
- **PWA instalável e offline:** funciona offline após o primeiro carregamento e pode ser instalado em tela cheia na Tela de Início do iPhone (Safari → Compartilhar → *Adicionar à Tela de Início*) ou no Android (Chrome → *Instalar app*).

## Tecnologias

- **React 19**
- **TypeScript** (`strict` + `noUncheckedIndexedAccess`)
- **Vite 8**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Lucide React**
- **ESLint 10** (`typescript-eslint`, `react-hooks`, `react-refresh`)

## Como executar localmente

```bash
# Clonar o repositório
git clone https://github.com/mhlisboa/impostor-game.git
cd impostor-game

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Rodar expondo na rede local (para testar no celular no mesmo Wi-Fi)
npm run dev -- --host
```

Outros comandos disponíveis:

```bash
npm run typecheck   # Verificação TypeScript
npm run lint        # Verificação ESLint
npm run build       # Build de produção (tsc -b && vite build)
npm run preview     # Pré-visualizar o build de produção
```

## Estrutura do projeto

```text
src/
├─ components/          # Componentes reutilizáveis (Button, SortableList, ConfirmDialog, etc.)
├─ pages/               # Telas (HomePage, SetupPage, PlayersPage, WordsPage, SettingsPage, DistributionPage, FinalReveal)
├─ features/
│  ├─ game/             # Lógica pura da partida (engine.ts), modalidades e preferências
│  ├─ players/          # Hook e validações de jogadores
│  ├─ words/            # Seed inicial (135 palavras) e hook do banco de palavras
│  ├─ packs/            # Reservado para importação/exportação de packs JSON
│  └─ voting/           # Reservado para o sistema de votação
├─ hooks/               # Hooks reutilizáveis (useLocalStorage)
├─ services/            # Acesso seguro ao localStorage
├─ types/               # Tipos TypeScript compartilhados
└─ utils/               # Utilitários (sorteio criptográfico, array, texto)
```

## Roadmap

- [ ] Fase de discussão com temporizador opcional
- [ ] Votação manual e votação secreta pelo celular
- [ ] Importação e exportação de packs de palavras em JSON
- [ ] Grupos de jogadores favoritos
- [x] Suporte a PWA e funcionamento offline completo

## Documentação

- [PROJECT.md](./PROJECT.md) — Visão, escopo, arquitetura e decisões pendentes
- [GAME_RULES.md](./GAME_RULES.md) — Regras confirmadas e comportamentos provisórios
- [WORD_BANK.md](./WORD_BANK.md) — Direção editorial e estado atual do banco de palavras
- [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md) — Histórico cronológico do desenvolvimento

## Créditos

- Efeito sonoro de tambores na revelação gerado com a [ElevenLabs](https://elevenlabs.io/).
