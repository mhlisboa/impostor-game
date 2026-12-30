import { createContext, createElement, useContext, type ReactNode } from 'react'
import type { ImpostorMode, Locale } from '../types/index.ts'

export function detectLocale(): Locale {
  if (typeof navigator === 'undefined') return 'pt'
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export interface Messages {
  common: {
    back: string
    cancel: string
    save: string
    add: string
    delete: string
    restore: string
    gotIt: string
    close: string
  }
  share: {
    text: string
    copied: string
    buttonShort: string
    buttonFull: string
  }
  modes: Record<ImpostorMode, { label: string; description: string }>
  home: {
    subtitle: string
    start: string
    players: string
    words: string
    settings: string
    settingsAria: string
    howToPlay: string
    install: string
    installAria: string
    madeBy: string
    languageGroupAria: string
  }
  howToPlay: {
    title: string
    intro: string
    steps: readonly [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ]
    modesTitle: string
  }
  install: {
    title: string
    iosIntro: string
    iosSteps: readonly [
      { before: string; strong: string; after: string },
      { before: string; strong: string; after: string },
      { before: string; strong: string; after: string },
    ]
    iosNote: string
    otherIntro: string
    iosLabel: string
    iosShort: string
    androidLabel: string
    androidBody: string
    desktopLabel: string
    desktopBody: string
  }
  players: {
    title: string
    description: string
    placeholder: string
    saveButton: string
    empty: string
    editAria: (name: string) => string
    deleteAria: (name: string) => string
    newNameAria: string
    saveNameAria: string
    cancelEditAria: string
    deleteTitle: string
    deleteMessage: (name: string) => string
    errEmpty: string
    errTooLong: (max: number) => string
    errDuplicate: string
  }
  words: {
    title: string
    description: string
    newCategoryPlaceholder: string
    createCategory: string
    categoryAria: (name: string, enabled: boolean) => string
    wordCount: (count: number) => string
    customTag: string
    deleteCategory: string
    emptyCategory: string
    hintAria: string
    relatedAria: string
    editWordAria: (text: string) => string
    deleteWordAria: (text: string) => string
    addWord: string
    wordPlaceholder: string
    hintPlaceholder: string
    relatedPlaceholder: string
    deleteWordTitle: string
    deleteWordMessage: (text: string) => string
    deleteCategoryTitle: string
    deleteCategoryMessage: (name: string) => string
    errCategoryEmpty: string
    errCategoryTooLong: string
    errCategoryDuplicate: string
    errWordEmpty: string
    errWordTooLong: string
    errWordDuplicate: string
  }
  setup: {
    title: string
    participantsTitle: (count: number) => string
    participantsDescription: string
    favorites: string
    duplicateTitle: string
    temporaryPlayer: string
    namePlaceholder: string
    include: string
    emptyParticipants: string
    temporaryBadge: string
    removeAria: (name: string) => string
    reorderAria: (position: number) => string
    shuffle: string
    undo: string
    undoAria: string
    impostorsTitle: string
    impostorsDescription: (max: number, total: number) => string
    fewerImpostorsAria: string
    moreImpostorsAria: string
    modeTitle: string
    categoriesTitle: string
    categoriesDescription: string
    noActiveCategories: string
    availableWords: (count: number) => string
    confirm: string
  }
  errors: {
    minParticipants: (min: number) => string
    duplicateNames: string
    minImpostors: string
    maxImpostors: string
    selectCategory: string
    noHintWords: string
    noDifferentWords: string
    noWords: string
    pickFailed: string
  }
  distribution: {
    readyTitle: string
    readyDescription: string
    statParticipants: string
    statImpostors: string
    statMode: string
    statCategories: string
    startDistribution: string
    backToSetup: string
    playerOf: (current: number, total: number) => string
    passPhoneTo: string
    onlyLook: (name: string) => string
    revealButton: string
    yourWordIs: string
    youAreThe: string
    impostorWord: string
    yourHint: string
    hideAndFinish: string
    hideAndPass: string
    doneTitle: string
    doneDescription: string
    revealImpostor: (count: number) => string
    endAndHome: string
  }
  finalReveal: {
    suspense: (count: number) => string
    impostorWas: (count: number) => string
    wordWas: string
    impostorReceived: (count: number) => string
    noWord: string
    hintPrefix: string
    differentPrefix: string
    newGame: string
    backHome: string
  }
  settings: {
    title: string
    languageSection: string
    languageLabel: string
    portuguese: string
    english: string
    appSection: string
    installedNotice: string
    installButton: string
    shareButton: string
    howToPlayButton: string
    soundSection: string
    soundTitle: string
    soundDescription: string
    soundAria: (enabled: boolean) => string
    dataSection: string
    dataDescription: string
    resetWords: string
    resetPlayers: string
    resetPrefs: string
    appearanceSection: string
    appearanceText: string
    resetWordsTitle: string
    resetWordsMessage: string
    resetPlayersTitle: string
    resetPlayersMessage: string
    resetPrefsTitle: string
    resetPrefsMessage: string
    wipeButton: string
  }
}

export const TRANSLATIONS: Record<Locale, Messages> = {
  pt: {
    common: {
      back: 'Voltar',
      cancel: 'Cancelar',
      save: 'Salvar',
      add: 'Adicionar',
      delete: 'Excluir',
      restore: 'Restaurar',
      gotIt: 'Entendi',
      close: 'Fechar',
    },
    share: {
      text: 'Bora jogar Impostor! Só precisa de 1 celular na roda:',
      copied: 'Link copiado!',
      buttonShort: 'Compartilhar',
      buttonFull: 'Compartilhar jogo',
    },
    modes: {
      none: {
        label: 'Sem palavra',
        description: 'O impostor não recebe a palavra secreta.',
      },
      hint: {
        label: 'Com dica',
        description: 'O impostor recebe uma dica relacionada à palavra secreta.',
      },
      different: {
        label: 'Palavra diferente',
        description: 'O impostor recebe outra palavra, relacionada à dos demais.',
      },
    },
    home: {
      subtitle: 'Um celular. Uma palavra. Quem está blefando?',
      start: 'Iniciar partida',
      players: 'Jogadores',
      words: 'Palavras',
      settings: 'Ajustes',
      settingsAria: 'Configurações',
      howToPlay: 'Como jogar',
      install: 'Instalar',
      installAria: 'Adicionar à Tela de Início',
      madeBy: 'Feito por',
      languageGroupAria: 'Idioma',
    },
    howToPlay: {
      title: 'Como jogar',
      intro: 'Um jogo rápido de blefe e dedução para jogar em grupo com apenas um celular.',
      steps: [
        {
          title: '1. Prepare a partida',
          body: 'Adicione os jogadores, escolha quantos impostores vão jogar, a modalidade e as categorias.',
        },
        {
          title: '2. Passe o celular',
          body: 'Na ordem da lista, cada jogador olha sua tela em segredo e toca para ocultar antes de passar.',
        },
        {
          title: '3. Dê pistas e discuta',
          body: 'Em roda, cada um diz uma pista relacionada à palavra — sem deixar óbvio demais para o impostor descobrir.',
        },
        {
          title: '4. Revele o impostor',
          body: 'Quando o grupo decidir quem é o suspeito, toque em "Revelar o impostor" para ver quem estava blefando.',
        },
      ],
      modesTitle: 'Modalidades',
    },
    install: {
      title: 'Adicionar à Tela de Início',
      iosIntro: 'No iPhone, adicione pelo menu do Safari em 3 toques:',
      iosSteps: [
        { before: '1. Toque no botão ', strong: 'Compartilhar', after: ' na barra inferior do Safari.' },
        { before: '2. Role as opções e toque em ', strong: 'Adicionar à Tela de Início', after: '.' },
        { before: '3. Toque em ', strong: 'Adicionar', after: ' no canto superior direito.' },
      ],
      iosNote: 'Se estiver usando outro navegador no iPhone, abra este link no Safari ou use o menu Compartilhar.',
      otherIntro: 'Instale para abrir em tela cheia e jogar mesmo sem internet:',
      iosLabel: 'iPhone / iPad (Safari)',
      iosShort: 'Toque em Compartilhar → Adicionar à Tela de Início → Adicionar.',
      androidLabel: 'Android (Chrome)',
      androidBody: 'Toque no menu ⋮ e escolha Instalar app ou Adicionar à tela inicial.',
      desktopLabel: 'Computador (Chrome / Edge / Safari)',
      desktopBody: 'No Chrome ou Edge, clique no ícone de instalação na barra de endereços. No Safari (Mac), vá em Arquivo → Adicionar ao Dock.',
    },
    players: {
      title: 'Jogadores',
      description: 'Os jogadores salvos aqui ficam neste aparelho e podem ser selecionados ao preparar uma partida.',
      placeholder: 'Nome do jogador',
      saveButton: 'Salvar',
      empty: 'Nenhum jogador salvo ainda.',
      editAria: (name) => `Editar ${name}`,
      deleteAria: (name) => `Excluir ${name}`,
      newNameAria: 'Novo nome',
      saveNameAria: 'Salvar nome',
      cancelEditAria: 'Cancelar edição',
      deleteTitle: 'Excluir jogador?',
      deleteMessage: (name) => `"${name}" será removido dos favoritos.`,
      errEmpty: 'Digite um nome.',
      errTooLong: (max) => `Use no máximo ${max} caracteres.`,
      errDuplicate: 'Já existe um jogador com esse nome.',
    },
    words: {
      title: 'Palavras',
      description: 'Ative as categorias que podem ser sorteadas. Dicas e palavras relacionadas são opcionais, mas necessárias para as modalidades correspondentes.',
      newCategoryPlaceholder: 'Nova categoria',
      createCategory: 'Criar',
      categoryAria: (name, enabled) => `Categoria ${name} ${enabled ? 'ativa' : 'inativa'}`,
      wordCount: (count) => `${count} ${count === 1 ? 'palavra' : 'palavras'}`,
      customTag: ' · personalizada',
      deleteCategory: 'Excluir categoria',
      emptyCategory: 'Nenhuma palavra nesta categoria.',
      hintAria: 'Dica',
      relatedAria: 'Palavra relacionada',
      editWordAria: (text) => `Editar ${text}`,
      deleteWordAria: (text) => `Excluir ${text}`,
      addWord: 'Adicionar palavra',
      wordPlaceholder: 'Palavra ou expressão',
      hintPlaceholder: 'Dica (opcional)',
      relatedPlaceholder: 'Palavra relacionada (opcional)',
      deleteWordTitle: 'Excluir palavra?',
      deleteWordMessage: (text) => `"${text}" será removida.`,
      deleteCategoryTitle: 'Excluir categoria?',
      deleteCategoryMessage: (name) => `"${name}" e todas as suas palavras serão removidas.`,
      errCategoryEmpty: 'Digite o nome da categoria.',
      errCategoryTooLong: 'Nome muito longo.',
      errCategoryDuplicate: 'Já existe uma categoria com esse nome.',
      errWordEmpty: 'Digite a palavra ou expressão.',
      errWordTooLong: 'Texto muito longo.',
      errWordDuplicate: 'Essa palavra já existe nesta categoria.',
    },
    setup: {
      title: 'Nova partida',
      participantsTitle: (count) => `Participantes (${count})`,
      participantsDescription: 'A ordem abaixo é a ordem em que o celular será passado.',
      favorites: 'Favoritos',
      duplicateTitle: 'Já existe um participante com esse nome',
      temporaryPlayer: 'Participante temporário',
      namePlaceholder: 'Nome',
      include: 'Incluir',
      emptyParticipants: 'Selecione favoritos ou inclua participantes.',
      temporaryBadge: 'temporário',
      removeAria: (name) => `Remover ${name}`,
      reorderAria: (position) => `Reordenar posição ${position}. Arraste ou use as setas.`,
      shuffle: 'Embaralhar',
      undo: 'Desfazer',
      undoAria: 'Restaurar ordem anterior',
      impostorsTitle: 'Impostores',
      impostorsDescription: (max, total) => `No máximo ${max} para ${total} participantes.`,
      fewerImpostorsAria: 'Menos um impostor',
      moreImpostorsAria: 'Mais um impostor',
      modeTitle: 'Modalidade do impostor',
      categoriesTitle: 'Categorias',
      categoriesDescription: 'Você pode escolher mais de uma. Categorias desativadas ficam ocultas.',
      noActiveCategories: 'Nenhuma categoria ativa. Ative uma em Palavras.',
      availableWords: (count) => `${count} ${count === 1 ? 'palavra disponível' : 'palavras disponíveis'} para esta modalidade.`,
      confirm: 'Confirmar partida',
    },
    errors: {
      minParticipants: (min) => `Adicione ao menos ${min} participantes.`,
      duplicateNames: 'Há participantes com nomes repetidos.',
      minImpostors: 'É necessário ao menos 1 impostor.',
      maxImpostors: 'Os impostores devem ser no máximo o número de jogadores menos um.',
      selectCategory: 'Selecione ao menos uma categoria ativa.',
      noHintWords: 'Nenhuma palavra das categorias escolhidas tem dica. Cadastre dicas em Palavras ou escolha outra modalidade.',
      noDifferentWords: 'Nenhuma palavra das categorias escolhidas tem palavra relacionada. Cadastre-as em Palavras ou escolha outra modalidade.',
      noWords: 'As categorias escolhidas não possuem palavras.',
      pickFailed: 'Não foi possível sortear uma palavra.',
    },
    distribution: {
      readyTitle: 'Partida pronta!',
      readyDescription: 'Os papéis foram sorteados. O celular passará por todos, um de cada vez, na ordem definida.',
      statParticipants: 'Participantes',
      statImpostors: 'Impostores',
      statMode: 'Modalidade',
      statCategories: 'Categorias',
      startDistribution: 'Iniciar distribuição',
      backToSetup: 'Voltar à configuração',
      playerOf: (current, total) => `Jogador ${current} de ${total}`,
      passPhoneTo: 'Passe o celular para',
      onlyLook: (name) => `Só ${name} deve olhar a tela. Quando estiver com o celular, toque para revelar.`,
      revealButton: 'Revelar minha informação',
      yourWordIs: 'Sua palavra é',
      youAreThe: 'Você é o',
      impostorWord: 'IMPOSTOR',
      yourHint: 'Sua dica',
      hideAndFinish: 'Ocultar e concluir',
      hideAndPass: 'Ocultar e passar o celular',
      doneTitle: 'Todos já receberam!',
      doneDescription: 'Todos os participantes já viram suas informações. A discussão pode começar.',
      revealImpostor: (count) => (count === 1 ? 'Revelar o impostor' : 'Revelar os impostores'),
      endAndHome: 'Encerrar e voltar ao início',
    },
    finalReveal: {
      suspense: (count) => (count === 1 ? 'Revelando o impostor…' : 'Revelando os impostores…'),
      impostorWas: (count) => (count === 1 ? 'O impostor era' : 'Os impostores eram'),
      wordWas: 'A palavra era',
      impostorReceived: (count) => (count === 1 ? 'O impostor recebeu' : 'Os impostores receberam'),
      noWord: 'Nenhuma palavra',
      hintPrefix: 'Dica:',
      differentPrefix: 'Palavra diferente:',
      newGame: 'Nova partida',
      backHome: 'Voltar ao início',
    },
    settings: {
      title: 'Configurações',
      languageSection: 'Idioma',
      languageLabel: 'Idioma da interface e das palavras oficiais',
      portuguese: 'Português',
      english: 'English',
      appSection: 'Aplicativo',
      installedNotice: 'Instalado na Tela de Início — pronto para uso offline.',
      installButton: 'Adicionar à Tela de Início',
      shareButton: 'Compartilhar jogo',
      howToPlayButton: 'Como jogar',
      soundSection: 'Som',
      soundTitle: 'Som na revelação',
      soundDescription: 'Tambores de suspense ao revelar o impostor (áudio via ElevenLabs)',
      soundAria: (enabled) => `Som na revelação ${enabled ? 'ativado' : 'desativado'}`,
      dataSection: 'Dados salvos',
      dataDescription: 'Tudo fica armazenado apenas neste aparelho, sem conta e sem servidor.',
      resetWords: 'Restaurar banco de palavras',
      resetPlayers: 'Apagar jogadores salvos',
      resetPrefs: 'Restaurar preferências de partida',
      appearanceSection: 'Aparência',
      appearanceText: 'Tema escuro (padrão). Outras opções serão avaliadas futuramente.',
      resetWordsTitle: 'Restaurar banco de palavras?',
      resetWordsMessage: 'Todas as palavras e categorias personalizadas serão removidas e o banco inicial será restaurado.',
      resetPlayersTitle: 'Apagar jogadores salvos?',
      resetPlayersMessage: 'Todos os jogadores favoritos serão excluídos deste aparelho.',
      resetPrefsTitle: 'Restaurar preferências?',
      resetPrefsMessage: 'As escolhas de partida (impostores, modalidade, categorias e participantes) voltarão ao padrão.',
      wipeButton: 'Apagar',
    },
  },
  en: {
    common: {
      back: 'Back',
      cancel: 'Cancel',
      save: 'Save',
      add: 'Add',
      delete: 'Delete',
      restore: 'Restore',
      gotIt: 'Got it',
      close: 'Close',
    },
    share: {
      text: "Let's play Impostor! All you need is 1 phone:",
      copied: 'Link copied!',
      buttonShort: 'Share',
      buttonFull: 'Share game',
    },
    modes: {
      none: {
        label: 'No word',
        description: 'The impostor does not receive the secret word.',
      },
      hint: {
        label: 'With hint',
        description: 'The impostor receives a hint related to the secret word.',
      },
      different: {
        label: 'Different word',
        description: 'The impostor receives a different word related to the main one.',
      },
    },
    home: {
      subtitle: 'One phone. One word. Who is bluffing?',
      start: 'Start game',
      players: 'Players',
      words: 'Words',
      settings: 'Settings',
      settingsAria: 'Settings',
      howToPlay: 'How to play',
      install: 'Install',
      installAria: 'Add to Home Screen',
      madeBy: 'Made by',
      languageGroupAria: 'Language',
    },
    howToPlay: {
      title: 'How to play',
      intro: 'A quick bluffing and deduction party game played together with just one phone.',
      steps: [
        {
          title: '1. Set up the round',
          body: 'Add the players, pick how many impostors are in the game, choose a mode and select categories.',
        },
        {
          title: '2. Pass the phone',
          body: 'Following the list order, each player peeks secretly and hides their info before passing it along.',
        },
        {
          title: '3. Give clues & discuss',
          body: 'Take turns saying a clue related to the word — not so obvious that the impostor can guess it.',
        },
        {
          title: '4. Reveal the impostor',
          body: 'Once the group agrees on a suspect, tap "Reveal the impostor" to see who was bluffing.',
        },
      ],
      modesTitle: 'Game modes',
    },
    install: {
      title: 'Add to Home Screen',
      iosIntro: 'On iPhone, add it from the Safari menu in 3 taps:',
      iosSteps: [
        { before: '1. Tap the ', strong: 'Share', after: ' button at the bottom of Safari.' },
        { before: '2. Scroll down and tap ', strong: 'Add to Home Screen', after: '.' },
        { before: '3. Tap ', strong: 'Add', after: ' in the top-right corner.' },
      ],
      iosNote: 'If you are using another browser on iPhone, open this link in Safari or use the Share menu.',
      otherIntro: 'Install to open full screen and play even offline:',
      iosLabel: 'iPhone / iPad (Safari)',
      iosShort: 'Tap Share → Add to Home Screen → Add.',
      androidLabel: 'Android (Chrome)',
      androidBody: 'Tap the ⋮ menu and choose Install app or Add to Home screen.',
      desktopLabel: 'Desktop (Chrome / Edge / Safari)',
      desktopBody: 'In Chrome or Edge, click the install icon in the address bar. In Safari (Mac), go to File → Add to Dock.',
    },
    players: {
      title: 'Players',
      description: 'Players saved here stay on this device and can be quickly picked when starting a game.',
      placeholder: 'Player name',
      saveButton: 'Save',
      empty: 'No saved players yet.',
      editAria: (name) => `Edit ${name}`,
      deleteAria: (name) => `Delete ${name}`,
      newNameAria: 'New name',
      saveNameAria: 'Save name',
      cancelEditAria: 'Cancel edit',
      deleteTitle: 'Delete player?',
      deleteMessage: (name) => `"${name}" will be removed from favorites.`,
      errEmpty: 'Enter a name.',
      errTooLong: (max) => `Use at most ${max} characters.`,
      errDuplicate: 'A player with that name already exists.',
    },
    words: {
      title: 'Words',
      description: 'Enable the categories that can be drawn. Hints and related words are optional, but required for their respective modes.',
      newCategoryPlaceholder: 'New category',
      createCategory: 'Create',
      categoryAria: (name, enabled) => `Category ${name} ${enabled ? 'enabled' : 'disabled'}`,
      wordCount: (count) => `${count} ${count === 1 ? 'word' : 'words'}`,
      customTag: ' · custom',
      deleteCategory: 'Delete category',
      emptyCategory: 'No words in this category.',
      hintAria: 'Hint',
      relatedAria: 'Related word',
      editWordAria: (text) => `Edit ${text}`,
      deleteWordAria: (text) => `Delete ${text}`,
      addWord: 'Add word',
      wordPlaceholder: 'Word or phrase',
      hintPlaceholder: 'Hint (optional)',
      relatedPlaceholder: 'Related word (optional)',
      deleteWordTitle: 'Delete word?',
      deleteWordMessage: (text) => `"${text}" will be removed.`,
      deleteCategoryTitle: 'Delete category?',
      deleteCategoryMessage: (name) => `"${name}" and all its words will be removed.`,
      errCategoryEmpty: 'Enter a category name.',
      errCategoryTooLong: 'Name is too long.',
      errCategoryDuplicate: 'A category with that name already exists.',
      errWordEmpty: 'Enter a word or phrase.',
      errWordTooLong: 'Text is too long.',
      errWordDuplicate: 'This word already exists in this category.',
    },
    setup: {
      title: 'New game',
      participantsTitle: (count) => `Players (${count})`,
      participantsDescription: 'The order below is the order in which the phone will be passed.',
      favorites: 'Favorites',
      duplicateTitle: 'A player with this name is already added',
      temporaryPlayer: 'Temporary player',
      namePlaceholder: 'Name',
      include: 'Add',
      emptyParticipants: 'Pick favorites or add players.',
      temporaryBadge: 'temp',
      removeAria: (name) => `Remove ${name}`,
      reorderAria: (position) => `Reorder position ${position}. Drag or use arrow keys.`,
      shuffle: 'Shuffle',
      undo: 'Undo',
      undoAria: 'Restore previous order',
      impostorsTitle: 'Impostors',
      impostorsDescription: (max, total) => `At most ${max} for ${total} players.`,
      fewerImpostorsAria: 'Remove one impostor',
      moreImpostorsAria: 'Add one impostor',
      modeTitle: 'Impostor mode',
      categoriesTitle: 'Categories',
      categoriesDescription: 'You can pick more than one. Disabled categories are hidden.',
      noActiveCategories: 'No active categories. Enable one in Words.',
      availableWords: (count) => `${count} ${count === 1 ? 'word available' : 'words available'} for this mode.`,
      confirm: 'Start round',
    },
    errors: {
      minParticipants: (min) => `Add at least ${min} players.`,
      duplicateNames: 'There are players with duplicate names.',
      minImpostors: 'At least 1 impostor is required.',
      maxImpostors: 'Impostors cannot exceed the number of players minus one.',
      selectCategory: 'Select at least one active category.',
      noHintWords: 'None of the words in the selected categories have a hint. Add hints in Words or pick another mode.',
      noDifferentWords: 'None of the words in the selected categories have a related word. Add them in Words or pick another mode.',
      noWords: 'The selected categories have no words.',
      pickFailed: 'Could not draw a word.',
    },
    distribution: {
      readyTitle: 'Round ready!',
      readyDescription: 'Roles have been assigned. The phone will be passed to each player in order.',
      statParticipants: 'Players',
      statImpostors: 'Impostors',
      statMode: 'Mode',
      statCategories: 'Categories',
      startDistribution: 'Start pass & play',
      backToSetup: 'Back to setup',
      playerOf: (current, total) => `Player ${current} of ${total}`,
      passPhoneTo: 'Pass the phone to',
      onlyLook: (name) => `Only ${name} should look at the screen. Tap to reveal when ready.`,
      revealButton: 'Reveal my role',
      yourWordIs: 'Your word is',
      youAreThe: 'You are the',
      impostorWord: 'IMPOSTOR',
      yourHint: 'Your hint',
      hideAndFinish: 'Hide & finish',
      hideAndPass: 'Hide & pass phone',
      doneTitle: 'Everyone is ready!',
      doneDescription: 'All players have seen their role. Discussion can begin.',
      revealImpostor: (count) => (count === 1 ? 'Reveal the impostor' : 'Reveal the impostors'),
      endAndHome: 'End & return home',
    },
    finalReveal: {
      suspense: (count) => (count === 1 ? 'Revealing the impostor…' : 'Revealing the impostors…'),
      impostorWas: (count) => (count === 1 ? 'The impostor was' : 'The impostors were'),
      wordWas: 'The word was',
      impostorReceived: (count) => (count === 1 ? 'The impostor got' : 'The impostors got'),
      noWord: 'No word',
      hintPrefix: 'Hint:',
      differentPrefix: 'Different word:',
      newGame: 'New game',
      backHome: 'Back to home',
    },
    settings: {
      title: 'Settings',
      languageSection: 'Language',
      languageLabel: 'Interface and default word bank language',
      portuguese: 'Português',
      english: 'English',
      appSection: 'App',
      installedNotice: 'Installed on Home Screen — ready for offline play.',
      installButton: 'Add to Home Screen',
      shareButton: 'Share game',
      howToPlayButton: 'How to play',
      soundSection: 'Sound',
      soundTitle: 'Reveal sound',
      soundDescription: 'Suspense drumroll when revealing the impostor (audio via ElevenLabs)',
      soundAria: (enabled) => `Reveal sound ${enabled ? 'enabled' : 'disabled'}`,
      dataSection: 'Saved data',
      dataDescription: 'Everything stays on this device — no account, no server.',
      resetWords: 'Restore word bank',
      resetPlayers: 'Delete saved players',
      resetPrefs: 'Restore game preferences',
      appearanceSection: 'Appearance',
      appearanceText: 'Dark theme (default). More options will be considered later.',
      resetWordsTitle: 'Restore word bank?',
      resetWordsMessage: 'All custom words and categories will be removed and the default word bank will be restored.',
      resetPlayersTitle: 'Delete saved players?',
      resetPlayersMessage: 'All favorite players will be deleted from this device.',
      resetPrefsTitle: 'Restore preferences?',
      resetPrefsMessage: 'Game settings (impostors, mode, categories and players) will reset to default.',
      wipeButton: 'Delete',
    },
  },
}

interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Messages
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'pt',
  setLocale: () => {},
  t: TRANSLATIONS.pt,
})

export function I18nProvider({
  locale,
  setLocale,
  children,
}: {
  locale: Locale
  setLocale: (locale: Locale) => void
  children: ReactNode
}) {
  return createElement(
    I18nContext.Provider,
    { value: { locale, setLocale, t: TRANSLATIONS[locale] } },
    children,
  )
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext)
}
