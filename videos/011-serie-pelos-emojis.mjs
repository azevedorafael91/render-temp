import { montarVideo } from "./_comum.mjs";

// Modo "emojis": séries de TV/streaming. [emojis, título no Brasil, título original]. Só títulos e emojis.
export default montarVideo({
  id: "011", modo: "emojis", musica: "matterhorn.mp3",
  segundos: [4, 4, 5, 5],
  ultimo: { pt: "Última série! Valendo!", en: "Final show! Here we go!" },
  itens: {
    facil: [
      ["🚲🔦👾", "Stranger Things", "Stranger Things"], ["🦑🔺⭕", "Round 6", "Squid Game"], ["🖤✋🎻", "Wandinha", "Wednesday"],
      ["🎭💰🏦", "La Casa de Papel", "Money Heist"], ["☕🛋️👫", "Friends", "Friends"], ["🧪🚐💵", "Breaking Bad", "Breaking Bad"],
      ["🐉👑🗡️", "Game of Thrones", "Game of Thrones"], ["🧟‍♂️🚶‍♂️🔫", "The Walking Dead", "The Walking Dead"], ["🛢️👦🥪", "Chaves", "El Chavo"],
      ["🏢📎📄", "The Office", "The Office"], ["🎩🪒🥃", "Peaky Blinders", "Peaky Blinders"], ["👗💍🎩", "Bridgerton", "Bridgerton"],
      ["👑🇬🇧🫖", "The Crown", "The Crown"], ["🏝️✈️🔢", "Lost", "Lost"], ["🙅‍♂️👦🏿🏫", "Todo Mundo Odeia o Chris", "Everybody Hates Chris"],
    ],
    medio: [
      ["🐺⚔️🧙‍♂️", "The Witcher", "The Witcher"], ["⚓🪓🛡️", "Vikings", "Vikings"], ["⏳🕳️🌲", "Dark", "Dark"],
      ["👨💬👩‍❤️‍👨", "How I Met Your Mother", "How I Met Your Mother"], ["🔓🏢💪", "Prison Break", "Prison Break"], ["🔪🩸🧑‍🔬", "Dexter", "Dexter"],
      ["💊🦯🩺", "House", "House"], ["👨👨👦", "Dois Homens e Meio", "Two and a Half Men"], ["💥🧪🤓", "The Big Bang Theory", "The Big Bang Theory"],
      ["👻🚗🔫", "Supernatural", "Supernatural"], ["😈👼🔥", "Lucifer", "Lucifer"], ["💰🇨🇴🚁", "Narcos", "Narcos"],
      ["🏫💎🔪", "Elite", "Elite"], ["🪖👶⭐", "The Mandalorian", "The Mandalorian"], ["🍄🧟🎸", "The Last of Us", "The Last of Us"],
      ["📱🪞⚫", "Black Mirror", "Black Mirror"], ["🎤🏫🎶", "Glee", "Glee"], ["🕰️📞🔵", "Doctor Who", "Doctor Who"],
      ["⚖️👔📞", "Better Call Saul", "Better Call Saul"], ["💋📱👗", "Gossip Girl", "Gossip Girl"], ["🦸‍♂️🩸💥", "The Boys", "The Boys"],
    ],
    dificil: [
      ["👽🔦🕵️", "Arquivo X", "The X-Files"], ["🌲☕🦉", "Twin Peaks", "Twin Peaks"], ["🍝🔫🦆", "Família Soprano", "The Sopranos"],
      ["🚬🥃📺", "Mad Men", "Mad Men"], ["❄️🔫💰", "Fargo", "Fargo"], ["🐍👑🌀", "Loki", "Loki"],
      ["✨💄🌈", "Euphoria", "Euphoria"], ["🏰🫖👑", "Downton Abbey", "Downton Abbey"], ["🕵️‍♂️🌀🦌", "True Detective", "True Detective"],
      ["🐎🤠🏔️", "Yellowstone", "Yellowstone"], ["💰🛥️🏞️", "Ozark", "Ozark"], ["💼👑💰", "Succession", "Succession"],
    ],
    impossivel: [
      ["⚰️🌹🏠", "A Sete Palmos", "Six Feet Under"], ["🧼🕵️‍♂️😬", "Monk", "Monk"], ["🤓🖥️🔫", "Chuck", "Chuck"],
      ["🧪🐄🌀", "Fringe", "Fringe"], ["🧠🏢✂️", "Ruptura", "Severance"], ["🤖🤠🏜️", "Westworld", "Westworld"],
      ["🧠🔪🗣️", "Mindhunter", "Mindhunter"], ["🍷🧠🔪", "Hannibal", "Hannibal"], ["🔫🎭🎬", "Barry", "Barry"],
      ["💻🎭🤖", "Mr Robot", "Mr Robot"], ["😏🔍🧠", "Lie to Me", "Lie to Me"], ["🌍❓👥", "The Leftovers", "The Leftovers"],
    ],
  },
  pt: {
    feminino: true,
    cabecalho: "QUE SÉRIE É ESSA?", unidade: "SÉRIES", unidadeShort: "SÉRIES", exemplo: "Friends",
    intro: "Você é viciado em séries? Adivinhe a série só pelos emojis. São sessenta séries, do fácil ao impossível, e eu te dou a primeira letra de cada palavra. Anota quantas você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE A SÉRIE PELOS EMOJIS 📺🍿 | 60 Séries do Fácil ao Impossível | Quiz de Séries",
    abre: "Você é viciado em séries? 📺 Adivinhe a série só pelos emojis: 60 séries, do fácil ao impossível! Anote quantas acertou e conte nos comentários 👇",
    hashtags: "#quiz #series #adivinheaserie #choquemental",
    tags: ["adivinhe a série", "adivinhe a série pelos emojis", "quiz de séries", "quiz de emojis", "séries", "netflix", "quiz", "desafio", "choque mental"],
  },
  en: {
    cabecalho: "GUESS THE SHOW", unidade: "TV SHOWS", unidadeShort: "SHOWS", exemplo: "Friends",
    intro: "Are you a true binge watcher? Guess the TV show from the emojis alone. Sixty shows, from easy to impossible, and I'll give you the first letter of each word. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE TV SHOW BY EMOJI 📺🍿 | 60 Shows from Easy to Impossible | TV Quiz",
    abre: "Are you a true binge watcher? 📺 Guess the TV show from the emojis alone: 60 shows, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #tvshows #guesstheshow #mindblow",
    tags: ["guess the tv show", "guess the show by emoji", "tv show quiz", "emoji quiz", "tv series", "netflix quiz", "trivia", "quiz", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Friends", titulo: "QUE SÉRIE |É ESSA?", selo: "60 SÉRIES", dica: "SÓ 1% ACERTA TODAS!", emojis: "☕🛋️👫" },
    en: { exemplo: "Friends", titulo: "GUESS THE |SHOW", selo: "60 SHOWS", dica: "ONLY 1% GET THEM ALL!", emojis: "☕🛋️👫" },
  },
});
