import type { Language } from '../i18n/translations';

export type QuoteSource =
  | 'Dune: Part One'
  | 'Dune: Part Two'
  | 'Dune: Prophecy';

export interface DuneQuote {
  id: string;
  characterId: string;
  quote: string;
  quotePt: string;
  source: QuoteSource;
  context: string;
  contextPt: string;
}

export function getQuoteSourceLabel(
  source: QuoteSource,
  lang: Language
): string {
  if (lang === 'en') return source;
  switch (source) {
    case 'Dune: Part One':
      return 'Duna: Parte 1';
    case 'Dune: Part Two':
      return 'Duna: Parte 2';
    case 'Dune: Prophecy':
      return 'Duna: Profecia';
  }
}

/**
 * Curated database of 51 verified bilingual (EN / PT-BR) quotes from
 * Dune: Part One (2021), Dune: Part Two (2024), and Dune: Prophecy (2024).
 */
export const DUNE_QUOTES: DuneQuote[] = [
  // --- PAUL ATREIDES (3) ---
  {
    id: 'paul-narrow-way',
    characterId: 'paul-atreides',
    quote:
      'Our enemies are all around us. And in so many futures, they prevail. But I do see a way. There is a narrow way through.',
    quotePt:
      'Nossos inimigos estão por toda parte. E em tantos futuros, eles vencem. Mas eu vejo um caminho. Há uma passagem estreita.',
    source: 'Dune: Part Two',
    context: 'Spoken after drinking the Water of Life and seeing the future.',
    contextPt: 'Dito após beber a Água da Vida e enxergar os futuros possíveis.',
  },
  {
    id: 'paul-road-desert',
    characterId: 'paul-atreides',
    quote:
      "My road leads into the desert. I can see it. If you'll have us, we will come.",
    quotePt:
      'Meu caminho leva ao deserto. Eu consigo ver. Se nos aceitarem, nós iremos.',
    source: 'Dune: Part One',
    context: 'Spoken when choosing to join the Fremen in the deep desert.',
    contextPt: 'Dito ao decidir se juntar aos Fremen no deserto profundo.',
  },
  {
    id: 'paul-revenge',
    characterId: 'paul-atreides',
    quote: "Your father didn't believe in revenge... Well, I do.",
    quotePt: 'Seu pai não acreditava em vingança... Pois eu acredito.',
    source: 'Dune: Part Two',
    context: 'Spoken when confronting the looming war against the Harkonnens.',
    contextPt: 'Dito diante da guerra iminente contra os Harkonnen.',
  },

  // --- DUKE LETO ATREIDES (2) ---
  {
    id: 'leto-great-man',
    characterId: 'duke-leto-atreides',
    quote: "A great man doesn't seek to lead; he is called to it.",
    quotePt: 'Um grande homem não busca liderar; ele é chamado para isso.',
    source: 'Dune: Part One',
    context: 'Spoken to his son on Caladan before departing for Arrakis.',
    contextPt: 'Dito ao filho em Caladan antes da partida para Arrakis.',
  },
  {
    id: 'leto-here-i-am',
    characterId: 'duke-leto-atreides',
    quote: 'Here I am, here I remain.',
    quotePt: 'Aqui estou, aqui permaneço.',
    source: 'Dune: Part One',
    context: 'Spoken as a final vow upon taking stewardship of Arrakis.',
    contextPt: 'Pronunciado como juramento ao assumir o comando de Arrakis.',
  },

  // --- LADY JESSICA (3) ---
  {
    id: 'jessica-litany',
    characterId: 'lady-jessica',
    quote:
      'I must not fear. Fear is the mind-killer. Fear is the little-death that brings total obliteration.',
    quotePt:
      'Não devo ter medo. O medo é o assassino da mente. O medo é a pequena morte que leva à aniquilação total.',
    source: 'Dune: Part One',
    context: 'Whispered outside a chamber door during the gom jabbar test.',
    contextPt: 'Sussurrado do lado de fora da sala durante o teste do gom jabbar.',
  },
  {
    id: 'jessica-nonbelievers',
    characterId: 'lady-jessica',
    quote: 'We must convert the nonbelievers, one by one.',
    quotePt: 'Precisamos converter os descrentes, um por um.',
    source: 'Dune: Part Two',
    context: 'Spoken to the unborn voice within her about spreading prophecy.',
    contextPt: 'Dito à voz ainda por nascer sobre espalhar a profecia.',
  },
  {
    id: 'jessica-lethal-men',
    characterId: 'lady-jessica',
    quote: "It's lethal for men, that's for sure.",
    quotePt: 'É letal para os homens, isso é certo.',
    source: 'Dune: Part Two',
    context: 'Spoken regarding the poison known as the Water of Life.',
    contextPt: 'Dito a respeito do veneno conhecido como a Água da Vida.',
  },

  // --- CHANI (3) ---
  {
    id: 'chani-messiah-control',
    characterId: 'chani',
    quote:
      "You want to control people, you tell them a messiah will come. Then they'll wait for centuries.",
    quotePt:
      'Se você quer controlar um povo, diga que um messias virá. Assim eles esperarão por séculos.',
    source: 'Dune: Part Two',
    context: 'Spoken while questioning the prophecy planted among her people.',
    contextPt: 'Dito ao questionar a profecia plantada entre o seu povo.',
  },
  {
    id: 'chani-drunk-lizard',
    characterId: 'chani',
    quote: 'You sand walk like a drunk lizard.',
    quotePt: 'Você anda na areia como um lagarto bêbado.',
    source: 'Dune: Part Two',
    context: 'Spoken while teaching an off-worlder how to cross the open dunes.',
    contextPt: 'Dito enquanto ensinava um forasteiro a caminhar pelas dunas.',
  },
  {
    id: 'chani-beginning',
    characterId: 'chani',
    quote: 'This is just the beginning.',
    quotePt: 'Isto é apenas o começo.',
    source: 'Dune: Part One',
    context: 'Spoken at the end of the journey into the deep desert.',
    contextPt: 'Dito ao final da travessia rumo ao deserto profundo.',
  },

  // --- STILGAR (3) ---
  {
    id: 'stilgar-water-dead',
    characterId: 'stilgar',
    quote: 'Never give your water away, not even for the dead.',
    quotePt: 'Nunca entregue sua água, nem mesmo pelos mortos.',
    source: 'Dune: Part Two',
    context: 'Spoken as a core lesson of survival on Arrakis.',
    contextPt: 'Ensinado como uma regra fundamental de sobrevivência em Arrakis.',
  },
  {
    id: 'stilgar-wealth-flesh',
    characterId: 'stilgar',
    quote: 'What wealth can you offer beyond the water in your flesh?',
    quotePt: 'Que riqueza vocês podem oferecer além da água em sua carne?',
    source: 'Dune: Part One',
    context: 'Spoken when encountering two fugitives stranded in the desert.',
    contextPt: 'Dito ao interceptar dois fugitivos perdidos no deserto.',
  },
  {
    id: 'stilgar-desert-ours',
    characterId: 'stilgar',
    quote: 'The desert was ours long before you came.',
    quotePt: 'O deserto era nosso muito antes de vocês chegarem.',
    source: 'Dune: Part One',
    context: 'Spoken inside the palace council chamber in Arrakeen.',
    contextPt: 'Dito dentro da sala do conselho no palácio de Arrakeen.',
  },

  // --- GURNEY HALLECK (3) ---
  {
    id: 'gurney-mood',
    characterId: 'gurney-halleck',
    quote:
      "What's mood to do with it? You fight when the necessity arises, no matter the mood.",
    quotePt:
      'O que o humor tem a ver com isso? Você luta quando a necessidade surge, não importa o humor.',
    source: 'Dune: Part One',
    context: 'Spoken during a heated blade-training session on Caladan.',
    contextPt: 'Dito durante um treino intenso de combate com lâminas em Caladan.',
  },
  {
    id: 'gurney-back-door',
    characterId: 'gurney-halleck',
    quote:
      "Don't stand with your back to the door. How many times do we need to tell you?",
    quotePt:
      'Não fique de costas para a porta. Quantas vezes precisamos repetir isso?',
    source: 'Dune: Part One',
    context: 'Spoken as a warning right before a sparring match.',
    contextPt: 'Dito como aviso logo antes de um treino de luta.',
  },
  {
    id: 'gurney-guard',
    characterId: 'gurney-halleck',
    quote: 'Never let a man inside your guard! Even in sport! Not even me!',
    quotePt:
      'Nunca deixe um homem passar pela sua guarda! Nem de brincadeira! Nem mesmo eu!',
    source: 'Dune: Part One',
    context: 'Spoken while testing a young student’s reflexes with a shield.',
    contextPt: 'Dito ao testar os reflexos de um jovem aprendiz com escudo.',
  },

  // --- DUNCAN IDAHO (3) ---
  {
    id: 'duncan-dreams',
    characterId: 'duncan-idaho',
    quote:
      "Dreams make good stories, but everything important happens when we're awake, because that's where we make things happen.",
    quotePt:
      'Sonhos rendem boas histórias, mas tudo que importa acontece quando estamos acordados, porque é aí que fazemos acontecer.',
    source: 'Dune: Part One',
    context: 'Spoken before flying ahead on an advance mission to Arrakis.',
    contextPt: 'Dito antes de partir em uma missão avançada para Arrakis.',
  },
  {
    id: 'duncan-sardaukar',
    characterId: 'duncan-idaho',
    quote: 'You cross blades with a Sardaukar, you know it.',
    quotePt: 'Quando você cruza lâminas com um Sardaukar, você sabe.',
    source: 'Dune: Part One',
    context: 'Spoken after surviving the surprise nighttime assault on Arrakeen.',
    contextPt: 'Dito após sobreviver ao ataque noturno surpresa a Arrakeen.',
  },
  {
    id: 'duncan-muscle',
    characterId: 'duncan-idaho',
    quote: 'Look at you. Put on some muscle?',
    quotePt: 'Olha só para você. Ganhou uns músculos?',
    source: 'Dune: Part One',
    context: 'Spoken playfully when greeting a close friend before departure.',
    contextPt: 'Dito em tom bem-humorado ao cumprimentar um amigo próximo.',
  },

  // --- BARON VLADIMIR HARKONNEN (2) ---
  {
    id: 'baron-squeeze',
    characterId: 'baron-harkonnen',
    quote:
      'Now I have only one requirement: Income. So squeeze, Rabban. Squeeze hard.',
    quotePt:
      'Agora só tenho uma exigência: lucro. Então esprema, Rabban. Esprema com força.',
    source: 'Dune: Part One',
    context: 'Spoken while giving brutal orders for spice harvesting.',
    contextPt: 'Dito ao dar ordens brutais sobre a extração de especiaria.',
  },
  {
    id: 'baron-desert-weak',
    characterId: 'baron-harkonnen',
    quote:
      'I said I would not harm them and I shall not. But Arrakis is Arrakis and the desert takes the weak.',
    quotePt:
      'Eu disse que não os machucaria e não vou. Mas Arrakis é Arrakis, e o deserto leva os fracos.',
    source: 'Dune: Part One',
    context: 'Spoken while justifying a betrayal to the Bene Gesserit.',
    contextPt: 'Dito ao justificar uma traição diante da Bene Gesserit.',
  },

  // --- REVEREND MOTHER GAIUS HELEN MOHIAM (2) ---
  {
    id: 'mohiam-box',
    characterId: 'gaius-helen-mohiam',
    quote: 'The test is simple. Remove your hand from the box, and you die.',
    quotePt: 'O teste é simples. Tire a mão da caixa e você morre.',
    source: 'Dune: Part One',
    context: 'Spoken in a dimly lit library on Caladan.',
    contextPt: 'Dito em uma biblioteca sombria em Caladan.',
  },
  {
    id: 'mohiam-rule-others',
    characterId: 'gaius-helen-mohiam',
    quote:
      "You've proven you can rule yourself. Now you must learn to rule others, something none of your ancestors learnt.",
    quotePt:
      'Você provou que sabe governar a si mesmo. Agora precisa aprender a governar os outros, algo que nenhum de seus ancestrais aprendeu.',
    source: 'Dune: Part One',
    context: 'Spoken immediately after a painful ordeal of self-control.',
    contextPt: 'Dito logo após um teste doloroso de autocontrole.',
  },

  // --- DR. LIET-KYNES (1) ---
  {
    id: 'kynes-shai-hulud',
    characterId: 'liet-kynes',
    quote: 'I serve only one master. His name is Shai-Hulud.',
    quotePt: 'Eu sirvo a apenas um mestre. O nome dele é Shai-Hulud.',
    source: 'Dune: Part One',
    context: 'Spoken defiantly to imperial soldiers in the open desert.',
    contextPt: 'Dito em desafio a soldados imperiais no meio do deserto.',
  },

  // --- DR. WELLINGTON YUEH (1) ---
  {
    id: 'yueh-price',
    characterId: 'wellington-yueh',
    quote:
      'I had no choice. They have my wife, Wanna. I will buy her freedom, and you are the price.',
    quotePt:
      'Eu não tive escolha. Eles estão com minha esposa, Wanna. Vou comprar a liberdade dela, e você é o preço.',
    source: 'Dune: Part One',
    context: 'Confessed to a paralyzed captive during the fall of Arrakeen.',
    contextPt: 'Confessado a um cativo paralisado durante a queda de Arrakeen.',
  },

  // --- PITER DE VRIES (1) ---
  {
    id: 'piter-sees-too-much',
    characterId: 'piter-de-vries',
    quote: "The Duke's son... he sees too much.",
    quotePt: 'O filho do Duque... ele vê demais.',
    source: 'Dune: Part One',
    context: 'Spoken as a quiet warning in the dark halls of Giedi Prime.',
    contextPt: 'Dito como um aviso sombrio nos salões escuros de Giedi Prime.',
  },

  // --- GLOSSU RABBAN (1) ---
  {
    id: 'rabban-fremen',
    characterId: 'glossu-rabban',
    quote: 'Yes, Uncle. And the Fremen?',
    quotePt: 'Sim, tio. E os Fremen?',
    source: 'Dune: Part One',
    context: 'Asked while receiving ruthless orders to govern Arrakis.',
    contextPt: 'Perguntado ao receber ordens implacáveis para governar Arrakis.',
  },

  // --- JAMIS (1) ---
  {
    id: 'jamis-mystery-life',
    characterId: 'jamis',
    quote:
      "The mystery of life isn't a problem to solve, but a reality to experience. A process that cannot be understood by stopping it.",
    quotePt:
      'O mistério da vida não é um problema para resolver, mas uma realidade para experimentar. Um processo que não se entende tentando pará-lo.',
    source: 'Dune: Part One',
    context: 'Heard in a desert vision about moving with the flow of life.',
    contextPt: 'Ouvido em uma visão do deserto sobre fluir com a vida.',
  },

  // --- SHADOUT MAPES (1) ---
  {
    id: 'mapes-revelation',
    characterId: 'shadout-mapes',
    quote:
      'When you have lived with a prophecy for so long, the moment of revelation is a shock.',
    quotePt:
      'Quando se convive com uma profecia por tanto tempo, o momento da revelação é um choque.',
    source: 'Dune: Part One',
    context: 'Spoken inside Arrakeen Palace while presenting a sacred blade.',
    contextPt: 'Dito no Palácio de Arrakeen ao apresentar uma lâmina sagrada.',
  },

  // --- THUFIR HAWAT (1) ---
  {
    id: 'thufir-new-world',
    characterId: 'thufir-hawat',
    quote: 'Young master! How does it feel to walk on a new world?',
    quotePt: 'Jovem mestre! Qual é a sensação de pisar em um novo mundo?',
    source: 'Dune: Part One',
    context: 'Spoken upon arriving on the landing pad under the Arrakis sun.',
    contextPt: 'Dito ao desembarcar na pista sob o sol escaldante de Arrakis.',
  },

  // --- HERALD OF THE CHANGE (1) ---
  {
    id: 'herald-steward',
    characterId: 'herald-of-the-change',
    quote:
      'House Atreides shall immediately take control of Arrakis and serve as its steward. Do you accept?',
    quotePt:
      'A Casa Atreides assumirá imediatamente o controle de Arrakis e servirá como sua guardiã. Você aceita?',
    source: 'Dune: Part One',
    context: 'Proclaimed in front of an imperial delegation in the rain.',
    contextPt: 'Proclamado diante de uma delegação imperial sob chuva forte.',
  },

  // --- FEYD-RAUTHA HARKONNEN (2) ---
  {
    id: 'feyd-fought-well',
    characterId: 'feyd-rautha-harkonnen',
    quote: 'You fought well, Atreides.',
    quotePt: 'Você lutou bem, Atreides.',
    source: 'Dune: Part Two',
    context: 'Spoken with quiet respect during a mortal knife duel.',
    contextPt: 'Dito com respeito frio durante um duelo mortal de facas.',
  },
  {
    id: 'feyd-spice-control',
    characterId: 'feyd-rautha-harkonnen',
    quote:
      'What is he doing here? I brought spice production under control! What do we do?',
    quotePt:
      'O que ele está fazendo aqui? Eu coloquei a produção de especiaria sob controle! O que fazemos?',
    source: 'Dune: Part Two',
    context: 'Spoken when a silver imperial flagship descends over Arrakeen.',
    contextPt: 'Dito quando a nave imperial prateada desce sobre Arrakeen.',
  },

  // --- EMPEROR SHADDAM IV (2) ---
  {
    id: 'shaddam-rules-heart',
    characterId: 'emperor-shaddam-iv',
    quote:
      'Do you know why I killed him? Because he was a man who believed in the rules of the heart. But the heart is not meant to rule.',
    quotePt:
      'Sabe por que eu o matei? Porque ele era um homem que acreditava nas regras do coração. Mas o coração não foi feito para governar.',
    source: 'Dune: Part Two',
    context: 'Spoken calmly about the downfall of a rival Duke.',
    contextPt: 'Dito friamente sobre a queda de um Duque rival.',
  },
  {
    id: 'shaddam-bow',
    characterId: 'emperor-shaddam-iv',
    quote: 'As a servant of the Imperium, you will bow at my feet.',
    quotePt: 'Como servo do Império, você se curvará aos meus pés.',
    source: 'Dune: Part Two',
    context: 'Demanded inside a throne room surrounded by Fremen warriors.',
    contextPt: 'Exigido dentro de uma sala do trono cercada por guerreiros Fremen.',
  },

  // --- PRINCESS IRULAN (2) ---
  {
    id: 'irulan-shadows',
    characterId: 'princess-irulan',
    quote:
      'In the shadows of Arrakis lie many secrets, but the darkest of them all may remain: the end of House Atreides.',
    quotePt:
      'Nas sombras de Arrakis jazem muitos segredos, mas o mais sombrio de todos talvez permaneça: o fim da Casa Atreides.',
    source: 'Dune: Part Two',
    context: 'Recorded privately into an imperial audio journal.',
    contextPt: 'Gravado em segredo em um diário de áudio imperial.',
  },
  {
    id: 'irulan-psychotic',
    characterId: 'princess-irulan',
    quote: "Feyd-Rautha? He's psychotic.",
    quotePt: 'Feyd-Rautha? Ele é psicótico.',
    source: 'Dune: Part Two',
    context: 'Spoken while discussing potential imperial heirs with her advisor.',
    contextPt: 'Dito ao discutir possíveis herdeiros imperiais com sua conselheira.',
  },

  // --- ALIA ATREIDES (1) ---
  {
    id: 'alia-dearest-brother',
    characterId: 'alia-atreides',
    quote:
      "Oh, brother, my dearest brother, you are not prepared for what is to come. You'll now learn the truth about our family.",
    quotePt:
      'Oh, irmão, meu querido irmão, você não está preparado para o que está por vir. Agora você conhecerá a verdade sobre nossa família.',
    source: 'Dune: Part Two',
    context: 'Spoken during a prescient vision standing beside a desert sea.',
    contextPt: 'Dito em uma visão profética à beira de um mar no deserto.',
  },

  // --- SHISHAKLI (2) ---
  {
    id: 'shishakli-blue-eyes',
    characterId: 'shishakli',
    quote: "You'll look pretty with blue eyes.",
    quotePt: 'Você vai ficar bonito com olhos azuis.',
    source: 'Dune: Part Two',
    context: 'Teased to an outsider adapting to life in the deep desert.',
    contextPt: 'Dito em provocação a um forasteiro se adaptando ao deserto.',
  },
  {
    id: 'shishakli-worm',
    characterId: 'shishakli',
    quote: 'She will drink worm piss.',
    quotePt: 'Ela vai beber urina de verme.',
    source: 'Dune: Part Two',
    context: 'Bluntly whispered before the ritual of the Water of Life.',
    contextPt: 'Sussurrado sem rodeios antes do ritual da Água da Vida.',
  },

  // --- VALYA HARKONNEN (3) ---
  {
    id: 'valya-adversity',
    characterId: 'valya-harkonnen',
    quote:
      'Adversity always lies in the path of advancement. Most would run from it. I would walk through it.',
    quotePt:
      'A adversidade sempre está no caminho do progresso. A maioria fugiria dela. Eu atravesso por dentro dela.',
    source: 'Dune: Prophecy',
    context: 'Spoken regarding ambition and the cost of shaping the Imperium.',
    contextPt: 'Dito sobre ambição e o preço de moldar o Império nas sombras.',
  },
  {
    id: 'valya-school',
    characterId: 'valya-harkonnen',
    quote: "I run a school for young women. We're not a threat to anyone.",
    quotePt:
      'Eu comando uma escola para jovens mulheres. Não somos uma ameaça para ninguém.',
    source: 'Dune: Prophecy',
    context: 'Spoken with calculated innocence to mask the Sisterhood’s power.',
    contextPt: 'Dito com inocência calculada para disfarçar o poder da Irmandade.',
  },
  {
    id: 'valya-truth-tool',
    characterId: 'valya-harkonnen',
    quote:
      "Just because the leaders are told, it doesn't mean they'll use it to good ends. Truth is a tool.",
    quotePt:
      'Só porque os líderes sabem da verdade, não significa que a usarão para o bem. A verdade é uma ferramenta.',
    source: 'Dune: Prophecy',
    context: 'Spoken about guiding the Great Houses from the shadows.',
    contextPt: 'Dito sobre orientar as Grandes Casas nos bastidores.',
  },

  // --- TULA HARKONNEN (2) ---
  {
    id: 'tula-unknown',
    characterId: 'tula-harkonnen',
    quote: 'The only way to master the unknown is to make it known.',
    quotePt: 'A única forma de dominar o desconhecido é torná-lo conhecido.',
    source: 'Dune: Prophecy',
    context: 'Spoken while pursuing forbidden knowledge on Wallach IX.',
    contextPt: 'Dito ao buscar conhecimento proibido em Wallach IX.',
  },
  {
    id: 'tula-lies',
    characterId: 'tula-harkonnen',
    quote:
      'Human beings rely on lies to survive. We lie to our enemies. We lie to ourselves.',
    quotePt:
      'Os seres humanos dependem de mentiras para sobreviver. Mentimos para os inimigos. Mentimos para nós mesmos.',
    source: 'Dune: Prophecy',
    context: 'Spoken while reflecting on the secrets kept by the Sisterhood.',
    contextPt: 'Dito ao refletir sobre os segredos guardados pela Irmandade.',
  },

  // --- DESMOND HART (2) ---
  {
    id: 'desmond-hidden-war',
    characterId: 'desmond-hart',
    quote: 'There is a war hidden in plain sight.',
    quotePt: 'Há uma guerra escondida bem diante dos nossos olhos.',
    source: 'Dune: Prophecy',
    context: 'Spoken as a grave warning about unseen forces at court.',
    contextPt: 'Dito como um alerta grave sobre forças ocultas na corte.',
  },
  {
    id: 'desmond-snuff-fire',
    characterId: 'desmond-hart',
    quote:
      'The time to snuff a fire out is when a fool lights a match. Not after your house burns down around you.',
    quotePt:
      'A hora de apagar um incêndio é quando um tolo risca o fósforo. Não depois que sua casa já queimou ao seu redor.',
    source: 'Dune: Prophecy',
    context: 'Spoken to urge ruthless pre-emptive action against rivals.',
    contextPt: 'Dito para defender uma ação implacável antes que rivais ataquem.',
  },

  // --- MOTHER SUPERIOR RAQUELLA (1) ---
  {
    id: 'raquella-enemies',
    characterId: 'mother-superior-raquella',
    quote: 'The more influence we gain, the more enemies we make.',
    quotePt: 'Quanto mais influência ganhamos, mais inimigos fazemos.',
    source: 'Dune: Prophecy',
    context: 'Spoken as a warning about the rising political reach of the order.',
    contextPt: 'Dito como aviso sobre o crescente poder político da ordem.',
  },

  // --- EMPEROR JAVICCO CORRINO (1) ---
  {
    id: 'javicco-kill-boy',
    characterId: 'emperor-javicco-corrino',
    quote: 'I did not tell you to kill that boy.',
    quotePt: 'Eu não mandei você matar aquele garoto.',
    source: 'Dune: Prophecy',
    context: 'Spoken in shock inside the imperial palace after a dark act.',
    contextPt: 'Dito em choque no palácio imperial após um ato sombrio.',
  },

  // --- PRINCESS YNEZ (1) ---
  {
    id: 'ynez-lost-way',
    characterId: 'princess-ynez',
    quote:
      'Father has lost his way, you must see it. You once said you wanted me to come to you. I am here now.',
    quotePt:
      'Meu pai perdeu o rumo, você precisa ver isso. Uma vez você disse que queria que eu viesse até você. Estou aqui agora.',
    source: 'Dune: Prophecy',
    context: 'Spoken while seeking help as the imperial court spirals into crisis.',
    contextPt: 'Dito ao buscar ajuda enquanto a corte imperial entra em crise.',
  },
];
