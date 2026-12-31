// 045 — "15 Enigmas de Detetive" no visual novo (claro, 2D, faixa vermelha com a pergunta, número amarelo acima de cada pessoa).
// Etapa 0: pesquisa/analises/2026-12-23-concorrentes-detetive.md (Mistérios Quiz, DetectiQuiz, Pickurry, Quiz Rush).
// Diferenças para o 016: caso 1 no segundo zero (sem abertura), pergunta específica por caso, pista visível no desenho,
// seta vermelha na pista e visto verde na resposta. Nenhum caso do 016 se repete. Só PT (foco no Choque Mental).
// Cenas: public/v045/cenas/045-cenaNN.png (Google Flow). posX/numY = centro do círculo numerado de cada pessoa; pista = ponta da seta (null = sem seta). Frações de 0 a 1 da imagem.
const ESTILO = "Flat 2D cartoon illustration, clean bold dark outlines, bright cheerful saturated colors, simple comic puzzle-book style, sunny daylight, wide 16:9 image. ";
const FIM = " The characters stand side by side in one row, evenly spaced across the full width, full body visible from head to shoes, facing the viewer, large in the frame and clearly separated from each other. The top fifth of the image shows only empty plain background (sky or wall), nothing important there. No text, no letters, no numbers, no speech bubbles, no watermark.";
const cena = (t, semNumeros = true) => ESTILO + t + (semNumeros ? FIM : FIM.replace(" No text, no letters, no numbers,", " No other text,"));

export default {
  id: "045",
  formato: "detetive",
  visual: "claro",
  idiomas: ["pt"],
  fps: 24,
  musica: "treasure-hunt.mp3",
  pensar: 10,
  vozes: { pt: "pt-BR-AntonioNeural" },
  textos: {
    pt: {
      intro: "",
      pergunta: "",
      pense: "",
      revela: "Número",
      niveis: {
        facil: "",
        medio: "Nível médio. Agora a pista está mais escondida.",
        dificil: "Nível difícil. Agora ouça os suspeitos. Um deles se entrega pelo que diz.",
        impossivel: "Nível impossível. Só quatro por cento resolvem os dois últimos.",
      },
      nomesNivel: { facil: "FÁCIL", medio: "MÉDIO", dificil: "DIFÍCIL", impossivel: "IMPOSSÍVEL" },
      ganchos: { medio: "A PISTA ESTÁ MAIS ESCONDIDA", dificil: "OUÇA OS SUSPEITOS", impossivel: "SÓ 4% RESOLVEM" },
      outro: "Quantos casos você resolveu? Conta nos comentários. E tente resolver o próximo vídeo que apareceu na tela.",
    },
  },
  niveis: [
    {
      id: "facil", cor: "#22C55E",
      casos: [
        {
          pergunta: { pt: ["QUEM TOMOU O", "AÇAÍ", "?"] }, culpado: 2, posX: [0.24,0.5,0.74], numY: [0.13,0.2,0.06], pista: [0.5,0.47],
          historia: { pt: "Quem tomou o açaí? O pote da geladeira apareceu vazio, e os três irmãos juram que não foram eles." },
          explicacao: { pt: "Olhe a boca dele: está roxa. O açaí mancha a língua e os dentes por horas." },
          cena: cena("Inside a bright Brazilian family kitchen, an empty bowl with dark purple acai leftovers and a spoon lies on the table in front. Three cartoon siblings: on the left a girl about 10 with pigtails and a clean smiling mouth, in the middle a boy about 8 grinning widely with clearly dark purple stained lips, teeth and tongue and a purple smear on his cheek, on the right a teenage boy with a clean mouth shrugging."),
        },
        {
          pergunta: { pt: ["QUEM PEGOU A", "GALINHA", "?"] }, culpado: 3, posX: [0.19,0.41,0.82], numY: [0.08,0.06,0.05], pista: [0.83,0.45],
          historia: { pt: "Quem pegou a galinha? A melhor galinha do sítio sumiu do galinheiro durante a noite." },
          explicacao: { pt: "Ele está cheio de penas brancas no chapéu e na camisa. Galinha assustada solta penas para escapar." },
          cena: cena("A sunny Brazilian small farm with an open empty wooden chicken coop in the background. Three cartoon adults: on the left a woman in a clean apron holding a basket of vegetables, in the middle a man in clean overalls holding a rake, on the right a man in a straw hat with several white chicken feathers clearly stuck on his hat, shoulders and shirt, looking nervous."),
        },
        {
          pergunta: { pt: ["QUEM QUEBROU A", "JANELA", "?"] }, culpado: 2, posX: [0.21,0.5,0.785], numY: [0.25,0.26,0.25], pista: [0.62,0.94],
          historia: { pt: "Quem quebrou a janela? A vidraça da vizinha amanheceu em pedaços, e três crianças brincavam na rua." },
          explicacao: { pt: "A bola caída no chão é de tênis, e só ela tem raquete. Os outros dois ainda estão com as próprias bolas." },
          cena: cena("A Brazilian residential street in front of a colorful house wall with a broken glass window, and one small bright yellow tennis ball lying on the sidewalk in the foreground among glass shards. Three cartoon kids: on the left a boy holding a black and white soccer ball under his arm, in the middle a girl holding a tennis racket with empty other hand looking worried, on the right a boy holding an orange basketball."),
        },
        {
          pergunta: { pt: ["QUEM CHEGOU POR", "ÚLTIMO", "?"] }, culpado: 1, posX: [0.245,0.5,0.77], numY: [0.25,0.27,0.27], pista: [0.18,0.85],
          historia: { pt: "Quem chegou por último? Chove lá fora, e alguém acabou de entrar na sala de espera sem ser visto." },
          explicacao: { pt: "O guarda-chuva dele ainda está pingando e fez uma poça no chão. Os outros já secaram." },
          cena: cena("Inside a bright waiting room with a large window showing heavy rain outside. Three cartoon adults standing, each with a closed umbrella leaning beside them on the left side of their feet: the umbrella of the person on the left is dripping wet with big water drops and a clear blue water puddle on the floor under it; the umbrellas of the middle and right persons are completely dry with a dry floor. Left: a man in a yellow raincoat. Middle: a woman in a red dress reading a magazine. Right: an old man with a cane."),
        },
      ],
    },
    {
      id: "medio", cor: "#F59E0B",
      casos: [
        {
          pergunta: { pt: ["QUEM RABISCOU O", "MURO", "?"] }, culpado: 2, posX: [0.28,0.5,0.725], numY: [0.19,0.15,0.16], pista: [0.5,0.9],
          historia: { pt: "Quem rabiscou o muro? O muro da escola foi pintado ontem e hoje apareceu todo rabiscado de azul." },
          explicacao: { pt: "O rabisco é azul. As latas dos outros são vermelha e verde, e o tênis dele está todo respingado de azul." },
          cena: cena("A white school wall with big messy blue spray paint scribbles (abstract loops, no letters) across its lower part. Three cartoon teenagers in front of it: on the left a girl holding a red spray can, in the middle a boy with empty hands in his pockets whose white sneakers and jeans hems are clearly splattered with blue paint drops, on the right a boy holding a green spray can."),
        },
        {
          pergunta: { pt: ["QUEM É O DONO DO", "CACHORRO", "?"] }, culpado: 3, posX: [0.405,0.585,0.785], numY: [0.16,0.19,0.22], pista: [0.725,0.75],
          historia: { pt: "Quem é o dono do cachorro? Um vira-lata caramelo apareceu sozinho na praça, e três pessoas dizem que ele é delas." },
          explicacao: { pt: "A guia vermelha na mão dela é igual à coleira, e o cachorro só olha para ela, abanando o rabo." },
          cena: cena("A sunny Brazilian town square with trees and a bench. On the far left sits a caramel-colored mixed-breed dog wearing a bright red collar, wagging its tail and looking happily toward the person on the far right. Three cartoon adults: first a man holding a blue dog leash, in the middle a woman holding a green dog leash, on the right a young woman holding a bright red dog leash matching the collar and a small bag of dog treats."),
        },
        {
          pergunta: { pt: ["QUEM NÃO FOI À", "PRAIA", "?"] }, culpado: 2, posX: [0.245,0.5,0.745], numY: [0.05,0.05,0.05], pista: [0.5,0.45],
          historia: { pt: "Quem não foi à praia? Os três amigos faltaram ao trabalho e contaram que passaram o dia inteiro no sol. Um deles mentiu." },
          explicacao: { pt: "Dois estão queimados de sol e com areia nos pés. Ele não tem nem um vermelhinho na pele." },
          cena: cena("Inside a bright office with desks. Three cartoon young men in shorts, tank tops and flip-flops: on the left a man with clearly red sunburned skin and a pale sunglasses-shaped mark around his eyes and sand on his feet, in the middle a man with very pale untouched skin, perfectly clean feet and no sunburn at all, smiling nervously, on the right a man with red sunburned shoulders showing pale tank-top strap marks and sand on his feet."),
        },
        {
          pergunta: { pt: ["QUEM FINGE", "DORMIR", "?"] }, culpado: 3, posX: [0.245,0.5,0.785], numY: [0.19,0.2,0.17], pista: [0.87,0.82],
          historia: { pt: "Quem finge dormir? O motorista do ônibus precisa de ajuda, mas os três passageiros parecem estar no décimo sono." },
          explicacao: { pt: "A tela do celular dele está acesa. Celular parado apaga a tela sozinho em poucos segundos." },
          cena: cena("Inside a bright daytime intercity bus, three cartoon passengers sitting side by side on bus seats seen from the front, all with eyes closed as if sleeping: on the left a woman with a neck pillow and hands empty, in the middle an old man with a hat over his forehead and arms crossed, on the right a young man with eyes closed but holding a smartphone in his hand with a clearly glowing bright lit screen.").replace("full body visible from head to shoes", "visible from head to knees"),
        },
        {
          pergunta: { pt: ["QUEM FUROU A", "FILA", "?"] }, culpado: 3, posX: [0.225,0.425,0.625,0.825], numY: [0.2,0.15,0.14,0.18], pista: [0.625,0.56],
          historia: { pt: "Quem furou a fila? Na padaria, cada cliente pega uma senha ao entrar. Alguém passou na frente dos outros." },
          explicacao: { pt: "As senhas vão em ordem: vinte e um, vinte e dois, e depois deveria vir o vinte e três. Ele tem a trinta e cinco e está na frente." },
          explicacaoTela: { pt: "As senhas vão em ordem: 21, 22 e depois viria a 23. Ele tem a 35 e está na frente." },
          cena: cena("Inside a bright Brazilian bakery with a counter of bread on the far left edge. Four cartoon customers standing in a queue line, each holding up a big white square paper ticket with a large bold black number, from left to right the tickets read exactly: 21, 22, 35, 23. First an old lady, second a man in a cap, third a man in a suit whistling and looking away, fourth a woman with a child's backpack looking annoyed at him.", false),
        },
      ],
    },
    {
      id: "dificil", cor: "#EF4444",
      casos: [
        {
          pergunta: { pt: ["QUEM ESTÁ", "MENTINDO", "?"] }, culpado: 2, posX: [0.245,0.585,0.77], numY: [0.2,0.13,0.32], pista: [0.47,0.54],
          vozesSuspeitos: ["vf", "m", "cm"],
          historia: { pt: "Quem está mentindo? Ontem, às oito da noite, faltou luz no bairro inteiro. Nessa hora, o bolo da festa sumiu." },
          falas: { pt: ["Eu estava lendo com uma vela acesa.", "Eu estava vendo a novela na televisão.", "Eu já estava dormindo."] },
          explicacao: { pt: "Sem luz, a televisão não liga. Não dava para ver novela nenhuma." },
          cena: cena("A Brazilian neighborhood street in daytime in front of a house gate decorated with party balloons, an empty cake stand with crumbs on a small table in front. Three cartoon neighbors: on the left an old lady with glasses holding a book, in the middle a man in a football jersey holding a TV remote control, on the right a boy in pajamas yawning."),
        },
        {
          pergunta: { pt: ["QUEM PEGOU O", "BILHETE", "?"] }, culpado: 1, posX: [0.25,0.565,0.76], numY: [0.14,0.17,0.12], pista: [0.38,0.76],
          vozesSuspeitos: ["m", "f", "m"],
          historia: { pt: "Quem pegou o bilhete? A vovó guardou o bilhete premiado da loteria dentro de um livro, e ele sumiu." },
          falas: { pt: ["Eu vi o bilhete ontem, entre as páginas sete e oito.", "Eu nem abri o livro. Estava lavando a louça.", "Eu só tirei o pó da estante."] },
          falasTela: { pt: ["Eu vi o bilhete ontem, entre as páginas 7 e 8.", "Eu nem abri o livro. Estava lavando a louça.", "Eu só tirei o pó da estante."] },
          explicacaoTela: { pt: "As páginas 7 e 8 são a frente e o verso da mesma folha. Não dá para guardar nada entre elas." },
          explicacao: { pt: "As páginas sete e oito são a frente e o verso da mesma folha. Não dá para guardar nada entre elas." },
          cena: cena("A cozy bright living room with a bookshelf; an open book lies on a small table in front. Three cartoon adults: on the left a man in a green shirt pointing at the book, in the middle a woman wearing yellow rubber dish gloves, on the right a man holding a feather duster."),
        },
        {
          pergunta: { pt: ["QUEM NÃO PAGOU A", "CONTA", "?"] }, culpado: 2, posX: [0.215,0.5,0.785], numY: [0.22,0.21,0.25], pista: null,
          vozesSuspeitos: ["f", "m", "vm"],
          historia: { pt: "Quem não pagou a conta? O dono da pousada cobrou três hóspedes. Todos garantem que já pagaram." },
          falas: { pt: ["Eu paguei no dia trinta de abril.", "Eu paguei no dia trinta e um de junho.", "Eu paguei no dia trinta e um de julho."] },
          falasTela: { pt: ["Eu paguei no dia 30 de abril.", "Eu paguei no dia 31 de junho.", "Eu paguei no dia 31 de julho."] },
          explicacaoTela: { pt: "Junho só tem 30 dias. Abril, junho, setembro e novembro nunca chegam ao 31." },
          explicacao: { pt: "Junho só tem trinta dias. Abril, junho, setembro e novembro nunca chegam ao trinta e um." },
          cena: cena("The reception of a small colorful Brazilian beach inn with a wooden counter, a bell and a key rack on the wall. Three cartoon guests with suitcases: on the left a woman in a sun hat, in the middle a man in a floral shirt holding a wallet and smiling confidently, on the right an old man with a white mustache."),
        },
        {
          pergunta: { pt: ["QUEM ABRIU O", "COFRE", "?"] }, culpado: 2, posX: [0.345,0.52,0.725], numY: [0.24,0.15,0.19], pista: null,
          vozesSuspeitos: ["vf", "m", "f"],
          historia: { pt: "Quem abriu o cofre? No domingo de manhã, o cofre da padaria foi aberto. Só três funcionários têm a chave." },
          falas: { pt: ["Eu estava na missa das nove.", "Eu estava no banco, falando com o gerente.", "Eu estava na feira, comprando rosquinha."] },
          explicacao: { pt: "Banco não abre no domingo. Não tinha gerente nenhum para conversar." },
          cena: cena("Inside a bright bakery back office with an open empty metal safe on the left edge. Three cartoon bakery employees in aprons: on the left an old lady with a small cross necklace, in the middle a man with a mustache adjusting his collar nervously, on the right a young woman holding a paper bag with a fried pastry."),
        },
      ],
    },
    {
      id: "impossivel", cor: "#A855F7",
      casos: [
        {
          pergunta: { pt: ["QUEM PEGOU O", "RELÓGIO", "?"] }, culpado: 2, posX: [0.265,0.5,0.735], numY: [0.22,0.25,0.27], pista: [0.12,0.17],
          vozesSuspeitos: ["m", "m", "m"],
          historia: { pt: "Quem pegou o relógio? Num navio japonês, o relógio de ouro do capitão sumiu enquanto ele tomava banho." },
          falas: { pt: ["Eu estava na cozinha, preparando o jantar.", "Eu estava arrumando a bandeira, que estava de cabeça para baixo.", "Eu estava lá embaixo, consertando o motor."] },
          explicacao: { pt: "A bandeira do Japão é um círculo vermelho no centro. De cabeça para baixo, ela fica igualzinha." },
          cena: cena("The deck of a ship at sea on a sunny day, with a mast on the left edge flying the flag of Japan (white rectangle with a red circle in the center). Three cartoon crew members: on the left a cook in a white chef hat and apron holding a ladle, in the middle a sailor in a striped shirt and sailor cap holding a rope, on the right a mechanic in a blue jumpsuit with grease stains holding a wrench."),
        },
        {
          pergunta: { pt: ["QUEM É O", "FANTASMA", "?"] }, culpado: 4, posX: [0.15,0.385,0.62,0.85], numY: [0.18,0.2,0.22,0.18], pista: [0.85,0.93],
          historia: { pt: "Quem é o fantasma? Na festa à fantasia, um dos convidados não é deste mundo. Olhe com muita atenção." },
          explicacao: { pt: "Olhe o chão: todos têm sombra, menos ele. Onde bate luz num corpo, sempre aparece sombra." },
          cena: cena("A sunny backyard costume party with colorful flags, light flat ground. Four cartoon guests in costumes standing in strong sunlight: a pirate, a superhero with a cape, a fairy with wings, and a cowboy. The pirate, the superhero and the fairy each cast a clear dark shadow on the ground to the right of their feet. The cowboy on the far right casts absolutely no shadow at all, the ground around his feet is completely plain and bright."),
        },
      ],
    },
  ],
  // Shorts: 1 caso por Short (até 50 s), depois da estreia. [nº do caso, gancho]
  shorts: [
    [1, "QUEM TOMOU O AÇAÍ?"],
    [7, "QUEM NÃO FOI À PRAIA?"],
    [9, "QUEM FUROU A FILA?"],
    [15, "QUEM É O FANTASMA?"],
  ],
  // Miniaturas: 3 modelos diferentes para o A/B (ver pesquisa/analises/2026-12-23-concorrentes-detetive.md)
  thumbs: {
    pt: [
      { modelo: "caso", caso: 7 },
      { modelo: "falas", caso: 10, pergunta: ["FALTOU LUZ. QUEM", "MENTE", "?"], baloes: ["EU LIA", "VIA TV", "DORMIA"] },
      { modelo: "grade", casos: [1, 9, 7, 15], rotulos: ["AÇAÍ?", "FILA?", "PRAIA?", "FANTASMA?"], selo: ["15", "CASOS"] },
    ],
  },
  meta: {
    pt: {
      titulo: "🕵️ 15 Enigmas de Detetive: Só 4% RESOLVEM | Do Fácil ao Impossível",
      abre: "Você tem olho de detetive? São 15 casos, do fácil ao impossível. Em cada um, você tem 10 segundos para achar a pista e apontar o número certo. Quantos você resolve?",
      hashtags: "#enigmas #detetive #quiz",
      tags: ["enigmas de detetive", "enigmas", "detetive", "quem é o culpado", "enigmas visuais", "charadas", "teste de qi", "desafio de detetive", "quiz", "enigmas com resposta", "raciocínio lógico", "choque mental"],
    },
  },
};
