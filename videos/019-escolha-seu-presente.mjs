// 019 — ESCOLHA SEU PRESENTE (formato "presente"; longo de Natal para a sala, na TV; estreia dom 20/12/2026, 18h).
// Em cada rodada aparecem 3 caixas de presente (vermelha 1, azul 2, amarela 3). A família escolhe em voz alta (contagem de 5 s),
// depois as caixas abrem uma a uma: presente ótimo, médio ou mico, cada um com PONTOS. A narradora comenta e conta uma curiosidade
// (3–5 s) sobre um dos itens. Objetivo: anotar os pontos e descobrir "quem tem mais sorte na sua casa?".
// 4 fases x 6 rodadas = 24 rodadas: 1) Presentes de Natal, 2) Comidas da ceia, 3) Viagens e experiências, 4) Rodada de ouro (pontos em dobro).
// Itens só como emojis Twemoji + texto. Apresentadora: bolinha de Natal (public/mascote/bolinha-natal). Cenários: public/natal.
// Cada item: [emoji, nome PT, nome EN, pontos base]; "cur": [índice da caixa (0–2), curiosidade PT, curiosidade EN].
// Todas as curiosidades são fatos amplamente documentados (ou marcados como "diz a lenda/tradição").
export default {
  id: "019", formato: "presente", fps: 24, musica: "natal-2.mp3", // "Christmas Village" – Aaron Kenny (crédito automático na descrição via CREDITOS.md)
  vozes: { pt: "pt-BR-ThalitaMultilingualNeural", en: "en-US-AnaNeural" },
  cenarios: { abertura: "natal/sala-lareira.jpg", f1: "natal/oficina-papai-noel.jpg", f2: "natal/cozinha-biscoitos.jpg", f3: "natal/vila-com-neve.jpg", f4: "natal/sala-lareira.jpg", final: "natal/sala-lareira.jpg" },
  contaShort: { pt: 7, en: 6 },
  conta: { pt: 5, en: 3 }, // segundos de contagem no longo
  ritmo: { pt: 1, en: 1.2 }, // a voz EN é mais lenta: acelera a reprodução para o longo caber em 16 min
  textos: {
    pt: {
      intro: "Três caixas, só uma tem o presentão! Quem tem mais sorte na sua casa?",
      como: "Oi, família! O jogo é simples: em cada rodada, cada um escolhe uma caixa em voz alta. Depois eu abro, e tem presentão, presente mais ou menos e até mico! Anota os pontos de cada rodada. No final, quem somar mais é o mais sortudo da casa. Bora escolher?",
      titulo: ["ESCOLHA SEU", "PRESENTE!"], comoJogar: "Quem tem mais sorte na sua casa?",
      passos: ["Escolha uma caixa", "Veja o presente", "Anote os pontos"],
      rodadaN: "RODADA", faseN: "FASE", escolha: "Cada um escolhe a sua!", dobro: "PONTOS EM DOBRO!", sabia: "Você sabia?",
      fases: ["PRESENTES DE NATAL", "COMIDAS DA CEIA", "VIAGENS E EXPERIÊNCIAS", "RODADA DE OURO"],
      fasesRodadas: ["Rodadas 1 a 6", "Rodadas 7 a 12", "Rodadas 13 a 18", "Rodadas 19 a 24"],
      fasesFala: [
        "Fase um: presentes de Natal! Vamos ver o que o Papai Noel trouxe pra você!",
        "Fase dois: comidas da ceia! Aqui o que importa é o que vai no seu prato.",
        "Fase três: viagens e experiências! Será que a sorte vai te levar longe?",
        "Fase quatro: a rodada de ouro! Todos os pontos valem em dobro, e tudo pode virar!",
      ],
      placarTela: "QUEM ESTÁ GANHANDO NA SUA CASA?", anote: "Anote os pontos!", placarSub: "Gostando? Inscreva-se!",
      placar: {
        3: "Pausa pro placar! Quem está ganhando na sua casa? Anota os pontos aí!",
        6: "Fim da primeira fase! Quem está na frente? Anota os pontos. E se você está curtindo o jogo, se inscreve no Choque Mental e aperta o sininho pra não perder os próximos!",
        9: "Placar de novo! Quem tem mais sorte até agora? Quem pegou os micos, não desanima!",
        12: "Metade do jogo! Confere o placar: quem está ganhando na sua casa? Se está divertido, deixa o like e se inscreve no Choque Mental!",
        15: "Hora do placar! Será que vai ter virada? Anota os pontos!",
        18: "Fim da terceira fase! Placar na mão! A próxima é a rodada de ouro, com pontos em dobro. Tudo pode mudar!",
        21: "Última pausa antes do fim! Confere quem está na frente. Agora é a reta final!",
      },
      pergunta: ["Qual caixa você escolhe?", "Caixa um, dois ou três?", "Confia na sua sorte e escolhe!", "Qual dessas é a sua?", "Escolhe rápido!", "Decidiu? Só vale uma!"],
      dobroFala: "Valendo em dobro!", rodadaFala: "Rodada", caixaFala: "Caixa", sabiaFala: "Você sabia?",
      comOtimo: ["Que sorte!", "Esse é dos bons!", "Uau, que presentão!", "Você ganhou na loteria!", "Que maravilha!", "Tá com a sorte!"],
      comMedio: ["Nada mal!", "Gostei!", "Esse é legal!", "Dá pra gostar!", "Boa escolha!"],
      comMico: ["Ops! Que mico!", "Ai, ai, ai!", "Não foi dessa vez!", "Ih, deu azar!", "Que pena!", "Nossa, essa foi ruim!"],
      ctaShort: "Qual você escolheu? Comenta aí e se inscreve!", ctaTela: "QUAL VOCÊ ESCOLHEU?", ctaSub: "COMENTA AÍ",
      outro: "E aí, quantos pontos você fez? Soma tudo: quem tem mais sorte na sua casa? Comenta aqui embaixo quantos pontos você fez, e se inscreve no Choque Mental pra jogar o próximo jogo em família. Feliz Natal!",
      fim: "QUEM TEM MAIS SORTE NA SUA CASA?", fimSub: "Comente seus pontos",
    },
    en: {
      intro: "Three boxes, one big gift! Who's the luckiest at home?",
      como: "Hi, family! The game is simple: every round, everyone picks a box out loud. Then I open them, and there's a great gift, an okay gift, and even a silly flop! Keep score after each round. At the end, whoever has the most points is the luckiest in the house. Ready to pick?",
      titulo: ["CHOOSE YOUR", "GIFT!"], comoJogar: "Who's the luckiest at your house?",
      passos: ["Pick a box", "See the gift", "Keep score"],
      rodadaN: "ROUND", faseN: "PHASE", escolha: "Everyone pick yours!", dobro: "DOUBLE POINTS!", sabia: "Did you know?",
      fases: ["CHRISTMAS GIFTS", "HOLIDAY DINNER FOOD", "TRIPS & EXPERIENCES", "GOLDEN ROUND"],
      fasesRodadas: ["Rounds 1 to 6", "Rounds 7 to 12", "Rounds 13 to 18", "Rounds 19 to 24"],
      fasesFala: [
        "Phase one: Christmas gifts! Let's see what Santa brought for you!",
        "Phase two: holiday dinner food! Here, what matters is what lands on your plate.",
        "Phase three: trips and experiences! Will luck take you far?",
        "Phase four: the golden round! Every point counts double, and anything can happen!",
      ],
      placarTela: "WHO'S WINNING AT YOUR HOUSE?", anote: "Keep your score!", placarSub: "Enjoying it? Subscribe!",
      placar: {
        3: "Scoreboard break! Who's winning at your house? Write those points down!",
        6: "End of phase one! Who's in the lead? Write down your points. And if you're having fun, subscribe to MindBlow and hit the bell so you don't miss the next ones!",
        9: "Scoreboard again! Who's the luckiest so far? If you got the flops, don't give up!",
        12: "Halfway through! Check the score: who's winning at your house? If it's fun, hit like and subscribe to MindBlow!",
        15: "Scoreboard time! Is there a comeback coming? Write the points down!",
        18: "End of phase three! Scoreboard in hand! Next is the golden round, with double points. Anything can change!",
        21: "Last break before the end! Check who's ahead. Now it's the final stretch!",
      },
      pergunta: ["Which box do you pick?", "Box one, two or three?", "Trust your luck and pick!", "Which one is yours?", "Pick fast!", "Decided? Only one counts!"],
      dobroFala: "Worth double!", rodadaFala: "Round", caixaFala: "Box", sabiaFala: "Did you know?",
      comOtimo: ["What luck!", "That's a good one!", "Wow, what a gift!", "You hit the jackpot!", "How wonderful!", "Lucky you!"],
      comMedio: ["Not bad!", "I like it!", "That's nice!", "Pretty good!", "Good pick!"],
      comMico: ["Oops! What a flop!", "Oh no!", "Not this time!", "Ouch, bad luck!", "Too bad!", "Wow, that one's rough!"],
      ctaShort: "Which one did you pick? Comment below and subscribe!", ctaTela: "WHICH DID YOU PICK?", ctaSub: "COMMENT BELOW",
      outro: "So, how many points did you get? Add it all up: who's the luckiest at your house? Drop your score in the comments, and subscribe to MindBlow to play the next family game. Merry Christmas!",
      fim: "WHO'S THE LUCKIEST AT YOUR HOUSE?", fimSub: "Drop your score",
    },
  },

  // 4 fases x 6 rodadas. "mult": multiplicador de pontos da fase (a rodada de ouro vale em dobro).
  fases: [
    { cenario: "f1", mult: 1, emoji: "🎁", rodadas: [
      { itens: [["🧦", "um par de meias", "a pair of socks", 2], ["🪨", "uma pedra", "a rock", -3], ["🎮", "um videogame", "a video game", 10]],
        cur: [2, "O primeiro console de videogame para usar em casa chegou ao mercado em 1972, e nem tinha som.", "The first home video game console hit the market in 1972, and it had no sound at all."] },
      { itens: [["🧅", "uma cebola", "an onion", -3], ["🚲", "uma bicicleta", "a bicycle", 10], ["🧸", "um ursinho de pelúcia", "a teddy bear", 5]],
        cur: [2, "O ursinho de pelúcia ganhou o nome de Teddy por causa do presidente americano Theodore Roosevelt, em 1902.", "The teddy bear is named after US president Theodore Roosevelt, nicknamed Teddy, back in 1902."] },
      { itens: [["📚", "um livro", "a book", 5], ["📱", "um celular novo", "a new phone", 10], ["🧼", "um sabonete", "a bar of soap", -2]],
        cur: [0, "Os livros ficaram muito mais comuns depois que Gutenberg criou a prensa de tipos móveis, por volta de 1450.", "Books became much more common after Gutenberg built his movable type printing press, around 1450."] },
      { itens: [["🛹", "um skate", "a skateboard", 10], ["🧹", "uma vassoura", "a broom", -3], ["🧩", "um quebra-cabeça", "a jigsaw puzzle", 5]],
        cur: [2, "O primeiro quebra-cabeça foi um mapa recortado em pedaços, feito em Londres, por volta de 1760.", "The first jigsaw puzzle was a map cut into pieces, made in London around 1760."] },
      { itens: [["🥔", "uma batata", "a potato", -3], ["💻", "um notebook", "a laptop", 10], ["🪀", "um ioiô", "a yo-yo", 3]],
        cur: [2, "Os gregos antigos já brincavam com ioiôs, há mais de dois mil anos.", "Ancient Greeks were already playing with yo-yos more than two thousand years ago."] },
      { itens: [["🍫", "uma caixa de bombons", "a box of chocolates", 5], ["🪨", "um pedaço de carvão", "a lump of coal", -5], ["🐶", "um cachorrinho", "a puppy", 10]],
        cur: [1, "Diz a tradição que, em alguns países da Europa, criança levada ganhava carvão em vez de presente.", "Tradition says that in parts of Europe, naughty kids got coal instead of gifts."] },
    ] },
    { cenario: "f2", mult: 1, emoji: "🍗", rodadas: [
      { itens: [["🥫", "uma lata de sardinha", "a can of sardines", -3], ["🦃", "um peru assado", "a roast turkey", 10], ["🍞", "um panetone", "a panettone", 5]],
        cur: [2, "O panetone nasceu em Milão, na Itália, e hoje faz sucesso em muitos países.", "Panettone was born in Milan, Italy, and is now a hit in many countries."] },
      { itens: [["🥞", "uma rabanada", "French toast", 5], ["🍖", "um pernil", "a roast ham", 10], ["🍋", "um limão azedo", "a sour lemon", -3]],
        cur: [0, "A rabanada é uma receita antiga, que veio de Portugal e virou clássico da ceia brasileira.", "French toast is an old recipe, and in Brazil it's a Christmas classic called rabanada."] },
      { itens: [["🍇", "uvas-passas no arroz", "raisins in the rice", -3], ["🍤", "um prato de camarão", "a plate of shrimp", 10], ["🌰", "castanhas assadas", "roasted chestnuts", 5]],
        cur: [0, "Na Espanha, tem a tradição de comer doze uvas na virada do ano, uma a cada badalada do relógio.", "In Spain, people eat twelve grapes at New Year's, one for each chime of the clock."] },
      { itens: [["🥦", "brócolis sem tempero", "plain broccoli", -3], ["🎂", "um bolo de chocolate", "a chocolate cake", 10], ["🍪", "biscoitos de gengibre", "gingerbread cookies", 5]],
        cur: [2, "O gengibre é uma raiz usada como tempero há milhares de anos, principalmente na Ásia.", "Ginger is a root people have used as a spice for thousands of years, mostly in Asia."] },
      { itens: [["🥛", "um copo de leite morno", "a glass of warm milk", 3], ["🍫", "um chocolate quente", "a hot chocolate", 10], ["🧄", "um dente de alho cru", "a raw garlic clove", -3]],
        cur: [1, "Os astecas já bebiam uma bebida amarga de cacau, muito antes do chocolate doce que a gente conhece.", "The Aztecs drank a bitter cocoa drink long before the sweet chocolate we know today."] },
      { itens: [["🥒", "um picles", "a pickle", -3], ["🍊", "uma tangerina", "a tangerine", 5], ["🐟", "um bacalhau", "a salt cod", 10]],
        cur: [2, "Em Portugal, o bacalhau é um prato clássico da ceia de Natal.", "In Portugal, salt cod is a classic Christmas Eve dish."] },
    ] },
    { cenario: "f3", mult: 1, emoji: "✈️", rodadas: [
      { itens: [["🏖️", "um fim de semana na praia", "a weekend at the beach", 5], ["🚌", "uma viagem de ônibus de vinte horas", "a twenty-hour bus ride", -3], ["🗼", "uma viagem para Paris", "a trip to Paris", 10]],
        cur: [2, "A Torre Eiffel foi inaugurada em 1889 e deveria ser desmontada depois de vinte anos, mas ficou.", "The Eiffel Tower opened in 1889 and was meant to come down after twenty years, but it stayed."] },
      { itens: [["🎬", "uma ida ao cinema", "a trip to the movies", 5], ["🎢", "um dia no parque de diversões", "a day at the theme park", 10], ["🏦", "um dia na fila do banco", "a day in a bank line", -3]],
        cur: [1, "As montanhas-russas vieram de rampas de gelo da Rússia, usadas há séculos.", "Roller coasters came from ice slides in Russia, built centuries ago."] },
      { itens: [["🦟", "uma noite com mosquitos", "a night with mosquitoes", -3], ["🚀", "um passeio no espaço", "a trip to space", 10], ["🏕️", "acampar na floresta", "camping in the woods", 5]],
        cur: [1, "O primeiro ser humano no espaço foi o russo Yuri Gagarin, em 1961.", "The first human in space was Russia's Yuri Gagarin, in 1961."] },
      { itens: [["🚤", "um passeio de lancha", "a speedboat ride", 5], ["🌧️", "um feriado com chuva", "a rainy holiday", -3], ["⛷️", "esquiar na neve", "skiing in the snow", 10]],
        cur: [2, "Os esquis mais antigos que já acharam têm milhares de anos.", "The oldest skis ever found are thousands of years old."] },
      { itens: [["🚗", "um engarrafamento de três horas", "a three-hour traffic jam", -5], ["🎡", "uma roda-gigante", "a Ferris wheel", 10], ["🚂", "uma viagem de trem", "a train trip", 5]],
        cur: [1, "A primeira roda-gigante foi feita para uma feira nos Estados Unidos, em 1893.", "The first Ferris wheel was built for a fair in the United States, in 1893."] },
      { itens: [["🎪", "uma tarde no circo", "an afternoon at the circus", 10], ["🐠", "um passeio no aquário", "a trip to the aquarium", 5], ["🦷", "uma ida ao dentista", "a trip to the dentist", -3]],
        cur: [1, "O polvo tem três corações e sangue azul.", "An octopus has three hearts and blue blood."] },
    ] },
    { cenario: "f4", mult: 2, emoji: "🏆", rodadas: [
      { itens: [["🧱", "um tijolo", "a brick", -3], ["💎", "um diamante", "a diamond", 10], ["🥇", "uma medalha de ouro", "a gold medal", 5]],
        cur: [1, "O diamante é feito de carbono, o mesmo material do grafite do lápis.", "A diamond is made of carbon, the same material as pencil lead."] },
      { itens: [["🏠", "uma casa nova", "a new house", 10], ["🥾", "uma bota velha", "an old boot", -3], ["🚙", "um carro novo", "a new car", 5]],
        cur: [2, "O primeiro carro a gasolina foi patenteado em 1886, pelo alemão Karl Benz.", "The first gasoline car was patented in 1886 by German engineer Karl Benz."] },
      { itens: [["🥶", "um resfriado forte", "a bad cold", -3], ["🛷", "um passeio de trenó", "a sleigh ride", 5], ["🎅", "um dia com o Papai Noel", "a day with Santa", 10]],
        cur: [2, "O Papai Noel foi inspirado em São Nicolau, um bispo que viveu há muito tempo onde hoje é a Turquia.", "Santa was inspired by Saint Nicholas, a bishop who lived long ago in what is now Turkey."] },
      { itens: [["🤗", "um abraço apertado", "a big hug", 5], ["🧦", "uma meia furada", "a holey sock", -3], ["🌠", "um desejo de estrela cadente", "a shooting star wish", 10]],
        cur: [2, "Estrela cadente não é estrela: é um pedacinho de rocha que pega fogo ao entrar na atmosfera.", "A shooting star isn't a star: it's a tiny piece of rock burning up as it enters the atmosphere."] },
      { itens: [["🍕", "uma pizza gigante", "a giant pizza", 5], ["🧽", "lavar toda a louça", "washing all the dishes", -3], ["🏝️", "férias de um mês", "a month of vacation", 10]],
        cur: [0, "Diz a lenda que a pizza margherita ganhou esse nome em homenagem a uma rainha da Itália, em 1889.", "Legend says the margherita pizza was named after a queen of Italy, in 1889."] },
      { itens: [["🍭", "um pirulito gigante", "a giant lollipop", 5], ["🪨", "uma pedra gigante", "a giant rock", -5], ["🌍", "uma volta ao mundo", "a trip around the world", 10]],
        cur: [2, "A primeira volta ao mundo de navio terminou em 1522, depois de quase três anos de viagem.", "The first trip around the world by ship ended in 1522, after almost three years at sea."] },
    ] },
  ],

  // 8 Shorts: [rodadas (1–24), gancho PT, gancho EN]. 2 deles com 2 rodadas (61–90 s); os outros com 1 rodada (40–60 s).
  shorts: [
    [[1], "QUAL PRESENTE VOCÊ ESCOLHE?", "WHICH GIFT DO YOU PICK?"],
    [[2, 3], "ESCOLHA UMA CAIXA! QUEM TEM MAIS SORTE?", "PICK A BOX! WHO'S THE LUCKIEST?"],
    [[7], "QUAL COMIDA VOCÊ ESCOLHE?", "WHICH DISH DO YOU PICK?"],
    [[9], "ESCOLHA SUA CAIXA DA CEIA!", "PICK YOUR DINNER BOX!"],
    [[13], "QUAL VIAGEM VOCÊ ESCOLHE?", "WHICH TRIP DO YOU PICK?"],
    [[15, 16], "ESCOLHA COM CUIDADO… TEM MICO!", "PICK CAREFULLY… THERE'S A FLOP!"],
    [[19], "RODADA DE OURO: PONTOS EM DOBRO!", "GOLDEN ROUND: DOUBLE POINTS!"],
    [[22], "QUAL CAIXA TEM O PRESENTÃO?", "WHICH BOX HAS THE BEST GIFT?"],
  ],

  // miniaturas A/B/C (PT) e A (EN): faixa vermelha no topo, 3 caixas, selo amarelo e logo. B mostra uma caixa aberta com 🪨; C com 🎮.
  thumbs: {
    pt: [
      { variante: "A", faixa: "ESCOLHA SEU PRESENTE!", selo: "QUEM TEM MAIS SORTE?", fundo: ["#0a3a1d", "#1f8a4c"] },
      { variante: "B", faixa: "ESCOLHA UMA CAIXA!", selo: "TEM MICO ENTRE ELAS!", fundo: ["#2a0a5e", "#6d28d9"] },
      { variante: "C", faixa: "QUAL TEM O PRESENTÃO?", selo: "QUEM TEM MAIS SORTE?", fundo: ["#7a0c1c", "#d62839"] },
    ],
    en: [
      { variante: "A", faixa: "CHOOSE YOUR GIFT!", selo: "WHO'S THE LUCKIEST?", fundo: ["#0a3a1d", "#1f8a4c"] },
    ],
  },

  metadados: {
    pt: {
      titulo: "🎁 Escolha Seu Presente de Natal! Quem Tem Mais Sorte? | Jogo em Família",
      // A/B do Studio (mesma ordem das miniaturas A, B, C)
      titulosAB: [
        "🎁 Escolha Seu Presente de Natal! Quem Tem Mais Sorte? | Jogo em Família",
        "🎄 Qual Caixa Você Escolhe? 24 Presentes Surpresa de Natal | Jogo para a Família",
        "🎅 Só 1 Caixa Tem o Presentão! Escolha e Conte os Pontos | Natal em Família",
      ],
      abre: "🎁 Escolha uma caixa, abra e descubra o presente! São 24 rodadas com 3 caixas cada: tem presentão, presente mais ou menos e mico engraçado, cada um valendo pontos. Anote os seus e descubra quem tem mais sorte na sua casa! Tem curiosidade em todas as rodadas e uma rodada de ouro com pontos em dobro. Jogo em família para a noite de Natal.",
      hashtags: "#natal #jogoemfamilia #escolhaseupresente #choquemental",
      tags: ["escolha seu presente", "escolha seu presente de natal", "jogo de natal", "jogo em família", "natal em família", "brincadeira de natal", "jogo para a ceia", "quem tem mais sorte", "presente surpresa", "desafio de natal", "choque mental"],
    },
    en: {
      titulo: "🎁 Choose Your Christmas Gift! Who's the Luckiest? | Family Game",
      titulosAB: [
        "🎁 Choose Your Christmas Gift! Who's the Luckiest? | Family Game",
        "🎄 Which Box Do You Pick? 24 Surprise Christmas Gifts | Family Game Night",
        "🎅 Only 1 Box Has the Best Gift! Pick and Keep Score | Christmas Family Game",
      ],
      abre: "🎁 Pick a box, open it and find your gift! 24 rounds with 3 boxes each: great gifts, okay gifts and silly flops, every one worth points. Keep score and find out who's the luckiest at your house! A fun fact in every round and a golden round with double points. A family game for Christmas night.",
      hashtags: "#christmas #familygame #chooseyourgift #mindblow",
      tags: ["choose your gift", "choose your christmas gift", "christmas game", "family game", "christmas family game", "christmas party game", "surprise gift", "who is luckiest", "christmas challenge", "mindblow"],
    },
  },
};
