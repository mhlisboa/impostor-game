# DEVELOPMENT_LOG.md — Registro de desenvolvimento

> Fonte de verdade: [PROJECT.md](./PROJECT.md).

## Finalidade

Registrar cronologicamente o progresso, as decisões técnicas e os problemas pendentes de cada etapa do desenvolvimento.

## Orientações

- Uma entrada por etapa, com data, o que foi feito, validações executadas e pendências.
- Registrar decisões técnicas relevantes e mudanças de escopo (somente com autorização).
- Não avançar para outra etapa sem aprovação.

---

## Etapa 1 — Estrutura inicial do projeto (2026-12-04)

### Realizado
- Workspace inspecionado: continha apenas `PROJECT.md`, preservado sem alterações.
- Projeto React + TypeScript + Vite criado manualmente na raiz (o gerador `create vite` produziu o template errado em modo não interativo).
- Tailwind CSS v4 configurado via plugin `@tailwindcss/vite` (sem arquivo de config; tema em `@theme` no CSS).
- TypeScript em modo `strict` (+ `noUncheckedIndexedAccess`, `noUnused*`).
- ESLint 10 (flat config) com `typescript-eslint`, `react-hooks` e `react-refresh`.
- Lucide React instalado e usado no ícone da tela temporária.
- Estrutura de pastas criada conforme PROJECT.md §11 (com `.gitkeep` nas pastas vazias).
- Estilos globais, variáveis CSS e tema escuro padrão em `src/index.css` (cores, fonte, raio, safe areas, `prefers-reduced-motion`).
- Tela temporária responsiva "Impostor" em `src/pages/PlaceholderPage.tsx`.
- Criados `GAME_RULES.md`, `WORD_BANK.md` e este arquivo, apenas com finalidade e orientações.
- Repositório git inicializado (sem commits).

### Decisões técnicas
- TypeScript fixado em `~5.9` (a versão 7 do template padrão ainda não é garantida como compatível com `typescript-eslint`).
- Tema escuro aplicado por padrão (`class="dark"`, `color-scheme: dark`); sem alternância de tema nesta etapa.
- Sem biblioteca de roteamento, estado ou PWA nesta etapa.

### Validações
- `npm install`: ok, 0 vulnerabilidades.
- `npm run typecheck`: ok.
- `npm run lint`: ok, sem avisos.
- `npm run build`: ok.

### Pendências
- Nenhuma técnica. Decisões de jogo pendentes permanecem as listadas em PROJECT.md §15 (não presumidas).
- Aguardando aprovação para a próxima etapa.

---

## Etapa 2 — Estrutura funcional e preparação da partida (2026-12-04)

### Realizado
- **Tela inicial** com identidade própria (logo, tipografia, brilho de fundo), botão "Iniciar partida" e acessos a Jogadores, Palavras e Configurações.
- **Jogadores**: adicionar, editar, excluir; persistência em LocalStorage; nomes duplicados bloqueados (ignora maiúsculas, acentos e espaços).
- **Configuração da partida**: seleção de favoritos, participantes temporários (não salvos), reordenação por arrastar e soltar (Pointer Events, mouse e toque; setas no teclado), embaralhar, restaurar ordem anterior, quantidade de impostores (1 a jogadores − 1), modalidade e categorias (múltiplas). Validação em tempo real.
- **Banco de palavras**: tipos, seed inicial (81 palavras em 6 categorias, redação própria), persistência, gerenciamento (ativar/desativar categorias, criar/excluir categorias personalizadas, adicionar/editar/excluir palavras).
- **Modalidades**: sem palavra, com dica e palavra diferente. Dica e palavra relacionada são campos opcionais por palavra; se nenhuma palavra elegível existir, a validação informa o que preencher.
- **Distribuição**: tela "Partida pronta" (sem revelar a palavra) → passagem (só o nome) → revelação individual → ocultar e passar → "Todos já receberam", sem votação, cronômetro ou resultado.
- **Configurações**: restaurar banco de palavras, apagar jogadores, restaurar preferências (todos com confirmação).

### Decisões técnicas
- Navegação por estado (`useState`), sem biblioteca de rotas.
- Sessão da partida somente em memória; nunca persistida.
- A informação secreta só é renderizada na fase de revelação; ao perder o foco/visibilidade durante a revelação ela é ocultada.
- Botão de revelar fica desabilitado ~0,7 s após cada passagem, evitando toque duplo acidental.
- Sorteio com `crypto.getRandomValues`; ids próprios, sem dependências novas.
- Lógica em `features/game/engine.ts`, pura e independente de interface.
- Provisórios (não decididos no PROJECT.md §15): modo padrão "Sem palavra"; na modalidade "palavra diferente" o impostor não é informado de seu papel; mínimo de 2 participantes. Registrados em GAME_RULES.md.

### Validações
- `tsc -b`, `eslint .` e `vite build`: sem erros.
- Script de teste do motor (fora do repositório): 900 sorteios nas 3 modalidades (papéis, número de impostores, ordem, conteúdo revelado), validações e nomes duplicados — todos OK.
- Teste ponta a ponta no navegador em 360×640: fluxo completo nas 3 modalidades, persistência após recarregar, arrastar e soltar. Sem overflow horizontal.
- Problemas encontrados e corrigidos: switches de categoria com 28 px de altura (agora área de toque de 44 px), botão "Ordem anterior" quebrando linha, nome acessível do título, altura da tela "Partida pronta".

### Pendências
- Decisões do PROJECT.md §15 (nome definitivo, modo padrão, comportamento das dicas, regras de vitória/empate/múltiplos impostores) — bloqueiam discussão, votação e resultado.
- Conteúdo/curadoria do banco definitivo; categorias sugeridas ainda sem palavras.
- Fora desta etapa: grupos de favoritos, renomear categorias, packs (importar/exportar), PWA, IndexedDB.
- Botão voltar do navegador/celular não navega entre telas (navegação por estado).

---

## Correções pós-Etapa 2 (2026-12-04)

- **Internet e memes**: lista substituída por 32 entradas mais específicas e divertidas (gírias, comportamentos e situações da internet, memes), de redação própria. Os sites sugeridos foram consultados apenas como inspiração de estilo; nenhuma lista foi copiada. Migração automática (`seedVersion` 2) atualiza o banco já salvo sem apagar palavras ou categorias do usuário.
- **Final da distribuição**: a tela "Todos já receberam!" agora tem "Revelar o impostor". A revelação mostra uma animação de suspense (~2 s) e depois o(s) impostor(es) com animação, a palavra da rodada e o que o impostor recebeu (dica, palavra diferente ou nenhuma palavra, conforme a modalidade). Ao final: "Nova partida" e "Voltar ao início". Não inclui votação, vencedores nem cronômetro (etapa posterior).
- Validação: `tsc -b`, `eslint .` e `vite build` sem erros.

---

## Limpeza do banco de palavras — seed v3 (2026-12-23)

- Removidas as palavras solicitadas de "Internet e memes" (28 entradas; restaram 4, com "Pikachu surpreso" renomeado para "Pikachu" e `relatedText` ajustados), "Cultura brasileira" (2 entradas; restaram 12), "Filmes e séries" (1 entrada; restaram 13), "Videogames" (5 entradas; restaram 10) e esvaziada "Situações e expressões" (0 entradas). Total final: 52 palavras.
- `SEED_VERSION` elevado para `3` e `migrateWordBank` atualizado para migrar todas as categorias oficiais, preservando palavras e categorias do usuário e desativando categorias oficiais que ficarem vazias.

---

## Expansão do banco de palavras — seed v4 (2026-12-23)

- Removida `Textão` de "Internet e memes" (restaram 3 entradas).
- Adicionadas 84 palavras novas (excluindo as 9 repetidas já presentes no banco: `Sushi`, `Harry Potter`, `O Rei Leão`, `Titanic`, `Game of Thrones`, `Breaking Bad`, `Stranger Things`, `Os Simpsons` e `Chaves`), distribuídas em "Comidas e bebidas" (+16, total 29), "Filmes e séries" (+6, total 19) e em 4 novas categorias oficiais: "Lugares" (22), "Animais" (11), "Objetos" (16) e "Lazer e atividades" (13). Total final: 135 palavras em 10 categorias oficiais.
- `SEED_VERSION` elevado para `4`; `migrateWordBank` agora adiciona categorias oficiais novas ausentes em bancos antigos; `Preferences` ganhou `seedVersion` opcional e migração em `usePreferences` (repassada por `SetupPage`) para incluir as 4 novas categorias por padrão em dispositivos que já tinham preferências salvas.

---

## Documentação e capturas de tela (2026-12-23)

- Criado `README.md` na raiz do repositório com apresentação do projeto, badges da stack, galeria de capturas de tela, funcionalidades implementadas, tecnologias, comandos de execução local, estrutura de pastas, roadmap e links para a documentação interna.
- Capturadas 4 telas reais em viewport mobile (`390×844`) e salvas em `docs/screenshots/` (`01-home.png`, `02-setup.png`, `03-reveal.png`, `04-final.png`).

---

## Suporte a PWA e funcionamento offline (2026-12-27)

- Instalado `vite-plugin-pwa` (devDependency) e configurado em `vite.config.ts` com `registerType: 'autoUpdate'`, manifesto completo (`display: 'standalone'`, `orientation: 'portrait'`, `theme_color`/`background_color: '#0b0b12'`) e precache Workbox (`cleanupOutdatedCaches`, `clientsClaim`, `skipWaiting`).
- Criados `public/icon.svg` e atualizado `public/favicon.svg` com a identidade visual do app (`VenetianMask`).
- Gerados os ícones PNG/ICO em `public/`: `pwa-64x64.png`, `pwa-192x192.png`, `pwa-512x512.png`, `maskable-icon-512x512.png`, `apple-touch-icon-180x180.png` e `favicon.ico`.
- Atualizados `index.html` (meta tags iOS/Android standalone e links de ícones) e `src/index.css` (cor de fundo no `html` e `overscroll-behavior-y: none`).
- `README.md` atualizado com suporte a PWA/offline.

---

## Atalho "Adicionar à Tela de Início" (2026-12-27)

- Criado `src/hooks/useInstallPrompt.ts` (captura `beforeinstallprompt` no Android/Chrome/Edge, detecta iOS e modo `standalone`, escuta `appinstalled` e `change` de `display-mode`).
- Criado `src/components/InstallDialog.tsx` com guia passo a passo em 3 toques para iOS/Safari e instruções para Android/desktop, fechando por botão, clique fora ou `Escape`.
- Adicionado o botão **Adicionar à Tela de Início** na tela inicial (`HomePage.tsx`) e na nova seção **Aplicativo** em `SettingsPage.tsx`, conectado via `App.tsx`; o atalho é ocultado automaticamente quando o app já está instalado em modo `standalone`.

---

## Som de tambores de suspense na revelação (2026-12-27)

- Criado `src/utils/sound.ts` com `playRevealDrumroll` e `REVEAL_SUSPENSE_MS = 2200`, sintetizando rufar de caixa em crescendo + impacto grave e prato via Web Audio API (100% offline, sem dependências externas, compatível com Safari/iOS).
- Disparado sincronamente no toque do botão "Revelar o impostor" em `DistributionPage.tsx` com parada segura ao sair/desmontar e duração sincronizada com `FinalReveal.tsx`.
- Adicionada preferência `soundEnabled` (padrão `true`) em `Preferences`/`usePreferences`/`SetupPage` e controle **Som na revelação** em `SettingsPage.tsx`.

---

## Áudio real de revelação via ElevenLabs (2026-12-27)

- Substituída a síntese Web Audio de `src/utils/sound.ts` pelo arquivo `public/sounds/reveal-drumroll.mp3` (2,00 s, gerado na ElevenLabs), com `HTMLAudioElement` singleton e pré-carregamento em `DistributionPage.tsx` na tela "Todos já receberam!".
- `REVEAL_SUSPENSE_MS` ajustado para `1100` ms para sincronizar a revelação do impostor com o pico do prato (~1,06 s).
- `vite.config.ts` atualizado para incluir `sounds/reveal-drumroll.mp3` e `*.mp3` no precache offline do PWA.
- Adicionados créditos à ElevenLabs em `SettingsPage.tsx` e `README.md`.

---

## Divulgação, SEO, compartilhamento e Analytics (2026-12-30)

- Gerada imagem de capa `public/og-image.png` (`1200×630`) e adicionadas meta tags Open Graph e Twitter Card em `index.html` com URL absoluta para previews no WhatsApp e redes sociais.
- Adicionados `public/robots.txt`, `public/sitemap.xml`, link `canonical` e dados estruturados JSON-LD (`WebApplication`) em `index.html`.
- `vite.config.ts` configurado com `globIgnores: ['**/og-image.png']` para não precachear a imagem social no PWA.
- Criado `src/utils/share.ts` (`navigator.share` com fallback de copiar link) e adicionado o botão **Compartilhar** em `HomePage.tsx` (lado a lado com **Instalar**) e em `SettingsPage.tsx`.
- Instalado `@vercel/analytics` e conectado `<Analytics />` em `src/main.tsx`.

---

## Suporte a Inglês (PT/EN) e modal "Como jogar" (2026-12-30)

- Criado `src/i18n/index.ts` com detecção automática (`navigator.language`), dicionário completo e tipado para `pt` e `en`, `I18nProvider` e hook `useI18n`.
- Criado `src/features/words/seedEn.ts` com 135 palavras em inglês nas mesmas 10 categorias oficiais; `src/features/words/seed.ts` ganhou `localizeWordBank` para trocar categorias e palavras oficiais ao mudar de idioma preservando dados criados pelo usuário e o estado ativo/inativo.
- Criado `src/components/HowToPlayDialog.tsx` explicando os 4 passos da rodada e as 3 modalidades.
- Todas as telas, validações, `shareApp` e componentes compartilhados foram traduzidos via `useI18n`. Adicionados o botão **Como jogar** e o seletor rápido **PT / EN** na tela inicial (`HomePage.tsx`) e em Configurações (`SettingsPage.tsx`).
