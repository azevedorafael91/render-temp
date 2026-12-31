import { montarVideo } from "./_comum.mjs";

// Modo "emojis": a fila de emojis aparece e só a 1ª letra de cada palavra é mostrada. [emojis, título PT, título EN]
// Só títulos (texto) e emojis Twemoji: nada de pôster, cena ou música dos filmes.
export default montarVideo({
  id: "007", modo: "emojis", musica: "treasure-hunt.mp3",
  segundos: [4, 4, 5, 5],
  ultimo: { pt: "Último filme! Valendo!", en: "Final movie! Here we go!" },
  itens: {
    facil: [
      ["🦁👑", "O Rei Leão", "The Lion King"], ["❄️👸⛄", "Frozen", "Frozen"], ["🐠🔍", "Procurando Nemo", "Finding Nemo"],
      ["🚢🧊💔", "Titanic", "Titanic"], ["🦖🏝️", "Jurassic Park", "Jurassic Park"], ["🧸🤠🚀", "Toy Story", "Toy Story"],
      ["🧙‍♂️⚡👓", "Harry Potter", "Harry Potter"], ["🏠🎈👴", "Up", "Up"], ["🦍🏙️", "King Kong", "King Kong"],
      ["🐼🥋", "Kung Fu Panda", "Kung Fu Panda"], ["🦈🌊", "Tubarão", "Jaws"], ["🚗⚡🏁", "Carros", "Cars"],
      ["🐭👨‍🍳", "Ratatouille", "Ratatouille"], ["🧞‍♂️🪔", "Aladdin", "Aladdin"], ["🟢👹🐴", "Shrek", "Shrek"],
    ],
    medio: [
      ["🦇🌃", "Batman", "Batman"], ["🕰️🚗⚡", "De Volta para o Futuro", "Back to the Future"], ["💍🌋🧙‍♂️", "O Senhor dos Anéis", "The Lord of the Rings"],
      ["🌌⚔️🤖", "Star Wars", "Star Wars"], ["💊🕶️💻", "Matrix", "The Matrix"], ["🏴‍☠️🦜⚓", "Piratas do Caribe", "Pirates of the Caribbean"],
      ["🧠😄😢😡", "Divertida Mente", "Inside Out"], ["💀🎸🌼", "Viva", "Coco"], ["🧜‍♀️🐚🦀", "A Pequena Sereia", "The Little Mermaid"],
      ["🐉🧒🔥", "Como Treinar o Seu Dragão", "How to Train Your Dragon"], ["🐘🎪👂", "Dumbo", "Dumbo"], ["🦸‍♀️🦸‍♂️👶", "Os Incríveis", "The Incredibles"],
      ["🐻🍯🎈", "Ursinho Pooh", "Winnie the Pooh"], ["🌪️👠🦁", "O Mágico de Oz", "The Wizard of Oz"], ["🐟💙🔍", "Procurando Dory", "Finding Dory"],
      ["🤖🚗🚚", "Transformers", "Transformers"], ["🧔🔨⚡", "Thor", "Thor"], ["🕷️🕸️🧑", "Homem-Aranha", "Spider-Man"],
      ["🧊🦣🐿️", "A Era do Gelo", "Ice Age"], ["🦓🦁🦒🦛", "Madagascar", "Madagascar"], ["👻🚫🔫", "Os Caça-Fantasmas", "Ghostbusters"],
    ],
    dificil: [
      ["🥊🏆🐔", "Rocky", "Rocky"], ["🧛‍♂️🏰🦇", "Drácula", "Dracula"], ["🤡🎈🌧️", "It", "It"],
      ["👨‍🚀🌽🕳️", "Interestelar", "Interstellar"], ["🃏🤡🪜", "Coringa", "Joker"], ["🏝️🏐😢", "Náufrago", "Cast Away"],
      ["🏃‍♂️🍫🪶", "Forrest Gump", "Forrest Gump"], ["👦👻🛏️", "O Sexto Sentido", "The Sixth Sense"], ["🌪️🐄🚙", "Twister", "Twister"],
      ["🐒🪐🗽", "Planeta dos Macacos", "Planet of the Apes"], ["👰⚔️🩸", "Kill Bill", "Kill Bill"], ["🧠✨🎓", "Uma Mente Brilhante", "A Beautiful Mind"],
    ],
    impossivel: [
      ["🕵️‍♂️🔍🎻", "Sherlock Holmes", "Sherlock Holmes"], ["🦋💥⏳", "Efeito Borboleta", "The Butterfly Effect"], ["🐋⚓🦵", "Moby Dick", "Moby Dick"],
      ["🌹🇺🇸", "Beleza Americana", "American Beauty"], ["🏨🎂🛎️", "O Grande Hotel Budapeste", "The Grand Budapest Hotel"], ["🎭🎹🕯️", "O Fantasma da Ópera", "The Phantom of the Opera"],
      ["🦢🩰🖤", "Cisne Negro", "Black Swan"], ["💻❤️🗣️", "Ela", "Her"], ["💤🌀🏙️", "A Origem", "Inception"],
      ["🎃🎄💀", "O Estranho Mundo de Jack", "The Nightmare Before Christmas"], ["🐺🏦💰", "O Lobo de Wall Street", "The Wolf of Wall Street"], ["🔁🐿️⏰", "Feitiço do Tempo", "Groundhog Day"],
    ],
  },
  pt: {
    cabecalho: "QUE FILME É ESSE?", unidade: "FILMES", unidadeShort: "FILMES", exemplo: "Titanic",
    intro: "Você consegue adivinhar o filme só pelos emojis? São sessenta filmes, do fácil ao impossível, e eu te dou a primeira letra de cada palavra. Anota quantos você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE O FILME PELOS EMOJIS 🎬🍿 | 60 Filmes do Fácil ao Impossível | Quiz de Filmes",
    abre: "Você consegue adivinhar o filme só pelos emojis? 🍿 São 60 filmes, do fácil ao impossível! Anote quantos acertou e conte nos comentários 👇",
    hashtags: "#quiz #filmes #adivinheofilme #choquemental",
    tags: ["adivinhe o filme", "adivinhe o filme pelos emojis", "quiz de filmes", "quiz de emojis", "quiz", "desafio", "filmes", "cinema", "choque mental"],
  },
  en: {
    cabecalho: "GUESS THE MOVIE", unidade: "MOVIES", unidadeShort: "MOVIES", exemplo: "Titanic",
    intro: "Can you guess the movie from the emojis alone? Sixty movies, from easy to impossible, and I'll give you the first letter of each word. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE MOVIE BY EMOJI 🎬🍿 | 60 Movies from Easy to Impossible | Movie Quiz",
    abre: "Can you guess the movie from the emojis alone? 🍿 60 movies, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #movies #guessthemovie #mindblow",
    tags: ["guess the movie", "guess the movie by emoji", "movie quiz", "emoji quiz", "quiz", "trivia", "movies", "film quiz", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Titanic", titulo: "QUE |FILME É ESSE?", selo: "60 FILMES", dica: "SÓ 1% ACERTA TODOS!", emojis: "🚢🧊💔" },
    en: { exemplo: "Titanic", titulo: "GUESS THE |MOVIE", selo: "60 MOVIES", dica: "ONLY 1% GET THEM ALL!", emojis: "🚢🧊💔" },
  },
});
