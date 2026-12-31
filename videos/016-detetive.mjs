// 016 — ENIGMAS DE DETETIVE ILUSTRADOS ("Quem é o culpado?"). Formato "detetive" (componente ainda a criar).
// Inspirado no que mais cresce ao lado dos nossos vídeos (Mistérios Quiz: 20–40 mil views/dia com cenas ilustradas e suspeitos numerados).
// Cada caso: cena ilustrada (gerada no Google Flow, estilo cartoon 3D), suspeitos numerados POR CIMA no Remotion (o gerador erra texto),
// história narrada pelo inventor (o detetive), 10 s para pensar e a explicação. Os enigmas são originais e se resolvem pelo que é dito
// (e, em alguns, por um detalhe visível na cena). Variar o tipo de pista: detalhe que só o culpado sabia, impossível físico, fato da natureza,
// conta de horário, pista visual, quem alcança, lógica de quem mente.
// Campos: suspeitos = nomes curtos (aparecem sob os números); falas = o que cada um diz; culpado = número; cena = prompt em inglês para o Flow.
// posX = posição horizontal (0–1) do centro de cada suspeito na imagem; conferir e ajustar depois de gerar a cena.

const ESTILO = "3D cartoon illustration in a vibrant Pixar-like style, bright saturated colors, soft lighting, clean simple background, " +
  "characters standing side by side in a single row, evenly spaced, full body, facing the camera, clearly separated, expressive faces, " +
  "16:9 wide composition, no text, no numbers, no letters, no logos";

export default {
  id: "016", formato: "detetive", fps: 24, musica: "matterhorn.mp3", pensar: 10,
  vozes: { pt: "pt-BR-AntonioNeural", en: "en-US-AndrewNeural" },
  textos: {
    pt: {
      intro: "Quinze casos, um culpado em cada. Só um em cada dez chega ao último. Valendo!",
      pergunta: "Quem é o culpado?", pense: "Você tem dez segundos!", revela: "O culpado é o número",
      niveis: { facil: "Casos fáceis!", medio: "Casos médios. Preste atenção nas falas!", dificil: "Casos difíceis! Cada detalhe importa.", impossivel: "Casos impossíveis! Agora é pura lógica." },
      nomesNivel: { facil: "FÁCIL", medio: "MÉDIO", dificil: "DIFÍCIL", impossivel: "IMPOSSÍVEL" },
      outro: "Quantos casos você resolveu? Comenta seu placar e se inscreve no Choque Mental pra mais mistérios!",
    },
    en: {
      intro: "Fifteen cases, one culprit each. Only one in ten makes it to the last one. Let's go!",
      pergunta: "Who is the culprit?", pense: "You have ten seconds!", revela: "The culprit is number",
      niveis: { facil: "Easy cases!", medio: "Medium cases. Listen closely to what they say!", dificil: "Hard cases! Every detail matters.", impossivel: "Impossible cases! Now it's pure logic." },
      nomesNivel: { facil: "EASY", medio: "MEDIUM", dificil: "HARD", impossivel: "IMPOSSIBLE" },
      outro: "How many cases did you solve? Drop your score below and subscribe to MindBlow for more mysteries!",
    },
  },
  niveis: [
    { id: "facil", cor: "#22C55E", casos: [
      {
        titulo: { pt: "Quem estragou o bolo?", en: "Who ruined the cake?" }, culpado: 3, posX: [0.15, 0.4, 0.67, 0.89],
        suspeitos: { pt: ["Confeiteira", "Noiva", "Garçom", "Menino"], en: ["Baker", "Bride", "Waiter", "Boy"] },
        historia: {
          pt: "Na festa de casamento, o bolo de cobertura azul apareceu todo amassado. Os quatro juram que nem chegaram perto da mesa. Olhe bem para eles.",
          en: "At the wedding party, the blue-frosted cake was found smashed. All four swear they never went near the table. Take a good look at them.",
        },
        explicacao: {
          pt: "O garçom! A manga branca dele está suja de cobertura azul, igualzinha à do bolo.",
          en: "The waiter! His white sleeve is smeared with blue frosting, exactly like the cake's.",
        },
        cena: `Elegant wedding reception hall with a smashed three-tier cake with BLUE frosting on a table in the background. Four characters: (1) a woman baker in a white chef hat and apron, clean; (2) a bride in a white wedding dress, clean; (3) a male waiter in a black vest and white shirt holding a silver tray, with a clearly visible smear of blue frosting on his right white sleeve; (4) a small boy in a little suit, clean. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem está colando?", en: "Who is cheating?" }, culpado: 4, posX: [0.14, 0.38, 0.62, 0.86],
        suspeitos: { pt: ["Ana", "Bia", "Caio", "Davi"], en: ["Anna", "Beth", "Carl", "Dave"] },
        historia: {
          pt: "Dia de prova. A professora saiu da sala por um minuto e, quando voltou, sabia que alguém estava colando. Quem foi?",
          en: "Test day. The teacher left the room for one minute, and when she came back she knew someone was cheating. Who was it?",
        },
        explicacao: {
          pt: "O Davi! Ele está esticando o pescoço pra olhar a prova do colega do lado.",
          en: "Dave! He's craning his neck to peek at his neighbor's test.",
        },
        cena: `Bright classroom, four students sitting at four separate school desks in a row, each writing on a test paper. (1) a girl writing calmly; (2) a girl with glasses writing calmly; (3) a boy writing calmly; (4) a boy at the far right craning his neck and sneakily peeking at the paper of the student next to him. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem pisou no jardim?", en: "Who walked on the garden?" }, culpado: 2, posX: [0.26, 0.4, 0.58, 0.78],
        suspeitos: { pt: ["Vovó", "Primo", "Tia", "Jardineiro"], en: ["Grandma", "Cousin", "Aunt", "Gardener"] },
        historia: {
          pt: "As flores novas da vovó foram pisoteadas, e no barro ficaram marcas de tênis. Ninguém admite. Repare nos pés de cada um.",
          en: "Grandma's new flowers were trampled, and sneaker prints were left in the mud. Nobody admits it. Look at everyone's feet.",
        },
        explicacao: {
          pt: "O primo! Ele é o único de tênis. A vovó está de chinelo, a tia de salto e o jardineiro de bota.",
          en: "The cousin! He's the only one wearing sneakers. Grandma has slippers, the aunt has heels and the gardener has boots.",
        },
        cena: `Sunny backyard garden with a trampled flower bed and muddy sneaker footprints in front. Four characters with clearly visible footwear: (1) an old grandma wearing house slippers; (2) a teenage boy wearing bright red sneakers with mud on them; (3) a woman wearing high heels; (4) a gardener wearing tall green rubber boots and holding a rake. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem comeu os biscoitos?", en: "Who ate the cookies?" }, culpado: 4, posX: [0.28, 0.46, 0.65, 0.81],
        suspeitos: { pt: ["Bebê", "Vovô", "Gato", "Tio"], en: ["Baby", "Grandpa", "Cat", "Uncle"] },
        historia: {
          pt: "O pote de biscoitos fica no alto do armário, e a escada estava trancada no quartinho. Mesmo assim, o pote apareceu vazio. Quem conseguiria pegar?",
          en: "The cookie jar sits on top of the tall cupboard, and the ladder was locked away. Still, the jar was found empty. Who could reach it?",
        },
        explicacao: {
          pt: "O tio! Ele é o único alto o bastante pra alcançar o pote sem escada. E ainda tem farelo na camisa.",
          en: "The uncle! He's the only one tall enough to reach the jar without a ladder. And there are crumbs on his shirt.",
        },
        cena: `Cozy kitchen with a very tall cupboard and an empty cookie jar on the very top. Four characters: (1) a toddler sitting on the floor; (2) a short old grandpa with a cane; (3) an orange cat; (4) an extremely tall thin man, much taller than everyone, with cookie crumbs on his shirt. ${ESTILO}`,
      },
    ] },
    { id: "medio", cor: "#FACC15", casos: [
      {
        titulo: { pt: "Quem roubou o diamante?", en: "Who stole the diamond?" }, culpado: 1, posX: [0.21, 0.5, 0.83],
        vozesSuspeitos: ["m","f","f"],
        suspeitos: { pt: ["Vigia", "Faxineira", "Guia"], en: ["Guard", "Cleaner", "Tour guide"] },
        historia: {
          pt: "Às oito da noite, a luz do museu acabou por meia hora. Quando voltou, o diamante tinha sumido.",
          en: "At eight p.m., the museum's lights went out for half an hour. When they came back, the diamond was gone.",
        },
        falas: {
          pt: ["Eu fiquei lendo meu livro na sala de segurança até a luz voltar.", "Eu estava trancada no depósito e gritei pedindo ajuda.", "Eu estava lá fora, no ponto de ônibus."],
          en: ["I kept reading my book in the security room until the lights came back.", "I was locked in the storage room, shouting for help.", "I was outside at the bus stop."],
        },
        explicacao: {
          pt: "O vigia! Ninguém consegue ler um livro no escuro total, com a luz apagada.",
          en: "The guard! Nobody can read a book in total darkness with the lights out.",
        },
        cena: `Dark museum gallery lit only by a flashlight beam, an empty glass display case in the background. Three characters: (1) a security guard in a blue uniform with a cap; (2) a cleaning lady with a mop and bucket; (3) a tour guide woman with a small flag. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem comeu a pizza?", en: "Who ate the pizza?" }, culpado: 2, posX: [0.36, 0.51, 0.66],
        vozesSuspeitos: ["cm","cf","m"],
        suspeitos: { pt: ["Irmão", "Irmã", "Pai"], en: ["Brother", "Sister", "Dad"] },
        historia: {
          pt: "Sobrou um pedaço de pizza na geladeira, e de manhã a caixa estava vazia. A mãe perguntou pra cada um.",
          en: "One slice of pizza was left in the fridge, and in the morning the box was empty. Mom asked each of them.",
        },
        falas: {
          pt: ["Eu passei a noite jogando videogame no quarto.", "Eu dormi às oito! Nem sabia que tinha sobrado pizza de calabresa.", "Eu cheguei do trabalho tarde e fui direto pra cama."],
          en: ["I spent the whole night playing video games in my room.", "I went to bed at eight! I didn't even know there was pepperoni pizza left.", "I got home late from work and went straight to bed."],
        },
        explicacao: {
          pt: "A irmã! Ela disse que nem sabia que tinha sobrado pizza, mas sabia o sabor: calabresa.",
          en: "The sister! She said she didn't know there was pizza left, but she knew the flavor: pepperoni.",
        },
        cena: `Family kitchen in the morning with an open empty pizza box on the table and an open fridge. Three characters: (1) a teenage boy in pajamas holding a game controller; (2) a girl in pajamas with a sleepy innocent face; (3) a tired dad in a work suit with a loose tie. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem quebrou a janela?", en: "Who broke the window?" }, culpado: 3, posX: [0.26, 0.51, 0.76],
        vozesSuspeitos: ["cm","cf","cm"],
        suspeitos: { pt: ["Leo", "Malu", "Rafa"], en: ["Leo", "Mia", "Ray"] },
        historia: {
          pt: "Uma bola atravessou a janela da sala. Os três vizinhos estavam por perto.",
          en: "A ball flew through the living room window. The three neighbors were nearby.",
        },
        falas: {
          pt: ["Eu estava andando de bicicleta na outra rua.", "Eu estava ajudando minha mãe com as compras.", "Eu estava no quarto ouvindo música no fone e não ouvi nada. Quando ouvi o vidro quebrar, corri pra ver."],
          en: ["I was riding my bike on the next street.", "I was helping my mom carry the groceries.", "I was in my room with headphones on and didn't hear a thing. When I heard the glass break, I ran to look."],
        },
        explicacao: {
          pt: "O Rafa! Ele disse que não ouviu nada e, logo depois, que ouviu o vidro quebrar.",
          en: "Ray! He said he didn't hear a thing, and right after that, that he heard the glass break.",
        },
        cena: `Suburban street in front of a house with a broken living room window and a soccer ball on the lawn. Three kids: (1) a boy holding a bicycle; (2) a girl carrying grocery bags; (3) a boy with big headphones around his neck. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem pegou o presente?", en: "Who took the gift?" }, culpado: 4, posX: [0.23, 0.42, 0.59, 0.75],
        vozesSuspeitos: ["m","vf","m","f"],
        suspeitos: { pt: ["Mágico", "Vizinha", "Primo", "Tia"], en: ["Magician", "Neighbor", "Cousin", "Aunt"] },
        historia: {
          pt: "Na festa de aniversário, um presente sumiu da mesa. A aniversariante só disse que estava faltando uma caixa.",
          en: "At the birthday party, a gift vanished from the table. The birthday girl only said one box was missing.",
        },
        falas: {
          pt: ["Eu estava fazendo mágica pras crianças o tempo todo.", "Eu cheguei agora, trouxe o bolo.", "Eu estava lá fora, enchendo balões.", "Eu não peguei aquela caixa vermelha de laço dourado!"],
          en: ["I was doing magic tricks for the kids the whole time.", "I just arrived, I brought the cake.", "I was outside blowing up balloons.", "I didn't take that red box with the golden bow!"],
        },
        explicacao: {
          pt: "A tia! Ninguém falou a cor nem o laço da caixa. Só quem pegou saberia.",
          en: "The aunt! Nobody mentioned the box's color or bow. Only the thief would know.",
        },
        cena: `Colorful kids birthday party with balloons and a gift table that has an empty spot. Four characters: (1) a magician in a top hat and cape holding a wand; (2) an old lady neighbor holding a cake; (3) a young man holding balloons; (4) a woman with a large handbag and a nervous smile. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem quebrou o aquário?", en: "Who broke the fish tank?" }, culpado: 2, posX: [0.36, 0.56, 0.76],
        vozesSuspeitos: ["f","m","f"],
        suspeitos: { pt: ["Hóspede", "Turista", "Recepcionista"], en: ["Guest", "Tourist", "Receptionist"] },
        historia: {
          pt: "Num dia de trinta e cinco graus, o aquário da pousada apareceu quebrado ao meio-dia.",
          en: "On a scorching ninety-five-degree day, the inn's fish tank was found broken at noon.",
        },
        falas: {
          pt: ["Eu estava na piscina desde cedo.", "Eu estou aqui na varanda há duas horas, tomando este suco. Olha o gelo, nem derreteu!", "Eu estava atendendo o telefone na recepção."],
          en: ["I've been at the pool since early morning.", "I've been out here on the porch for two hours drinking this juice. Look, the ice hasn't even melted!", "I was answering the phone at the front desk."],
        },
        explicacao: {
          pt: "O turista! Com esse calor, o gelo derreteria em minutos. Ele acabou de pegar o suco.",
          en: "The tourist! In that heat, the ice would melt in minutes. He just got that drink.",
        },
        cena: `Sunny tropical inn porch on a very hot day, a broken fish tank on a side table. Three characters: (1) a woman in a swimsuit and towel, wet hair; (2) a tourist man in a floral shirt holding a glass of juice full of big whole ice cubes; (3) a receptionist woman holding a telephone. ${ESTILO}`,
      },
    ] },
    { id: "dificil", cor: "#F97316", casos: [
      {
        titulo: { pt: "Quem invadiu a casa da praia?", en: "Who broke into the beach house?" }, culpado: 2, posX: [0.23, 0.5, 0.78],
        vozesSuspeitos: ["m","vm","m"],
        suspeitos: { pt: ["Surfista", "Pescador", "Vendedor"], en: ["Surfer", "Fisherman", "Vendor"] },
        historia: {
          pt: "A casa da praia foi invadida no fim da tarde, bem na hora do pôr do sol.",
          en: "The beach house was broken into late in the afternoon, right at sunset.",
        },
        falas: {
          pt: ["Eu estava no mar, pegando as últimas ondas.", "Eu estava na varanda virada pro leste, vendo o sol se pôr no mar.", "Eu estava guardando meu carrinho de sorvete."],
          en: ["I was out in the sea catching the last waves.", "I was on the east-facing porch, watching the sun set over the ocean.", "I was putting away my ice cream cart."],
        },
        explicacao: {
          pt: "O pescador! O sol se põe a oeste. De uma varanda virada pro leste, não dá pra ver o pôr do sol.",
          en: "The fisherman! The sun sets in the west. From an east-facing porch, you can't watch the sunset.",
        },
        cena: `Beach at golden sunset with a wooden beach house with an open door in the background. Three characters: (1) a surfer holding a surfboard, wet; (2) an old fisherman with a fishing rod and a straw hat; (3) an ice cream vendor with a small cart. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem trocou o sal pelo açúcar?", en: "Who swapped the salt and sugar?" }, culpado: 1, posX: [0.2, 0.51, 0.82],
        vozesSuspeitos: ["m","m","m"],
        suspeitos: { pt: ["Cozinheiro", "Ajudante", "Entregador"], en: ["Cook", "Helper", "Delivery guy"] },
        historia: {
          pt: "Às seis da tarde, alguém trocou o sal pelo açúcar na cozinha do restaurante. Todo prato saiu doce!",
          en: "At six p.m., someone swapped the salt and the sugar in the restaurant kitchen. Every dish came out sweet!",
        },
        falas: {
          pt: ["Eu saí às cinco e peguei duas horas de trânsito. Cheguei em casa às seis e meia.", "Eu estava lavando a louça o tempo todo.", "Eu só entrei pra deixar as caixas e saí correndo."],
          en: ["I left at five and sat in traffic for two hours. I got home at six-thirty.", "I was washing dishes the whole time.", "I only came in to drop off the boxes and ran out."],
        },
        explicacao: {
          pt: "O cozinheiro! Quem sai às cinco e pega duas horas de trânsito chega às sete, não às seis e meia.",
          en: "The cook! If you leave at five and sit in traffic for two hours, you get home at seven, not six-thirty.",
        },
        cena: `Busy restaurant kitchen with salt and sugar jars on a counter. Three characters: (1) a chef in a white uniform and tall chef hat; (2) a young kitchen helper with rubber gloves at a sink; (3) a delivery man holding a stack of cardboard boxes. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem soltou os balões?", en: "Who released the balloons?" }, culpado: 3, posX: [0.32, 0.52, 0.72],
        vozesSuspeitos: ["m","f","m"],
        suspeitos: { pt: ["Fotógrafo", "Florista", "Músico"], en: ["Photographer", "Florist", "Musician"] },
        historia: {
          pt: "Na festa ao ar livre, à meia-noite, alguém soltou todos os balões. Naquela noite era lua nova.",
          en: "At the outdoor party, at midnight, someone let all the balloons go. That night there was a new moon.",
        },
        falas: {
          pt: ["Eu estava no carro, trocando a bateria da câmera.", "Eu estava arrumando os arranjos de flores lá dentro.", "Eu estava sentado no jardim, olhando a lua cheia brilhando no céu."],
          en: ["I was in my car changing my camera battery.", "I was arranging the flowers inside.", "I was sitting in the garden, looking at the bright full moon."],
        },
        explicacao: {
          pt: "O músico! Na lua nova, a Lua não aparece no céu. Ele não podia estar vendo a lua cheia.",
          en: "The musician! During a new moon, the Moon isn't visible in the sky. He couldn't have seen a full moon.",
        },
        cena: `Outdoor garden party at night with string lights and a few balloons floating away into a dark moonless starry sky. Three characters: (1) a photographer with a camera around his neck; (2) a florist woman holding a bouquet; (3) a musician holding a guitar. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem levou o colar?", en: "Who took the necklace?" }, culpado: 2, posX: [0.16, 0.38, 0.66, 0.87],
        vozesSuspeitos: ["f","m","vm","f"],
        suspeitos: { pt: ["Duquesa", "Pianista", "Mordomo", "Cantora"], en: ["Duchess", "Pianist", "Butler", "Singer"] },
        historia: {
          pt: "No baile, o detetive anunciou: alguém levou uma joia da dona da casa. Ele não disse qual.",
          en: "At the ball, the detective announced: someone took a piece of jewelry from the hostess. He didn't say which one.",
        },
        falas: {
          pt: ["Eu dancei a noite inteira!", "Eu nem sei onde ficava o colar de pérolas!", "Eu estava servindo as bebidas.", "Eu estava cantando no palco."],
          en: ["I danced all night long!", "I don't even know where the pearl necklace was kept!", "I was serving drinks.", "I was singing on stage."],
        },
        explicacao: {
          pt: "O pianista! O detetive só falou em joia. Como ele sabia que era um colar de pérolas?",
          en: "The pianist! The detective only said jewelry. How did he know it was a pearl necklace?",
        },
        cena: `Grand elegant ballroom with chandeliers. Four characters: (1) an elegant duchess in a ball gown; (2) a pianist in a tuxedo next to a grand piano; (3) a butler holding a tray of drinks; (4) a singer in a sparkly dress holding a microphone. ${ESTILO}`,
      },
    ] },
    { id: "impossivel", cor: "#EF4444", casos: [
      {
        titulo: { pt: "Quem roubou a coroa?", en: "Who stole the crown?" }, culpado: 3, posX: [0.15, 0.48, 0.82],
        vozesSuspeitos: ["m","m","f"],
        suspeitos: { pt: ["Bobo da corte", "Cavaleiro", "Cozinheira"], en: ["Jester", "Knight", "Cook"] },
        historia: {
          pt: "A coroa do rei sumiu. Uma pista: só um dos três está falando a verdade.",
          en: "The king's crown is gone. One clue: only one of the three is telling the truth.",
        },
        falas: {
          pt: ["Foi o cavaleiro!", "Não fui eu.", "Não fui eu."],
          en: ["It was the knight!", "It wasn't me.", "It wasn't me."],
        },
        explicacao: {
          pt: "A cozinheira! Se fosse o bobo ou o cavaleiro, duas falas seriam verdade. Só sendo a cozinheira sobra uma verdade só: a do cavaleiro.",
          en: "The cook! If it were the jester or the knight, two statements would be true. Only if it's the cook is there just one truth: the knight's.",
        },
        cena: `Medieval castle throne room with an empty red velvet cushion where a crown should be. Three characters: (1) a court jester in a colorful hat with bells; (2) a knight in shiny armor holding a helmet; (3) a castle cook woman in an apron holding a wooden spoon. ${ESTILO}`,
      },
      {
        titulo: { pt: "Quem é o ladrão mentiroso?", en: "Who is the lying thief?" }, culpado: 1, posX: [0.32, 0.6, 0.8],
        vozesSuspeitos: ["m","m","f"],
        suspeitos: { pt: ["Pirata", "Marinheiro", "Capitã"], en: ["Pirate", "Sailor", "Captain"] },
        historia: {
          pt: "O mapa do tesouro sumiu do navio. Regra: o ladrão sempre mente, e os inocentes sempre falam a verdade.",
          en: "The treasure map vanished from the ship. Rule: the thief always lies, and the innocent always tell the truth.",
        },
        falas: {
          pt: ["Eu sou inocente.", "O pirata é o ladrão.", "O marinheiro está falando a verdade."],
          en: ["I'm innocent.", "The pirate is the thief.", "The sailor is telling the truth."],
        },
        explicacao: {
          pt: "O pirata! Sendo ele o ladrão, a fala dele é mentira e as outras duas são verdade. Qualquer outra resposta cria uma contradição.",
          en: "The pirate! If he's the thief, his statement is a lie and the other two are true. Any other answer creates a contradiction.",
        },
        cena: `Wooden pirate ship deck with an open empty treasure chest. Three characters: (1) a pirate with an eye patch and a bandana; (2) a young sailor in a striped shirt; (3) a female ship captain in a long coat and captain hat. ${ESTILO}`,
      },
    ] },
  ],
  // Shorts: [número do caso, gancho PT, gancho EN] — 1 caso por Short
  shorts: [
    [1, "QUEM ESTRAGOU O BOLO?", "WHO RUINED THE CAKE?"],
    [5, "VOCÊ DESCOBRE O LADRÃO?", "CAN YOU FIND THE THIEF?"],
    [8, "SÓ 1 EM 10 PERCEBE!", "ONLY 1 IN 10 NOTICE IT!"],
    [10, "QUEM ESTÁ MENTINDO?", "WHO IS LYING?"],
    [3, "OLHE BEM OS PÉS!", "LOOK AT THEIR FEET!"],
    [11, "FAÇA AS CONTAS!", "DO THE MATH!"],
    [13, "UMA PALAVRA ENTREGOU TUDO!", "ONE WORD GAVE IT AWAY!"],
    [14, "SÓ GÊNIOS RESOLVEM!", "ONLY GENIUSES SOLVE THIS!"],
  ],
  // Thumbnail: cena do 1º caso (bolo) com números grandes e "QUEM ESTRAGOU O BOLO?"; selo "SÓ 1 EM 10 RESOLVE!"
  thumb: {
    pt: { pergunta: "QUEM ESTRAGOU O BOLO?", selo: "SÓ 1 EM 10 RESOLVE!" },
    en: { pergunta: "WHO RUINED THE CAKE?", selo: "ONLY 1 IN 10 SOLVE IT!" },
  },
  meta: {
    pt: {
      titulo: "🕵️ Quem é o CULPADO? | 15 Enigmas de Detetive | Só 1 em 10 Resolve Todos",
      abre: "🕵️ 15 casos de detetive, do fácil ao impossível. Observe a cena, ouça cada suspeito e descubra quem é o culpado em 10 segundos. Jogue com a família e conte quantos você resolveu 👇",
      hashtags: "#enigmas #detetive #quiz #choquemental",
      tags: ["enigmas", "enigmas de detetive", "quem é o culpado", "charadas de detetive", "teste de lógica", "quiz", "mistério", "desafio", "choque mental"],
    },
    en: {
      titulo: "🕵️ Who Is the CULPRIT? | 15 Detective Riddles | Only 1 in 10 Solve Them All",
      abre: "🕵️ 15 detective cases from easy to impossible. Look at the scene, listen to each suspect and find the culprit in 10 seconds. Play with your family and tell us how many you solved 👇",
      hashtags: "#riddles #detective #quiz #mindblow",
      tags: ["riddles", "detective riddles", "who is the culprit", "mystery riddles", "logic test", "quiz", "mystery", "challenge", "mindblow"],
    },
  },
};
