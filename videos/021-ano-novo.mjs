// 021 — DESAFIO DE ANO NOVO EM FAMÍLIA (formato "natal" com tema de Ano Novo; jogo para a sala, na TV, na virada).
// Estreia: qua 30/12/2026 18h (longo PT). Shorts nas vagas das 20h de 29/12 a 01/01.
// Apresentadora: a bola de energia normal (public/mascote/bolinha), sem gorro de Natal.
// Cenários desenhados no próprio Remotion ("ceu:..."): céu noturno com prédios, estrelas e fogos; confete caindo.
// 4 rodadas: Você Prefere (sem ponto), Adivinhe pelos Emojis (+1), Fato ou Fake (+1), Não Diga o Mesmo que Eu (−1).
// Pedido de inscrição cedo (placar depois da rodada 1, ~3 min) + no meio (depois da rodada 2) + no final (experimento cta-inscreva-se-cedo).
// Regras do canal: sem saúde e sem finanças; curiosidade narrada depois de cada resposta; fatos conferidos em fontes comuns
// (Britannica, NASA, timeanddate, museus e órgãos oficiais).
//
// EMBALAGEM (antes do roteiro)
//   Títulos candidatos (PT):
//     1) 🎆 DESAFIO DE ANO NOVO EM FAMÍLIA! | Você Prefere, Emojis, Fato ou Fake e Não Diga o Mesmo   ← escolhido (mesmo molde do 017)
//     2) Jogo de Réveillon pra Família: Quem Ganha na Sua Casa? 🎆
//     3) 40 Desafios de Ano Novo pra Jogar na Virada (Você Prefere, Emojis e Fato ou Fake)
//   Miniatura no molde de letras (A/B/C no "Testar e comparar"): A = "2 0 2 _" (ano), B = "F _ G _ S", C = "V I R _ D _".
export default {
  id: "021", formato: "natal", fps: 24, musica: "cued-for-liftoff.mp3",
  vozes: { pt: "pt-BR-ThalitaMultilingualNeural", en: "en-US-AnaNeural" },
  cenarios: {
    abertura: "ceu:#070b2e,#22195e,#3a2a80", prefere: "ceu:#06152e,#123d6e,#1d5a96", emojis: "ceu:#1a0730,#4a1663,#6b1f7a",
    fato: "ceu:#04201f,#0e4a48,#14625f", naodiga: "ceu:#24071a,#5e1434,#8a1f3d", final: "ceu:#070b2e,#22195e,#3a2a80",
  },
  tema: {
    particulas: "confete", mascote: "bolinha", poses: { acenando: "rindo", pensando: "pensando", comemorando: "comemorando", surpresa: "surpresa" },
    v: "#1D4ED8", g: "#7C3AED", faixa: "rgba(12,18,64,.86)", deco: ["🎆", "✨"], fim: ["🎆", "🥳", "🎉"], abre: "🎆", brilho: "rgba(255,214,102,.5)",
  },
  inscricao: ["prefere", "emojis"],
  rotuloShort: { emoji: "🎆", pt: ["anonovo", "Desafio de Ano Novo completo"], en: ["newyear", "Full New Year Challenge"] },
  textos: {
    pt: {
      intro: "Oi, família! Chegou o Desafio de Ano Novo do Choque Mental! São quatro rodadas pra jogar todo mundo junto antes da virada. Separa papel e caneta pra marcar os pontos. Valendo!",
      titulo: ["DESAFIO DE ANO NOVO", "EM FAMÍLIA"], comoJogar: "Jogue com todo mundo da sala e marque os pontos!",
      rodadas: {
        prefere: { nome: "VOCÊ PREFERE?", fala: "Rodada um: você prefere? Aqui não tem certo nem errado. Cada um escolhe em voz alta. Quem ficar sozinho na escolha tem que explicar por quê!", regra: "Cada um escolhe em voz alta!" },
        emojis: { nome: "ADIVINHE PELOS EMOJIS", fala: "Rodada dois: adivinhe a tradição de Ano Novo pelos emojis. Acertou, ganha um ponto!", regra: "Acertou? +1 ponto" },
        fato: { nome: "FATO OU FAKE?", fala: "Rodada três: fato ou fake de Ano Novo. Cada acerto vale um ponto!", regra: "Acertou? +1 ponto" },
        naodiga: { nome: "NÃO DIGA O MESMO QUE EU", fala: "Última rodada: não diga o mesmo que eu! Eu peço uma coisa de Ano Novo e você fala outra. Se falar igual a mim, perde um ponto!", regra: "Falou igual? −1 ponto" },
      },
      ou: "ou", fato: "É FATO!", fake: "É FAKE!", rotulo: ["FATO", "FAKE"], eudisse: "Eu disse:",
      placarTela: "Como está o placar?", placarSub: "Gostando? Inscreva-se! 🔔",
      placar: {
        prefere: "Fim da primeira rodada! Agora começa a valer ponto. E se a família está gostando, se inscreve no Choque Mental, que toda semana tem desafio novo!",
        emojis: "Fim da segunda rodada! Confiram o placar: quem está ganhando? Se ainda não se inscreveu, aproveita e se inscreve pra jogar o próximo!",
        fato: "Fim da terceira rodada! Confiram o placar de novo. Agora vem a rodada decisiva!",
      },
      falaFato: "É fato!", falaFake: "É fake!", falaEmoji: "É", eudisseFala: "Eu disse:",
      prefereFala: "Você prefere", ouFala: "ou",
      perguntasEmoji: ["Que tradição de Ano Novo é essa?", "E essa aqui?", "Valendo um ponto!", "Quem sabe essa?", "Essa é famosa!", "Pensa rápido!", "E agora?", "Essa é mais difícil!", "Quase acabando!", "Última da rodada!"],
      ctaShort: { prefere: "Qual você escolheu? Comenta aí e se inscreve!", emojis: "Qual você errou? Comenta aí e se inscreve!", fato: "Qual você errou? Comenta aí e se inscreve!", naodiga: "Quantas você falou igual? Comenta aí e se inscreve!" },
      ctaTela: { prefere: "Qual você escolheu? 👇", emojis: "Qual você errou? 👇", fato: "Qual você errou? 👇", naodiga: "Quantas falou igual? 👇" },
      fale: "Fale em voz alta!", escolha: "Escolha em voz alta!", rodadaN: "RODADA",
      outro: "E quem ganhou o Desafio de Ano Novo da sua família? Comenta o placar aqui embaixo e se inscreve no Choque Mental! Feliz Ano Novo!",
      fim: "Quem ganhou na sua casa? 👇",
    },
    en: {
      intro: "Hi, family! It's the MindBlow New Year Challenge! Four rounds to play together before midnight. Grab a pen and paper to keep score. Let's go!",
      titulo: ["NEW YEAR", "FAMILY CHALLENGE"], comoJogar: "Play with everyone in the room and keep score!",
      rodadas: {
        prefere: { nome: "WOULD YOU RATHER?", fala: "Round one: would you rather? There's no right or wrong. Everyone picks out loud. If you're the only one who picks it, you have to explain why!", regra: "Everyone picks out loud!" },
        emojis: { nome: "GUESS THE EMOJIS", fala: "Round two: guess the New Year tradition from the emojis. Get it right, get a point!", regra: "Got it? +1 point" },
        fato: { nome: "FACT OR FAKE?", fala: "Round three: New Year fact or fake. Every right answer is one point!", regra: "Got it? +1 point" },
        naodiga: { nome: "DON'T SAY WHAT I SAY", fala: "Final round: don't say what I say! I ask for something New Year's and you say something else. Say the same as me and you lose a point!", regra: "Said the same? −1 point" },
      },
      ou: "or", fato: "It's a FACT!", fake: "It's FAKE!", rotulo: ["FACT", "FAKE"], eudisse: "I said:",
      placarTela: "What's the score?", placarSub: "Enjoying it? Subscribe! 🔔",
      placar: {
        prefere: "End of round one! Now the points start counting. And if your family is having fun, subscribe to MindBlow for a new challenge every week!",
        emojis: "End of round two! Check the score: who's winning? If you haven't subscribed yet, do it now to play the next one!",
        fato: "End of round three! Check the score again. Here comes the final round!",
      },
      falaFato: "It's a fact!", falaFake: "It's fake!", falaEmoji: "It's", eudisseFala: "I said:",
      prefereFala: "Would you rather", ouFala: "or",
      perguntasEmoji: ["Which New Year tradition is this?", "How about this one?", "One point on the line!", "Who knows this one?", "This one's famous!", "Think fast!", "And now?", "This one's harder!", "Almost done!", "Last one of the round!"],
      ctaShort: { prefere: "Which one did you pick? Comment below and subscribe!", emojis: "Which one did you miss? Comment below and subscribe!", fato: "Which one did you miss? Comment below and subscribe!", naodiga: "How many did you match? Comment below and subscribe!" },
      ctaTela: { prefere: "Which did you pick? 👇", emojis: "Which did you miss? 👇", fato: "Which did you miss? 👇", naodiga: "How many matched? 👇" },
      fale: "Say it out loud!", escolha: "Pick out loud!", rodadaN: "ROUND",
      outro: "So who won your family's New Year Challenge? Drop the score below and subscribe to MindBlow! Happy New Year!",
      fim: "Who won at your house? 👇",
    },
  },

  // RODADA 1 — Você prefere? (5 s)
  prefere: { conta: 5, itens: [
    { a: ["🏖️", "Ver os fogos na praia", "Watch fireworks at the beach"], b: ["🏠", "Ver os fogos da janela de casa", "Watch fireworks from your window"],
      pt: "O Réveillon de Copacabana, no Rio de Janeiro, costuma reunir milhões de pessoas na areia.", en: "New Year's Eve at Copacabana Beach, in Rio de Janeiro, usually draws millions of people." },
    { a: ["🌙", "Ficar acordado até de manhã", "Stay up until morning"], b: ["😴", "Dormir logo depois da meia-noite", "Go to bed right after midnight"],
      pt: "Na Escócia, a festa de Ano Novo se chama Hogmanay e pode durar vários dias.", en: "In Scotland, the New Year party is called Hogmanay, and it can last for days." },
    { a: ["⚪", "Virar o ano de roupa branca", "Wear white at midnight"], b: ["🌈", "Virar o ano de roupa colorida", "Wear bright colors at midnight"],
      pt: "Na Itália, a tradição é usar uma peça de roupa vermelha na virada, para dar sorte.", en: "In Italy, people wear something red on New Year's Eve for good luck." },
    { a: ["📝", "Fazer uma lista de metas", "Write a list of goals"], b: ["🎲", "Deixar o ano te surpreender", "Let the year surprise you"],
      pt: "Benjamin Franklin fazia uma tabela com treze virtudes e marcava todo dia quais tinha cumprido.", en: "Benjamin Franklin kept a chart of thirteen virtues and checked every day which ones he'd kept." },
    { a: ["⏪", "Voltar no tempo pro começo deste ano", "Go back to the start of this year"], b: ["⏩", "Pular direto pro fim do ano que vem", "Skip to the end of next year"],
      pt: "Por causa dos fusos horários, a virada do ano leva cerca de vinte e seis horas pra passar pelo planeta inteiro.", en: "Because of time zones, it takes about twenty-six hours for the new year to reach the whole planet." },
    { a: ["🥇", "Ser o primeiro lugar do mundo a virar o ano", "Be the first place on Earth to ring in the year"], b: ["🏁", "Ser o último lugar do mundo a virar o ano", "Be the last place on Earth to ring in the year"],
      pt: "Os últimos lugares a virar o ano são ilhas desabitadas no Pacífico, como a Ilha Baker.", en: "The last places to ring in the new year are uninhabited Pacific islands, like Baker Island." },
    { a: ["🤗", "Ganhar um abraço da família toda", "Get a hug from the whole family"], b: ["🎂", "Ganhar um bolo só pra você", "Get a whole cake just for you"],
      pt: "Na Grécia, se faz um bolo de Ano Novo com uma moeda escondida dentro. Quem acha a moeda tem sorte o ano todo.", en: "In Greece, a New Year cake is baked with a coin hidden inside. Whoever finds it has good luck all year." },
    { a: ["⛰️", "Ver o primeiro nascer do sol na montanha", "See the first sunrise on a mountain"], b: ["🌊", "Ver o primeiro nascer do sol no mar", "See the first sunrise at the sea"],
      pt: "No Japão, muita gente acorda bem cedo no dia primeiro só pra ver o primeiro nascer do sol do ano.", en: "In Japan, many people wake up early on January first just to see the first sunrise of the year." },
    { a: ["❄️", "Ano Novo com neve", "A snowy New Year"], b: ["☀️", "Ano Novo com calor", "A hot New Year"],
      pt: "Quando é verão no Brasil, é inverno nos Estados Unidos e na Europa, por causa da inclinação da Terra.", en: "When it's winter in the US and Europe, it's summer in Brazil and Australia, because of the tilt of the Earth." },
    { a: ["🔮", "Saber tudo o que vai acontecer no ano novo", "Know everything that will happen next year"], b: ["🧠", "Lembrar de tudo o que aconteceu neste ano", "Remember everything that happened this year"],
      pt: "O calendário que a gente usa, o gregoriano, foi criado em 1582, por ordem do papa Gregório Treze.", en: "The calendar we use, the Gregorian calendar, was introduced in 1582 by Pope Gregory the Thirteenth." },
  ] },

  // RODADA 2 — Adivinhe pelos emojis (7 s). { e: emojis, pt/en: [resposta na tela, curiosidade] }
  emojis: { conta: 7, itens: [
    { e: "🍇🕛🔔", pt: ["Comer doze uvas", "Na Espanha, se come uma uva a cada badalada da meia-noite."], en: ["Eating twelve grapes", "In Spain, people eat one grape for each chime of the clock at midnight."] },
    { e: "🌊🌊7️⃣", pt: ["Pular sete ondas", "A tradição é pular uma onda de cada vez e fazer um pedido em cada uma."], en: ["Jumping seven waves", "In Brazil, people jump seven waves at midnight and make a wish on each one."] },
    { e: "👕⚪🏖️", pt: ["Roupa branca no Réveillon", "No Brasil, muita gente veste branco na virada como um pedido de paz."], en: ["Wearing white on New Year's Eve", "In Brazil, lots of people wear white at midnight as a wish for peace."] },
    { e: "🗽🔮⬇️🕛", pt: ["A bola da Times Square", "A bola de hoje é coberta de cristais e tem dezenas de milhares de luzes de LED."], en: ["The Times Square ball drop", "Today's ball is covered in crystals and lit by tens of thousands of LEDs."] },
    { e: "🦶👉✨", pt: ["Entrar com o pé direito", "A ideia vem de crenças antigas. Em latim, a palavra sinistro queria dizer esquerdo!"], en: ["Starting on the right foot", "It comes from old beliefs about the left side. In Latin, sinister meant left!"] },
    { e: "🎆🌉🦘", pt: ["Os fogos de Sydney", "A Austrália é um dos primeiros grandes países a virar o ano, e os fogos saem da famosa ponte da cidade."], en: ["The Sydney fireworks", "Australia is one of the first big countries to ring in the year, with fireworks on the Harbour Bridge."] },
    { e: "📝🎯🗓️", pt: ["Metas de Ano Novo", "Há uns quatro mil anos, os babilônios já faziam promessas no começo do ano."], en: ["New Year's resolutions", "About four thousand years ago, the Babylonians were already making promises at the start of the year."] },
    { e: "🐶🎆🙉", pt: ["Cachorro com medo dos fogos", "A audição do cachorro é muito mais sensível que a nossa, por isso o barulho assusta tanto."], en: ["A dog scared of fireworks", "Dogs hear much better than we do, so the bangs sound even louder to them."] },
    { e: "🐉🧧🏮", pt: ["Ano Novo Chinês", "Ele muda de data todo ano porque segue a Lua, e cai entre o fim de janeiro e fevereiro."], en: ["Chinese New Year", "It moves every year because it follows the Moon, landing between late January and February."] },
    { e: "🥶🏃🌊", pt: ["Mergulho no mar gelado", "Na Holanda, milhares de pessoas mergulham no mar gelado no dia primeiro de janeiro."], en: ["The polar bear plunge", "In the Netherlands, thousands of people dive into the icy sea on January first."] },
  ] },

  // RODADA 3 — Fato ou fake de Ano Novo (6 s). { v: true=fato, e, pt/en: [afirmação, explicação] }
  fato: { conta: 6, itens: [
    { v: false, e: "📅", pt: ["O Ano Novo sempre foi comemorado em primeiro de janeiro.", "Na Roma antiga, o ano começava em março. Janeiro só virou o começo do ano depois, com o calendário de Júlio César."], en: ["New Year's Day has always been on January first.", "In ancient Rome, the year started in March. January only became the start later, with Julius Caesar's calendar."] },
    { v: true, e: "🏝️", pt: ["Tem um país que vira o ano um dia inteiro antes do Havaí.", "É Kiribati, no meio do Pacífico. Em 1995, o país mudou a linha da data pra ficar todo no mesmo dia."], en: ["There's a country that rings in the year a whole day before Hawaii.", "It's Kiribati, in the middle of the Pacific. In 1995, it moved the date line so the whole country is on the same day."] },
    { v: true, e: "🗽", pt: ["A bola da Times Square desce desde 1907.", "A primeira bola era de ferro e madeira, com cem lâmpadas."], en: ["The Times Square ball has dropped since 1907.", "The first ball was made of iron and wood, with one hundred light bulbs."] },
    { v: false, e: "🎆", pt: ["Os fogos de artifício foram inventados nos Estados Unidos.", "Eles foram inventados na China, há mais de mil anos."], en: ["Fireworks were invented in the United States.", "They were invented in China, more than a thousand years ago."] },
    { v: true, e: "🔔", pt: ["No Japão, os templos tocam o sino cento e oito vezes na virada.", "Cada badalada representa um dos cento e oito desejos que, pro budismo, atrapalham as pessoas."], en: ["In Japan, temples ring their bells one hundred and eight times on New Year's Eve.", "Each ring stands for one of the hundred and eight worldly desires in Buddhism."] },
    { v: false, e: "🌍", pt: ["O mundo inteiro comemora o Ano Novo no mesmo dia.", "O Ano Novo Chinês, o Judaico e o Islâmico caem em datas diferentes."], en: ["The whole world celebrates New Year on the same day.", "Chinese, Jewish and Islamic New Year all fall on different dates."] },
    { v: false, e: "🗓️", pt: ["O ano de 2028 vai ter trezentos e sessenta e cinco dias.", "2028 é bissexto: fevereiro ganha o dia vinte e nove, e o ano tem trezentos e sessenta e seis dias."], en: ["The year 2028 will have three hundred sixty-five days.", "2028 is a leap year: February gets a twenty-ninth day, so the year has three hundred sixty-six days."] },
    { v: false, e: "🌊", pt: ["Pular sete ondas é uma tradição do mundo inteiro.", "É uma tradição bem brasileira, ligada às festas de Iemanjá na praia."], en: ["Jumping seven waves is a tradition all over the world.", "It's a very Brazilian tradition, linked to beach celebrations for the sea goddess Yemanjá."] },
    { v: true, e: "⛵", pt: ["Em Copacabana, os fogos saem de balsas no mar.", "As balsas ficam espalhadas ao longo da praia, assim todo mundo vê os fogos de perto."], en: ["At Copacabana, the fireworks are launched from boats at sea.", "The barges are spread along the beach, so everyone gets a close view."] },
    { v: true, e: "🪑", pt: ["Na Dinamarca, as pessoas pulam de cima de uma cadeira à meia-noite.", "É pra pular pra dentro do ano novo com sorte. E eles ainda quebram pratos na porta dos amigos!"], en: ["In Denmark, people jump off chairs at midnight.", "They leap into the new year for good luck. They also smash plates on their friends' doors!"] },
  ] },

  // RODADA 4 — Não diga o mesmo que eu (4 s). { e, r, pt/en: [pedido, resposta da bolinha (a mais óbvia), curiosidade] }
  naodiga: { conta: 4, itens: [
    { e: "👕", r: "⚪", pt: ["Diga uma cor de roupa pra virada!", "Branco!", "A roupa branca no Réveillon ficou popular no Brasil com as festas na praia."], en: ["Name a color to wear on New Year's Eve!", "Gold!", "Gold and silver outfits are a classic for New Year's Eve parties."] },
    { e: "🍽️", r: "🍇", pt: ["Diga uma fruta da ceia de Ano Novo!", "Uva!", "A tradição das doze uvas teria ficado famosa na Espanha em 1909, quando a colheita de uva foi enorme."], en: ["Name a fruit for New Year's Eve!", "Grapes!", "The twelve grapes tradition reportedly became popular in Spain in 1909, after a huge grape harvest."] },
    { e: "🌃", r: "🎆", pt: ["Diga uma coisa que brilha no céu na virada!", "Fogos!", "As cores dos fogos vêm de metais: o estrôncio deixa vermelho e o cobre deixa azul."], en: ["Name something that lights up the sky at midnight!", "Fireworks!", "Firework colors come from metals: strontium makes red and copper makes blue."] },
    { e: "🌍", r: "🏙️", pt: ["Diga uma cidade famosa pelo Réveillon!", "Rio de Janeiro!", "Sydney, na Austrália, é uma das primeiras grandes cidades do mundo a ver os fogos."], en: ["Name a city famous for New Year's Eve!", "New York!", "Sydney, in Australia, is one of the first big cities in the world to see the fireworks."] },
    { e: "⏳", r: "🔟", pt: ["Diga um número da contagem regressiva!", "Dez!", "A contagem regressiva ficou famosa por causa de um filme alemão de 1929, que contava até o lançamento de um foguete."], en: ["Name a number from the countdown!", "Ten!", "The countdown became famous thanks to a 1929 German movie that counted down to a rocket launch."] },
    { e: "🎉", r: "🍕", pt: ["Diga uma comida de festa!", "Pizza!", "Diz a história que a pizza margherita ganhou esse nome em homenagem a uma rainha da Itália, em 1889."], en: ["Name a party food!", "Pizza!", "The story goes that the margherita pizza was named after a queen of Italy, in 1889."] },
    { e: "🚪", r: "🤗", pt: ["Diga uma coisa que todo mundo faz à meia-noite!", "Abraçar!", "Na Escócia, a primeira pessoa que entra em casa no ano novo deve levar um presente, como pão ou sal."], en: ["Name something everyone does at midnight!", "Hug!", "In Scotland, the first visitor of the new year should bring a gift, like bread or salt."] },
    { e: "🎯", r: "✈️", pt: ["Diga uma meta pro ano novo!", "Viajar!", "O avião Concorde ia de Londres a Nova York em cerca de três horas e meia."], en: ["Name a goal for the new year!", "Travel!", "The Concorde jet flew from London to New York in about three and a half hours."] },
    { e: "🗓️", r: "📅", pt: ["Diga um mês do ano!", "Janeiro!", "Janeiro vem de Jano, o deus romano das portas e dos começos, que tinha duas caras."], en: ["Name a month of the year!", "January!", "January comes from Janus, the Roman god of doors and beginnings, who had two faces."] },
    { e: "🐾", r: "🐉", pt: ["Diga um animal do horóscopo chinês!", "Dragão!", "São doze animais, e o rato é o primeiro da lista."], en: ["Name an animal of the Chinese zodiac!", "Dragon!", "There are twelve animals, and the rat comes first."] },
  ] },

  // Shorts: 2 de cada rodada. [rodada, início, quantidade, gancho PT, gancho EN]
  shorts: [
    ["fato", 0, 3, "O ANO NOVO SEMPRE FOI EM JANEIRO?", "WAS NEW YEAR ALWAYS IN JANUARY?"],
    ["emojis", 0, 3, "ADIVINHE A TRADIÇÃO DE ANO NOVO!", "GUESS THE NEW YEAR TRADITION!"],
    ["prefere", 0, 3, "VOCÊ PREFERE? EDIÇÃO DE ANO NOVO!", "WOULD YOU RATHER? NEW YEAR EDITION!"],
    ["naodiga", 0, 4, "NÃO DIGA O MESMO QUE EU: ANO NOVO!", "DON'T SAY WHAT I SAY: NEW YEAR!"],
    ["fato", 3, 3, "SÓ 1 EM 10 ACERTA ESSES!", "ONLY 1 IN 10 GET THESE!"],
    ["emojis", 5, 3, "QUE TRADIÇÃO É ESSA?", "WHICH TRADITION IS THIS?"],
    ["prefere", 5, 3, "ESCOLHE UM! ESPECIAL DE ANO NOVO", "PICK ONE! NEW YEAR SPECIAL"],
    ["naodiga", 5, 4, "SE FALAR IGUAL, PERDEU! 🎆", "SAY THE SAME, YOU LOSE! 🎆"],
  ],

  // Miniaturas no molde de letras (A = principal; B e C para o "Testar e comparar")
  thumbs: {
    pt: [
      { faixa: ["DESAFIO DE", "ANO NOVO"], letras: "202_", emoji: "🎆", dica: "QUEM GANHA\nNA SUA CASA?", selo: "40 DESAFIOS", cor: ["#0a0f3a", "#3b2a8a"] },
      { faixa: ["DESAFIO DE", "ANO NOVO"], letras: "F_G_S", emoji: "🎆", dica: "JOGUE EM\nFAMÍLIA!", selo: "40 DESAFIOS", cor: ["#1a0730", "#6b1f7a"] },
      { faixa: ["DESAFIO DE", "ANO NOVO"], letras: "V_R_D_", emoji: "🥳", dica: "QUEM GANHA\nNA SUA CASA?", selo: "40 DESAFIOS", cor: ["#06152e", "#1d5a96"] },
    ],
    en: [
      { faixa: ["NEW YEAR", "CHALLENGE"], letras: "202_", emoji: "🎆", dica: "WHO WINS\nAT YOUR HOUSE?", selo: "40 CHALLENGES", cor: ["#0a0f3a", "#3b2a8a"] },
    ],
  },

  metadados: {
    pt: {
      titulo: "🎆 DESAFIO DE ANO NOVO EM FAMÍLIA! | Você Prefere, Emojis, Fato ou Fake e Não Diga o Mesmo | Jogue na TV",
      abre: "🎆 O Desafio de Ano Novo do Choque Mental: quatro rodadas pra jogar com toda a família antes da virada! Você Prefere, Adivinhe pelos Emojis, Fato ou Fake e Não Diga o Mesmo que Eu, com uma curiosidade de Ano Novo em cada resposta. Marque os pontos e conte quem ganhou nos comentários 👇",
      hashtags: "#anonovo #reveillon #jogoemfamilia #choquemental",
      tags: ["desafio de ano novo", "jogo de ano novo em família", "brincadeira de réveillon", "quiz de ano novo", "você prefere ano novo", "fato ou fake", "adivinhe pelos emojis", "não diga o mesmo que eu", "réveillon", "choque mental"],
    },
    en: {
      titulo: "🎆 NEW YEAR FAMILY CHALLENGE! | Would You Rather, Emoji Quiz, Fact or Fake & Don't Say What I Say",
      abre: "🎆 The MindBlow New Year Challenge: four rounds to play with the whole family before midnight! Would You Rather, Guess the Emojis, Fact or Fake and Don't Say What I Say, with a New Year fun fact in every answer. Keep score and tell us who won 👇",
      hashtags: "#newyear #newyearseve #wouldyourather #mindblow",
      tags: ["new year quiz", "new years eve games", "new year family game", "would you rather new year", "fact or fake", "guess the emoji", "don't say what i say", "new year trivia", "new year 2027", "mindblow"],
    },
  },
};
