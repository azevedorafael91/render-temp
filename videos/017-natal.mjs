// 017 — DESAFIO DE NATAL EM FAMÍLIA (formato "natal"; jogo para a sala, na TV, em dezembro).
// Apresentadora: a BOLA DE ENERGIA de Natal (public/mascote/bolinha-natal: acenando, pensando, comemorando, surpresa).
// O inventor não aparece neste vídeo (decisão do usuário, 24/11).
// 4 rodadas, cada uma com um cenário (public/natal/*.jpg) e uma mecânica diferente, para quebrar o ritmo:
//   1) Você Prefere? (vila com neve)        — sem certo/errado: cada um escolhe em voz alta; a bolinha conta uma curiosidade.
//   2) Adivinhe pelos emojis (cantinho do filme) — vale 1 ponto.
//   3) Fato ou Fake de Natal (cozinha)      — vale 1 ponto.
//   4) Não Diga o Mesmo que Eu (oficina)    — quem falar igual à bolinha perde 1 ponto.
// Abertura e placar final na sala com lareira. Placar da família na tela entre as rodadas.
// Todos os fatos e curiosidades foram conferidos (fontes comuns: Britannica, NASA, museus e órgãos oficiais).
export default {
  id: "017", formato: "natal", fps: 24, musica: "natal.mp3", // música natalina da Biblioteca de Áudio do YouTube (escolher antes do render)
  vozes: { pt: "pt-BR-ThalitaMultilingualNeural", en: "en-US-AnaNeural" }, // voz mais leve para a bolinha; testar no preparar e trocar se cansar
  cenarios: { abertura: "natal/sala-lareira.jpg", prefere: "natal/vila-com-neve.jpg", emojis: "natal/cantinho-do-filme.jpg", fato: "natal/cozinha-biscoitos.jpg", naodiga: "natal/oficina-papai-noel.jpg", final: "natal/sala-lareira.jpg" },
  textos: {
    pt: {
      intro: "Oi, família! Chegou o Desafio de Natal do Choque Mental! São quatro rodadas pra jogar todo mundo junto na sala. Separa papel e caneta pra marcar os pontos. Valendo!",
      titulo: ["DESAFIO DE NATAL", "EM FAMÍLIA"], comoJogar: "Jogue com todo mundo da sala e marque os pontos!",
      rodadas: {
        prefere: { nome: "VOCÊ PREFERE?", fala: "Rodada um: você prefere? Aqui não tem certo nem errado. Cada um escolhe em voz alta. Quem ficar sozinho na escolha tem que explicar por quê!", regra: "Cada um escolhe em voz alta!" },
        emojis: { nome: "ADIVINHE PELOS EMOJIS", fala: "Rodada dois: adivinhe o filme ou a música de Natal pelos emojis. Acertou, ganha um ponto!", regra: "Acertou? +1 ponto" },
        fato: { nome: "FATO OU FAKE?", fala: "Rodada três: fato ou fake de Natal. Cada acerto vale um ponto!", regra: "Acertou? +1 ponto" },
        naodiga: { nome: "NÃO DIGA O MESMO QUE EU", fala: "Última rodada: não diga o mesmo que eu! Eu peço uma coisa de Natal e você fala outra. Se falar igual a mim, perde um ponto!", regra: "Falou igual? −1 ponto" },
      },
      ou: "ou", fato: "É FATO!", fake: "É FAKE!", rotulo: ["FATO", "FAKE"], eudisse: "Eu disse:",
      placarTela: "Como está o placar?", placarSub: "Gostando? Inscreva-se! 🔔",
      // falas do placar entre as rodadas (a 1ª rodada não vale ponto): depois da 2ª e da 3ª
      placar: { emojis: "Fim da segunda rodada! Confiram o placar: quem está ganhando? E se a família está curtindo, se inscreve no Choque Mental pra jogar o próximo desafio!", fato: "Fim da terceira rodada! Confiram o placar de novo. Agora vem a rodada decisiva!" },
      falaFato: "É fato!", falaFake: "É fake!", falaEmoji: "É", eudisseFala: "Eu disse:",
      prefereFala: "Você prefere", ouFala: "ou",
      perguntasEmoji: ["Que filme ou música de Natal é esse?", "E esse aqui?", "Valendo um ponto!", "Quem sabe esse?", "Esse é famoso!", "Pensa rápido!", "E agora?", "Esse é mais difícil!", "Quase acabando!", "Último da rodada!"],
      ctaShort: { prefere: "Qual você escolheu? Comenta aí e se inscreve!", emojis: "Qual você errou? Comenta aí e se inscreve!", fato: "Qual você errou? Comenta aí e se inscreve!", naodiga: "Quantas você falou igual? Comenta aí e se inscreve!" },
      ctaTela: { prefere: "Qual você escolheu? 👇", emojis: "Qual você errou? 👇", fato: "Qual você errou? 👇", naodiga: "Quantas falou igual? 👇" },
      fale: "Fale em voz alta!", escolha: "Escolha em voz alta!", rodadaN: "RODADA",
      outro: "E quem ganhou o Desafio de Natal da sua família? Comenta o placar aqui embaixo e se inscreve no Choque Mental! Feliz Natal!",
      fim: "Quem ganhou na sua casa? 👇",
    },
    en: {
      intro: "Hi, family! It's the MindBlow Christmas Challenge! Four rounds to play together in the living room. Grab a pen and paper to keep score. Let's go!",
      titulo: ["CHRISTMAS", "FAMILY CHALLENGE"], comoJogar: "Play with everyone in the room and keep score!",
      rodadas: {
        prefere: { nome: "WOULD YOU RATHER?", fala: "Round one: would you rather? There's no right or wrong. Everyone picks out loud. If you're the only one who picks it, you have to explain why!", regra: "Everyone picks out loud!" },
        emojis: { nome: "GUESS THE EMOJIS", fala: "Round two: guess the Christmas movie or song from the emojis. Get it right, get a point!", regra: "Got it? +1 point" },
        fato: { nome: "FACT OR FAKE?", fala: "Round three: Christmas fact or fake. Every right answer is one point!", regra: "Got it? +1 point" },
        naodiga: { nome: "DON'T SAY WHAT I SAY", fala: "Final round: don't say what I say! I ask for something Christmassy and you say something else. Say the same as me and you lose a point!", regra: "Said the same? −1 point" },
      },
      ou: "or", fato: "It's a FACT!", fake: "It's FAKE!", rotulo: ["FACT", "FAKE"], eudisse: "I said:",
      placarTela: "What's the score?", placarSub: "Enjoying it? Subscribe! 🔔",
      placar: { emojis: "End of round two! Check the score: who's winning? And if your family is having fun, subscribe to MindBlow to play the next challenge!", fato: "End of round three! Check the score again. Here comes the final round!" },
      falaFato: "It's a fact!", falaFake: "It's fake!", falaEmoji: "It's", eudisseFala: "I said:",
      prefereFala: "Would you rather", ouFala: "or",
      perguntasEmoji: ["Which Christmas movie or song is this?", "How about this one?", "One point on the line!", "Who knows this one?", "This one's famous!", "Think fast!", "And now?", "This one's harder!", "Almost done!", "Last one of the round!"],
      ctaShort: { prefere: "Which one did you pick? Comment below and subscribe!", emojis: "Which one did you miss? Comment below and subscribe!", fato: "Which one did you miss? Comment below and subscribe!", naodiga: "How many did you match? Comment below and subscribe!" },
      ctaTela: { prefere: "Which did you pick? 👇", emojis: "Which did you miss? 👇", fato: "Which did you miss? 👇", naodiga: "How many matched? 👇" },
      fale: "Say it out loud!", escolha: "Pick out loud!", rodadaN: "ROUND",
      outro: "So who won your family's Christmas Challenge? Drop the score below and subscribe to MindBlow! Merry Christmas!",
      fim: "Who won at your house? 👇",
    },
  },

  // RODADA 1 — Você prefere? (5 s para escolher). { a, b: [emoji, texto], c: curiosidade dita depois }
  prefere: { conta: 5, itens: [
    { a: ["🎁", "Abrir os presentes à meia-noite", "Open gifts at midnight"], b: ["🌅", "Abrir os presentes de manhã", "Open gifts in the morning"],
      pt: "No Brasil, é muito comum abrir os presentes à meia-noite, logo depois da ceia.", en: "In Brazil, many families open their gifts at midnight, right after Christmas Eve dinner." },
    { a: ["❄️", "Natal com neve", "A snowy Christmas"], b: ["🏖️", "Natal na praia", "A Christmas at the beach"],
      pt: "Na Austrália, o Natal é no verão, e muita gente comemora com churrasco na praia.", en: "In Australia, Christmas is in summer, and lots of people celebrate with a barbecue at the beach." },
    { a: ["🎅", "Ser o Papai Noel por um dia", "Be Santa for a day"], b: ["🧝", "Ser um duende por um dia", "Be an elf for a day"],
      pt: "Desde 1989, a campanha Papai Noel dos Correios ajuda a responder cartas de crianças de todo o Brasil.", en: "Every year, the US Postal Service runs Operation Santa to answer letters from kids." },
    { a: ["🍪", "Só comer biscoito de gengibre", "Only eat gingerbread cookies"], b: ["🍫", "Só comer chocolate", "Only eat chocolate"],
      pt: "Diz a história que a rainha Elizabeth Primeira, da Inglaterra, mandava fazer biscoitos de gengibre no formato dos seus convidados.", en: "Legend says Queen Elizabeth the First had gingerbread cookies made in the shape of her guests." },
    { a: ["🦌", "Andar no trenó do Papai Noel", "Ride Santa's sleigh"], b: ["🚂", "Andar no Expresso Polar", "Ride the Polar Express"],
      pt: "As renas que puxam o trenó provavelmente são fêmeas: os machos perdem os chifres antes do Natal.", en: "Santa's reindeer are probably female: males lose their antlers before Christmas." },
    { a: ["🎄", "Montar a árvore", "Decorate the tree"], b: ["💡", "Pendurar as luzinhas", "Hang the lights"],
      pt: "As luzinhas elétricas de Natal foram inventadas em 1882, por um amigo de Thomas Edison.", en: "Electric Christmas lights were invented in 1882 by a friend of Thomas Edison." },
    { a: ["🧦", "Ganhar meias", "Get socks"], b: ["📚", "Ganhar um livro", "Get a book"],
      pt: "Na Islândia, é tradição dar livros na véspera de Natal e passar a noite lendo.", en: "In Iceland, it's a tradition to give books on Christmas Eve and spend the night reading." },
    { a: ["☃️", "Fazer um boneco de neve", "Build a snowman"], b: ["🛷", "Descer de trenó", "Go sledding"],
      pt: "Todo floco de neve tem seis pontas, por causa do jeito que a água congela.", en: "Every snowflake has six points, because of the way water freezes." },
    { a: ["🎶", "Cantar no karaokê de Natal", "Sing Christmas karaoke"], b: ["💃", "Dançar música de Natal", "Dance to Christmas songs"],
      pt: "Jingle Bells foi a primeira música tocada no espaço, por astronautas, em 1965.", en: "Jingle Bells was the first song ever played in space, by astronauts, in 1965." },
    { a: ["🤶", "Escrever uma carta pro Papai Noel", "Write a letter to Santa"], b: ["📞", "Fazer uma chamada de vídeo com ele", "Video call Santa"],
      pt: "O Papai Noel foi inspirado em São Nicolau, um bispo que viveu onde hoje é a Turquia.", en: "Santa Claus was inspired by Saint Nicholas, a bishop who lived in what is now Turkey." },
  ] },

  // RODADA 2 — Adivinhe pelos emojis (7 s). { e: emojis, pt/en: [resposta na tela, curiosidade] }
  emojis: { conta: 7, itens: [
    { e: "🏠👦✈️😱", pt: ["Esqueceram de Mim", "O filme é de 1990 e virou programa obrigatório de Natal na TV."], en: ["Home Alone", "The movie came out in 1990 and became a Christmas TV classic."] },
    { e: "💚😠🎄🎁", pt: ["O Grinch", "O Grinch foi criado pelo Dr. Seuss num livro de 1957."], en: ["The Grinch", "The Grinch was created by Dr. Seuss in a 1957 book."] },
    { e: "🔔🔔🔔🛷", pt: ["Bate o Sino", "Bate o Sino é a versão brasileira de Jingle Bells, uma música americana de 1857."], en: ["Jingle Bells", "Jingle Bells was published in 1857, under the name One Horse Open Sleigh."] },
    { e: "🦌🔴👃", pt: ["Rudolph, a rena do nariz vermelho", "Rudolph foi criado em 1939 para um livrinho de uma loja de departamentos americana."], en: ["Rudolph the Red-Nosed Reindeer", "Rudolph was created in 1939 for a booklet from a US department store."] },
    { e: "🚂❄️🎅🎫", pt: ["O Expresso Polar", "O filme de 2004 foi feito com captura de movimento, e Tom Hanks fez vários personagens."], en: ["The Polar Express", "The 2004 movie used motion capture, and Tom Hanks played several characters."] },
    { e: "🧝‍♂️🗽🎄", pt: ["Um Duende em Nova York", "No filme, Buddy é um humano que foi criado pelos duendes no Polo Norte."], en: ["Elf", "In the movie, Buddy is a human raised by elves at the North Pole."] },
    { e: "🌙🤫⭐👶", pt: ["Noite Feliz", "Noite Feliz foi composta em 1818, numa pequena cidade da Áustria."], en: ["Silent Night", "Silent Night was written in 1818, in a small town in Austria."] },
    { e: "❄️👸⛄👭", pt: ["Frozen", "O boneco de neve Olaf foi feito pela Elsa com os poderes de gelo."], en: ["Frozen", "Olaf the snowman was brought to life by Elsa's ice powers."] },
    { e: "✉️🪓🎁🏔️", pt: ["Klaus", "Klaus, da Netflix, conta uma origem diferente para o Papai Noel e foi indicado ao Oscar."], en: ["Klaus", "Netflix's Klaus tells a new origin story for Santa and was nominated for an Oscar."] },
    { e: "🎃💀🎄", pt: ["O Estranho Mundo de Jack", "O filme foi feito em stop motion, quadro a quadro, com bonecos de verdade."], en: ["The Nightmare Before Christmas", "The movie was made in stop motion, frame by frame, with real puppets."] },
  ] },

  // RODADA 3 — Fato ou fake de Natal (6 s). { v: true=fato, e, pt/en: [afirmação, explicação] }
  fato: { conta: 6, itens: [
    { v: false, e: "🥤", pt: ["A roupa vermelha do Papai Noel foi inventada pela Coca-Cola.", "Ele já aparecia de vermelho antes. Os anúncios da marca, nos anos trinta, só deixaram essa imagem famosa no mundo todo."], en: ["Santa's red suit was invented by Coca-Cola.", "He was already shown in red before. The brand's ads in the 1930s just made that look famous worldwide."] },
    { v: true, e: "🚀", pt: ["Jingle Bells foi a primeira música tocada no espaço.", "Em 1965, astronautas da missão Gemini 6 tocaram a música com uma gaita e sininhos."], en: ["Jingle Bells was the first song played in space.", "In 1965, the Gemini 6 astronauts played it on a harmonica and little bells."] },
    { v: true, e: "🦌", pt: ["As renas fêmeas ficam com os chifres no inverno.", "Os machos perdem os chifres no fim do outono. Então as renas do Papai Noel devem ser fêmeas!"], en: ["Female reindeer keep their antlers in winter.", "Males lose theirs in late autumn. So Santa's reindeer are probably female!"] },
    { v: false, e: "📅", pt: ["O mundo inteiro comemora o Natal no dia vinte e cinco de dezembro.", "Em países como a Rússia, as igrejas ortodoxas comemoram no dia sete de janeiro."], en: ["The whole world celebrates Christmas on December twenty-fifth.", "In countries like Russia, Orthodox churches celebrate on January seventh."] },
    { v: true, e: "🍗", pt: ["No Japão, é tradição comer frango frito de lanchonete no Natal.", "Tudo começou com uma propaganda de 1974, e hoje muita gente encomenda o balde com semanas de antecedência."], en: ["In Japan, eating fast-food fried chicken is a Christmas tradition.", "It started with an ad campaign in 1974, and now people order their bucket weeks in advance."] },
    { v: true, e: "⛪", pt: ["O Papai Noel foi inspirado num bispo de verdade.", "São Nicolau viveu na cidade de Mira, onde hoje é a Turquia, e ficou famoso por dar presentes escondido."], en: ["Santa was inspired by a real bishop.", "Saint Nicholas lived in Myra, in today's Turkey, and was known for giving gifts in secret."] },
    { v: false, e: "🦃", pt: ["O peru é a comida de Natal em todos os países.", "Cada lugar tem a sua: bacalhau em Portugal, frango no Japão e carneiro em vários países."], en: ["Turkey is the Christmas dinner in every country.", "Every place has its own: salt cod in Portugal, chicken in Japan and lamb in many countries."] },
    { v: true, e: "🕊️", pt: ["Na Primeira Guerra, soldados inimigos pararam de lutar no Natal.", "Em 1914, soldados ingleses e alemães cantaram juntos e trocaram presentes. Ficou conhecida como a Trégua de Natal."], en: ["In World War One, enemy soldiers stopped fighting on Christmas.", "In 1914, British and German soldiers sang together and swapped gifts. It's known as the Christmas Truce."] },
    { v: false, e: "✉️", pt: ["Os Correios jogam fora as cartas pro Papai Noel.", "Desde 1989, a campanha Papai Noel dos Correios recebe as cartas e muitas viram presentes de verdade."], en: ["The post office throws away letters to Santa.", "The US Postal Service runs Operation Santa, and many letters get answered with real gifts."] },
    { v: true, e: "🌟", pt: ["A estrela no topo da árvore lembra a Estrela de Belém.", "Na história do Natal, foi a estrela que guiou os Reis Magos até o menino Jesus."], en: ["The star on top of the tree stands for the Star of Bethlehem.", "In the Christmas story, it's the star that guided the Wise Men to baby Jesus."] },
  ] },

  // RODADA 4 — Não diga o mesmo que eu (4 s). { e, r, pt/en: [pedido, resposta da bolinha (a mais óbvia), curiosidade] }
  naodiga: { conta: 4, itens: [
    { e: "🍽️", r: "🍞", pt: ["Diga uma comida da ceia de Natal!", "Panetone!", "O panetone nasceu em Milão, na Itália."], en: ["Name a Christmas treat!", "Cookies!", "Leaving cookies and milk for Santa became popular in the US in the 1930s."] },
    { e: "🦌", r: "🔴", pt: ["Diga o nome de uma rena do Papai Noel!", "Rudolph!", "Antes do Rudolph, o trenó tinha oito renas, como Corredor e Dançarino."], en: ["Name one of Santa's reindeer!", "Rudolph!", "Before Rudolph, the sleigh had eight reindeer, like Dasher and Dancer."] },
    { e: "🎄", r: "🔴", pt: ["Diga um enfeite de árvore!", "Bolinha!", "As bolas de vidro para árvore começaram a ser feitas na Alemanha, no século dezenove."], en: ["Name a tree decoration!", "Ornament ball!", "Glass tree ornaments were first made in Germany, in the eighteen hundreds."] },
    { e: "🎶", r: "🔔", pt: ["Diga uma música de Natal!", "Bate o Sino!", "Noite Feliz já foi traduzida para mais de trezentas línguas."], en: ["Name a Christmas song!", "Jingle Bells!", "Silent Night has been translated into more than three hundred languages."] },
    { e: "⚪", r: "❄️", pt: ["Diga uma coisa branca do Natal!", "Neve!", "A pele do urso-polar é preta, e os pelos dele são transparentes."], en: ["Name something white at Christmas!", "Snow!", "A polar bear's skin is black, and its fur is actually see-through."] },
    { e: "🍬", r: "🍞", pt: ["Diga um doce de Natal!", "Rabanada!", "A rabanada chegou ao Brasil com os portugueses, que também comem no Natal."], en: ["Name a Christmas candy!", "Candy cane!", "Candy canes used to be all white; the red stripes came later."] },
    { e: "⭐", r: "⭐", pt: ["Diga o que vai no topo da árvore!", "Estrela!", "A árvore do Rockefeller Center, em Nova York, tem uma estrela com milhares de cristais."], en: ["Name what goes on top of the tree!", "A star!", "The Rockefeller Center tree in New York has a star covered in thousands of crystals."] },
    { e: "🎅", r: "🧝", pt: ["Diga um ajudante do Papai Noel!", "Duende!", "Os duendes ajudantes do Papai Noel ficaram famosos em histórias e revistas americanas do século dezenove."], en: ["Name one of Santa's helpers!", "An elf!", "Christmas elves became famous thanks to American stories in the eighteen hundreds."] },
    { e: "🎁", r: "🧸", pt: ["Diga um presente que criança adora!", "Brinquedo!", "O ursinho de pelúcia ganhou o nome teddy por causa do presidente americano Theodore Roosevelt."], en: ["Name a gift kids love!", "Toys!", "The teddy bear was named after US president Theodore Roosevelt."] },
    { e: "🌺", r: "🔴", pt: ["Diga uma cor de Natal!", "Vermelho!", "A flor bico-de-papagaio, que fica vermelha no Natal, é originária do México."], en: ["Name a Christmas color!", "Red!", "The poinsettia, the red Christmas flower, is native to Mexico."] },
  ] },

  // Shorts: 2 de cada rodada (1 a 3 itens cada). [rodada, início, quantidade, gancho PT, gancho EN]
  shorts: [
    ["fato", 0, 3, "COCA-COLA INVENTOU O PAPAI NOEL?", "DID COCA-COLA INVENT SANTA?"],
    ["emojis", 0, 3, "ADIVINHE O FILME DE NATAL!", "GUESS THE CHRISTMAS MOVIE!"],
    ["prefere", 0, 3, "VOCÊ PREFERE? EDIÇÃO DE NATAL!", "WOULD YOU RATHER? CHRISTMAS EDITION!"],
    ["naodiga", 0, 4, "NÃO DIGA O MESMO QUE EU: NATAL!", "DON'T SAY WHAT I SAY: CHRISTMAS!"],
    ["fato", 3, 3, "SÓ 1 EM 10 ACERTA ESSES!", "ONLY 1 IN 10 GET THESE!"],
    ["emojis", 5, 3, "QUAL MÚSICA DE NATAL É ESSA?", "WHICH CHRISTMAS SONG IS THIS?"],
    ["prefere", 5, 3, "ESCOLHE UM! ESPECIAL DE NATAL", "PICK ONE! CHRISTMAS SPECIAL"],
    ["naodiga", 5, 4, "SE FALAR IGUAL, PERDEU! 🎄", "SAY THE SAME, YOU LOSE! 🎄"],
  ],

  metadados: {
    pt: {
      titulo: "🎄 DESAFIO DE NATAL EM FAMÍLIA! | Você Prefere, Emojis, Fato ou Fake e Não Diga o Mesmo | Jogue na TV",
      abre: "🎄 O Desafio de Natal do Choque Mental: quatro rodadas pra jogar com toda a família na sala! Você Prefere, Adivinhe pelos Emojis, Fato ou Fake e Não Diga o Mesmo que Eu, com uma curiosidade de Natal em cada resposta. Marque os pontos e conte quem ganhou nos comentários 👇",
      hashtags: "#natal #quizdenatal #jogoemfamilia #choquemental",
      tags: ["quiz de natal", "desafio de natal", "jogo de natal em família", "você prefere natal", "fato ou fake natal", "adivinhe pelos emojis", "não diga o mesmo que eu", "brincadeira de natal", "natal", "choque mental"],
    },
    en: {
      titulo: "🎄 CHRISTMAS FAMILY CHALLENGE! | Would You Rather, Emoji Quiz, Fact or Fake & Don't Say What I Say",
      abre: "🎄 The MindBlow Christmas Challenge: four rounds to play with the whole family in the living room! Would You Rather, Guess the Emojis, Fact or Fake and Don't Say What I Say, with a Christmas fun fact in every answer. Keep score and tell us who won 👇",
      hashtags: "#christmas #christmasquiz #wouldyourather #mindblow",
      tags: ["christmas quiz", "would you rather christmas edition", "christmas family game", "christmas trivia", "fact or fake christmas", "guess the emoji christmas", "don't say what i say", "christmas games", "christmas", "mindblow"],
    },
  },
};
