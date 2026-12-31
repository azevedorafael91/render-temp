import { montarVideo } from "./_comum.mjs";

// Modo "diferente": grade de emojis iguais com UM intruso. [emoji base, intruso, nome do intruso PT, EN]
// A grade cresce com o nível (5x4 → 8x6) e o intruso fica cada vez mais parecido. Sem texto: mesmo visual nos dois canais.
export default montarVideo({
  id: "010", modo: "diferente", musica: "fun-vibe.mp3",
  segundos: [5, 5, 6, 7],
  ultimo: { pt: "Último desafio! Valendo!", en: "Final challenge! Here we go!" },
  itens: {
    facil: [
      ["🐶", "🐱", "Gato", "Cat"], ["🍎", "🍌", "Banana", "Banana"], ["⚽", "🏀", "Basquete", "Basketball"], ["🚗", "🚲", "Bicicleta", "Bicycle"],
      ["🌞", "🌙", "Lua", "Moon"], ["🐟", "🐙", "Polvo", "Octopus"], ["🍕", "🍔", "Hambúrguer", "Burger"], ["🌳", "🌵", "Cacto", "Cactus"],
      ["🐸", "🐢", "Tartaruga", "Turtle"], ["⭐", "❤️", "Coração", "Heart"], ["🐮", "🐷", "Porco", "Pig"], ["✈️", "🚀", "Foguete", "Rocket"],
      ["🎈", "🎁", "Presente", "Gift"], ["🦁", "🐯", "Tigre", "Tiger"], ["🍦", "🍩", "Donut", "Donut"],
    ],
    medio: [
      ["🐻", "🐨", "Coala", "Koala"], ["🍊", "🍑", "Pêssego", "Peach"], ["🐝", "🪲", "Besouro", "Beetle"], ["🌻", "🌼", "Margarida", "Daisy"],
      ["🐴", "🦄", "Unicórnio", "Unicorn"], ["🐳", "🐬", "Golfinho", "Dolphin"], ["🍇", "🫐", "Mirtilo", "Blueberries"], ["🦆", "🐓", "Galo", "Rooster"],
      ["🎸", "🎻", "Violino", "Violin"], ["🐁", "🐹", "Hamster", "Hamster"], ["🦊", "🐺", "Lobo", "Wolf"], ["🥕", "🌶️", "Pimenta", "Pepper"],
      ["🧊", "💎", "Diamante", "Diamond"], ["🐌", "🐛", "Lagarta", "Caterpillar"], ["🍪", "🥠", "Biscoito da sorte", "Fortune cookie"], ["🦓", "🐴", "Cavalo", "Horse"],
      ["🐧", "🐦", "Passarinho", "Bird"], ["🌧️", "⛈️", "Tempestade", "Storm"], ["🍋", "🍈", "Melão", "Melon"], ["🐍", "🦎", "Lagarto", "Lizard"],
      ["🎃", "🍊", "Laranja", "Orange"],
    ],
    dificil: [
      ["🕐", "🕑", "Duas horas", "Two o'clock"], ["🌑", "🌒", "Lua crescente", "Crescent moon"], ["🔴", "🟠", "Bolinha laranja", "Orange circle"],
      ["🟦", "🟪", "Quadrado roxo", "Purple square"], ["👆", "👇", "Dedo para baixo", "Pointing down"], ["➡️", "⬅️", "Seta para a esquerda", "Left arrow"],
      ["🙂", "🙃", "De cabeça para baixo", "Upside down"], ["😺", "😸", "Gato rindo", "Grinning cat"], ["💙", "💚", "Coração verde", "Green heart"],
      ["🔒", "🔓", "Cadeado aberto", "Open lock"], ["🍏", "🍎", "Maçã vermelha", "Red apple"], ["🌕", "🌝", "Lua com rosto", "Moon face"],
    ],
    impossivel: [
      ["😀", "😃", "Olhos grandes", "Big eyes"], ["😐", "😑", "Olhos fechados", "Closed eyes"], ["🕒", "🕞", "Três e meia", "Half past three"],
      ["🌖", "🌗", "Meia lua", "Half moon"], ["🟧", "🟫", "Quadrado marrom", "Brown square"], ["💛", "🧡", "Coração laranja", "Orange heart"],
      ["🔵", "🟣", "Bolinha roxa", "Purple circle"], ["✋", "🤚", "Costas da mão", "Back of hand"], ["🐈", "🐈‍⬛", "Gato preto", "Black cat"],
      ["🌲", "🌳", "Árvore redonda", "Round tree"], ["🔆", "🔅", "Brilho fraco", "Dim light"], ["🕖", "🕗", "Oito horas", "Eight o'clock"],
    ],
  },
  pt: {
    cabecalho: "ACHE O DIFERENTE!", unidade: "DESAFIOS", unidadeShort: "DESAFIOS", exemplo: "Gato",
    intro: "Teste de visão! Em cada tela tem um emoji diferente escondido. Você consegue achar antes do tempo acabar? São sessenta desafios, do fácil ao impossível. Anota quantos você achar e conta nos comentários. Valendo!",
    titulo: "ENCONTRE O EMOJI DIFERENTE 👀🔍 | 60 Desafios do Fácil ao Impossível | Teste de Visão",
    abre: "Teste de visão! 👀 Encontre o emoji diferente antes do tempo acabar: 60 desafios, do fácil ao impossível. Anote quantos achou e conte nos comentários 👇",
    hashtags: "#testedevisao #encontreodiferente #desafio #choquemental",
    tags: ["encontre o diferente", "encontre o emoji diferente", "teste de visão", "desafio visual", "quiz de emojis", "jogo dos erros", "desafio", "quiz", "choque mental"],
  },
  en: {
    cabecalho: "FIND THE ODD ONE!", unidade: "CHALLENGES", unidadeShort: "CHALLENGES", exemplo: "Cat",
    intro: "Eye test! Every screen hides one different emoji. Can you spot it before time runs out? Sixty challenges, from easy to impossible. Keep score and tell us in the comments. Let's go!",
    titulo: "FIND THE ODD EMOJI OUT 👀🔍 | 60 Challenges from Easy to Impossible | Eye Test",
    abre: "Eye test! 👀 Find the odd emoji out before time runs out: 60 challenges, from easy to impossible. Keep score and tell us in the comments 👇",
    hashtags: "#eyetest #findtheoddoneout #puzzle #mindblow",
    tags: ["find the odd one out", "find the odd emoji", "eye test", "visual puzzle", "emoji quiz", "spot the difference", "brain test", "puzzle", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Gato", titulo: "ACHE O |DIFERENTE", selo: "60 DESAFIOS", dica: "SÓ 1% ACHA EM 5s!", grade: ["🐻", "🐨"] },
    en: { exemplo: "Cat", titulo: "FIND THE |ODD ONE", selo: "60 CHALLENGES", dica: "ONLY 1% FIND IT IN 5s!", grade: ["🐻", "🐨"] },
  },
});
