// 025 — ACHE O EMOJI (formato "acheemoji"): 48 desafios em 4 níveis (Fácil → Impossível).
// Uma grade de emojis TODOS DIFERENTES (estilo "Onde está o Wally") e um emoji-alvo no topo ("ACHE: 🦒"). O público procura
// durante a contagem; na revelação um holofote circula o alvo e a narradora conta uma curiosidade de 3–5 s sobre o objeto/animal.
// Diferente do 010 "encontre o diferente" (grade de emojis IGUAIS com um intruso): aqui o alvo é dado e a grade é variada.
// Grade e posição do alvo são gerados no scripts/preparar-acheemoji.mjs com semente fixa (reproduzível).
// Só Twemoji, texto e a bolinha (nada de imagem de terceiros). Pedido de inscrição cedo (depois do nível 1), no meio e no fim.
// Quebra de ritmo (placar parcial com a bolinha) a cada 4 desafios, ou seja, a cada 50–80 s.

// [emoji-alvo, nome PT, curiosidade PT, curiosidade EN, nome EN, emojis PARECIDOS (separados por espaço)]
const A = (e, nome, pt, en, nomeEn, parecidos = "") => ({ e, nome, nomeEn, pt, en, parecidos: parecidos.split(" ").filter(Boolean) });

export default {
  id: "025", formato: "acheemoji", fps: 24, musica: "matterhorn.mp3",
  vozes: { pt: "pt-BR-FranciscaNeural", en: "en-US-AvaMultilingualNeural" },
  emojiIntro: "🔍",
  cor: ["#0a2a5e", "#1e6fd0"],
  semente: 2512, // semente fixa: mesma grade a cada preparação
  // segundos para procurar, por nível (Fácil, Médio, Difícil, Impossível)
  conta: [6, 8, 10, 12],
  // grade do longo (colunas x linhas) e do Short vertical, por nível
  grades: { longo: [[6, 4], [8, 5], [10, 6], [12, 7]], vertical: [[4, 5], [5, 6], [6, 7], [7, 8]] },
  // quantos emojis parecidos com o alvo entram na grade, por nível (o resto dos parecidos fica de fora)
  parecidosPorNivel: [0, 2, 4, 8],
  niveis: {
    pt: ["Fácil", "Médio", "Difícil", "Impossível"],
    en: ["Easy", "Medium", "Hard", "Impossible"],
  },
  textos: {
    pt: {
      titulo: ["ACHE O", "EMOJI"],
      intro: "Ache o emoji escondido! Quarenta e oito desafios!",
      outro: "E aí, quantos dos quarenta e oito emojis você achou? Comenta aqui embaixo e se inscreve no Choque Mental para o próximo desafio!",
    },
    en: {
      titulo: ["FIND THE", "EMOJI"],
      intro: "Find the hidden emoji! Forty-eight challenges!",
      outro: "So, how many of the forty-eight emojis did you find? Tell us in the comments and subscribe to MindBlow for the next challenge!",
    },
  },
  // 48 desafios: 12 por nível, do mais simples ao mais difícil dentro de cada nível
  itens: [
    // ---- NÍVEL 1: FÁCIL ----
    A("🦒", "Girafa", "A girafa tem só sete ossos no pescoço, o mesmo tanto que a gente.", "A giraffe has just seven bones in its neck, the same number as you.", "Giraffe", "🦓 🐪 🦌 🦙"),
    A("🐘", "Elefante", "O elefante usa a tromba como nariz, como mão e até como mangueira.", "An elephant uses its trunk as a nose, a hand and even a hose.", "Elephant", "🦣 🦏 🦛"),
    A("🍌", "Banana", "A bananeira não é uma árvore: ela é uma erva gigante.", "A banana plant is not a tree: it is a giant herb.", "Banana", "🌽 🥖 🌙"),
    A("🚀", "Foguete", "Para entrar em órbita, um foguete precisa chegar a quase vinte e oito mil quilômetros por hora.", "To reach orbit, a rocket must hit nearly seventeen thousand miles per hour.", "Rocket", "✈️ 🛸 🛰️"),
    A("🐧", "Pinguim", "O pinguim-imperador mergulha a mais de quinhentos metros de profundidade.", "The emperor penguin can dive more than five hundred meters deep.", "Penguin", "🦆 🐦 🦢"),
    A("🌵", "Cacto", "O cacto guarda água dentro do caule e aguenta meses sem chuva.", "A cactus stores water in its stem and survives months without rain.", "Cactus", "🌴 🌲 🥒"),
    A("🦋", "Borboleta", "A borboleta sente o gosto das coisas com as patas.", "A butterfly tastes things with its feet.", "Butterfly", "🪰 🐞 🦜"),
    A("🍕", "Pizza", "Diz a lenda que a pizza margherita usa as cores da bandeira da Itália.", "Legend says the margherita pizza uses the colors of the Italian flag.", "Pizza", "🥧 🧀 🌮"),
    A("🐙", "Polvo", "O polvo tem três corações e sangue azul.", "An octopus has three hearts and blue blood.", "Octopus", "🦑 🦀 🪼"),
    A("🐝", "Abelha", "A abelha dança para avisar as amigas onde estão as flores.", "A bee dances to tell its friends where the flowers are.", "Bee", "🐞 🦟 🪰"),
    A("🦈", "Tubarão", "Os tubarões existem há mais tempo que as árvores.", "Sharks have been around longer than trees.", "Shark", "🐬 🐋 🐟"),
    A("🌈", "Arco-íris", "Do chão você vê só metade do arco-íris, mas ele é um círculo completo.", "From the ground you only see half a rainbow, but it is a full circle.", "Rainbow", "⛅ 🌅 ☁️"),
    // ---- NÍVEL 2: MÉDIO ----
    A("🐼", "Panda", "O panda passa até catorze horas por dia comendo bambu.", "A panda spends up to fourteen hours a day eating bamboo.", "Panda", "🐻 🐨 🐵 🐷"),
    A("🦊", "Raposa", "A raposa-do-ártico troca de cor: é branca no inverno e marrom no verão.", "The Arctic fox changes color: white in winter, brown in summer.", "Fox", "🐺 🐱 🐕 🦝"),
    A("🦉", "Coruja", "A coruja não mexe os olhos, mas gira a cabeça mais de duzentos e cinquenta graus.", "An owl cannot move its eyes, but it can turn its head over two hundred and fifty degrees.", "Owl", "🦅 🦆 🐦 🦇"),
    A("🍓", "Morango", "O morango é a única fruta com as sementes do lado de fora.", "The strawberry is the only fruit with its seeds on the outside.", "Strawberry", "🍒 🍅 🍎 🌹"),
    A("🐢", "Tartaruga", "Algumas tartarugas vivem mais de cem anos.", "Some turtles live more than one hundred years.", "Turtle", "🐊 🦎 🐸 🐌"),
    A("🦩", "Flamingo", "O flamingo é rosa por causa dos camarões e das algas que come.", "A flamingo is pink because of the shrimp and algae it eats.", "Flamingo", "🦜 🦢 🦚 🐓"),
    A("🐬", "Golfinho", "O golfinho dorme com metade do cérebro de cada vez.", "A dolphin sleeps with only half its brain at a time.", "Dolphin", "🐳 🐋 🦈 🐟"),
    A("🐊", "Crocodilo", "O crocodilo não consegue pôr a língua para fora.", "A crocodile cannot stick its tongue out.", "Crocodile", "🦎 🐢 🐍 🦖"),
    A("🍍", "Abacaxi", "O abacaxi demora mais de um ano para ficar pronto.", "A pineapple takes more than a year to grow.", "Pineapple", "🥭 🌴 🍊 🍋"),
    A("🦘", "Canguru", "O canguru não consegue andar para trás.", "A kangaroo cannot walk backward.", "Kangaroo", "🐇 🐀 🦌 🐕"),
    A("🦔", "Ouriço", "Um ouriço tem mais de cinco mil espinhos.", "A hedgehog has more than five thousand spines.", "Hedgehog", "🐿️ 🦫 🐁 🌰"),
    A("🐌", "Caracol", "O caracol tem milhares de dentes minúsculos na língua.", "A snail has thousands of tiny teeth on its tongue.", "Snail", "🐛 🐚 🪱 🐢"),
    // ---- NÍVEL 3: DIFÍCIL ----
    A("🐆", "Leopardo", "O leopardo leva a caça para cima das árvores para comer em paz.", "A leopard drags its prey up a tree to eat in peace.", "Leopard", "🐅 🐯 🦁 🐈"),
    A("🦓", "Zebra", "As listras de cada zebra são únicas, como impressões digitais.", "Each zebra's stripes are unique, like fingerprints.", "Zebra", "🐴 🐎 🦄 🐄 🦌"),
    A("🐺", "Lobo", "O lobo uiva para falar com a matilha a muitos quilômetros de distância.", "A wolf howls to talk to its pack from miles away.", "Wolf", "🐕 🦊 🐶 🦝"),
    A("🦝", "Guaxinim", "O guaxinim molha a comida com as mãos, como se estivesse lavando.", "A raccoon dunks its food in water with its paws, like it is washing it.", "Raccoon", "🦡 🐻 🐱 🐿️"),
    A("🍑", "Pêssego", "O pêssego é parente da amêndoa.", "A peach is related to the almond.", "Peach", "🍊 🍎 🍅 🍒"),
    A("🐿️", "Esquilo", "Os esquilos esquecem onde enterram parte das sementes e acabam plantando árvores.", "Squirrels forget where they bury some seeds and end up planting trees.", "Squirrel", "🦫 🐀 🐁 🐹"),
    A("🦆", "Pato", "As penas do pato são impermeáveis, graças a um óleo especial.", "A duck's feathers are waterproof thanks to a special oil.", "Duck", "🦢 🐥 🐤 🐓"),
    A("🐋", "Baleia", "A baleia-azul é o maior animal que já existiu.", "The blue whale is the biggest animal that ever lived.", "Whale", "🐳 🐬 🦈 🐟"),
    A("🦅", "Águia", "A águia enxerga uma presa pequena a mais de um quilômetro de distância.", "An eagle can spot small prey from over half a mile away.", "Eagle", "🦉 🦜 🦆 🐓 🕊️"),
    A("🍄", "Cogumelo", "Os cogumelos são mais parecidos com animais do que com plantas.", "Mushrooms are closer to animals than to plants.", "Mushroom", "🌰 🥜 🍂 🍪"),
    A("🐛", "Lagarta", "A lagarta passa quase o tempo todo comendo para virar borboleta.", "A caterpillar spends almost all its time eating before it becomes a butterfly.", "Caterpillar", "🐍 🪱 🐜 🦎"),
    A("🍒", "Cereja", "No Japão, as pessoas fazem piquenique debaixo das cerejeiras floridas.", "In Japan, people picnic under blooming cherry trees.", "Cherry", "🍓 🍎 🍅 🍇"),
    // ---- NÍVEL 4: IMPOSSÍVEL ----
    A("🐅", "Tigre", "Cada tigre tem um padrão único de listras.", "Every tiger has its own unique stripe pattern.", "Tiger", "🐯 🐆 🦁 🐈 🐱"),
    A("🐜", "Formiga", "A formiga carrega até cinquenta vezes o próprio peso.", "An ant can carry up to fifty times its own weight.", "Ant", "🐞 🪲 🐝 🕷️ 🦟 🪰 🪳"),
    A("🦎", "Lagarto", "Alguns lagartos soltam a cauda, e ela nasce de novo.", "Some lizards drop their tail and grow a new one.", "Lizard", "🐊 🐍 🦖 🐢 🐸 🦕"),
    A("🌖", "Lua", "A Lua sempre mostra o mesmo lado para a Terra.", "The Moon always shows the same face to Earth.", "Moon", "🌑 🌒 🌓 🌔 🌕 🌗 🌘"),
    A("🧅", "Cebola", "Cortar cebola faz chorar por causa de um gás que irrita os olhos.", "Cutting an onion makes you cry because of a gas that irritates your eyes.", "Onion", "🧄 🥔 🍠 🌰"),
    A("🪐", "Saturno", "Os anéis de Saturno são feitos de gelo e pedras.", "Saturn's rings are made of ice and rocks.", "Saturn", "🌍 🌎 🌏 🌕 🔵 🟠 🌑"),
    A("🐸", "Sapo", "Os sapos absorvem água pela pele.", "Frogs soak up water through their skin.", "Frog", "🐢 🦎 🐊 🥒 🥬"),
    A("🦜", "Papagaio", "Alguns papagaios imitam a voz humana e vivem mais de cinquenta anos.", "Some parrots copy human voices and live more than fifty years.", "Parrot", "🦚 🦩 🦆 🦅 🐦 🦉"),
    A("🐇", "Coelho", "Os dentes do coelho nunca param de crescer.", "A rabbit's teeth never stop growing.", "Rabbit", "🐰 🐁 🐹 🐀 🦫 🐿️"),
    A("🍉", "Melancia", "A melancia tem mais de noventa por cento de água.", "A watermelon is more than ninety percent water.", "Watermelon", "🍈 🍏 🥝 🥒 🫒 🥬"),
    A("🥥", "Coco", "O coco flutua pelo mar e planta coqueiros em outras ilhas.", "A coconut can float across the sea and start new palm trees on other islands.", "Coconut", "🌰 🥔 🥝 🍈 🥜"),
    A("🐻", "Urso", "O urso sente o cheiro de comida a quilômetros de distância.", "A bear can smell food from miles away.", "Bear", "🐨 🐼 🦁 🐵 🐗 🦧"),
  ],
  // Preenchimento das grades (emojis distintos entre si, separados por espaço)
  pool: `🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🐛 🦋 🐌 🐞 🐜 🦟 🦗 🕷️ 🦂 🐢 🐍 🦎 🦖 🦕 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🦧 🐘 🦛 🦏 🐪 🐫 🦒 🦘 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🐈 🪶 🐓 🦃 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦫 🦦 🦥 🐁 🐀 🐿️ 🦔 🐉
🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🌽 🥕 🧄 🧅 🥔 🍠 🥐 🍞 🥖 🥨 🧀 🥚 🍳 🥞 🧇 🥓 🥩 🍗 🍖 🌭 🍔 🍟 🍕 🥪 🌮 🌯 🥗 🍝 🍜 🍲 🍣 🍤 🍙 🍚 🍦 🍧 🍨 🍩 🍪 🎂 🍰 🧁 🍫 🍬 🍭 🍯 ☕ 🍵 🧃 🥤 🍺
⚽ 🏀 🏈 ⚾ 🎾 🏐 🏉 🎱 🏓 🥊 🎯 🎮 🎲 🧩 🎸 🎹 🥁 🎺 🎻 🎤 🎧 📷 📱 💻 ⌚ 🔦 💡 🔑 🔒 🔔 📚 ✏️ 🖍️ ✂️ 📌 🧲 🔭 🔬 💎 👑 🎩 👓 🕶️ 👟 🎒 ☂️ 🧢 🪁 🧸 🎈 🎁 🏆 🥇 ⏰ 🧭 ⛵ 🚗 🚕 🚌 🚓 🚒 🚜 🚲 🛵 🚂 ✈️ 🚁 🛶 ⚓ 🏠 🏰 🗼 ⛺ 🌋 🏝️
☀️ 🌙 ⭐ ☁️ ⚡ 🔥 💧 ❄️ ☃️ 🌸 🌻 🌹 🌷 🍀 🌴 🌲 🍁 🌍 ❤️ 💙 💚 💛 💜 🧡 💯 ✅ ❌ ⚠️ 🔴 🟡 🟢 🔵 🟣 🟠 🔶 ⭕ 🎵`,
  // 8 Shorts: [números dos desafios (1–48), gancho PT, gancho EN, segundos de busca]. O último de cada Short é o mais difícil.
  // Shorts 3 e 6 têm 61–90 s; os outros, 40–60 s.
  shorts: [
    [[1, 4, 8, 12], "ACHE O EMOJI EM 5 SEGUNDOS!", "FIND THE EMOJI IN 5 SECONDS!", 5],
    [[13, 16, 19, 24], "SÓ 1 EM 10 ACHA O ÚLTIMO!", "ONLY 1 IN 10 FINDS THE LAST ONE!", 6],
    [[5, 10, 14, 20, 24], "ACHE 5 EMOJIS ESCONDIDOS!", "FIND 5 HIDDEN EMOJIS!", 7],
    [[25, 27, 29, 32], "VOCÊ TEM OLHO DE ÁGUIA?", "DO YOU HAVE EAGLE EYES?", 6],
    [[26, 30, 34, 36], "99% ERRAM O ÚLTIMO!", "99% MISS THE LAST ONE!", 6],
    [[3, 17, 28, 36, 40], "DO FÁCIL AO IMPOSSÍVEL!", "FROM EASY TO IMPOSSIBLE!", 8],
    [[37, 39, 41], "NÍVEL IMPOSSÍVEL! VOCÊ ACHA?", "IMPOSSIBLE LEVEL! CAN YOU FIND IT?", 9],
    [[42, 44, 47, 48], "SÓ 1% ACHA O ÚLTIMO!", "ONLY 1% FIND THE LAST ONE!", 6],
  ],
  // miniaturas A/B/C (PT) e A (EN): faixa vermelha com pergunta curta + emoji-alvo, grade grande com o alvo circulado, selo amarelo.
  // `alvo` = emoji-alvo (os parecidos vêm do item correspondente); cols/rows = grade da miniatura
  thumbs: {
    pt: [
      { faixa: ["ACHE", "O"], alvo: "🦒", dica: "EM 6\nSEGUNDOS!", selo: "48 DESAFIOS", cor: ["#0a2a5e", "#1e6fd0"], cols: 8, rows: 3, nivel: 3 },
      { faixa: ["VOCÊ", "ACHA?"], alvo: "🐆", dica: "99%\nERRAM!", selo: "48 DESAFIOS", cor: ["#3b0d6b", "#8b3fe0"], cols: 7, rows: 3, nivel: 3 },
      { faixa: ["SÓ 1%", "ACHA O"], alvo: "🐅", dica: "DO FÁCIL AO\nIMPOSSÍVEL", selo: "48 DESAFIOS", cor: ["#0c3b1e", "#1f8a4c"], cols: 8, rows: 3, nivel: 3 },
    ],
    en: [
      { faixa: ["FIND", "THE"], alvo: "🐆", dica: "99%\nFAIL!", selo: "48 CHALLENGES", cor: ["#0a2a5e", "#1e6fd0"], cols: 8, rows: 3, nivel: 3 },
    ],
  },
  metadados: {
    pt: {
      titulo: "🔍 99% ERRAM! Ache o Emoji Escondido | 48 Desafios do Fácil ao Impossível | Jogo de Procurar",
      // A/B do Studio (mesma ordem das miniaturas A, B, C)
      titulosAB: [
        "🔍 99% ERRAM! Ache o Emoji Escondido | 48 Desafios do Fácil ao Impossível | Jogo de Procurar",
        "🔍 Só 1% ACHA os 48 Emojis Escondidos! | Do Fácil ao Impossível | Desafio Visual",
        "🦒 Ache o Emoji Escondido na Grade | 48 Desafios do Fácil ao Impossível | Quiz Visual",
      ],
      abre: "🔍 Você tem olho de águia? Ache o emoji escondido no meio de dezenas de outros! São 48 desafios do fácil ao impossível, com tempo contado e uma curiosidade em cada resposta. Jogue com a família na TV e anote quantos você achou!",
      hashtags: "#acheoemoji #desafiovisual #jogodeprocurar #choquemental",
      tags: ["ache o emoji", "encontre o emoji", "desafio visual", "jogo de procurar", "ache o escondido", "teste de visão", "quiz de emojis", "desafio de emojis", "quiz em família", "jogo para a família", "choque mental"],
    },
    en: {
      titulo: "🔍 99% FAIL! Find the Hidden Emoji | 48 Challenges from Easy to Impossible | Visual Puzzle",
      abre: "🔍 Do you have eagle eyes? Find the hidden emoji among dozens of others! 48 challenges from easy to impossible, with a countdown and a fun fact after every answer. Play with your family on the TV and keep score!",
      hashtags: "#findtheemoji #visualpuzzle #emojichallenge #mindblow",
      tags: ["find the emoji", "find the hidden emoji", "emoji challenge", "visual puzzle", "spot it", "eye test", "emoji quiz", "family quiz", "family game", "seek and find", "mindblow"],
    },
  },
};
