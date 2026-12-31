// Vídeo 001: Adivinhe o país sem as vogais (PT: Choque Mental / EN: MindBlow)
// Formato: [ISO, nome PT, nome EN]
export default {
  id: "001",
  formato: "sem-vogais",
  // fps: 24, leve: true  -> usar nos vídeos novos (render mais rápido). O 001 ficou no padrão antigo (30 fps).
  // Shorts: [início (índice do item), quantidade, gancho PT, gancho EN]
  shorts: [
    [65, 5, "SÓ GÊNIOS ACERTAM ESSES 5 PAÍSES!", "ONLY GENIUSES GET THESE 5 COUNTRIES!"],
    [45, 5, "90% ERRA ESSES PAÍSES…", "90% GET THESE WRONG…"],
    [20, 6, "VOCÊ ACERTA TODOS?", "CAN YOU GET THEM ALL?"],
  ],
  meta: {
    pt: {
      titulo: "ADIVINHE O PAÍS SEM AS VOGAIS 🤔🌎 | 80 Países do Fácil ao Impossível | Quiz de Geografia",
      abre: "Você consegue adivinhar o país só com as consoantes? 🤔 São 80 países, do fácil ao impossível! Anote quantos acertou e conte nos comentários 👇",
      hashtags: "#quiz #geografia #adivinheopais #choquemental",
      tags: ["adivinhe o país", "adivinhe o país sem vogais", "quiz de países", "quiz de geografia", "quiz", "quiz de bandeiras", "países sem vogais", "desafio", "conhecimentos gerais", "teste de inteligência", "choque mental"],
    },
    en: {
      titulo: "GUESS THE COUNTRY WITHOUT VOWELS 🤔🌎 | 80 Countries from Easy to Impossible | Geography Quiz",
      abre: "Can you guess the country using only the consonants? 🤔 80 countries, from easy to impossible! Keep score and tell us in the comments 👇",
      hashtags: "#quiz #geography #guessthecountry #mindblow",
      tags: ["guess the country", "guess the country without vowels", "country quiz", "geography quiz", "quiz", "flag quiz", "countries without vowels", "trivia", "general knowledge", "brain test", "mindblow"],
    },
  },
  thumb: {
    pt: { exemplo: "Portugal", titulo: "ADIVINHE O |PAÍS", selo: "80 PAÍSES", dica: "SEM AS VOGAIS!" },
    en: { exemplo: "Portugal", titulo: "GUESS THE |COUNTRY", selo: "80 COUNTRIES", dica: "NO VOWELS!" },
  },
  niveis: [
    {
      id: "facil", segundos: 3, cor: "#22C55E",
      itens: [
        ["BR", "Brasil", "Brazil"], ["AR", "Argentina", "Argentina"], ["PT", "Portugal", "Portugal"],
        ["ES", "Espanha", "Spain"], ["FR", "França", "France"], ["IT", "Itália", "Italy"],
        ["DE", "Alemanha", "Germany"], ["JP", "Japão", "Japan"], ["CN", "China", "China"],
        ["MX", "México", "Mexico"], ["CA", "Canadá", "Canada"], ["US", "Estados Unidos", "United States"],
        ["RU", "Rússia", "Russia"], ["CL", "Chile", "Chile"], ["PE", "Peru", "Peru"],
        ["UY", "Uruguai", "Uruguay"], ["CO", "Colômbia", "Colombia"], ["EG", "Egito", "Egypt"],
        ["IN", "Índia", "India"], ["AU", "Austrália", "Australia"],
      ],
    },
    {
      id: "medio", segundos: 3, cor: "#FFD60A",
      itens: [
        ["GR", "Grécia", "Greece"], ["CH", "Suíça", "Switzerland"], ["SE", "Suécia", "Sweden"],
        ["NO", "Noruega", "Norway"], ["IE", "Irlanda", "Ireland"], ["BE", "Bélgica", "Belgium"],
        ["PL", "Polônia", "Poland"], ["TR", "Turquia", "Turkey"], ["MA", "Marrocos", "Morocco"],
        ["NG", "Nigéria", "Nigeria"], ["VE", "Venezuela", "Venezuela"], ["PY", "Paraguai", "Paraguay"],
        ["BO", "Bolívia", "Bolivia"], ["EC", "Equador", "Ecuador"], ["CU", "Cuba", "Cuba"],
        ["KR", "Coreia do Sul", "South Korea"], ["TH", "Tailândia", "Thailand"], ["VN", "Vietnã", "Vietnam"],
        ["ID", "Indonésia", "Indonesia"], ["PH", "Filipinas", "Philippines"], ["AT", "Áustria", "Austria"],
        ["DK", "Dinamarca", "Denmark"], ["FI", "Finlândia", "Finland"], ["IL", "Israel", "Israel"],
        ["JM", "Jamaica", "Jamaica"],
      ],
    },
    {
      id: "dificil", segundos: 4, cor: "#F97316",
      itens: [
        ["IS", "Islândia", "Iceland"], ["HR", "Croácia", "Croatia"], ["HU", "Hungria", "Hungary"],
        ["RO", "Romênia", "Romania"], ["UA", "Ucrânia", "Ukraine"], ["KE", "Quênia", "Kenya"],
        ["ET", "Etiópia", "Ethiopia"], ["AO", "Angola", "Angola"], ["MZ", "Moçambique", "Mozambique"],
        ["PK", "Paquistão", "Pakistan"], ["SA", "Arábia Saudita", "Saudi Arabia"], ["IR", "Irã", "Iran"],
        ["IQ", "Iraque", "Iraq"], ["NP", "Nepal", "Nepal"], ["MN", "Mongólia", "Mongolia"],
        ["MY", "Malásia", "Malaysia"], ["NZ", "Nova Zelândia", "New Zealand"], ["CR", "Costa Rica", "Costa Rica"],
        ["PA", "Panamá", "Panama"], ["HN", "Honduras", "Honduras"],
      ],
    },
    {
      id: "impossivel", segundos: 4, cor: "#EF4444",
      itens: [
        ["UZ", "Uzbequistão", "Uzbekistan"], ["KG", "Quirguistão", "Kyrgyzstan"], ["KZ", "Cazaquistão", "Kazakhstan"],
        ["AZ", "Azerbaijão", "Azerbaijan"], ["LI", "Liechtenstein", "Liechtenstein"], ["LU", "Luxemburgo", "Luxembourg"],
        ["MG", "Madagascar", "Madagascar"], ["BF", "Burkina Faso", "Burkina Faso"], ["BW", "Botsuana", "Botswana"],
        ["ZW", "Zimbábue", "Zimbabwe"], ["BT", "Butão", "Bhutan"], ["BN", "Brunei", "Brunei"],
        ["SR", "Suriname", "Suriname"], ["BZ", "Belize", "Belize"], ["SZ", "Essuatíni", "Eswatini"],
      ],
    },
  ],
  textos: {
    pt: {
      voz: "pt-BR-FranciscaNeural",
      canal: "Choque Mental",
      cabecalho: "ADIVINHE O PAÍS",
      niveis: { facil: "FÁCIL", medio: "MÉDIO", dificil: "DIFÍCIL", impossivel: "IMPOSSÍVEL" },
      intro: "Você consegue adivinhar o país só com as consoantes? São oitenta países, do fácil ao impossível. Você tem poucos segundos pra cada um. Anota quantos você acertar e conta nos comentários. Valendo!",
      falaNivel: {
        facil: "Nível fácil!",
        medio: "Nível médio! Agora começa a ficar sério.",
        dificil: "Se você tá mandando bem, deixa o like e se inscreve no Choque Mental! Nível difícil! Agora você tem quatro segundos.",
        impossivel: "Nível impossível! Pouquíssimas pessoas chegam até aqui.",
      },
      outro: "E aí, quantos você acertou? Até vinte: bom começo. De vinte e um a quarenta: mandou bem. De quarenta e um a sessenta: você manja muito de geografia. E mais de sessenta… você é um gênio! Comenta aqui embaixo e se inscreve no Choque Mental pra mais desafios. Até o próximo choque!",
      placar: ["0–20: Bom começo", "21–40: Mandou bem", "41–60: Craque em geografia", "61–80: GÊNIO! 🧠"],
      inscrevase: "INSCREVA-SE",
    },
    en: {
      voz: "en-US-AvaMultilingualNeural",
      canal: "MindBlow",
      cabecalho: "GUESS THE COUNTRY",
      niveis: { facil: "EASY", medio: "MEDIUM", dificil: "HARD", impossivel: "IMPOSSIBLE" },
      intro: "Can you guess the country using only the consonants? Eighty countries, from easy to impossible. You only have a few seconds for each one. Keep score and tell us in the comments. Let's go!",
      falaNivel: {
        facil: "Easy level!",
        medio: "Medium level! Now it gets serious.",
        dificil: "If you're doing great, hit like and subscribe to MindBlow! Hard level! Now you get four seconds.",
        impossivel: "Impossible level! Very few people make it this far.",
      },
      outro: "So, how many did you get? Up to twenty: nice start. Twenty-one to forty: well done. Forty-one to sixty: you really know your geography. And over sixty… you're a genius! Drop your score in the comments and subscribe to MindBlow for more challenges. See you next time!",
      placar: ["0–20: Nice start", "21–40: Well done", "41–60: Geography pro", "61–80: GENIUS! 🧠"],
      inscrevase: "SUBSCRIBE",
    },
  },
};
