// 036 — MÚSICA DO TIKTOK PELOS EMOJIS (formato "musicas", 21/12/2026). Só PT.
// Exceção à regra de material livre, pedida pelo usuário SÓ para o teste de música: os trechos são de músicas comerciais
// e podem receber reivindicação do Content ID. Os áudios ficam em ../../musicas/036/<arquivo>.(mp3|m4a|wav), fora do repositório.
// Item: [emojis, música, artista, curiosidade ("" = sem), arquivo, inicio em segundos (opcional; vazio = trecho mais forte)]
export default {
  id: "036", formato: "musicas", fps: 24, voz: "pt-BR-AntonioNeural",
  conta: 8, trecho: 16, soMusica: 3.5, contaShort: 7, trechoShort: 10, // contagem só com emojis (silêncio); na revelação a música toca alta (trecho = música depois da revelação; soMusica = segundos sem narração antes da curiosidade)
  intro: "Adivinhe a música do TikTok só pelos emojis. São trinta e duas, do fácil ao impossível. Anote os seus pontos!",
  meio: "Metade do desafio! Se você está mandando bem, se inscreve no canal.",
  outro: "E aí, quantas das trinta e duas você acertou? Conta aqui nos comentários e se inscreve no Choque Mental!",
  cta: "Qual você errou? Comenta e se inscreve!",
  blocos: ["Fácil", "Médio", "Difícil", "Impossível"],
  itens: [
    [
      ["🤠🚜✒️", "Peão Todo Tatuado", "Jeninho e Mariana Fagundes", "Foi a música brasileira número um do TikTok em 2026.", "peao-todo-tatuado"],
      ["🚤🌊💨", "Jetski", "Pedro Sampaio, MC Meno K e Melody", "Ficou em quarto lugar no TikTok Brasil em 2026.", "jetski"],
      ["🏆⚽🌍", "Dai Dai", "Shakira e Burna Boy", "É a música oficial da Copa do Mundo de 2026.", "dai-dai"],
      ["🏢🔑🎉", "APT.", "ROSÉ e Bruno Mars", "O nome vem de uma brincadeira coreana chamada apartamento.", "apt"],
      ["✨🥇👑", "Golden", "HUNTR/X", "É do filme Guerreiras do K-Pop.", "golden"],
      ["⏰😴👦", "Acorda Pedrinho", "Jovem Dionisio", "", "acorda-pedrinho"],
      ["👌✅🕺", "Tá OK", "Dennis e Kevin o Chris", "", "ta-ok"],
      ["👩🏽😍🔥", "Morena", "Luan Santana", "Lançada em 2021, voltou a bombar em 2026.", "morena"],
    ],
    [
      ["🌸🤎✨", "Cravo e Canela", "Anitta e Vitin", "É de um álbum de 2015 e voltou a viralizar.", "cravo-e-canela"],
      ["🌕🌙✨", "Lua Cheia", "Marina Sena", "", "lua-cheia"],
      ["⚠️🚧☠️", "Zona de Perigo", "Léo Santana", "", "zona-de-perigo"],
      ["🖼️👫❤️", "Nosso Quadro", "Ana Castela", "", "nosso-quadro"],
      ["💃🌀🔥", "Envolver", "Anitta", "Levou Anitta ao topo do Spotify mundial.", "envolver"],
      ["💃🩰🎶", "Dançarina", "Pedro Sampaio e MC Pedrinho", "", "dancarina"],
      ["☕⚡💋", "Espresso", "Sabrina Carpenter", "", "espresso"],
      ["🤙🫖⬆️", "PINKY UP", "KATSEYE", "Entrou nas dez mais do TikTok no mundo em 2026.", "pinky-up"],
    ],
    [
      ["😒❤️🔁", "hate that i made you love me", "Ariana Grande", "Foi a número um do TikTok no mundo em 2026.", "hate-that-i-made-you-love-me"],
      ["☝️🏃💨", "The One That Got Away", "Katy Perry", "Tem mais de dez anos e voltou em 2026.", "the-one-that-got-away"],
      ["🌿🍹😎", "Lush Life", "Zara Larsson", "Outra antiga que voltou com a moda de 2016.", "lush-life"],
      ["👸👠🕛", "Cinderella", "Mac Miller e Ty Dolla $ign", "Dez anos depois, entrou na parada da Billboard.", "cinderella"],
      ["🎲💯🫣", "Risk It All", "Bruno Mars", "", "risk-it-all"],
      ["🇺🇸✈️🏠", "Stateside", "PinkPantheress e Zara Larsson", "", "stateside"],
      ["😰💭🌀", "Anxiety", "Doechii", "", "anxiety"],
      ["🌸🙏✨", "Beautiful Things", "Benson Boone", "", "beautiful-things"],
    ],
    [
      ["🌧️💃🕺", "Raindance", "Dave e Tems", "Foi a segunda do mundo no TikTok em 2026.", "raindance"],
      ["🔴🔴😳", "REDRED", "CORTIS", "O CORTIS foi o artista global do ano no TikTok.", "redred"],
      ["📞❤️🔥", "Me Chamando de Paixão", "Jorge Ben Jor", "Um sucesso redescoberto pelo TikTok.", "me-chamando-de-paixao"],
      ["👉👑❤️", "Tu Mandas no Meu Coração", "Os Travessos", "Outra redescoberta de 2026.", "tu-mandas-no-meu-coracao"],
      ["⏭️🎓💔", "Pós", "Felipe e Rodrigo", "A gravação guia circulou antes e ajudou a estourar.", "pos"],
      ["😈3️⃣🎤", "Malvadão 3", "Xamã", "", "malvadao-3"],
      ["😐📏💫", "Ordinary", "Alex Warren", "", "ordinary"],
      ["🦁👑💔", "Leão", "Marília Mendonça", "", "leao"],
    ],
  ],
  // Shorts (até 1 min): [bloco, 1º item, quantos, gancho]
  shorts: [[0, 0, 3, "Só pelos emojis: que música é essa?"], [0, 3, 3, "Você acerta essas três?"], [1, 0, 3, "Se souber, canta!"], [2, 0, 3, "Nível difícil: que música é essa?"]],
  thumb: { pistas: ["🤠🚜✒️", "🚤🌊💨", "🏆⚽🌍", "✨🥇👑"] },
  meta: {
    titulo: "🎵 99% ERRAM! Adivinhe a Música do TikTok pelos Emojis | 32 Hits que Viralizaram",
    titulosAB: ["🎵 Adivinhe a Música do TikTok pelos Emojis | Só 1% Acerta as 32", "Se Souber, Cante! 🎶 32 Músicas do TikTok pelos Emojis"],
    hashtags: "#quiz #tiktok #adivinheamusica", tags: ["adivinhe a música", "músicas do tiktok", "quiz de música", "adivinhe a música pelos emojis", "choque mental"],
  },
};
