import { montarVideo } from "./_comum.mjs";

// Modo "charada": a narradora lê a pergunta, o cronômetro corre e a resposta aparece (com a 1ª letra como dica).
// [emoji da resposta, pergunta PT, resposta PT, pergunta EN, resposta EN]
// PT: charadas brasileiras. EN (itensEn): riddles próprios em inglês (trocadilho não se traduz).
const P = (emoji, pergunta, resposta) => [emoji, `O que é, o que é? ${pergunta}`, resposta, "", ""];
const E = (emoji, question, answer) => [emoji, "", "", question, answer];
export default montarVideo({
  id: "012", modo: "charada", musica: "cued-for-liftoff.mp3",
  segundos: [5, 5, 6, 6],
  ultimo: { pt: "Última charada!", en: "Final riddle!" },
  itens: {
    facil: [
      P("🪮", "Tem dentes, mas não morde?", "Pente"), P("🌧️", "Cai em pé e corre deitado?", "Chuva"), P("🕳️", "Quanto mais se tira, maior fica?", "Buraco"),
      P("🍾", "Tem pescoço, mas não tem cabeça?", "Garrafa"), P("🫖", "Tem asa, mas não voa, tem bico, mas não bica?", "Bule"), P("🍍", "Tem coroa, mas não é rei, tem escamas, mas não é peixe?", "Abacaxi"),
    ],
    medio: [
      P("🛁", "Quanto mais seca, mais molhada fica?", "Toalha"), P("🪡", "Tem olho, mas não enxerga?", "Agulha"), P("👤", "Passa pela água e não se molha?", "Sombra"),
      P("⌨️", "Tem teclas, mas não é piano, e não abre nenhuma porta?", "Teclado"), P("🌑", "Quanto mais cresce, menos se vê?", "Escuridão"), P("🏞️", "Tem cama, mas não dorme, tem boca, mas não fala?", "Rio"),
      P("☂️", "Abre quando a chuva cai?", "Guarda-chuva"), P("🧄", "Tem cabeça e tem dente, não é bicho nem é gente?", "Alho"), P("📛", "É seu, mas os outros usam mais do que você?", "Nome"),
      P("⏰", "Tem ponteiros, mas não aponta para nada?", "Relógio"), P("👟", "Fica cheio de dia e vazio de noite?", "Sapato"), P("📖", "Tem muitas folhas, mas não é árvore?", "Livro"),
      P("⏳", "Passa sem ter pernas e nunca volta?", "Tempo"), P("🤫", "Quebra quando você fala o nome dele?", "Silêncio"), P("🌀", "Tem um olho só, gira sem parar e destrói tudo?", "Furacão"),
      P("🚪", "Vai e vem sem sair do lugar?", "Porta"), P("🤧", "Você pega, mas não consegue jogar fora?", "Resfriado"), P("✏️", "Nasce grande e morre pequeno?", "Lápis"),
      P("🥚", "Está bem no meio do ovo?", "Letra V"), P("🍞", "Quanto mais quente, mais fresco é?", "Pão"), P("🌽", "Tem barba e tem dentes, mas não é gente?", "Milho"),
    ],
    dificil: [
      ["🦆", "Qual é o animal que anda com as patas?", "Pato", "", ""], P("🧤", "Tem cinco dedos, mas não tem unha?", "Luva"), P("🪭", "Dá muitas voltas e não sai do lugar?", "Ventilador"),
      P("💨", "Enche uma casa, mas não enche uma mão?", "Fumaça"), P("💧", "Quanto mais lava, mais suja fica?", "Água"), P("🧂", "Nasce na água e morre na água?", "Sal"),
      P("🪑", "Tem pernas, mas não anda, tem braços, mas não abraça?", "Cadeira"), P("⛰️", "Tem pé, mas não anda, e é mais alto que uma árvore?", "Montanha"), P("🛞", "Quanto mais rodado, mais careca fica?", "Pneu"),
      P("🧊", "É feito de água, mas morre se entrar na água?", "Gelo"), P("🔮", "Está sempre na sua frente, mas você nunca vê?", "Futuro"), P("🪙", "Tem cara e tem coroa, mas não tem corpo?", "Moeda"),
    ],
    impossivel: [
      P("🌅", "Quanto mais você corre atrás, mais ele foge?", "Horizonte"), P("🤐", "Se você tem, quer contar. Se contar, não tem mais?", "Segredo"), P("🗺️", "Tem cidades sem casas e rios sem água?", "Mapa"),
      P("👣", "Quanto mais você dá, mais deixa para trás?", "Passos"), P("💡", "Enche um quarto inteiro, mas não ocupa espaço?", "Luz"), P("🗣️", "Fala todas as línguas sem nunca ter aprendido?", "Eco"),
      P("⚰️", "Quem faz não usa, quem compra não quer, quem usa não vê?", "Caixão"), P("🃏", "Tem treze corações, mas nenhum outro órgão?", "Baralho"), P("🧓", "Anda de quatro, depois com dois e no fim com três?", "Ser humano"),
      P("📅", "Está sempre chegando, mas nunca chega?", "Amanhã"), P("🤞", "Pode ser quebrado sem ninguém tocar?", "Promessa"),
    ],
  },
  itensEn: {
    facil: [
      E("🎹", "What has keys but can't open a single lock?", "Piano"), E("⏰", "What has hands but can't clap?", "Clock"), E("🛁", "What gets wetter the more it dries?", "Towel"),
      E("🍾", "What has a neck but no head?", "Bottle"), E("🥚", "What has to be broken before you can use it?", "Egg"), E("🎂", "What goes up but never comes down?", "Your age"),
    ],
    medio: [
      E("🪮", "What has teeth but can't bite?", "Comb"), E("🪡", "What has an eye but can't see?", "Needle"), E("🧽", "What is full of holes but still holds water?", "Sponge"),
      E("🤧", "What can you catch but never throw?", "A cold"), E("🛏️", "What has one head, one foot and four legs?", "Bed"), E("📖", "What has many leaves but isn't a tree?", "Book"),
      E("🏞️", "What runs but never walks, and has a bed but never sleeps?", "River"), E("📛", "What belongs to you, but other people use it more?", "Your name"), E("🧤", "What has a thumb and four fingers but isn't alive?", "Glove"),
      E("🕳️", "What gets bigger the more you take away from it?", "Hole"), E("📮", "What can travel around the world while staying in a corner?", "Stamp"), E("🪙", "What has a head and a tail but no body?", "Coin"),
      E("☂️", "What goes up when the rain comes down?", "Umbrella"), E("🦵", "What has a bottom at the top?", "Legs"), E("🍄", "What kind of room has no doors or windows?", "Mushroom"),
      E("🔮", "What is always in front of you but can't be seen?", "The future"), E("💡", "What can fill a room but takes up no space?", "Light"), E("🤫", "What is so fragile that saying its name breaks it?", "Silence"),
      E("📞", "What has a ring but no finger?", "Phone"), E("🔥", "What is black when you buy it, red when you use it and gray when you toss it?", "Charcoal"), E("⏳", "What flies without wings?", "Time"),
    ],
    dificil: [
      E("🗺️", "What has cities but no houses, and rivers but no water?", "Map"), E("👣", "The more you take, the more you leave behind. What are they?", "Footsteps"), E("🤞", "What can you keep after giving it to someone?", "Your word"),
      E("🚛", "What has four wheels and flies?", "Garbage truck"), E("👅", "What tastes better than it smells?", "Tongue"), E("📅", "Which month has twenty-eight days?", "All of them"),
      E("🫖", "What starts with T, ends with T and has T in it?", "Teapot"), E("🌅", "What is always coming but never arrives?", "Tomorrow"), E("🌗", "What breaks but never falls, and falls but never breaks?", "Day and night"),
      E("😂", "What can be cracked, made, told and played?", "A joke"), E("🛣️", "What goes through cities and fields but never moves?", "A road"), E("🃏", "What has thirteen hearts but no other organs?", "Deck of cards"),
    ],
    impossivel: [
      E("🗣️", "What speaks every language without ever learning one?", "An echo"), E("🤐", "If you have me, you want to share me. If you share me, you lose me?", "A secret"), E("🧓", "What walks on four legs, then on two, and finally on three?", "A human"),
      E("⚰️", "Who makes it sells it, who buys it never uses it, who uses it never sees it?", "A coffin"), E("💔", "What can be broken without ever being touched?", "A promise"), E("⌨️", "What has keys but no locks and space but no room?", "A keyboard"),
      E("🧠", "What gets sharper the more you use it?", "Your brain"), E("🔤", "What comes once in a minute, twice in a moment, but never in a thousand years?", "Letter M"), E("💪", "What can your right hand hold that your left hand never can?", "Left elbow"),
      E("🏋️", "Forward I am heavy, but backward I am not. What am I?", "Ton"), E("🌀", "What has an eye but cannot see, and spins with rage?", "Hurricane"),
    ],
  },
  pt: {
    feminino: true,
    cabecalho: "O QUE É, O QUE É?", unidade: "CHARADAS", unidadeShort: "CHARADAS", exemplo: "Pente",
    intro: "Prepare o cérebro! Eu leio a charada e você tem poucos segundos pra responder. São cinquenta charadas, do fácil ao impossível. Anota quantas você acertar e conta nos comentários. Valendo!",
    titulo: "50 CHARADAS DO FÁCIL AO IMPOSSÍVEL 🧠🤔 | O Que É, O Que É? | Teste seu Cérebro",
    abre: "Prepare o cérebro! 🧠 50 charadas de \"O que é, o que é?\", do fácil ao impossível. Anote quantas acertou e conte nos comentários 👇",
    hashtags: "#charadas #oqueeoquee #desafio #choquemental",
    tags: ["charadas", "o que é o que é", "charadas difíceis", "adivinhas", "teste seu cérebro", "enigmas", "desafio", "quiz", "choque mental"],
  },
  en: {
    cabecalho: "RIDDLE ME THIS!", unidade: "RIDDLES", unidadeShort: "RIDDLES", exemplo: "Comb",
    intro: "Get your brain ready! I'll read the riddle and you only have a few seconds to answer. Fifty riddles, from easy to impossible. Keep score and tell us in the comments. Let's go!",
    titulo: "50 RIDDLES FROM EASY TO IMPOSSIBLE 🧠🤔 | Can You Solve Them All? | Brain Test",
    abre: "Get your brain ready! 🧠 50 riddles, from easy to impossible. Keep score and tell us in the comments 👇",
    hashtags: "#riddles #brainteasers #puzzle #mindblow",
    tags: ["riddles", "riddles with answers", "hard riddles", "brain teasers", "brain test", "puzzles", "trivia", "quiz", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Pente", titulo: "O QUE É, |O QUE É?", selo: "50 CHARADAS", dica: "SÓ GÊNIO RESPONDE TODAS!", img: "🤔" },
    en: { exemplo: "Comb", titulo: "RIDDLE |ME THIS", selo: "50 RIDDLES", dica: "ONLY GENIUSES SOLVE THEM ALL!", img: "🤔" },
  },
});
