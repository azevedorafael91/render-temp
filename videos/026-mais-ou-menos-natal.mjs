// 026 — MAIS OU MENOS? EDIÇÃO DE NATAL (formato "maisoumenos", tipo "higher or lower"): 40 rodadas em 4 níveis, do fácil ao impossível.
// Cada rodada: dois itens lado a lado (emoji + nome); o da esquerda mostra o número, o da direita esconde ("?").
// Pergunta "tem MAIS ou MENOS?", contagem (5/6/7/8 s por nível), o número sobe como contador, aparece ✔ MAIS / ✔ MENOS e a narradora conta uma curiosidade.
// Tema de Natal e férias em família, com variedade (ceia, animais, monumentos, mundo). Só números bem estabelecidos, sempre "cerca de".
// Nada de saúde, finanças ou preços (as 5 rodadas de calorias foram trocadas em 03/12). Pedido de inscrição cedo (depois do nível 1), no meio e no fim.
// Visual: cenários de public/natal + bolinha de Natal (public/mascote/bolinha-natal) + Twemoji. Nada de imagem de terceiros.

// ---------- itens (cada um pode aparecer em mais de uma rodada, com números diferentes) ----------
// [emoji, nome PT, fala PT (com artigo), nota PT, nome EN, fala EN (com artigo), nota EN]
const I = (e, pt, fp, np, en, fe, ne) => ({ e, pt, fp, np, en, fe, ne });
const P = {
  elefante: I("🐘", "Elefante", "o elefante-africano adulto", "africano adulto", "Elephant", "the adult African elephant", "adult African"),
  pinguim: I("🐧", "Pinguim-imperador", "o pinguim-imperador", "", "Emperor Penguin", "the emperor penguin", ""),
  girafa: I("🦒", "Girafa", "a girafa adulta", "adulta", "Giraffe", "the adult giraffe", "adult"),
  toquio: I("🗼", "Torre de Tóquio", "a Torre de Tóquio", "", "Tokyo Tower", "Tokyo Tower", ""),
  guepardo: I("🐆", "Guepardo", "o guepardo", "", "Cheetah", "the cheetah", ""),
  bolt: I("🏃", "Usain Bolt", "o Usain Bolt", "pico de velocidade", "Usain Bolt", "Usain Bolt", "top speed"),
  ovo: I("🥚", "Ovo", "o ovo de galinha", "de galinha", "Egg", "the chicken egg", "chicken"),
  banana: I("🍌", "Banana", "a banana sem casca", "sem casca", "Banana", "the peeled banana", "peeled"),
  cavalo: I("🐴", "Cavalo", "o cavalo", "", "Horse", "the horse", ""),
  coala: I("🐨", "Coala", "o coala", "", "Koala", "the koala", ""),
  maca: I("🍎", "Maçã", "a maçã", "média", "Apple", "the apple", "medium"),
  chocolate: I("🍫", "Chocolate ao leite", "o chocolate ao leite", "", "Milk Chocolate", "milk chocolate", ""),
  coliseu: I("🏛️", "Coliseu de Roma", "o Coliseu de Roma", "", "Colosseum", "the Colosseum", ""),
  golden: I("🌉", "Ponte Golden Gate", "a ponte Golden Gate", "", "Golden Gate Bridge", "the Golden Gate Bridge", ""),
  onibus: I("🚌", "Ônibus", "um ônibus urbano", "urbano", "Bus", "a city bus", "city"),
  baleia: I("🐋", "Baleia-azul", "a baleia-azul", "", "Blue Whale", "the blue whale", ""),
  leao: I("🦁", "Leão", "o leão", "macho adulto", "Lion", "the adult male lion", "adult male"),
  gato: I("🐈", "Gato", "o gato doméstico", "doméstico", "Cat", "the house cat", "house"),
  lua: I("🌙", "Terra → Lua", "a distância da Terra até a Lua", "", "Earth to Moon", "the distance from Earth to the Moon", ""),
  equador: I("🌍", "Volta ao mundo", "a volta ao mundo pela linha do Equador", "pelo Equador", "Around the World", "the trip around the world along the Equator", "along the Equator"),
  panetone: I("🍞", "Panetone", "o panetone tradicional", "tradicional", "Panettone", "the traditional panettone", "traditional"),
  arroz: I("🍚", "Arroz cozido", "o arroz cozido", "", "Cooked Rice", "cooked rice", ""),
  manteiga: I("🧈", "Manteiga", "a manteiga", "", "Butter", "butter", ""),
  aviao: I("✈️", "Avião comercial", "um avião comercial", "em voo", "Airliner", "a commercial airliner", "in flight"),
  falcao: I("🦅", "Falcão-peregrino", "o falcão-peregrino", "mergulhando", "Peregrine Falcon", "the peregrine falcon", "diving"),
  liberdade: I("🗽", "Estátua da Liberdade", "a Estátua da Liberdade, com o pedestal", "com pedestal", "Statue of Liberty", "the Statue of Liberty, with its pedestal", "with pedestal"),
  campo: I("🏟️", "Campo de futebol", "um campo de futebol padrão", "padrão", "Soccer Field", "a standard soccer field", "standard"),
  taj: I("🕌", "Taj Mahal", "o Taj Mahal", "", "Taj Mahal", "the Taj Mahal", ""),
  urso: I("🐻‍❄️", "Urso-polar", "o urso-polar", "macho adulto", "Polar Bear", "the adult male polar bear", "adult male"),
  panda: I("🐼", "Panda-gigante", "o panda-gigante", "", "Giant Panda", "the giant panda", ""),
  aranha: I("🕷️", "Aranha", "a aranha", "", "Spider", "the spider", ""),
  formiga: I("🐜", "Formiga", "a formiga", "", "Ant", "the ant", ""),
  morcego: I("🦇", "Morcego", "o morcego", "", "Bat", "the bat", ""),
  mel: I("🍯", "Mel", "o mel", "", "Honey", "honey", ""),
  rioSp: I("🚗", "Rio → São Paulo", "a estrada entre o Rio de Janeiro e São Paulo", "de carro", "Rio to São Paulo", "the road from Rio de Janeiro to São Paulo", "by road"),
  spBsb: I("🛣️", "São Paulo → Brasília", "a estrada entre São Paulo e Brasília", "de carro", "São Paulo to Brasília", "the road from São Paulo to Brasília", "by road"),
  boeing: I("🛫", "Boeing 747", "o Boeing 747", "comprimento", "Boeing 747", "the Boeing 747", "length"),
  piscina: I("🏊", "Piscina olímpica", "a piscina olímpica", "comprimento", "Olympic Pool", "an Olympic pool", "length"),
  gorila: I("🦍", "Gorila", "o gorila", "macho adulto", "Gorilla", "the adult male gorilla", "adult male"),
  golfinho: I("🐬", "Golfinho", "o golfinho", "", "Dolphin", "the dolphin", ""),
  corrida: I("🏇", "Cavalo de corrida", "o cavalo de corrida", "", "Racehorse", "the racehorse", ""),
  cachorro: I("🐕", "Cachorro", "o cachorro", "", "Dog", "the dog", ""),
  hipopotamo: I("🦛", "Hipopótamo", "o hipopótamo", "macho adulto", "Hippo", "the adult male hippo", "adult male"),
  burj: I("🏙️", "Burj Khalifa", "o Burj Khalifa", "", "Burj Khalifa", "the Burj Khalifa", ""),
  tubarao: I("🦈", "Tubarão-branco", "o tubarão-branco", "", "Great White Shark", "the great white shark", ""),
  humano: I("🧑", "Pessoa adulta", "uma pessoa adulta", "", "Adult Person", "an adult person", ""),
  passa: I("🍇", "Uva-passa", "a uva-passa", "desidratada", "Raisin", "the raisin", "dried"),
  uva: I("🍇", "Uva", "a uva fresca", "fresca", "Grape", "the fresh grape", "fresh"),
  estrela: I("⭐", "Estrela de Natal", "a estrela de Natal clássica", "", "Christmas Star", "the classic Christmas star", ""),
  floco: I("❄️", "Floco de neve", "o floco de neve", "", "Snowflake", "the snowflake", ""),
  doze: I("🎄", "12 dias de Natal", "a música dos doze dias de Natal", "a canção", "12 Days of Christmas", "the song The Twelve Days of Christmas", "the song"),
  presentes: I("🎁", "Presentes da música", "os presentes dessa música", "somando tudo", "Gifts in the Song", "the gifts in that song", "all together"),
  renas: I("🦌", "Renas do Papai Noel", "as renas do Papai Noel, contando o Rodolfo", "com o Rodolfo", "Santa's Reindeer", "Santa's reindeer, counting Rudolph", "with Rudolph"),
  polvo: I("🐙", "Polvo", "o polvo", "", "Octopus", "the octopus", ""),
  polo: I("🧭", "Polo Norte → Equador", "a distância do Polo Norte até o Equador", "", "North Pole to Equator", "the distance from the North Pole to the Equator", ""),
  lisboa: I("🛬", "Rio → Lisboa", "a distância entre o Rio de Janeiro e Lisboa", "em linha reta", "Rio to Lisbon", "the distance from Rio de Janeiro to Lisbon", "straight line"),
  everest: I("🏔️", "Monte Everest", "o Monte Everest", "", "Mount Everest", "Mount Everest", ""),
  abacaxi: I("🍍", "Abacaxi", "o abacaxi", "inteiro", "Pineapple", "the pineapple", "whole"),
  xadrez: I("♟️", "Tabuleiro de xadrez", "o tabuleiro de xadrez", "", "Chessboard", "the chessboard", ""),
  piano: I("🎹", "Piano", "o piano", "", "Piano", "the piano", ""),
  rena: I("🦌", "Rena", "a rena", "", "Reindeer", "the reindeer", ""),
  abelha: I("🐝", "Abelha", "a abelha", "", "Bee", "the bee", ""),
};

// ---------- tipos de comparação: rótulo, unidade e frases faladas (PT e EN) ----------
// pt/en recebem (número falado, extra) e devolvem o predicado ("pesa cerca de ...")
const T = (rot, ro, un, pt, en) => ({ rot, ro, un, pt, en });
const TIPOS = {
  peso: T(["PESO", "WEIGHT"], "⚖️", ["kg", "kg"], (v) => `pesa cerca de ${v} quilos`, (v) => `weighs about ${v} kilograms`),
  gramas: T(["PESO", "WEIGHT"], "⚖️", ["g", "g"], (v) => `pesa cerca de ${v} gramas`, (v) => `weighs about ${v} grams`),
  tam: T(["TAMANHO", "SIZE"], "📏", ["m", "m"], (v) => `mede cerca de ${v} metros`, (v) => `measures about ${v} meters`),
  alt: T(["ALTURA", "HEIGHT"], "⛰️", ["m", "m"], (v) => `chega a cerca de ${v} metros de altura`, (v) => `reaches about ${v} meters high`),
  dist: T(["DISTÂNCIA", "DISTANCE"], "🧭", ["km", "km"], (v) => `tem cerca de ${v} quilômetros`, (v) => `is about ${v} kilometers`),
  vel: T(["VELOCIDADE", "SPEED"], "💨", ["km/h", "km/h"], (v) => `chega a cerca de ${v} quilômetros por hora`, (v) => `reaches about ${v} kilometers per hour`),
  vida: T(["VIDA", "LIFESPAN"], "⏳", ["anos", "years"], (v) => `vive cerca de ${v} anos`, (v) => `lives about ${v} years`),
  idade: T(["IDADE", "AGE"], "🕰️", ["anos", "years"], (v) => `tem cerca de ${v} anos`, (v) => `is about ${v} years old`),
  sono: T(["SONO POR DIA", "SLEEP PER DAY"], "😴", ["h", "h"], (v) => `dorme cerca de ${v} horas por dia`, (v) => `sleeps about ${v} hours a day`),
  cal: T(["CALORIAS POR 100 g", "CALORIES PER 100 g"], "🔥", ["kcal", "kcal"], (v) => `tem cerca de ${v} calorias em cem gramas`, (v) => `has about ${v} calories per hundred grams`),
  // quantidade: a unidade e o verbo vêm de cada item da rodada ({ un: [pt, en], vb: [pt, en], unf: [pt, en] opcional = unidade falada})
  qtd: T(["QUANTIDADE", "AMOUNT"], "🔢", null, (v, x) => `${x.vb[0]} ${v} ${x.unf ? x.unf[0] : x.un[0]}`.trim(), (v, x) => `${x.vb[1]} ${v} ${x.unf ? x.unf[1] : x.un[1]}`.trim()),
};

// rodada: [tipo, [item da esquerda, valor, extra?], [item da direita, valor, extra?], curiosidade PT, curiosidade EN]
// o da direita é o que fica escondido: MAIS se valor B > valor A. Todos os números são arredondados ("cerca de").
const R = (tipo, a, b, pt, en) => ({ tipo, a, b, pt, en });
const niveis = [
  { // NÍVEL 1 — FÁCIL: diferenças enormes
    nome: ["Fácil", "Easy"], conta: 5, cenario: "natal/sala-lareira.jpg",
    rodadas: [
      R("peso", ["elefante", 5000], ["pinguim", 30], "O pinguim-imperador vive na Antártida, o lugar mais frio do planeta.", "The emperor penguin lives in Antarctica, the coldest place on the planet."),
      R("alt", ["girafa", 5], ["toquio", 333], "A Torre de Tóquio foi inspirada na Torre Eiffel e é um pouquinho mais alta.", "Tokyo Tower was inspired by the Eiffel Tower, and it's a little bit taller."),
      R("vel", ["guepardo", 100], ["bolt", 44], "O recorde mundial dos cem metros é dele: nove segundos e cinquenta e oito.", "He holds the hundred meter world record: nine point five eight seconds."),
      R("gramas", ["ovo", 60], ["banana", 120], "Para os botânicos, a banana é uma espécie de baga.", "Botanists say the banana is technically a berry."),
      R("sono", ["cavalo", 3], ["coala", 20], "O coala dorme tanto porque as folhas de eucalipto dão pouca energia.", "Koalas sleep so much because eucalyptus leaves give them very little energy."),
      R("gramas", ["uva", 5], ["abacaxi", 1500], "O abacaxi não é uma fruta só: ele é formado por mais de cem frutinhas que cresceram grudadas.", "A pineapple isn't just one fruit: it's made of more than a hundred little fruits that grew stuck together."),
      R("idade", ["coliseu", 1950], ["golden", 90], "A ponte Golden Gate, na Califórnia, é famosa pela cor laranja avermelhada.", "The Golden Gate Bridge in California is famous for its orange-red color."),
      R("tam", ["onibus", 12], ["baleia", 25], "A baleia-azul é o maior animal que já existiu na Terra.", "The blue whale is the largest animal that has ever lived on Earth."),
      R("peso", ["leao", 190], ["gato", 4], "Um gato doméstico dorme cerca de quinze horas por dia.", "A house cat sleeps about fifteen hours a day."),
      R("dist", ["lua", 384000], ["equador", 40000], "Entregar presentes no mundo todo numa só noite? O Papai Noel teria que correr muito mais que isso!", "Delivering gifts around the world in one night? Santa would have to travel far more than that!"),
    ],
  },
  { // NÍVEL 2 — MÉDIO
    nome: ["Médio", "Medium"], conta: 6, cenario: "natal/cozinha-biscoitos.jpg",
    rodadas: [
      R("gramas", ["panetone", 500], ["maca", 180], "O panetone nasceu em Milão, na Itália, e virou clássico do Natal no Brasil.", "Panettone was born in Milan, Italy, and became a Christmas classic."),
      R("qtd", ["xadrez", 64, { un: ["casas", "squares"], vb: ["tem", "has"] }], ["piano", 88, { un: ["teclas", "keys"], vb: ["tem", "has"] }], "São cinquenta e duas teclas brancas e trinta e seis pretas.", "That's fifty-two white keys and thirty-six black ones."),
      R("vel", ["aviao", 900], ["falcao", 300], "O falcão-peregrino é o animal mais rápido do mundo quando mergulha.", "The peregrine falcon is the fastest animal on Earth when it dives."),
      R("tam", ["liberdade", 93], ["campo", 105], "Muitos estádios usam campos de cento e cinco por sessenta e oito metros.", "Many stadiums use pitches of one hundred five by sixty-eight meters."),
      R("idade", ["golden", 90], ["taj", 370], "O Taj Mahal foi construído por um imperador em homenagem à esposa dele.", "An emperor built the Taj Mahal in memory of his wife."),
      R("peso", ["urso", 450], ["panda", 100], "O urso-polar é o maior carnívoro que vive em terra firme.", "The polar bear is the largest meat-eating animal living on land."),
      R("qtd", ["aranha", 8, { un: ["patas", "legs"], vb: ["tem", "has"] }], ["formiga", 6, { un: ["patas", "legs"], vb: ["tem", "has"] }], "A formiga é um inseto, e todo inseto adulto tem seis patas.", "The ant is an insect, and every adult insect has six legs."),
      R("sono", ["gato", 15], ["morcego", 20], "Os morcegos dormem de cabeça para baixo, pendurados pelos pés.", "Bats sleep upside down, hanging by their feet."),
      R("vel", ["urso", 40], ["rena", 80], "As renas são os únicos cervos em que as fêmeas também têm chifres.", "Reindeer are the only deer where the females have antlers too."),
      R("dist", ["rioSp", 430], ["spBsb", 1000], "Brasília foi inaugurada em mil novecentos e sessenta, no meio do Brasil.", "Brasília was inaugurated in nineteen sixty, in the middle of Brazil."),
    ],
  },
  { // NÍVEL 3 — DIFÍCIL: números mais parecidos
    nome: ["Difícil", "Hard"], conta: 7, cenario: "natal/vila-com-neve.jpg",
    rodadas: [
      R("tam", ["boeing", 70], ["piscina", 50], "A piscina olímpica tem sempre cinquenta metros de comprimento.", "An Olympic pool is always fifty meters long."),
      R("peso", ["panda", 100], ["gorila", 160], "O gorila come principalmente folhas, talos e frutas.", "Gorillas mostly eat leaves, stems and fruit."),
      R("vel", ["corrida", 70], ["golfinho", 35], "O golfinho nada rápido e adora saltar para fora da água.", "Dolphins swim fast and love leaping out of the water."),
      R("vida", ["cachorro", 12], ["cavalo", 28], "Um cavalo pode passar dos trinta anos de idade.", "A horse can live past thirty years old."),
      R("peso", ["girafa", 1000], ["hipopotamo", 1500], "O hipopótamo passa o dia na água e sai à noite para comer capim.", "The hippo spends the day in the water and comes out at night to graze."),
      R("alt", ["toquio", 333], ["burj", 828], "O Burj Khalifa, em Dubai, é o prédio mais alto do mundo.", "The Burj Khalifa, in Dubai, is the tallest building in the world."),
      R("qtd", ["tubarao", 300, { un: ["dentes", "teeth"], vb: ["tem cerca de", "has about"] }], ["humano", 32, { un: ["dentes", "teeth"], vb: ["tem", "has"] }], "O tubarão perde dentes o tempo todo e ganha outros novos a vida inteira.", "Sharks lose teeth all the time and grow new ones their whole lives."),
      R("idade", ["liberdade", 140], ["toquio", 70], "A Estátua da Liberdade chegou da França em pedaços, dentro de caixotes, de navio.", "The Statue of Liberty crossed the ocean from France in pieces, packed in crates."),
      R("sono", ["morcego", 20], ["cachorro", 12], "Os filhotes de cachorro dormem ainda mais que os adultos.", "Puppies sleep even more than adult dogs."),
      R("qtd", ["humano", 32, { un: ["dentes", "teeth"], vb: ["tem", "has"] }], ["gato", 30, { un: ["dentes", "teeth"], vb: ["tem", "has"] }], "Os gatos não sentem o gosto doce: falta neles o sensor para açúcar na língua.", "Cats can't taste sweetness: their tongues lack the sensor for sugar."),
    ],
  },
  { // NÍVEL 4 — IMPOSSÍVEL: pegadinhas
    nome: ["Impossível", "Impossible"], conta: 8, cenario: "natal/oficina-papai-noel.jpg",
    rodadas: [
      R("qtd", ["estrela", 5, { un: ["pontas", "points"], vb: ["tem", "has"] }], ["floco", 6, { un: ["pontas", "points"], vb: ["tem", "has"] }], "Os cristais de neve são feitos de gelo e quase sempre têm seis lados.", "Snow crystals are made of ice and almost always have six sides."),
      R("gramas", ["futebol", 430], ["panetone", 500], "Uma bola oficial de futebol pesa entre quatrocentos e dez e quatrocentos e cinquenta gramas.", "An official soccer ball weighs between four hundred ten and four hundred fifty grams."),
      R("qtd", ["doze", 12, { un: ["dias", "days"], vb: ["tem", "has"] }], ["presentes", 364, { un: ["presentes", "gifts"], unf: ["", ""], vb: ["somam", "add up to"] }], "Some todos os presentes da música e dá quase um para cada dia do ano!", "Add up every gift in the song and you get almost one for every day of the year!"),
      R("dist", ["polo", 10000], ["lisboa", 7700], "O metro nasceu como a décima milionésima parte dessa distância.", "The meter was first defined as one ten-millionth of that distance."),
      R("alt", ["aviao", 11000], ["everest", 8850], "Em voo de cruzeiro, o avião passa por cima do Everest com folga.", "In cruising flight, an airliner passes high over Everest with room to spare."),
      R("tam", ["campo", 105], ["boeing", 70], "Um Boeing 747 cabe dentro de um campo de futebol, e ainda sobra espaço.", "A Boeing 747 fits inside a soccer field, with room to spare."),
      R("qtd", ["renas", 9, { un: ["renas", "reindeer"], unf: ["", ""], vb: ["são", "number"] }], ["polvo", 8, { un: ["braços", "arms"], vb: ["tem", "has"] }], "O polvo tem oito braços e ainda três corações!", "The octopus has eight arms and even three hearts!"),
      R("vel", ["guepardo", 100], ["leao", 80], "O leão corre rápido, mas só em disparadas curtas.", "Lions run fast, but only in short bursts."),
      R("qtd", ["aranha", 8, { un: ["olhos", "eyes"], vb: ["tem", "has"] }], ["abelha", 5, { un: ["olhos", "eyes"], vb: ["tem", "has"] }], "A abelha tem dois olhos grandes nas laterais e três pequenininhos no alto da cabeça.", "A bee has two big eyes on the sides and three tiny ones on top of its head."),
      R("vida", ["elefante", 65], ["baleia", 80], "Cientistas estimam a idade da baleia contando as camadas de cera do ouvido dela.", "Scientists estimate a whale's age by counting the layers of wax in its ear."),
    ],
  },
];
// itens que só aparecem no nível 4 (bola de futebol no peso)
P.futebol = I("⚽", "Bola de futebol", "uma bola de futebol oficial", "oficial", "Soccer Ball", "an official soccer ball", "official");

export default {
  id: "026", formato: "maisoumenos", fps: 24, musica: "natal-2.mp3", // Christmas Village (Aaron Kenny), Biblioteca de Áudio do YouTube
  vozes: { pt: "pt-BR-FranciscaNeural", en: "en-US-AvaMultilingualNeural" },
  itens: P, tipos: TIPOS, niveis,
  // pedido de inscrição cedo (depois do nível 1), no meio e no fim; placar "quantas você acertou?" a cada 4–6 rodadas
  placares: [5, 15, 25, 35], cedo: 10, meio: 20, // placar depois destas rodadas; inscrição cedo (fim do nível 1) e no meio (fim do nível 2)
  contaShort: [2, 2, 2, 2], // segundos de contagem por nível nos Shorts (para caber em 40–60 s / 61–90 s)
  textos: {
    pt: {
      titulo: ["MAIS OU", "MENOS?"], sub: "EDIÇÃO DE NATAL", selo: "40 DESAFIOS",
      intro: "Mais ou menos? Quarenta desafios de Natal, do fácil ao impossível!",
      outro: "E aí, quantas você acertou de quarenta? Conta aqui nos comentários e se inscreva no Choque Mental para o próximo desafio! Feliz Natal!",
    },
    en: {
      titulo: ["HIGHER", "OR LOWER?"], sub: "CHRISTMAS EDITION", selo: "40 CHALLENGES",
      intro: "Higher or lower? Forty Christmas challenges, from easy to impossible!",
      outro: "So, how many did you get out of forty? Tell us in the comments and subscribe to MindBlow for the next challenge! Merry Christmas!",
    },
  },
  // 8 Shorts: [rodadas (números de 1 a 40, a última é a mais difícil), gancho PT, gancho EN]
  shorts: [
    [[2, 5, 18], "VAI NA INTUIÇÃO! MAIS OU MENOS?", "TRUST YOUR GUT! HIGHER OR LOWER?"],
    [[1, 9, 16, 25], "ANIMAIS: QUEM PESA MAIS?", "ANIMALS: WHO WEIGHS MORE?"],
    [[7, 15, 28], "MONUMENTOS: QUAL É MAIS ANTIGO?", "LANDMARKS: WHICH IS OLDER?"],
    [[3, 13, 23], "QUEM CORRE MAIS RÁPIDO?", "WHO RUNS FASTER?"],
    [[31, 33, 37], "NÚMEROS DO NATAL! VOCÊ ACERTA?", "CHRISTMAS NUMBERS! CAN YOU GET THEM?"],
    [[4, 11, 32], "PANETONE: MAIS OU MENOS?", "PANETTONE: HIGHER OR LOWER?"],
    [[17, 24, 34, 39], "90% ERRAM O ÚLTIMO!", "90% MISS THE LAST ONE!"],
    [[35, 38, 39], "NÍVEL IMPOSSÍVEL!", "IMPOSSIBLE LEVEL!"],
  ],
  // miniaturas A/B/C (PT) e EN: faixa vermelha com texto curto, dois itens (número x "?"), setas, selo e logo
  thumbs: {
    pt: [
      { faixa: "MAIS OU MENOS?", a: { emoji: "🦒", nome: "GIRAFA", valor: "1.000 KG" }, b: { emoji: "🐈", nome: "GATO" }, selo: "40 DESAFIOS", sub: "EDIÇÃO DE NATAL", cor: ["#0c3b1e", "#1f8a4c"] },
      { faixa: "NATAL: MAIS OU MENOS?", a: { emoji: "⚽", nome: "BOLA", valor: "430 G" }, b: { emoji: "🍞", nome: "PANETONE" }, selo: "40 DESAFIOS", sub: "DO FÁCIL AO IMPOSSÍVEL", cor: ["#0b2e6b", "#2f6fdc"] },
      { faixa: "VOCÊ ACERTA?", a: { emoji: "🐆", nome: "GUEPARDO", valor: "100 KM/H" }, b: { emoji: "🦁", nome: "LEÃO" }, selo: "40 DESAFIOS", sub: "EDIÇÃO DE NATAL", cor: ["#4a1a6b", "#8a3fd6"] },
    ],
    en: [
      { faixa: "HIGHER OR LOWER?", a: { emoji: "🦒", nome: "GIRAFFE", valor: "1,000 KG" }, b: { emoji: "🐈", nome: "CAT" }, selo: "40 CHALLENGES", sub: "CHRISTMAS EDITION", cor: ["#0c3b1e", "#1f8a4c"] },
    ],
  },
  metadados: {
    pt: {
      titulo: "🎄 99% ERRAM! Mais ou Menos? Edição de Natal | 40 Desafios do Fácil ao Impossível | Quiz de Natal",
      // A/B do Studio (mesma ordem das miniaturas A, B, C)
      titulosAB: [
        "🎄 99% ERRAM! Mais ou Menos? Edição de Natal | 40 Desafios do Fácil ao Impossível | Quiz de Natal",
        "🎅 Só 1% ACERTA os 40 Desafios de Mais ou Menos! | Quiz de Natal em Família | Fácil ao Impossível",
        "🎁 Mais ou Menos? Natal | 40 Desafios com Panetone, Animais e Curiosidades | Fácil ao Impossível",
      ],
      abre: "🎄 Tem MAIS ou MENOS? Em 40 desafios de Natal, você compara peso, altura, velocidade e idade de animais, monumentos e comidas da ceia, do fácil ao impossível! Depois da contagem, o número aparece e vem uma curiosidade. Jogue com a família na sala, anote seus pontos e conte nos comentários quantas você acertou!",
      hashtags: "#quizdenatal #natal #maisoumenos #jogoemfamilia #choquemental",
      tags: ["mais ou menos", "quiz de natal", "desafio de natal", "higher or lower", "jogo de natal em família", "quiz em família", "curiosidades de natal", "quiz do fácil ao impossível", "brincadeira de natal", "natal", "choque mental"],
    },
    en: {
      titulo: "🎄 99% FAIL! Higher or Lower? Christmas Edition | 40 Challenges from Easy to Impossible | Christmas Quiz",
      abre: "🎄 Is it HIGHER or LOWER? In 40 Christmas challenges, compare the weight, height, speed and age of animals, landmarks and holiday foods, from easy to impossible! After the countdown the number is revealed, with a fun fact. Play with your family and tell us in the comments how many you got!",
      hashtags: "#christmasquiz #higherorlower #christmas #familygame #mindblow",
      tags: ["higher or lower", "christmas quiz", "christmas game", "family christmas game", "higher or lower game", "christmas trivia", "family quiz", "easy to impossible quiz", "christmas", "mindblow"],
    },
  },
};
