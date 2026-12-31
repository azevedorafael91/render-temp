// 035 — ADIVINHE A COMIDA PELOS EMOJIS (formato "semvogais", variante soma: emoji + emoji = ?). Só PT.
// Longo de SÁBADO 26/12 18h (data do usuário: ver o resultado antes de 31/12). Etapa 0: pesquisa/analises/2026-12-21-concorrentes-035.md
// (Universo Quiz "Adivinhe 30 COMIDAS pelos EMOJIS" 8,1 mi; Detona Quiz 8,8 mi; Quiz Dino 7,2 mi).
//  - cada item mostra dois emojis somados; a resposta sem vogais fica embaixo como dica; na revelação entra o emoji da comida;
//  - aberturaDireta: o 1º desafio (🐶 + 🔥) já está na tela no quadro 0;
//  - escada do fácil ao impossível + ganchos + rodada final de nomes "malucos" (pé de moleque, olho de sogra…);
//  - os 6 pares da miniatura B e o 🍚+🐟 da C estão no vídeo (blocos 1).
// [emoji da resposta, [soma], resposta, curiosidade]
const S = (e, s, resp, cur) => ({ e, s, pt: [resp, cur] });

export default {
  id: "035", formato: "semvogais", fps: 24, musica: "oats-with-sugar.mp3", idiomas: ["pt"], contaShort: 4,
  vozes: { pt: "pt-BR-FranciscaNeural" },
  emojiIntro: "🍔",
  cor: ["#0b4a6e", "#0ea5e9"],
  conta: [7, 7, 6, 6, 6],
  aberturaDireta: true,
  escada: true,
  textos: {
    pt: {
      titulo: ["ADIVINHE A", "COMIDA"],
      intro: "Cinquenta comidas escondidas nos emojis! Junte os dois e diga o nome. Valendo!",
      blocos: ["Aquecimento", "Lanches", "Doces", "Comida brasileira", "Rodada final"],
      ganchos: [
        "Esse foi o aquecimento! Agora vêm os lanches, e vai dar fome.",
        "Hora da sobremesa! Dez doces escondidos nos emojis.",
        "Metade do caminho! Agora só comida brasileira. Quero ver se você conhece!",
        "Último bloco antes da rodada final. Conte seus pontos!",
        "",
      ],
      final: "Chegou a rodada final! Dez comidas com nomes malucos que quase ninguém acerta. Se você acertar cinco, é mestre dos emojis. Valendo!",
      outro: "E aí, quantas das cinquenta comidas você acertou? E na rodada final? Conta aqui nos comentários e se inscreva no Choque Mental para o próximo desafio!",
    },
  },
  blocos: [
    [ // 1 Aquecimento
      S("🌭", ["🐶", "🔥"], "Cachorro quente", "Cachorro mais quente dá cachorro-quente! O nome veio dos Estados Unidos, onde a salsicha era chamada de cachorrinho."),
      S("🍨", ["🍓", "🍦"], "Sorvete de morango", "Morango mais sorvete! É um dos três sabores mais vendidos do mundo, junto com chocolate e baunilha."),
      S("🍣", ["🍚", "🐟"], "Sushi", "Arroz mais peixe dá sushi! No começo, o arroz servia só para conservar o peixe e era jogado fora."),
      S("🍿", ["🌽", "💥"], "Pipoca", "Milho que explode vira pipoca! O grão estoura porque a água de dentro vira vapor."),
      S("🧃", ["🍊", "💧"], "Suco de laranja", "Laranja mais água, suco de laranja! O Brasil é o maior produtor de suco de laranja do mundo."),
      S("🧀", ["🍞", "🧀"], "Pão de queijo", "Pão mais queijo! O pão de queijo nasceu em Minas Gerais e é feito com polvilho, sem farinha de trigo."),
      S("🍰", ["🎂", "🥕"], "Bolo de cenoura", "Bolo mais cenoura! E no Brasil ele quase sempre vem com cobertura de chocolate."),
      S("🥤", ["🍌", "🥛"], "Vitamina de banana", "Banana mais leite dá vitamina de banana, o café da manhã de muita gente."),
      S("🍫", ["🥛", "🍫"], "Achocolatado", "Leite mais chocolate! O achocolatado em pó chegou às prateleiras do Brasil nos anos cinquenta."),
      S("🥫", ["🍅", "🥫"], "Molho de tomate", "Tomate na lata, molho de tomate! O tomate já foi considerado venenoso na Europa."),
    ],
    [ // 2 Lanches
      S("🍔", ["🍔", "🥗"], "X-salada", "Hambúrguer mais salada! O X vem do inglês cheese, que soa como xis."),
      S("🍗", ["🐔", "🦵"], "Coxinha", "Galinha mais perna: coxa, coxinha! Ela tem esse formato para lembrar uma coxa de frango."),
      S("🥪", ["🧀", "🔥"], "Queijo quente", "Queijo mais fogo, queijo quente! O lanche mais rápido de fazer na frigideira."),
      S("🥟", ["🥟", "🐄"], "Pastel de carne", "Pastel mais boi! O pastel de feira foi popularizado pelos imigrantes japoneses e chineses em São Paulo."),
      S("🧅", ["🧅", "💍"], "Anéis de cebola", "Cebola mais anel! São rodelas de cebola empanadas e fritas."),
      S("🥖", ["🥖", "🧄"], "Pão de alho", "Pão mais alho, o queridinho do churrasco!"),
      S("🍳", ["🥚", "🥓"], "Ovos com bacon", "Ovo mais bacon, o café da manhã clássico dos americanos."),
      S("🍕", ["🍕", "🐔"], "Pizza de frango", "Pizza mais galinha! No Brasil, ela quase sempre vem com requeijão."),
      S("🌽", ["🌽", "🧈"], "Milho com manteiga", "Milho mais manteiga, o lanche das festas juninas e da praia."),
      S("🌮", ["🇲🇽", "🌯"], "Taco", "México mais enrolado: o taco! No México, ele é feito com tortilha de milho."),
    ],
    [ // 3 Doces
      S("🍎", ["🍎", "❤️"], "Maçã do amor", "Maçã mais amor! Ela é coberta de calda de açúcar vermelha."),
      S("🍫", ["🍫", "🪖"], "Brigadeiro", "Chocolate mais militar: brigadeiro! O doce ganhou o nome de um brigadeiro que era candidato a presidente em 1945."),
      S("🍮", ["🥛", "🍮"], "Pudim de leite", "Leite mais pudim! O pudim de leite condensado é um dos doces mais pedidos do Brasil."),
      S("🥧", ["🍓", "🥧"], "Torta de morango", "Morango mais torta, a sobremesa de aniversário de muita gente."),
      S("🥥", ["🥥", "🍬"], "Cocada", "Coco mais doce dá cocada! A receita chegou ao Brasil ainda no tempo colonial."),
      S("🍯", ["🍞", "🍯"], "Pão de mel", "Pão mais mel! O pão de mel veio da Europa, onde é feito há séculos."),
      S("🎂", ["🎂", "🍫"], "Bolo de chocolate", "Bolo mais chocolate, o bolo de aniversário mais pedido."),
      S("🍭", ["☁️", "🍬"], "Algodão-doce", "Nuvem mais doce: algodão-doce! Ele é só açúcar derretido e girado bem rápido."),
      S("🍓", ["🍓", "🍫"], "Morango com chocolate", "Morango mais chocolate, o espetinho mais vendido nas feiras."),
      S("🍌", ["🍌", "🍬"], "Bananada", "Banana mais doce: bananada! É feita cozinhando banana com açúcar até virar um tijolinho."),
    ],
    [ // 4 Comida brasileira
      S("🥩", ["🐄", "🔥"], "Churrasco", "Boi mais fogo, churrasco! A tradição veio dos gaúchos, que assavam a carne no chão."),
      S("🍲", ["🫘", "🐷"], "Feijoada", "Feijão mais porco: feijoada! No Rio de Janeiro, ela é servida às quartas e aos sábados."),
      S("🍚", ["🍚", "🫘"], "Arroz com feijão", "Arroz mais feijão, a dupla que não sai da mesa do brasileiro."),
      S("🍲", ["🐟", "🥥"], "Moqueca", "Peixe mais coco dá moqueca! A versão baiana leva leite de coco e azeite de dendê."),
      S("🍰", ["🌽", "🍰"], "Bolo de milho", "Milho mais bolo, o rei das festas juninas."),
      S("🧀", ["🧀", "💑"], "Romeu e Julieta", "Queijo mais casal: Romeu e Julieta! É queijo com goiabada, um casal perfeito."),
      S("🍛", ["🐔", "🍚"], "Galinhada", "Galinha mais arroz dá galinhada, prato típico de Goiás."),
      S("🥘", ["🙈", "🐄"], "Escondidinho", "Escondido mais carne: escondidinho! A carne fica escondida embaixo do purê de mandioca."),
      S("🥖", ["🇫🇷", "🍞"], "Pão francês", "França mais pão! Mas o pãozinho francês foi inventado aqui no Brasil."),
      S("🥤", ["🎋", "💧"], "Caldo de cana", "Cana mais líquido: caldo de cana! Vai bem com pastel na feira."),
    ],
    [ // 5 Rodada final (nomes malucos)
      S("🥜", ["🦶", "👦"], "Pé de moleque", "Pé mais menino: pé de moleque! É um doce de amendoim com rapadura."),
      S("🥥", ["💋", "🥥"], "Beijinho", "Beijo mais coco: beijinho! O irmão branquinho do brigadeiro."),
      S("🍬", ["👁️", "👵"], "Olho de sogra", "Olho mais sogra! É uma ameixa recheada de doce de coco que parece um olho."),
      S("🍬", ["👍", "💍"], "Bem-casado", "Bem mais casamento: bem-casado! O doce é dado aos convidados para desejar um casamento feliz."),
      S("🥧", ["🇳🇱", "🥧"], "Torta holandesa", "Holanda mais torta! Mas ela foi criada em Campinas, no Brasil."),
      S("🍟", ["🥔", "🌾"], "Batata palha", "Batata mais palha: batata palha! Fininha e crocante, vai no estrogonofe."),
      S("🧀", ["🧀", "⛏️"], "Queijo minas", "Queijo mais mina: queijo minas! Ele vem de Minas Gerais."),
      S("🥟", ["🥟", "💨"], "Pastel de vento", "Pastel mais vento! É o pastel sem recheio, só a massa estufada."),
      S("🍩", ["😴", "🍩"], "Sonho", "Dormindo mais rosquinha: sonho! O doce recheado de creme da padaria."),
      S("🍫", ["🐱", "👅"], "Língua de gato", "Gato mais língua! É um chocolate fininho e comprido, com o formato da língua do gato."),
    ],
  ],
  shorts: [
    [4, 0, 3, "99% ERRAM ESSAS COMIDAS!"],
    [0, 0, 3, "ADIVINHE A COMIDA PELOS EMOJIS!"],
    [3, 0, 3, "SÓ BRASILEIRO ACERTA ESSAS!"],
    [2, 0, 3, "ADIVINHE O DOCE PELOS EMOJIS!"],
  ],
  thumbs: {
    pt: [
      { faixa: ["QUAL É A", "COMIDA?"], nome: "SUSHI", emoji: "🍣", dica: "PELOS\nEMOJIS!", selo: "50 COMIDAS", cor: ["#0b4a6e", "#0ea5e9"] },
      // A, B e C finais = DG-035-A/B/C em src/data/thumbs-desafio.json (soma 🐶+🔥, grade de pares, letras 🍚+🐟 = S_SH_).
      // Depois do render, thumb.png é substituída pela DG-035-A.
    ],
  },
  metadados: {
    pt: {
      titulo: "Adivinhe 50 Comidas pelos Emojis 🍔 | Quiz de Comidas",
      titulosAB: [
        "Adivinhe 50 Comidas pelos Emojis 🍔 | Quiz de Comidas",
        "Quantas Comidas Você Acerta pelos Emojis? 🧐 | 50 Desafios do Fácil ao Impossível",
        "99% Erram Essas Comidas pelos Emojis 🤯 | Quiz de Comidas",
      ],
      abre: "🍔 50 comidas escondidas em emojis, do fácil ao impossível: lanches, doces, comida brasileira e uma rodada final de nomes malucos. Junte os dois emojis e diga o nome! Anote os pontos.",
      hashtags: "#adivinheacomida #quizdeemojis #quiz #choquemental",
      tags: ["adivinhe a comida pelos emojis", "quiz de emojis", "adivinhe pelos emojis", "quiz de comidas", "adivinhe a comida", "desafio de emojis", "quiz", "teste seu cérebro", "comida brasileira", "choque mental"],
    },
  },
};
