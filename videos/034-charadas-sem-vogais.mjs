// 034 — CHARADAS COM A RESPOSTA SEM AS VOGAIS (formato "semvogais", variante charada). Só PT.
// Longo de SÁBADO 23/01 18h (experimento longo-no-sabado, 2º teste). Tema do 012 (melhor retenção do canal) com mecânica nova:
//  - a charada é lida e fica num cartão na tela; a resposta aparece em letras sem vogais como dica; o emoji só surge na revelação;
//  - aberturaDireta: a 1ª charada já está na tela no quadro 0 e a intro curta é falada junto com ela;
//  - 1º item = pegadinha curta (meses com 28 dias) para a revelação vir cedo; 2º (~20 s) = Melancia, charada clássica divertida;
//  - escada + ganchos a cada bloco + bloco de pegadinhas + rodada final prometida na intro.
// Nenhuma charada repete o 012.
const Q = (e, q, resp, cur) => ({ e, q: { pt: q }, pt: [resp, cur] });

export default {
  id: "034", formato: "semvogais", fps: 24, musica: "treasure-hunt.mp3", idiomas: ["pt"], contaShort: 4,
  vozes: { pt: "pt-BR-AntonioNeural" },
  emojiIntro: "🤔",
  cor: ["#3a0d5c", "#8a2be2"],
  conta: [7, 7, 6, 6, 6, 6, 5, 5],
  aberturaDireta: true,
  escada: true,
  textos: {
    pt: {
      titulo: ["CHARADAS", "SEM VOGAIS"],
      intro: "Sessenta charadas, e a resposta sem vogais é a dica. Valendo!",
      blocos: ["Aquecimento", "Dentro de casa", "Natureza", "Na cozinha", "Pegadinhas", "Corpo e bichos", "Difíceis", "Rodada final"],
      ganchos: [
        "Esse foi o aquecimento. Agora as charadas estão escondidas dentro da sua casa!",
        "Se você acertou tudo em casa, vamos ver lá fora, na natureza.",
        "Agora vai dar fome. Charadas da cozinha!",
        "Metade do caminho! O próximo bloco é só de pegadinhas. Pense duas vezes antes de responder!",
        "Quantas pegadinhas te pegaram? Agora o corpo humano e os bichos.",
        "Faltam dois blocos. Daqui pra frente só para quem é bom de lógica!",
        "Último bloco antes da rodada final. Conte seus pontos!",
        "",
      ],
      final: "Chegou a rodada final! Sete charadas que quase ninguém acerta. Se você acertar três, já é gênio. Valendo!",
      outro: "E aí, quantas das sessenta charadas você acertou? E na rodada final? Conta aqui nos comentários e se inscreva no Choque Mental!",
    },
  },
  blocos: [
    [
      Q("📅", "Quantos meses do ano têm vinte e oito dias?", "Todos", "Pegadinha! Todos os meses têm pelo menos vinte e oito dias."),
      Q("🍉", "É verde, mas não é capim. É branca, mas não é papel. É vermelha, mas não é sangue.", "Melancia", "Verde por fora, branca na casca e vermelha por dentro."),
      Q("☁️", "Voa sem ter asas e chora sem ter olhos.", "Nuvem", "A nuvem flutua no céu e a chuva são as lágrimas dela."),
      Q("🔥", "Quanto mais você alimenta, mais ele cresce. Mas se der água, ele morre.", "Fogo", "O fogo cresce com lenha e se apaga com água."),
      Q("🐌", "Anda bem devagar e leva a casa nas costas.", "Caracol", "A concha do caracol cresce junto com ele."),
      Q("✂️", "Tem duas pernas, mas não anda. Corta, mas não é faca.", "Tesoura", "As duas lâminas da tesoura são as pernas dela."),
      Q("🌈", "Aparece depois da chuva e tem sete cores.", "Arco-íris", "O arco-íris aparece quando a luz do sol atravessa as gotas de chuva."),
      Q("🪜", "Sobe e desce, mas nunca sai do lugar.", "Escada", "A escada fica parada, quem sobe e desce é você."),
    ],
    [
      Q("🧹", "Dança pela casa inteira e depois dorme num canto, de cabeça para cima.", "Vassoura", "Depois de varrer, a vassoura descansa encostada num canto."),
      Q("🕯️", "Quanto mais tempo fica acesa, menor ela fica.", "Vela", "A cera da vela derrete enquanto ela queima."),
      Q("⏰", "Toca, mas não é música. Acorda todo mundo, mas nunca dorme.", "Despertador", "O despertador passa a noite acordado só para tocar de manhã."),
      Q("🛗", "Sobe e desce o prédio inteiro sem subir um degrau.", "Elevador", "O elevador leva você ao último andar sem um degrau."),
      Q("🧽", "É cheia de buracos, mas ainda segura água.", "Esponja", "Os buracos da esponja é que guardam a água."),
      Q("🪣", "Desce vazio e sobe cheio.", "Balde", "O balde desce vazio no poço e volta cheio de água."),
      Q("🛏️", "Tem cabeceira, tem pé e tem quatro pernas, e você passa a noite com ela.", "Cama", "A cama tem cabeceira e pé, mas não tem cabeça."),
      Q("👓", "Tem pernas, mas não anda, e mora em cima do seu nariz.", "Óculos", "As hastes dos óculos também são chamadas de pernas."),
    ],
    [
      Q("💨", "Passa na frente do sol e não faz sombra.", "Vento", "O vento é invisível, então não faz sombra nenhuma."),
      Q("🌕", "É sempre a mesma, mas muda de cara toda semana.", "Lua", "As fases da lua mudam mais ou menos a cada sete dias."),
      Q("☄️", "Tem uma cauda enorme e passeia pelo céu, mas não é bicho.", "Cometa", "A cauda do cometa é feita de gelo e poeira."),
      Q("🌙", "Chega sem ser chamada, vai embora sem avisar e volta todo dia.", "Noite", "A noite chega e vai embora sem ninguém chamar."),
      Q("🌵", "Tem espinhos, mas não é rosa. Guarda água, mas não é garrafa.", "Cacto", "O cacto guarda água para sobreviver no deserto."),
      Q("🍄", "Tem chapéu, mas não tem cabeça. Tem pé, mas não usa sapato.", "Cogumelo", "A parte de cima do cogumelo se chama chapéu."),
      Q("🪵", "Tem muitos anéis, mas nenhum dedo.", "Tronco", "Cada anel do tronco de uma árvore é um ano de vida."),
      Q("🪁", "Voa sem ter asas, mas só se tiver vento e linha.", "Pipa", "A pipa também é chamada de papagaio ou raia."),
    ],
    [
      Q("🥥", "Tem água, mas não é poço. Tem casca, mas não é ovo. E mora no alto da palmeira.", "Coco", "Um coco verde pode ter mais de meio litro de água."),
      Q("🧅", "Tem várias camadas, mas não é bolo. Faz chorar, mas não é triste.", "Cebola", "A cebola solta um gás que faz os olhos lacrimejarem."),
      Q("🍐", "Verde por fora, branca por dentro. Se quer saber o que é, espera!", "Pera", "Estava na charada: es-pera!"),
      Q("🥚", "Precisa ser quebrado antes de ser usado.", "Ovo", "Ninguém faz omelete sem quebrar o ovo."),
      Q("🥔", "Tem olhos, mas não enxerga, e nasce debaixo da terra.", "Batata", "Os olhos da batata são os brotos de onde nasce uma planta nova."),
      Q("🍌", "Vem num pijama amarelo e o macaco adora.", "Banana", "A banana é uma das frutas mais consumidas do mundo."),
      Q("🍿", "Pula na panela e fica branquinha quando esquenta.", "Pipoca", "O milho de pipoca estoura porque a água dentro dele vira vapor."),
      Q("🍩", "Tem um buraco no meio e todo mundo quer comer.", "Rosquinha", "A rosquinha tem buraco para assar por igual."),
    ],
    [
      Q("⚖️", "O que pesa mais: um quilo de algodão ou um quilo de ferro?", "Os dois", "Pegadinha! Um quilo é um quilo, os dois pesam igual."),
      Q("🦜", "Um papagaio verde caiu no Mar Vermelho. Como ele saiu?", "Molhado", "Pegadinha! O Mar Vermelho não é vermelho e o papagaio saiu molhado."),
      Q("🐓", "Um galo botou um ovo em cima do telhado. Para que lado o ovo caiu?", "Nenhum lado", "Pegadinha! Galo não bota ovo."),
      Q("🚢", "Quantos animais de cada espécie Moisés levou na arca?", "Nenhum", "Pegadinha! Quem levou os animais na arca foi Noé, não Moisés."),
      Q("❌", "Qual é a palavra que todo mundo fala errado?", "Errado", "Todo mundo fala a palavra errado, e fala certinho."),
      Q("✈️", "Um avião caiu bem na fronteira entre dois países. Em qual deles enterram os sobreviventes?", "Em nenhum", "Pegadinha! Sobrevivente não se enterra."),
      Q("6️⃣", "Que número fica maior quando você vira de cabeça para baixo?", "Seis", "O seis de cabeça para baixo vira nove."),
    ],
    [
      Q("🦷", "Tem raiz, mas não é planta. Tem coroa, mas não é rei.", "Dente", "A parte do dente que aparece se chama coroa e a de dentro, raiz."),
      Q("❤️", "Bate o dia inteiro, mas não tem mãos.", "Coração", "O coração bate mais de cem mil vezes por dia."),
      Q("💇", "Cresce sem ser regado e você corta de vez em quando.", "Cabelo", "O cabelo cresce cerca de um centímetro por mês."),
      Q("🦵", "Tem barriga, mas não come. Tem joelho, mas não reza.", "Perna", "A barriga da perna é o nome popular da panturrilha."),
      Q("🦉", "Dorme de dia, acorda de noite e quase dá uma volta com a cabeça.", "Coruja", "A coruja consegue virar a cabeça três quartos de uma volta."),
      Q("🦶", "Quando você está de pé, ele está deitado.", "Pé", "Você fica em pé, e o seu pé fica deitado no chão."),
      Q("🫁", "É mais leve que uma pena, mas nem o homem mais forte segura por muito tempo.", "Fôlego", "Ninguém consegue prender a respiração por muito tempo."),
    ],
    [
      Q("🎂", "Sobe, sobe e nunca desce.", "Idade", "A idade só aumenta, nunca diminui."),
      Q("🧨", "Quanto mais curto fica, mais perigoso é.", "Pavio", "Quando o pavio acaba, a bomba estoura."),
      Q("🌡️", "Quanto mais calor faz, mais alto ele sobe.", "Termômetro", "O líquido do termômetro se dilata com o calor e sobe."),
      Q("♟️", "Tem rei, rainha e cavalos, mas ninguém monta e ninguém manda.", "Xadrez", "O xadrez tem mais de mil e quinhentos anos."),
      Q("✉️", "Dá a volta ao mundo sem sair do cantinho.", "Selo", "O selo viaja o mundo inteiro grudado no canto do envelope."),
      Q("📯", "Quanto mais você aperta, mais ela grita.", "Buzina", "A buzina só grita quando alguém aperta."),
      Q("🎈", "Quanto mais você enche, mais leve ele fica.", "Balão", "Cheio de gás hélio, o balão fica mais leve que o ar e sobe."),
    ],
    [
      Q("🪚", "Tem dentes de ferro e come madeira.", "Serrote", "Os dentes do serrote cortam a madeira no vai e vem."),
      Q("🍵", "Entra seco, sai molhado, e quanto mais tempo fica, mais forte fica.", "Chá", "Quanto mais tempo o saquinho fica na água, mais forte o chá."),
      Q("🪨", "É preto quando você compra, vermelho quando usa e cinza quando joga fora.", "Carvão", "Carvão preto, brasa vermelha e cinza no fim."),
      Q("⚓", "Você joga quando quer usar e recolhe quando não precisa mais.", "Âncora", "O navio joga a âncora para ficar parado."),
      Q("💪", "Você pode pegar com a mão esquerda, mas nunca com a mão direita.", "Cotovelo direito", "Tente pegar o cotovelo direito com a mão direita. Não dá!"),
      Q("🤝", "Você só consegue manter depois de dar.", "Palavra", "Quem dá a palavra tem que cumprir."),
      Q("🔤", "Qual é o fim de tudo?", "Letra O", "A palavra tudo termina com a letra O!"),
    ],
  ],
  shorts: [
    [4, 0, 3, "99% CAEM NESSAS PEGADINHAS!"],
    [7, 0, 3, "SÓ GÊNIOS ACERTAM ESSAS CHARADAS!"],
    [0, 0, 3, "O QUE É, O QUE É?"],
    [5, 0, 3, "CHARADAS QUE QUASE NINGUÉM ACERTA!"],
  ],
  thumbs: {
    pt: [
      { faixa: ["O QUE É,", "O QUE É?"], nome: "MELANCIA", emoji: "🤔", dica: "SEM AS\nVOGAIS!", selo: "60 CHARADAS", cor: ["#3a0d5c", "#8a2be2"] },
      // A, B e C finais = DG-034-A/B/C em src/data/thumbs-desafio.json (pesquisa/analises/2026-12-20-concorrentes-charadas.md).
      // Depois do render, thumb.png é substituída pela DG-034-A.
    ],
  },
  metadados: {
    pt: {
      titulo: "60 Charadas Difíceis que Vão Quebrar sua Cabeça 🤔 | O Que É, O Que É?",
      titulosAB: [
        "60 Charadas Difíceis que Vão Quebrar sua Cabeça 🤔 | O Que É, O Que É?",
        "Quantas Dessas 60 Charadas Você Acerta? 🤔 | O Que É, O Que É?",
        "99% Erram Essas Charadas 🧠 | 60 Charadas com Pegadinhas | Teste seu QI",
      ],
      abre: "🤔 60 charadas do fácil ao impossível, com a resposta sem as vogais como dica. Tem um bloco só de pegadinhas e uma rodada final que quase ninguém acerta. Anote os pontos!",
      hashtags: "#charadas #oqueeoquee #pegadinhas #choquemental",
      tags: ["charadas", "o que é o que é", "charadas com resposta", "pegadinhas", "adivinhas", "teste seu cérebro", "quiz", "enigmas", "sem as vogais", "choque mental"],
    },
  },
};
