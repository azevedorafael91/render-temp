import { montarVideo } from "./_comum.mjs";

// Modo "emojis": desenhos dos anos 90/2000. [emojis, nome PT, nome EN]
// PT: nostalgia do Brasil (o que passava na TV aberta). EN (itensEn): nostalgia dos EUA.
// Público-alvo: ADULTOS nostálgicos ("só quem foi criança nos anos 90"), não crianças. Só nomes e emojis.
export default montarVideo({
  id: "009", modo: "emojis", musica: "oats-with-sugar.mp3",
  segundos: [4, 4, 5, 5],
  ultimo: { pt: "Último desenho! Valendo!", en: "Final cartoon! Here we go!" },
  itens: {
    facil: [
      ["🧽🍍🌊", "Bob Esponja", ""], ["🍩📺👨‍👩‍👧‍👦", "Os Simpsons", ""], ["🐦🔴🔨", "Pica-Pau", ""], ["🐱🐭🧀", "Tom e Jerry", ""],
      ["⚡🐭🔴", "Pokémon", ""], ["🐉🟠⭐", "Dragon Ball", ""], ["🐶👻🚐", "Scooby-Doo", ""], ["🐰🥕", "Pernalonga", ""],
      ["🦴🦕🏠", "Os Flintstones", ""], ["👧🐰🦷", "Turma da Mônica", ""], ["🔵🍄", "Os Smurfs", ""], ["🥬💪⚓", "Popeye", ""],
      ["🐭🎩🏰", "Mickey Mouse", ""], ["🦆👔💢", "Pato Donald", ""], ["🐱🍝😴", "Garfield", ""],
    ],
    medio: [
      ["⭐🛡️⚔️", "Cavaleiros do Zodíaco", ""], ["🦖📟", "Digimon", ""], ["🌸🃏🪄", "Sakura Card Captors", ""],
      ["🐭🧠🌍", "Pinky e Cérebro", ""], ["👧👧👧💥", "Meninas Superpoderosas", ""], ["🧪👦🔬", "O Laboratório de Dexter", ""],
      ["💪🕶️💇‍♂️", "Johnny Bravo", ""], ["🐶😱🏚️", "Coragem", ""], ["🏈👦🏙️", "Hey Arnold", ""],
      ["👶🍼🧸", "Rugrats", ""], ["🃏🔺🐉", "Yu-Gi-Oh", ""], ["🌀⚔️🏟️", "Beyblade", ""],
      ["🍥🦊🥷", "Naruto", ""], ["🐉🏹🎢", "Caverna do Dragão", ""], ["⚔️💪🏰", "He-Man", ""],
      ["🐱⚡🗡️", "Thundercats", ""], ["🐢🥷🍕", "Tartarugas Ninja", ""], ["🍌🍌🛌", "Bananas de Pijama", ""],
      ["📺👶☀️", "Teletubbies", ""], ["🐶📓👦", "Doug", ""], ["🐻🌈❤️", "Ursinhos Carinhosos", ""],
    ],
    dificil: [
      ["🌍🦸‍♂️♻️", "Capitão Planeta", ""], ["🧚‍♀️🧚‍♂️👦", "Padrinhos Mágicos", ""], ["🐄🐔", "A Vaca e o Frango", ""],
      ["🐻🧺🌲", "Zé Colmeia", ""], ["🏎️🤪🐶", "Corrida Maluca", ""], ["🚀🏠🤖", "Os Jetsons", ""],
      ["🧪👦🚀", "Jimmy Neutron", ""], ["👧🔴📟", "Kim Possible", ""], ["🌙👧✨", "Sailor Moon", ""],
      ["🦸‍♂️🦸‍♀️🌍", "Liga da Justiça", ""], ["🕵️‍♀️🌎🧥", "Carmen Sandiego", ""], ["👻🧒", "Gasparzinho", ""],
    ],
    impossivel: [
      ["🗡️✖️", "Samurai X", ""], ["👊👻", "Yu Yu Hakusho", ""], ["👦😈🏠", "Pimentinha", ""],
      ["🏫⚽👧", "Recreio", ""], ["👦👦👦🍬", "Du Dudu e Edu", ""], ["🥋🧿", "Jackie Chan", ""],
      ["🐒🚐🌍", "Os Thornberrys", ""], ["🦆💢", "Patolino", ""], ["🐹🌻", "Hamtaro", ""],
      ["🍜🥢", "Pucca", ""], ["🛡️🌀", "Shurato", ""], ["🦘🏙️", "Rocko", ""],
    ],
  },
  itensEn: {
    facil: [
      ["🧽🍍🌊", "", "SpongeBob"], ["🍩📺👨‍👩‍👧‍👦", "", "The Simpsons"], ["🐱🐭🧀", "", "Tom and Jerry"], ["⚡🐭🔴", "", "Pokemon"],
      ["🐶👻🚐", "", "Scooby-Doo"], ["🐰🥕", "", "Bugs Bunny"], ["🦴🦕🏠", "", "The Flintstones"], ["🐭🎩🏰", "", "Mickey Mouse"],
      ["🐱🍝😴", "", "Garfield"], ["🥬💪⚓", "", "Popeye"], ["🔵🍄", "", "The Smurfs"], ["👶🍼🧸", "", "Rugrats"],
      ["🐉🟠⭐", "", "Dragon Ball"], ["🐦🔴🔨", "", "Woody Woodpecker"], ["🦆👔💢", "", "Donald Duck"],
    ],
    medio: [
      ["🏈👦🏙️", "", "Hey Arnold"], ["💪🕶️💇‍♂️", "", "Johnny Bravo"], ["👧👧👧💥", "", "Powerpuff Girls"],
      ["🐶😱🏚️", "", "Courage the Cowardly Dog"], ["🐭🧠🌍", "", "Pinky and the Brain"], ["🐶🐶🐱🗼", "", "Animaniacs"],
      ["🐶📓👦", "", "Doug"], ["🐢🥷🍕", "", "Ninja Turtles"], ["🦖📟", "", "Digimon"],
      ["🃏🔺🐉", "", "Yu-Gi-Oh"], ["🌀⚔️🏟️", "", "Beyblade"], ["🍥🦊🥷", "", "Naruto"],
      ["🌙👧✨", "", "Sailor Moon"], ["🌍🦸‍♂️♻️", "", "Captain Planet"], ["🐱⚡🗡️", "", "ThunderCats"],
      ["⚔️💪🏰", "", "He-Man"], ["🐻🌈❤️", "", "Care Bears"], ["📺👶☀️", "", "Teletubbies"],
      ["🍌🍌🛌", "", "Bananas in Pajamas"], ["🏫⚽👧", "", "Recess"], ["👧🔴📟", "", "Kim Possible"],
    ],
    dificil: [
      ["🧪👦🚀", "", "Jimmy Neutron"], ["🧚‍♀️🧚‍♂️👦", "", "Fairly OddParents"], ["🐄🐔", "", "Cow and Chicken"],
      ["👦👦👦🍬", "", "Ed Edd n Eddy"], ["🏎️🤪🐶", "", "Wacky Races"], ["🚀🏠🤖", "", "The Jetsons"],
      ["🐻🧺🌲", "", "Yogi Bear"], ["🐭👓📚", "", "Arthur"], ["🕵️‍♀️🌎🧥", "", "Carmen Sandiego"],
      ["🐉🏹🎢", "", "Dungeons and Dragons"], ["👓😒📓", "", "Daria"], ["🐒🚐🌍", "", "Wild Thornberrys"],
    ],
    impossivel: [
      ["🗡️✖️", "", "Rurouni Kenshin"], ["👊👻", "", "Yu Yu Hakusho"], ["👦😈🏠", "", "Dennis the Menace"],
      ["🐹🌻", "", "Hamtaro"], ["🍜🥢", "", "Pucca"], ["🥋🧿", "", "Jackie Chan Adventures"],
      ["🗿🌃🦇", "", "Gargoyles"], ["🦆🦸", "", "Darkwing Duck"], ["✈️🐻", "", "TaleSpin"],
      ["🦆💰🎩", "", "DuckTales"], ["🐭🏍️🔴", "", "Biker Mice from Mars"], ["🪱🔫", "", "Earthworm Jim"],
    ],
  },
  pt: {
    cabecalho: "QUE DESENHO É ESSE?", unidade: "DESENHOS", unidadeShort: "DESENHOS", exemplo: "Garfield",
    intro: "Só quem foi criança nos anos noventa e dois mil acerta esses! Adivinhe o desenho só pelos emojis. São sessenta desenhos, do fácil ao impossível. Anota quantos você acertar e conta nos comentários. Valendo!",
    titulo: "SÓ QUEM VIVEU OS ANOS 90 ACERTA 📺🤔 | Adivinhe o Desenho pelos Emojis | 60 Desenhos Antigos",
    abre: "Bateu a nostalgia? 📺 Só quem foi criança nos anos 90 e 2000 acerta esses desenhos pelos emojis! 60 desenhos, do fácil ao impossível. Anote quantos acertou e conte nos comentários 👇",
    hashtags: "#nostalgia #anos90 #desenhosantigos #choquemental",
    tags: ["desenhos anos 90", "nostalgia anos 90", "desenhos antigos", "adivinhe o desenho", "quiz de desenhos", "quiz de emojis", "anos 2000", "quiz", "choque mental"],
  },
  en: {
    cabecalho: "GUESS THE CARTOON", unidade: "CARTOONS", unidadeShort: "CARTOONS", exemplo: "Garfield",
    intro: "Only true nineties and two thousands kids get these! Guess the cartoon from the emojis alone. Sixty cartoons, from easy to impossible. Keep score and tell us in the comments. Let's go!",
    titulo: "ONLY 90s KIDS GET THESE 📺🤔 | Guess the Cartoon by Emoji | 60 Classic Cartoons",
    abre: "Feeling nostalgic? 📺 Only true 90s and 2000s kids can guess these cartoons from emojis! 60 cartoons, from easy to impossible. Keep score and tell us in the comments 👇",
    hashtags: "#nostalgia #90s #cartoons #mindblow",
    tags: ["90s cartoons", "90s nostalgia", "old cartoons", "guess the cartoon", "cartoon quiz", "emoji quiz", "2000s nostalgia", "trivia", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Garfield", titulo: "NOSTALGIA |ANOS 90", selo: "60 DESENHOS", dica: "ADIVINHE PELOS EMOJIS!", emojis: "🐱🍝😴" },
    en: { exemplo: "Garfield", titulo: "ONLY |90s KIDS", selo: "60 CARTOONS", dica: "GUESS BY EMOJI!", emojis: "🐱🍝😴" },
  },
});
