export type Language = 'en' | 'pt';

export interface TranslationDict {
  // Modes
  modeClassicTitle: string;
  modeClassicDesc: string;
  modeQuoteTitle: string;
  modeQuoteDesc: string;
  modePortraitTitle: string;
  modePortraitDesc: string;

  // Footer
  footerDisclaimer: string;
  footerAbout: string;
  footerFeedback: string;

  // Utility & Navigation
  howToPlay: string;
  statistics: string;
  loreScope: string;
  backHome: string;
  closeDialog: string;

  // Search
  searchPlaceholder: string;
  searchCompleted: string;
  searchNoMatch: (query: string) => string;
  searchAliasLabel: string;
  submitGuess: string;
  clearSearch: string;

  // Classic Hints
  hint1: string;
  hint2: string;
  affiliationLabel: string;
  startsWithLabel: string;

  // Quote Mode
  quotePrompt: string;
  quoteSourceLabel: string;
  quoteContextLabel: string;
  quoteAwaitingTitle: string;
  quoteAwaitingDesc: string;
  quoteCorrect: string;
  quoteWrong: string;

  // Portrait Mode
  portraitResolutionLabel: string;
  portraitResolutionFull: string;
  portraitAttemptsLabel: string;
  portraitHouseAffiliationLabel: string;
  portraitRoleDebutLabel: string;
  portraitAwaitingTitle: string;
  portraitAwaitingDesc: string;
  nextPortraitIn: string;
  solvedBannerPortrait: (tries: number) => string;
  howToPlayPortraitTitle: string;
  howToPlayPortraitSubtitle: string;

  // Classic Table
  colCharacter: string;
  colGender: string;
  colHouse: string;
  colHomeworld: string;
  colRole: string;
  colStatus: string;
  colFirstDebut: string;
  awaitingFirstGuess: string;
  awaitingClassicDesc: string;
  arrowLater: string;
  arrowEarlier: string;
  genderMale: string;
  genderFemale: string;
  statusAlive: string;
  statusDeceased: string;
  debutPartOne: string;
  debutPartTwo: string;
  debutProphecy: string;
  debutBookOnly: string;

  // Victory Cards (2-block layout)
  youWin: string;
  todaysCharacterWas: string;
  todaysSpeakerWas: string;
  foundInGuesses: (tries: number) => string;
  playersSolvedToday: (count: number) => string;
  youAreSolveRank: (rank: number) => string;
  nextCharacterIn: string;
  nextQuoteIn: string;
  nextMode: string;
  viewStats: string;
  shareResult: string;
  solvedBannerClassic: (tries: number) => string;
  solvedBannerQuote: (tries: number) => string;
  copyBtn: string;
  copiedBtn: string;
  postBtn: string;

  // Stats Modal
  statsSubtitle: string;
  currentStreak: string;
  maxStreak: string;
  solvedToday: string;
  classicWins: string;
  avgTries: string;
  bestTries: string;
  modesSolvedToday: string;
  solvedBadge: string;
  pendingBadge: string;
  nextPuzzleIn: string;

  // How to Play Modals
  howToPlayHomeSubtitle: string;
  howToPlayClassicTitle: string;
  howToPlayClassicSubtitle: string;
  howToPlayQuoteTitle: string;
  howToPlayQuoteSubtitle: string;
  clueFeedbackTitle: string;
  colorGreenTitle: string;
  colorGreenDesc: string;
  colorAmberTitle: string;
  colorAmberDesc: string;
  colorRedTitle: string;
  colorRedDesc: string;
  debutArrowsTitle: string;
  debutArrowUpDesc: string;
  debutArrowDownDesc: string;
  progressiveHintsTitle: string;
  classicHintsNote: string;
  quoteHintsNote: string;
  canonStatusTitle: string;
  canonStatusNote: string;
  dailyResetNote: string;
  quoteRulesIntro: string;

  // About / Lore Scope Modal
  loreScopeTitle: string;
  cycleLabel: (n: number) => string;
  currentPoolLabel: string;
  currentPoolValue: string;
  currentPoolDesc: string;
  loreScopeBody: string;
  loreScopeDisclaimer: string;

  // Feedback Modal
  feedbackTitle: string;
  feedbackSubtitle: string;
  feedbackMessageLabel: string;
  feedbackPlaceholder: string;
  feedbackSend: string;
  feedbackLogged: string;
  feedbackThanks: string;
  feedbackReturn: string;
  feedbackCategories: readonly [string, string, string];

  // Placeholder Modal (Portrait)
  modeSuffix: string;
  dailyPuzzleMeta: (cycle: number, time: string) => string;
  dailyChallengeReady: string;
  placeholderResetNote: (modeTitle: string, countdown: string) => string;
  previewMarkSolved: string;
  previewResetSolved: string;
  rulesBtn: string;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    modeClassicTitle: 'CLASSIC',
    modeClassicDesc: "Guess today's character from\u00A0clues.",
    modeQuoteTitle: 'QUOTE',
    modeQuoteDesc: "Identify who spoke today's Dune\u00A0quote.",
    modePortraitTitle: 'PORTRAIT',
    modePortraitDesc: 'Guess the character from a pixelated\u00A0portrait.',

    footerDisclaimer:
      'Fan-made project. Not affiliated with Legendary Entertainment or Herbert Properties.',
    footerAbout: 'About',
    footerFeedback: 'Feedback',

    howToPlay: 'How to Play',
    statistics: 'Statistics',
    loreScope: 'Lore Scope',
    backHome: 'Back to Home',
    closeDialog: 'Close dialog',

    searchPlaceholder: 'Search character...',
    searchCompleted: 'Completed',
    searchNoMatch: (q) => `No remaining characters match "${q}"`,
    searchAliasLabel: 'Alias:',
    submitGuess: 'Submit guess',
    clearSearch: 'Clear search',

    hint1: 'Hint 1',
    hint2: 'Hint 2',
    affiliationLabel: 'Affiliation',
    startsWithLabel: 'Starts With',

    quotePrompt: 'Who said this line?',
    quoteSourceLabel: 'Source',
    quoteContextLabel: 'Scene Context',
    quoteAwaitingTitle: 'Identify the Speaker',
    quoteAwaitingDesc:
      'Search any character above to guess who spoke today’s quote.',
    quoteCorrect: 'Correct',
    quoteWrong: 'Wrong',

    portraitResolutionLabel: 'Resolution',
    portraitResolutionFull: 'FULL',
    portraitAttemptsLabel: 'Attempts',
    portraitHouseAffiliationLabel: 'House / Affiliation',
    portraitRoleDebutLabel: 'Role & Debut',
    portraitAwaitingTitle: 'Identify the Portrait',
    portraitAwaitingDesc:
      'Search any character above. Each miss sharpens the pixelated image.',
    nextPortraitIn: 'Next portrait in',
    solvedBannerPortrait: (tries) =>
      `I solved today's #DUNEDLE Portrait in ${tries} ${
        tries === 1 ? 'try' : 'tries'
      }!`,
    howToPlayPortraitTitle: 'How to Play · Portrait',
    howToPlayPortraitSubtitle: "Recognize today's pixelated character",

    colCharacter: 'Character',
    colGender: 'Gender',
    colHouse: 'House',
    colHomeworld: 'Homeworld',
    colRole: 'Role',
    colStatus: 'Status',
    colFirstDebut: 'First Debut',
    awaitingFirstGuess: 'Awaiting First Guess',
    awaitingClassicDesc:
      'Search any character above to compare Gender, House, Homeworld, Role, Status, and First Debut.',
    arrowLater: 'Later',
    arrowEarlier: 'Earlier',
    genderMale: 'Male',
    genderFemale: 'Female',
    statusAlive: 'Alive',
    statusDeceased: 'Deceased',
    debutPartOne: 'Part One',
    debutPartTwo: 'Part Two',
    debutProphecy: 'Prophecy',
    debutBookOnly: 'Book Only',

    youWin: 'YOU WIN!',
    todaysCharacterWas: "Today's character was:",
    todaysSpeakerWas: 'Spoken by:',
    foundInGuesses: (tries) =>
      `Found in ${tries} ${tries === 1 ? 'guess' : 'guesses'}`,
    playersSolvedToday: (count) =>
      count === 1
        ? '1 player solved today'
        : `${count.toLocaleString('en-US')} players solved today`,
    youAreSolveRank: (rank) =>
      `You are #${rank.toLocaleString('en-US')} to solve today`,
    nextCharacterIn: 'Next character in',
    nextQuoteIn: 'Next quote in',
    nextMode: 'Next Mode:',
    viewStats: 'View stats',
    shareResult: 'Share Result:',
    solvedBannerClassic: (tries) =>
      `I solved today's #DUNEDLE Classic in ${tries} ${
        tries === 1 ? 'try' : 'tries'
      }!`,
    solvedBannerQuote: (tries) =>
      `I solved today's #DUNEDLE Quote in ${tries} ${
        tries === 1 ? 'try' : 'tries'
      }!`,
    copyBtn: 'Copy',
    copiedBtn: 'Copied!',
    postBtn: 'Post',

    statsSubtitle: 'Saved locally on this device',
    currentStreak: 'Current Streak',
    maxStreak: 'Max Streak',
    solvedToday: 'Solved Today',
    classicWins: 'Classic Wins',
    avgTries: 'Avg Tries',
    bestTries: 'Best Tries',
    modesSolvedToday: 'Modes Solved Today',
    solvedBadge: 'Solved',
    pendingBadge: 'Pending',
    nextPuzzleIn: 'Next cycle in',

    howToPlayHomeSubtitle: 'Three daily trials across Arrakis',
    howToPlayClassicTitle: 'How to Play · Classic',
    howToPlayClassicSubtitle: "Deduce today's Dune character",
    howToPlayQuoteTitle: 'How to Play · Quote',
    howToPlayQuoteSubtitle: "Identify who spoke today's line",
    clueFeedbackTitle: 'Color Feedback',
    colorGreenTitle: 'Green — Exact Match.',
    colorGreenDesc: "The attribute matches today's character exactly.",
    colorAmberTitle: 'Amber — Partial Match.',
    colorAmberDesc:
      'Shared secondary affiliation/house (e.g. Paul is Atreides + Fremen) or role family.',
    colorRedTitle: 'Red — No Match.',
    colorRedDesc: 'That attribute does not overlap with the target.',
    debutArrowsTitle: 'First Debut Arrows',
    debutArrowUpDesc: 'Target debuted later (Part One → Part Two → Prophecy).',
    debutArrowDownDesc: 'Target debuted earlier in release order.',
    progressiveHintsTitle: 'Progressive Hints:',
    classicHintsNote: 'Optional clues unlock after 4 and 7 wrong guesses.',
    quoteHintsNote:
      'After 2 wrong guesses, unlock the Source (film/series). After 4 wrong guesses, unlock the Scene Context.',
    canonStatusTitle: 'Canon Status Note:',
    canonStatusNote:
      'Character status (Alive / Deceased) reflects events up to Dune: Part Two and Dune: Prophecy (S1).',
    dailyResetNote:
      'Every day at 00:00 UTC, a new character is selected for each mode.',
    quoteRulesIntro:
      'Read the daily line from the Dune universe and guess which character spoke it. Each day resets at 00:00 UTC.',

    loreScopeTitle: 'Lore Scope',
    cycleLabel: (n) => `Arrakis Cycle #${n}`,
    currentPoolLabel: 'Current Character Pool',
    currentPoolValue: 'Dune: Part One, Part Two & Dune: Prophecy',
    currentPoolDesc:
      "Daily challenges feature characters from Denis Villeneuve's films and the HBO series Dune: Prophecy.",
    loreScopeBody:
      'Includes key figures across House Atreides, House Harkonnen, House Corrino, House Richese, the Fremen, and the Bene Gesserit. Puzzles reset daily at 00:00 UTC.',
    loreScopeDisclaimer:
      'Fan-made project built for the Dune community. Not affiliated with Legendary Entertainment, Warner Bros., or Herbert Properties LLC.',

    feedbackTitle: 'Feedback',
    feedbackSubtitle: 'Send a transmission from Arrakis',
    feedbackMessageLabel: 'Message',
    feedbackPlaceholder: 'Suggest a character, quote, or improvement...',
    feedbackSend: 'Send Feedback',
    feedbackLogged: 'Transmission Logged',
    feedbackThanks: 'Thank you for helping sharpen DUNEDLE.',
    feedbackReturn: 'Return Home',
    feedbackCategories: ['Character Idea', 'Bug Report', 'Quote Suggestion'],

    modeSuffix: 'MODE',
    dailyPuzzleMeta: (cycle, time) => `Daily Puzzle #${cycle} · ${time}`,
    dailyChallengeReady: 'Daily Challenge Ready',
    placeholderResetNote: (modeTitle, countdown) =>
      `Today's ${modeTitle} puzzle resets in ${countdown}. You can preview the solved state & local stats below.`,
    previewMarkSolved: 'Mark Solved Today (Preview)',
    previewResetSolved: "Reset Today's Demo State",
    rulesBtn: 'Rules',
  },

  pt: {
    modeClassicTitle: 'CLÁSSICO',
    modeClassicDesc: 'Adivinhe o personagem de hoje pelas\u00A0pistas.',
    modeQuoteTitle: 'FALA',
    modeQuoteDesc: 'Descubra quem disse a frase de\u00A0hoje.',
    modePortraitTitle: 'RETRATO',
    modePortraitDesc: 'Reconheça o personagem pelo retrato\u00A0pixelizado.',

    footerDisclaimer:
      'Projeto feito por fãs. Não afiliado à Legendary Entertainment ou Herbert Properties.',
    footerAbout: 'Sobre',
    footerFeedback: 'Feedback',

    howToPlay: 'Como Jogar',
    statistics: 'Estatísticas',
    loreScope: 'Escopo da Obra',
    backHome: 'Voltar ao Início',
    closeDialog: 'Fechar janela',

    searchPlaceholder: 'Buscar personagem...',
    searchCompleted: 'Concluído',
    searchNoMatch: (q) => `Nenhum personagem restante corresponde a "${q}"`,
    searchAliasLabel: 'Apelido:',
    submitGuess: 'Enviar palpite',
    clearSearch: 'Limpar busca',

    hint1: 'Dica 1',
    hint2: 'Dica 2',
    affiliationLabel: 'Afiliação',
    startsWithLabel: 'Começa com',

    quotePrompt: 'Quem disse esta frase?',
    quoteSourceLabel: 'Obra',
    quoteContextLabel: 'Contexto da Cena',
    quoteAwaitingTitle: 'Identifique o Personagem',
    quoteAwaitingDesc:
      'Busque qualquer personagem acima para adivinhar quem falou a frase de hoje.',
    quoteCorrect: 'Correto',
    quoteWrong: 'Incorreto',

    portraitResolutionLabel: 'Resolução',
    portraitResolutionFull: 'TOTAL',
    portraitAttemptsLabel: 'Tentativas',
    portraitHouseAffiliationLabel: 'Casa / Afiliação',
    portraitRoleDebutLabel: 'Papel & Estreia',
    portraitAwaitingTitle: 'Identifique o Retrato',
    portraitAwaitingDesc:
      'Busque qualquer personagem acima. Cada erro melhora a nitidez da imagem.',
    nextPortraitIn: 'Próximo retrato em',
    solvedBannerPortrait: (tries) =>
      `Resolvi o #DUNEDLE Retrato de hoje em ${tries} ${
        tries === 1 ? 'tentativa' : 'tentativas'
      }!`,
    howToPlayPortraitTitle: 'Como Jogar · Retrato',
    howToPlayPortraitSubtitle: 'Reconheça o personagem pixelizado de hoje',

    colCharacter: 'Personagem',
    colGender: 'Gênero',
    colHouse: 'Casa',
    colHomeworld: 'Planeta',
    colRole: 'Papel',
    colStatus: 'Status',
    colFirstDebut: 'Estreia',
    awaitingFirstGuess: 'Aguardando Primeiro Palpite',
    awaitingClassicDesc:
      'Busque um personagem acima para comparar Gênero, Casa, Planeta, Papel, Status e Estreia.',
    arrowLater: 'Depois',
    arrowEarlier: 'Antes',
    genderMale: 'Masculino',
    genderFemale: 'Feminino',
    statusAlive: 'Vivo',
    statusDeceased: 'Falecido',
    debutPartOne: 'Parte 1',
    debutPartTwo: 'Parte 2',
    debutProphecy: 'Prophecy',
    debutBookOnly: 'Livros',

    youWin: 'VOCÊ VENCEU!',
    todaysCharacterWas: 'O personagem de hoje era:',
    todaysSpeakerWas: 'Fala de:',
    foundInGuesses: (tries) =>
      `Acertou em ${tries} ${tries === 1 ? 'tentativa' : 'tentativas'}`,
    playersSolvedToday: (count) =>
      count === 1
        ? '1 jogador resolveu hoje'
        : `${count.toLocaleString('pt-BR')} jogadores resolveram hoje`,
    youAreSolveRank: (rank) =>
      `Você é o #${rank.toLocaleString('pt-BR')} a resolver hoje`,
    nextCharacterIn: 'Próximo personagem em',
    nextQuoteIn: 'Próxima fala em',
    nextMode: 'Próximo Modo:',
    viewStats: 'Ver estatísticas',
    shareResult: 'Compartilhar Resultado:',
    solvedBannerClassic: (tries) =>
      `Resolvi o #DUNEDLE Clássico de hoje em ${tries} ${
        tries === 1 ? 'tentativa' : 'tentativas'
      }!`,
    solvedBannerQuote: (tries) =>
      `Resolvi o #DUNEDLE Fala de hoje em ${tries} ${
        tries === 1 ? 'tentativa' : 'tentativas'
      }!`,
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado!',
    postBtn: 'Postar',

    statsSubtitle: 'Salvo localmente neste dispositivo',
    currentStreak: 'Sequência',
    maxStreak: 'Recorde',
    solvedToday: 'Resolvidos Hoje',
    classicWins: 'Vitórias Clássico',
    avgTries: 'Média',
    bestTries: 'Melhor',
    modesSolvedToday: 'Modos Resolvidos Hoje',
    solvedBadge: 'Resolvido',
    pendingBadge: 'Pendente',
    nextPuzzleIn: 'Próximo ciclo em',

    howToPlayHomeSubtitle: 'Três desafios diários em Arrakis',
    howToPlayClassicTitle: 'Como Jogar · Clássico',
    howToPlayClassicSubtitle: 'Descubra o personagem de Duna de hoje',
    howToPlayQuoteTitle: 'Como Jogar · Fala',
    howToPlayQuoteSubtitle: 'Identifique quem disse a frase de hoje',
    clueFeedbackTitle: 'Código de Cores',
    colorGreenTitle: 'Verde — Acerto Exato.',
    colorGreenDesc: 'O atributo coincide exatamente com o personagem do dia.',
    colorAmberTitle: 'Âmbar — Acerto Parcial.',
    colorAmberDesc:
      'Compartilha afiliação/casa secundária (ex.: Paul é Atreides + Fremen) ou categoria de papel.',
    colorRedTitle: 'Vermelho — Incorreto.',
    colorRedDesc: 'Esse atributo não coincide com o personagem alvo.',
    debutArrowsTitle: 'Setas de Estreia',
    debutArrowUpDesc:
      'O alvo estreou depois (Parte 1 → Parte 2 → Prophecy).',
    debutArrowDownDesc: 'O alvo estreou antes na ordem de lançamento.',
    progressiveHintsTitle: 'Dicas Progressivas:',
    classicHintsNote: 'Dicas opcionais liberam após 4 e 7 erros.',
    quoteHintsNote:
      'Após 2 erros, libera a Obra (filme/série). Após 4 erros, libera o Contexto da cena.',
    canonStatusTitle: 'Nota sobre Status:',
    canonStatusNote:
      'O status (Vivo / Falecido) segue os eventos até o final de Duna: Parte Dois e Duna: Profecia (1ª temp.).',
    dailyResetNote:
      'Todo dia às 00:00 UTC, um novo personagem é sorteado para cada modo.',
    quoteRulesIntro:
      'Leia a fala diária do universo Duna e adivinhe qual personagem a disse. O desafio reinicia às 00:00 UTC.',

    loreScopeTitle: 'Escopo da Obra',
    cycleLabel: (n) => `Ciclo de Arrakis #${n}`,
    currentPoolLabel: 'Elenco Atual',
    currentPoolValue: 'Duna: Parte 1, Parte 2 e Duna: Profecia',
    currentPoolDesc:
      'Os desafios diários trazem personagens dos filmes de Denis Villeneuve e da série Duna: Profecia.',
    loreScopeBody:
      'Inclui figuras marcantes das Casas Atreides, Harkonnen, Corrino, Richese, Fremen e Bene Gesserit. Os desafios reiniciam às 00:00 UTC.',
    loreScopeDisclaimer:
      'Projeto feito por fãs para a comunidade de Duna. Não afiliado à Legendary Entertainment, Warner Bros. ou Herbert Properties LLC.',

    feedbackTitle: 'Feedback',
    feedbackSubtitle: 'Envie uma transmissão de Arrakis',
    feedbackMessageLabel: 'Mensagem',
    feedbackPlaceholder: 'Sugira um personagem, fala ou melhoria...',
    feedbackSend: 'Enviar Feedback',
    feedbackLogged: 'Transmissão Registrada',
    feedbackThanks: 'Obrigado por ajudar a melhorar o DUNEDLE.',
    feedbackReturn: 'Voltar ao Início',
    feedbackCategories: ['Ideia de Personagem', 'Reportar Bug', 'Sugerir Fala'],

    modeSuffix: 'MODO',
    dailyPuzzleMeta: (cycle, time) => `Desafio Diário #${cycle} · ${time}`,
    dailyChallengeReady: 'Desafio Diário Pronto',
    placeholderResetNote: (modeTitle, countdown) =>
      `O desafio ${modeTitle} de hoje reinicia em ${countdown}. Você pode testar o estado resolvido e as estatísticas abaixo.`,
    previewMarkSolved: 'Marcar como Resolvido (Teste)',
    previewResetSolved: 'Resetar Teste de Hoje',
    rulesBtn: 'Regras',
  },
};
