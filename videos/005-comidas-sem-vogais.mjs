import { montarVideo } from "./_comum.mjs";

// [emoji, nome PT, nome EN]
export default montarVideo({
  id: "005", musica: "oats-with-sugar.mp3",
  ultimo: { pt: "Última comida! Valendo!", en: "Final food! Here we go!" },
  itens: {
    facil: [
      ["🍕", "Pizza", "Pizza"], ["🍔", "Hambúrguer", "Hamburger"], ["🍟", "Batata frita", "French fries"], ["🌭", "Cachorro quente", "Hot dog"],
      ["🍎", "Maçã", "Apple"], ["🍌", "Banana", "Banana"], ["🍇", "Uva", "Grapes"], ["🍓", "Morango", "Strawberry"],
      ["🍉", "Melancia", "Watermelon"], ["🍊", "Laranja", "Orange"], ["🍋", "Limão", "Lemon"], ["🍍", "Abacaxi", "Pineapple"],
      ["🥕", "Cenoura", "Carrot"], ["🌽", "Milho", "Corn"], ["🍞", "Pão", "Bread"], ["🧀", "Queijo", "Cheese"],
      ["🥚", "Ovo", "Egg"], ["🍫", "Chocolate", "Chocolate"],
    ],
    medio: [
      ["🍦", "Sorvete", "Ice cream"], ["🍩", "Rosquinha", "Donut"], ["🍪", "Biscoito", "Cookie"], ["🎂", "Bolo", "Cake"],
      ["🍿", "Pipoca", "Popcorn"], ["🥐", "Croissant", "Croissant"], ["🥞", "Panqueca", "Pancakes"], ["🍝", "Macarrão", "Spaghetti"],
      ["🍣", "Sushi", "Sushi"], ["🌮", "Taco", "Taco"], ["🥗", "Salada", "Salad"], ["🥥", "Coco", "Coconut"],
      ["🥝", "Kiwi", "Kiwi"], ["🍑", "Pêssego", "Peach"], ["🍒", "Cereja", "Cherries"], ["🍐", "Pera", "Pear"],
      ["🥑", "Abacate", "Avocado"], ["🍅", "Tomate", "Tomato"], ["🥔", "Batata", "Potato"], ["🥦", "Brócolis", "Broccoli"],
      ["🧅", "Cebola", "Onion"], ["🍄", "Cogumelo", "Mushroom"],
    ],
    dificil: [
      ["🥒", "Pepino", "Cucumber"], ["🌶️", "Pimenta", "Hot pepper"], ["🫑", "Pimentão", "Bell pepper"], ["🧄", "Alho", "Garlic"],
      ["🥜", "Amendoim", "Peanuts"], ["🌰", "Castanha", "Chestnut"], ["🥨", "Pretzel", "Pretzel"], ["🥯", "Bagel", "Bagel"],
      ["🧇", "Waffle", "Waffle"], ["🥓", "Bacon", "Bacon"], ["🍗", "Coxa de frango", "Chicken leg"], ["🥩", "Bife", "Steak"],
      ["🧁", "Cupcake", "Cupcake"], ["🥧", "Torta", "Pie"], ["🍮", "Pudim", "Pudding"], ["🍭", "Pirulito", "Lollipop"],
      ["🍬", "Bala", "Candy"], ["🍯", "Mel", "Honey"],
    ],
    impossivel: [
      ["🫐", "Mirtilo", "Blueberries"], ["🥭", "Manga", "Mango"], ["🫒", "Azeitona", "Olive"], ["🍆", "Berinjela", "Eggplant"],
      ["🫛", "Ervilha", "Peas"], ["🥟", "Pastel", "Dumpling"], ["🥙", "Kebab", "Kebab"], ["🧆", "Falafel", "Falafel"],
      ["🥘", "Paella", "Paella"], ["🫔", "Tamale", "Tamale"], ["🍙", "Onigiri", "Onigiri"], ["🥠", "Biscoito da sorte", "Fortune cookie"],
    ],
  },
  pt: {
    feminino: true,
    cabecalho: "ADIVINHE A COMIDA", unidade: "COMIDAS", unidadeShort: "COMIDAS", exemplo: "Pizza",
    intro: "Você consegue adivinhar a comida só com as consoantes? São setenta comidas, do fácil ao impossível. Anota quantas você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE A COMIDA SEM AS VOGAIS 🍔🤔 | 70 Comidas do Fácil ao Impossível | Quiz de Comidas",
    abre: "Você consegue adivinhar a comida só com as consoantes? 🤔 São 70 comidas, do fácil ao impossível! Anote quantas acertou e conte nos comentários 👇",
    hashtags: "#quiz #comidas #adivinheacomida #choquemental",
    tags: ["adivinhe a comida", "adivinhe a comida sem vogais", "quiz de comidas", "quiz", "comidas sem vogais", "quiz de frutas", "desafio", "teste de inteligência", "choque mental"],
  },
  en: {
    cabecalho: "GUESS THE FOOD", unidade: "FOODS", unidadeShort: "FOODS", exemplo: "Pizza",
    intro: "Can you guess the food using only the consonants? Seventy foods, from easy to impossible. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE FOOD WITHOUT VOWELS 🍔🤔 | 70 Foods from Easy to Impossible | Food Quiz",
    abre: "Can you guess the food using only the consonants? 🤔 70 foods, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #food #guessthefood #mindblow",
    tags: ["guess the food", "guess the food without vowels", "food quiz", "quiz", "foods without vowels", "fruit quiz", "trivia", "brain test", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Morango", titulo: "ADIVINHE A |COMIDA", selo: "70 COMIDAS", dica: "SEM AS VOGAIS!", img: "🍓" },
    en: { exemplo: "Burger", titulo: "GUESS THE |FOOD", selo: "70 FOODS", dica: "NO VOWELS!", img: "🍔" },
  },
});
