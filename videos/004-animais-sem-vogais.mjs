import { montarVideo } from "./_comum.mjs";

// [emoji, nome PT, nome EN]
export default montarVideo({
  id: "004", musica: "treasure-hunt.mp3",
  ultimo: { pt: "Último animal! Valendo!", en: "Final animal! Here we go!" },
  itens: {
    facil: [
      ["🐶", "Cachorro", "Dog"], ["🐱", "Gato", "Cat"], ["🐭", "Rato", "Mouse"], ["🐰", "Coelho", "Rabbit"], ["🦁", "Leão", "Lion"],
      ["🐯", "Tigre", "Tiger"], ["🐻", "Urso", "Bear"], ["🐷", "Porco", "Pig"], ["🐮", "Vaca", "Cow"], ["🐸", "Sapo", "Frog"],
      ["🐵", "Macaco", "Monkey"], ["🐔", "Galinha", "Chicken"], ["🐴", "Cavalo", "Horse"], ["🐘", "Elefante", "Elephant"],
      ["🐟", "Peixe", "Fish"], ["🦆", "Pato", "Duck"], ["🐍", "Cobra", "Snake"], ["🐑", "Ovelha", "Sheep"],
    ],
    medio: [
      ["🦒", "Girafa", "Giraffe"], ["🦓", "Zebra", "Zebra"], ["🐊", "Crocodilo", "Crocodile"], ["🐢", "Tartaruga", "Turtle"],
      ["🐬", "Golfinho", "Dolphin"], ["🦈", "Tubarão", "Shark"], ["🐙", "Polvo", "Octopus"], ["🦀", "Caranguejo", "Crab"],
      ["🦉", "Coruja", "Owl"], ["🦅", "Águia", "Eagle"], ["🐧", "Pinguim", "Penguin"], ["🦜", "Papagaio", "Parrot"],
      ["🦋", "Borboleta", "Butterfly"], ["🐝", "Abelha", "Bee"], ["🐜", "Formiga", "Ant"], ["🕷️", "Aranha", "Spider"],
      ["🦊", "Raposa", "Fox"], ["🐺", "Lobo", "Wolf"], ["🐨", "Coala", "Koala"], ["🐼", "Panda", "Panda"],
      ["🦘", "Canguru", "Kangaroo"], ["🐫", "Camelo", "Camel"],
    ],
    dificil: [
      ["🦏", "Rinoceronte", "Rhinoceros"], ["🦛", "Hipopótamo", "Hippopotamus"], ["🦩", "Flamingo", "Flamingo"], ["🦚", "Pavão", "Peacock"],
      ["🦔", "Ouriço", "Hedgehog"], ["🦇", "Morcego", "Bat"], ["🐌", "Caracol", "Snail"], ["🦎", "Lagarto", "Lizard"],
      ["🐿️", "Esquilo", "Squirrel"], ["🦦", "Lontra", "Otter"], ["🦥", "Preguiça", "Sloth"], ["🦡", "Texugo", "Badger"],
      ["🐆", "Leopardo", "Leopard"], ["🦍", "Gorila", "Gorilla"], ["🦌", "Cervo", "Deer"], ["🦢", "Cisne", "Swan"],
      ["🐋", "Baleia", "Whale"], ["🦭", "Foca", "Seal"],
    ],
    impossivel: [
      ["🦣", "Mamute", "Mammoth"], ["🦤", "Dodô", "Dodo"], ["🦫", "Castor", "Beaver"], ["🦬", "Bisão", "Bison"],
      ["🦙", "Lhama", "Llama"], ["🐡", "Baiacu", "Blowfish"], ["🦑", "Lula", "Squid"], ["🦐", "Camarão", "Shrimp"],
      ["🦞", "Lagosta", "Lobster"], ["🦂", "Escorpião", "Scorpion"], ["🐞", "Joaninha", "Ladybug"], ["🦗", "Grilo", "Cricket"],
    ],
  },
  pt: {
    cabecalho: "ADIVINHE O ANIMAL", unidade: "ANIMAIS", unidadeShort: "ANIMAIS", exemplo: "Leão",
    intro: "Você consegue adivinhar o animal só com as consoantes? São setenta animais, do fácil ao impossível. Anota quantos você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE O ANIMAL SEM AS VOGAIS 🐾🤔 | 70 Animais do Fácil ao Impossível | Quiz de Animais",
    abre: "Você consegue adivinhar o animal só com as consoantes? 🤔 São 70 animais, do fácil ao impossível! Anote quantos acertou e conte nos comentários 👇",
    hashtags: "#quiz #animais #adivinheoanimal #choquemental",
    tags: ["adivinhe o animal", "adivinhe o animal sem vogais", "quiz de animais", "quiz", "animais sem vogais", "desafio", "teste de inteligência", "conhecimentos gerais", "choque mental"],
  },
  en: {
    cabecalho: "GUESS THE ANIMAL", unidade: "ANIMALS", unidadeShort: "ANIMALS", exemplo: "Lion",
    intro: "Can you guess the animal using only the consonants? Seventy animals, from easy to impossible. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE ANIMAL WITHOUT VOWELS 🐾🤔 | 70 Animals from Easy to Impossible | Animal Quiz",
    abre: "Can you guess the animal using only the consonants? 🤔 70 animals, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #animals #guesstheanimal #mindblow",
    tags: ["guess the animal", "guess the animal without vowels", "animal quiz", "quiz", "animals without vowels", "trivia", "brain test", "general knowledge", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Girafa", titulo: "ADIVINHE O |ANIMAL", selo: "70 ANIMAIS", dica: "SEM AS VOGAIS!", img: "🦒" },
    en: { exemplo: "Giraffe", titulo: "GUESS THE |ANIMAL", selo: "70 ANIMALS", dica: "NO VOWELS!", img: "🦒" },
  },
});
