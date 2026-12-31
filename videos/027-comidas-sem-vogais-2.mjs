// 027 — COMIDAS SEM AS VOGAIS 2 (formato "semvogais"): 80 comidas em 8 blocos, do fácil ao impossível.
// Continuação do 005, com nomes novos (nenhum repete o 005). Dica = emoji da comida (Twemoji). Só letras, emoji e a bolinha.
// Pedido de inscrição cedo (depois do bloco 2), na pausa do meio e no fim (regra cta-inscreva-se-cedo).
// Embalagem antes do roteiro: 3 títulos (A/B no Studio) + miniaturas A/B/C no molde de letras (vencedor dos A/B 005/006).
// Sem estrutura MrBeast (fica só no 023, experimento estrutura-mrbeast).
// [emoji, resposta PT, curiosidade PT, curiosidade EN, resposta EN (se diferente)]
const J = (e, nome, pt, en, nomeEn) => ({ e, pt: [nome, pt], en: [nomeEn ?? nome.normalize("NFD").replace(/[̀-ͯ]/g, ""), en] });

export default {
  id: "027", formato: "semvogais", fps: 24, musica: "oats-with-sugar.mp3",
  vozes: { pt: "pt-BR-FranciscaNeural", en: "en-US-AvaMultilingualNeural" },
  emojiIntro: "🍔",
  cor: ["#7a1d0a", "#e8562a"],
  conta: [7, 7, 6, 6, 6, 6, 5, 5],
  textos: {
    pt: {
      titulo: ["SEM", "VOGAIS"],
      intro: "Oitenta comidas, sem as vogais! Do café da manhã ao nível impossível, com direito a comida brasileira e frutos do mar. Quantas você consegue adivinhar? Pegue papel e caneta e anote seus pontos!",
      blocos: ["Café da Manhã", "Lanches Rápidos", "Doces e Sobremesas", "Frutas", "Comida Brasileira", "Comida do Mundo", "Frutos do Mar", "Impossível"],
      outro: "E aí, quantas das oitenta comidas você acertou? Conta aqui nos comentários e se inscreva no Choque Mental para o próximo desafio de comida!",
    },
    en: {
      titulo: ["NO", "VOWELS"],
      intro: "Eighty foods, with no vowels! From breakfast all the way to impossible, including Brazilian classics and seafood. How many can you guess? Grab a pen and keep score!",
      blocos: ["Breakfast", "Fast Snacks", "Sweets and Desserts", "Fruits", "Brazilian Food", "World Food", "Seafood", "Impossible"],
      outro: "So, how many out of eighty did you get? Tell us in the comments and subscribe to MindBlow for the next food challenge!",
    },
  },
  blocos: [
    [ // 1 Café da Manhã
      J("🥣", "Cereal", "O primeiro cereal matinal foi criado em 1894 pelos irmãos Kellogg como alimento para pacientes de um sanatório nos Estados Unidos.", "The first breakfast cereal was created in 1894 by the Kellogg brothers as food for patients at a sanatorium in the United States."),
      J("🧈", "Manteiga", "A manteiga é feita batendo a nata do leite até separar a gordura do líquido, chamado soro de manteiga.", "Butter is made by churning cream until the fat separates from the liquid, called buttermilk.", "Butter"),
      J("🥛", "Leite", "Uma vaca leiteira pode produzir mais de vinte e cinco litros de leite por dia.", "A dairy cow can produce more than twenty-five liters of milk a day.", "Milk"),
      J("🍳", "Omelete", "O nome vem do francês 'omelette', e o prato já aparece em receitas européias desde o século dezesseis.", "The name comes from the French 'omelette', and the dish appears in European recipes as far back as the sixteenth century.", "Omelette"),
      J("🧃", "Suco", "O suco de laranja só se tornou popular nos Estados Unidos depois que cientistas criaram a versão concentrada congelada, na década de 1940.", "Orange juice only became popular in the United States after scientists created frozen concentrate in the 1940s.", "Juice"),
      J("☕", "Café", "O Brasil é o maior produtor e exportador de café do mundo há mais de cento e cinquenta anos.", "Brazil has been the world's largest coffee producer and exporter for more than one hundred fifty years.", "Coffee"),
      J("🫓", "Tapioca", "A tapioca é feita da fécula da mandioca e é um dos cafés da manhã mais tradicionais do Nordeste brasileiro.", "Tapioca is made from cassava starch and is one of the most traditional breakfasts in northeastern Brazil.", "Tapioca"),
      J("🍫", "Achocolatado", "O achocolatado em pó foi criado para dar sabor ao leite de crianças que não queriam beber puro.", "Chocolate milk powder was created to flavor milk for children who didn't want to drink it plain.", "Chocolate Milk"),
      J("🌾", "Granola", "A granola foi inventada no século dezenove nos Estados Unidos como alimento de saúde em um sanatório.", "Granola was invented in the nineteenth century in the United States as a health food at a sanatorium.", "Granola"),
      J("🍚", "Mingau", "O mingau de aveia é um dos alimentos mais antigos da humanidade, consumido há milhares de anos.", "Oatmeal porridge is one of humanity's oldest foods, eaten for thousands of years.", "Porridge"),
    ],
    [ // 2 Lanches Rápidos
      J("🍗", "Nugget", "O nugget de frango foi criado por um pesquisador da Universidade Cornell, nos Estados Unidos, na década de 1950.", "The chicken nugget was created by a researcher at Cornell University in the United States in the 1950s.", "Chicken Nugget"),
      J("🥤", "Milk-shake", "A palavra milk-shake apareceu pela primeira vez em 1885, mas na época era uma bebida alcoólica, não a sobremesa gelada de hoje.", "The word milkshake first appeared in 1885, but back then it was an alcoholic drink, not today's cold dessert.", "Milkshake"),
      J("🍟", "Batata Palha", "A batata palha é feita de tiras finíssimas de batata fritas até ficarem bem crocantes.", "Shoestring fries are made from very thin potato strips fried until extra crispy.", "Shoestring Fries"),
      J("🍗", "Coxinha", "A coxinha surgiu em São Paulo no século dezenove e tem esse formato para imitar uma coxa de frango.", "The coxinha originated in São Paulo in the nineteenth century and is shaped to resemble a chicken leg.", "Coxinha"),
      J("🫓", "Esfirra", "A esfirra chegou ao Brasil com os imigrantes libaneses e sírios no início do século vinte.", "The esfiha arrived in Brazil with Lebanese and Syrian immigrants in the early twentieth century.", "Esfiha"),
      J("🥖", "Churros", "O churros é frito e depois passado no açúcar com canela, e é muito popular em festas de rua no Brasil e na Espanha.", "Churros are fried and then rolled in cinnamon sugar, and are very popular at street fairs in Brazil and Spain.", "Churros"),
      J("🧀", "Nachos", "Os nachos foram criados em 1943 por um cozinheiro mexicano chamado Ignacio Nacho Anaya.", "Nachos were created in 1943 by a Mexican cook named Ignacio 'Nacho' Anaya.", "Nachos"),
      J("🍞", "Pão de Queijo", "O pão de queijo tem origem em Minas Gerais e é feito com fécula de mandioca, por isso não tem glúten.", "Pão de queijo originated in Minas Gerais and is made with cassava starch, so it's naturally gluten-free.", "Brazilian Cheese Bread"),
      J("🥪", "Misto Quente", "O misto quente é a versão brasileira do sanduíche grelhado de presunto e queijo.", "Misto quente is the Brazilian version of the grilled ham and cheese sandwich.", "Grilled Ham and Cheese"),
      J("🍔", "X-Tudo", "O X vem da pronúncia da palavra inglesa 'cheese', usada nos lanches cheios de ingredientes das lanchonetes brasileiras.", "The X comes from the way Brazilians pronounce the English word 'cheese', used for loaded burgers piled with extra ingredients.", "Loaded Cheeseburger"),
    ],
    [ // 3 Doces e Sobremesas
      J("🍬", "Brigadeiro", "O brigadeiro ganhou esse nome em homenagem ao brigadeiro Eduardo Gomes, candidato a presidente do Brasil em 1945.", "The brigadeiro is named after Brigadier Eduardo Gomes, a Brazilian presidential candidate in 1945.", "Brigadeiro"),
      J("🥥", "Beijinho", "O beijinho é feito de leite condensado com coco e costuma ser enfeitado com um cravo em cima.", "The beijinho is made from condensed milk and coconut and is traditionally topped with a clove.", "Beijinho"),
      J("🥜", "Paçoca", "A paçoca de amendoim tem origem indígena: a palavra vem do tupi e significa 'esfarelar'.", "Peanut paçoca has indigenous roots: the word comes from Tupi and means 'to crumble'.", "Paçoca"),
      J("🌰", "Pé-de-Moleque", "O pé-de-moleque é feito de amendoim torrado com rapadura ou açúcar derretido.", "Pé-de-moleque is made from roasted peanuts with melted raw sugar.", "Peanut Brittle"),
      J("🍰", "Cheesecake", "O cheesecake tem raízes na Grécia Antiga, onde já era servido aos atletas dos primeiros Jogos Olímpicos.", "Cheesecake has roots in Ancient Greece, where it was already served to athletes at the first Olympic Games.", "Cheesecake"),
      J("🍨", "Tiramisu", "Tiramisu significa 'me puxa para cima' em italiano, por causa do café e do cacau que dão energia.", "Tiramisu means 'pick me up' in Italian, thanks to the coffee and cocoa that give it a kick.", "Tiramisu"),
      J("🍫", "Mousse", "A mousse de chocolate é batida com ar para ficar com essa textura leve e aerada.", "Chocolate mousse is whipped with air to get its light, fluffy texture.", "Mousse"),
      J("🍮", "Pavê", "O pavê é feito em camadas de biscoito, creme e recheio, igual a um piso de ladrilhos, que em francês se chama 'pavé'.", "Pavê is built in layers of cookie and cream, just like a tiled floor, which in French is called 'pavé'.", "Pavê"),
      J("🍥", "Sagu", "O sagu brasileiro é feito com tapioca cozida em vinho e costuma ser servido com creme de leite no Natal.", "Brazilian sagu is made from tapioca pearls cooked in wine and is often served with cream at Christmas.", "Tapioca Pearl Pudding"),
      J("🍯", "Rapadura", "A rapadura é feita do caldo da cana de açúcar fervido até endurecer em blocos.", "Rapadura is made from sugarcane juice boiled down until it hardens into blocks.", "Raw Cane Sugar"),
    ],
    [ // 4 Frutas
      J("🍐", "Goiaba", "A goiaba é originária da América tropical e tem mais vitamina C do que a laranja.", "Guava is native to tropical America and has more vitamin C than an orange.", "Guava"),
      J("🍊", "Maracujá", "O maracujá é usado também como calmante natural, por causa das substâncias da casca e da polpa.", "Passion fruit is also used as a natural calming agent, thanks to compounds in its peel and pulp.", "Passion Fruit"),
      J("🥜", "Caju", "O fruto do cajueiro é a parte vermelha e carnuda; a castanha de caju cresce para fora dele.", "The cashew fruit is the red, fleshy part; the cashew nut actually grows outside of it.", "Cashew Fruit"),
      J("🍇", "Jabuticaba", "A jabuticaba nasce direto no tronco da árvore, e não nos ramos como a maioria das frutas.", "The jabuticaba grows straight out of the tree trunk, not on the branches like most fruit.", "Jabuticaba"),
      J("🍏", "Carambola", "A carambola tem o formato de estrela quando é cortada em rodelas, por isso o nome em inglês é 'star fruit'.", "Star fruit forms a star shape when sliced into rounds, which is where its English name comes from.", "Star Fruit"),
      J("🍒", "Lichi", "O lichi é originário da China e é cultivado há mais de dois mil anos.", "Lychee originated in China and has been grown there for more than two thousand years.", "Lychee"),
      J("🍓", "Framboesa", "A framboesa é parente do morango, mas por dentro é vazada, como um pequeno dedal.", "The raspberry is a strawberry relative, but it's hollow inside, like a tiny thimble.", "Raspberry"),
      J("🍑", "Figo", "O figo não é tecnicamente uma fruta: botanicamente, é uma flor que cresce voltada para dentro.", "The fig isn't technically a fruit: botanically, it's a flower that grows turned inward on itself.", "Fig"),
      J("🍇", "Ameixa", "A ameixa seca é rica em fibras e é usada há séculos como remédio natural para a digestão.", "Dried plums are rich in fiber and have been used for centuries as a natural digestive aid.", "Plum"),
      J("🍈", "Melão", "O melão é da mesma família da abóbora e do pepino.", "Cantaloupe is part of the same family as squash and cucumber.", "Cantaloupe"),
    ],
    [ // 5 Comida Brasileira
      J("🍲", "Feijoada", "A feijoada é tradicionalmente servida aos sábados e tem origem nas misturas de feijão preto com carnes.", "Feijoada is traditionally served on Saturdays and comes from mixing black beans with various meats.", "Feijoada"),
      J("🍲", "Moqueca", "A moqueca é feita com leite de coco e dendê na Bahia, e sem eles no Espírito Santo, onde usa urucum.", "Moqueca is made with coconut milk and palm oil in Bahia, but without them in Espírito Santo, which uses annatto instead.", "Moqueca Fish Stew"),
      J("🧆", "Acarajé", "O acarajé é feito de massa de feijão-fradinho frita no azeite de dendê e tem origem africana.", "Acarajé is made from black-eyed pea dough fried in palm oil and has African origins.", "Acarajé"),
      J("🍲", "Vatapá", "O vatapá é feito com pão, camarão seco, amendoim e leite de coco, e costuma acompanhar o acarajé.", "Vatapá is made with bread, dried shrimp, peanuts and coconut milk, and often comes alongside acarajé.", "Vatapá"),
      J("🥩", "Picanha", "A picanha é um corte típico brasileiro, pouco conhecido com esse nome fora da América do Sul.", "Picanha is a typically Brazilian cut, barely known by that name outside South America.", "Picanha Steak"),
      J("🍞", "Pão de Alho", "O pão de alho ficou popular nos rodízios de churrasco como entrada antes da carne.", "Garlic bread became popular at Brazilian steakhouses as a starter before the meat.", "Garlic Bread"),
      J("🌾", "Farofa", "A farofa é feita de farinha de mandioca torrada e acompanha quase todo almoço brasileiro.", "Farofa is made from toasted cassava flour and goes with almost every Brazilian lunch.", "Toasted Cassava Flour"),
      J("🫘", "Tutu de Feijão", "O tutu de feijão é um purê feito com feijão, farinha de mandioca e temperos, típico de Minas Gerais.", "Tutu de feijão is a bean purée made with cassava flour and seasoning, typical of Minas Gerais.", "Bean Purée"),
      J("🍚", "Baião de Dois", "O baião de dois mistura arroz com feijão-de-corda e é um prato típico do Nordeste brasileiro.", "Baião de dois mixes rice with cowpeas and is a traditional dish from northeastern Brazil.", "Rice and Beans Dish"),
      J("🫓", "Cuscuz", "O cuscuz brasileiro é feito de farinha de milho no vapor, bem diferente do cuscuz marroquino.", "Brazilian cuscuz is made from steamed corn flour, very different from Moroccan couscous.", "Brazilian Couscous"),
    ],
    [ // 6 Comida do Mundo
      J("🍝", "Lasanha", "A lasanha é um dos pratos de massa mais antigos da Itália, com registros que vão até a Idade Média.", "Lasagna is one of Italy's oldest pasta dishes, with records dating back to the Middle Ages.", "Lasagna"),
      J("🍚", "Risoto", "O risoto é feito com arroz arbóreo, que solta amido e fica cremoso ao ser mexido sem parar.", "Risotto is made with arborio rice, which releases starch and turns creamy when stirred constantly.", "Risotto"),
      J("🥟", "Croquete", "O croquete chegou à Europa pela França no século dezenove e se espalhou por vários países com variações próprias.", "The croquette arrived in Europe via France in the nineteenth century and spread across many countries with local variations.", "Croquette"),
      J("🧆", "Hummus", "O hummus é feito de grão-de-bico amassado com tahine, azeite e limão, muito popular no Oriente Médio.", "Hummus is made from mashed chickpeas with tahini, olive oil and lemon, hugely popular across the Middle East.", "Hummus"),
      J("🍛", "Curry", "O curry não é um único tempero, mas sim uma mistura de especiarias que varia de região para região na Índia.", "Curry isn't a single spice, but a blend that varies from region to region across India.", "Curry"),
      J("🫕", "Fondue", "O fondue de queijo surgiu na Suíça como forma de aproveitar queijo e pão duros no inverno.", "Cheese fondue originated in Switzerland as a way to use up hard cheese and stale bread in winter.", "Fondue"),
      J("🐟", "Ceviche", "O ceviche é peixe cru marinado no limão, e o ácido do limão é o que deixa a carne com aparência cozida.", "Ceviche is raw fish marinated in lime juice, and the citrus acid is what makes the flesh look cooked.", "Ceviche"),
      J("🍲", "Goulash", "O goulash é um guisado húngaro de carne com páprica, considerado o prato nacional do país.", "Goulash is a Hungarian meat stew seasoned with paprika, considered the country's national dish.", "Goulash"),
      J("🥮", "Baklava", "A baklava é feita de camadas finíssimas de massa folhada com nozes e calda de mel.", "Baklava is made from very thin layers of pastry filled with nuts and honey syrup.", "Baklava"),
      J("🥟", "Pierogi", "O pierogi é um pastel polonês cozido, geralmente recheado com batata, queijo ou carne.", "Pierogi are boiled Polish dumplings, usually filled with potato, cheese or meat.", "Pierogi"),
    ],
    [ // 7 Frutos do Mar
      J("🦀", "Caranguejo", "O caranguejo troca de casca várias vezes na vida para poder crescer.", "Crabs shed their shell several times throughout their life in order to grow.", "Crab"),
      J("🦞", "Lagosta", "Até o século dezenove, a lagosta era considerada comida de pobre nos Estados Unidos.", "Until the nineteenth century, lobster was considered poor people's food in the United States.", "Lobster"),
      J("🦐", "Camarão", "O camarão muda de cor ao ser cozido porque o calor libera o pigmento vermelho escondido na casca.", "Shrimp turn pink when cooked because heat releases the red pigment hidden in their shell.", "Shrimp"),
      J("🦑", "Lula", "A lula tem três corações e pode mudar de cor para se camuflar.", "Squid have three hearts and can change color to camouflage themselves.", "Squid"),
      J("🦪", "Ostra", "Uma ostra pode filtrar mais de cento e cinquenta litros de água por dia.", "A single oyster can filter more than one hundred fifty liters of water per day.", "Oyster"),
      J("🐙", "Polvo", "O polvo tem oito braços e consegue mudar de cor e textura em frações de segundo.", "The octopus has eight arms and can change its color and texture in a split second.", "Octopus"),
      J("🐟", "Salmão", "O salmão nasce em água doce, migra para o mar e volta ao mesmo rio para se reproduzir.", "Salmon are born in fresh water, migrate to the sea, and return to the very same river to spawn.", "Salmon"),
      J("🐠", "Bacalhau", "O bacalhau que chega ao Brasil é na verdade peixe salgado e seco, importado principalmente de Portugal e da Noruega.", "The bacalhau eaten in Brazil is actually salted, dried fish, imported mostly from Portugal and Norway.", "Cod"),
      J("🦪", "Mexilhão", "O mexilhão se prende em rochas e cascos de barco usando fios resistentes que ele mesmo produz.", "Mussels attach themselves to rocks and boat hulls using sturdy threads they produce themselves.", "Mussel"),
      J("🐟", "Tilápia", "A tilápia é originária da África, mas hoje é um dos peixes de água doce mais criados no mundo.", "Tilapia originated in Africa, but today it's one of the most farmed freshwater fish in the world.", "Tilapia"),
    ],
    [ // 8 Impossível
      J("🌰", "Durian", "O durian tem um cheiro tão forte que é proibido em hotéis e no transporte público de vários países asiáticos.", "Durian smells so strong that it's banned in hotels and on public transport in several Asian countries.", "Durian"),
      J("🫘", "Natto", "O natto é soja fermentada, bem pegajosa, e é um dos pratos de café da manhã mais tradicionais do Japão.", "Natto is fermented soybeans with a sticky texture, and it's one of Japan's most traditional breakfast dishes.", "Natto"),
      J("🥘", "Haggis", "O haggis é um prato escocês feito com miúdos de ovelha misturados com aveia, considerado o prato nacional do país.", "Haggis is a Scottish dish made from sheep's offal mixed with oats, considered the country's national dish.", "Haggis"),
      J("🐌", "Escargot", "Escargot é o nome francês para caracóis preparados como prato, geralmente com manteiga e alho.", "Escargot is the French name for snails prepared as a dish, usually with butter and garlic.", "Escargot"),
      J("🫙", "Caviar", "O caviar verdadeiro é feito dos ovos do peixe esturjão, e é um dos alimentos mais caros do mundo.", "True caviar is made from sturgeon fish eggs, and it's one of the most expensive foods in the world.", "Caviar"),
      J("🥬", "Kimchi", "O kimchi é repolho fermentado com pimenta, e cada família coreana costuma ter sua própria receita.", "Kimchi is fermented cabbage with chili, and most Korean families have their own version of the recipe.", "Kimchi"),
      J("🍟", "Poutine", "A poutine é um prato canadense de batata frita com molho e queijo em grãos por cima.", "Poutine is a Canadian dish of french fries topped with gravy and cheese curds.", "Poutine"),
      J("🧈", "Tofu", "O tofu é feito do leite de soja coagulado, parecido com o processo de fazer queijo.", "Tofu is made from coagulated soy milk, in a process similar to making cheese.", "Tofu"),
      J("🍖", "Seitan", "O seitan é feito de glúten de trigo e é usado como substituto de carne por vegetarianos há séculos no Japão e na China.", "Seitan is made from wheat gluten and has been used as a meat substitute by vegetarians for centuries in Japan and China.", "Seitan"),
      J("🌶️", "Wasabi", "O wasabi verdadeiro é feito de uma raiz rara e cara; a maior parte do que se vende no mundo é na verdade raiz-forte tingida de verde.", "Real wasabi comes from a rare, expensive root; most of what's sold worldwide is actually dyed horseradish.", "Wasabi"),
    ],
  ],
  // 8 Shorts: [bloco 0-7, índice inicial, quantidade, gancho PT, gancho EN]; o último item de cada Short é o mais difícil do trecho
  shorts: [
    [0, 0, 4, "CAFÉ DA MANHÃ SEM VOGAIS!", "BREAKFAST, NO VOWELS!"],
    [1, 5, 5, "LANCHE RÁPIDO SEM AS VOGAIS!", "FAST FOOD, NO VOWELS!"],
    [2, 0, 5, "DOCES SEM AS VOGAIS! QUANTOS VOCÊ ACERTA?", "SWEETS, NO VOWELS! HOW MANY CAN YOU GET?"],
    [3, 5, 5, "FRUTAS SEM AS VOGAIS!", "FRUITS, NO VOWELS!"],
    [4, 0, 5, "SÓ QUEM É BRASILEIRO ACERTA TUDO!", "ONLY BRAZILIANS GET THEM ALL!"],
    [5, 5, 5, "COMIDA DO MUNDO SEM VOGAIS!", "WORLD FOOD, NO VOWELS!"],
    [6, 5, 5, "FRUTOS DO MAR SEM AS VOGAIS!", "SEAFOOD, NO VOWELS!"],
    [7, 5, 5, "NÍVEL IMPOSSÍVEL DE COMIDA!", "IMPOSSIBLE FOOD LEVEL!"],
  ],
  // miniaturas no molde de letras (vencedor dos A/B 005/006). PT: A/B/C para o teste do Studio.
  thumbs: {
    pt: [
      { faixa: ["ADIVINHE A", "COMIDA"], nome: "PÃO DE QUEIJO", emoji: "🧀", dica: "SEM AS\nVOGAIS!", selo: "80 COMIDAS", cor: ["#7a1d0a", "#e8562a"] },
      { faixa: ["ADIVINHE A", "COMIDA"], nome: "FEIJOADA", emoji: "🍲", dica: "SEM AS\nVOGAIS!", selo: "80 COMIDAS", cor: ["#5c3b00", "#d99a1b"] },
      { faixa: ["ADIVINHE A", "COMIDA"], nome: "CAVIAR", emoji: "🍽️", dica: "SEM AS\nVOGAIS!", selo: "80 COMIDAS", cor: ["#6b0f2a", "#d1316b"] },
    ],
    en: [
      { faixa: ["GUESS THE", "FOOD"], nome: "PICANHA", emoji: "🥩", dica: "NO\nVOWELS!", selo: "80 FOODS", cor: ["#7a1d0a", "#e8562a"] },
    ],
  },
  metadados: {
    pt: {
      titulo: "🍔 99% ERRAM! Adivinhe a Comida Sem as Vogais 2 | 80 Comidas do Fácil ao Impossível | Quiz de Comidas",
      // A/B do Studio (mesma ordem das miniaturas A, B, C)
      titulosAB: [
        "🍔 99% ERRAM! Adivinhe a Comida Sem as Vogais 2 | 80 Comidas do Fácil ao Impossível | Quiz de Comidas",
        "🍔 Só 1% ACERTA as 80 Comidas Sem as Vogais! | Do Fácil ao Impossível | Quiz de Comidas",
        "🍔 Adivinhe a Comida Sem as Vogais 2 | 80 Pratos do Café da Manhã ao Impossível | Quiz de Comidas",
      ],
      abre: "🍔 Você reconhece 80 comidas só pelas consoantes? Do café da manhã aos frutos do mar, passando pela comida brasileira e pelo nível impossível, com uma curiosidade em cada resposta. Jogue com a família e anote os pontos!",
      hashtags: "#quizdecomidas #comida #adivinheacomida #choquemental",
      tags: ["adivinhe a comida", "quiz de comidas", "comida sem vogais", "sem as vogais", "comidas do mundo", "quiz de comida", "desafio de comida", "quiz em família", "comida", "choque mental"],
    },
    en: {
      titulo: "🍔 99% FAIL! Guess the Food With No Vowels 2 | 80 Foods from Easy to Impossible | Food Quiz",
      abre: "🍔 Can you name 80 foods from consonants alone? From breakfast to seafood to Brazilian classics, with a fun fact in every answer. Play with your family and keep score!",
      hashtags: "#foodquiz #food #guessthefood #mindblow",
      tags: ["food quiz", "guess the food", "food without vowels", "no vowels quiz", "world food quiz", "food challenge", "family quiz", "food", "mindblow"],
    },
  },
};
