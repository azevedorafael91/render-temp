// Shorts de teste (14/12/2026): dois moldes dos concorrentes que renderam muito mais que o nosso.
// - vs: "X OU Y?" de comida em tela dividida (molde LALÁ QUIZ). Sem porcentagem: não temos votos reais e não se inventa número.
// - foto: "adivinhe pela foto" com a lista de 1 a 8 se preenchendo (molde Trivia with Ibiza).
// Imagens: artigo da Wikipedia (só arquivo do Commons com licença livre). Item: [nome na tela, artigo, "en"|"pt"].
export default {
  id: "t01",
  formato: "testes",
  fps: 30,
  musica: "fun-vibe.mp3",
  voz: "pt-BR-AntonioNeural",
  itens: {
    pizza: ["Pizza", "Pizza"], burger: ["Hambúrguer", "Hamburger"], coxinha: ["Coxinha", "Coxinha"], pastel: ["Pastel", "File:Pastel frito.jpg"],
    paoqueijo: ["Pão de queijo", "Pão de queijo"], empada: ["Empada", "Empanada"], batata: ["Batata frita", "French fries"], nuggets: ["Nuggets", "Chicken nugget"],
    hotdog: ["Cachorro-quente", "Hot dog"], taco: ["Taco", "Taco"],
    brigadeiro: ["Brigadeiro", "Brigadeiro"], pudim: ["Pudim", "Crème caramel"], sorvete: ["Sorvete", "Ice cream"], acai: ["Açaí", "Açaí na tigela"],
    bolochoc: ["Bolo de chocolate", "Chocolate cake"], cheesecake: ["Cheesecake", "Cheesecake"], donut: ["Donut", "Doughnut"], churros: ["Churros", "Churro"],
    brownie: ["Brownie", "Chocolate brownie"], cookie: ["Cookie", "Chocolate chip cookie"],
    churrasco: ["Churrasco", "File:GrilledPicanha.jpg"], feijoada: ["Feijoada", "Feijoada"], lasanha: ["Lasanha", "Lasagne"], strogonoff: ["Strogonoff", "Beef Stroganoff"],
    sushi: ["Sushi", "Sushi"], macarrao: ["Macarrão", "File:004 2015 06 07 Kurven und Spiralen.jpg"], frango: ["Frango frito", "Fried chicken"], peixe: ["Peixe assado", "Fish as food"],
    risoto: ["Risoto", "Risotto"], yakisoba: ["Yakisoba", "Yakisoba"],
    panqueca: ["Panqueca", "Pancake"], waffle: ["Waffle", "Waffle"], croissant: ["Croissant", "Croissant"], paofrances: ["Pão francês", "Pão francês"],
    tapioca: ["Tapioca", "Tapioca"], cuscuz: ["Cuscuz", "Couscous"], cafe: ["Café", "Coffee"], achocolatado: ["Chocolate quente", "Hot chocolate"],
    suco: ["Suco de laranja", "Orange juice"], vitamina: ["Vitamina", "Smoothie"],
    manga: ["Manga", "Mango"], morango: ["Morango", "Strawberry"], melancia: ["Melancia", "File:Slice of Watermelon from Wilson Farm, Lexington MA.jpg"], abacaxi: ["Abacaxi", "File:Ananas~May 2008-1.jpg"],
    uva: ["Uva", "Grape"], banana: ["Banana", "Banana"], maracuja: ["Laranja", "Orange (fruit)"], goiaba: ["Goiaba", "Guava"],
    pessego: ["Pêssego", "File:Autumn Red peaches.jpg"], kiwi: ["Kiwi", "File:Kiwi aka.jpg"],
    peru: ["Peru", "Turkey as food"], panetone: ["Panetone", "Panettone"], rabanada: ["Rabanada", "French toast"], farofa: ["Farofa", "Farofa"],
    arroz: ["Arroz", "Cooked rice"], salpicao: ["Salada de batata", "Potato salad"], pernil: ["Pernil", "Ham"], tender: ["Bacalhau", "File:008 Bacalhau com natas serving in a restaurant in Coimbra, Portugal - Portuguese cuisine dish.jpg"],
    pave: ["Pavê", "Tiramisu"], manjar: ["Manjar", "Blancmange"],
  },
  vs: [
    { titulo: "Pizza ou hambúrguer? 🍕", gancho: "O que você prefere?", pares: [["pizza", "burger"], ["coxinha", "pastel"], ["batata", "nuggets"], ["hotdog", "taco"], ["paoqueijo", "empada"]] },
    { titulo: "Brigadeiro ou pudim? 🍮", gancho: "Qual doce ganha?", pares: [["brigadeiro", "pudim"], ["sorvete", "acai"], ["bolochoc", "cheesecake"], ["donut", "churros"], ["brownie", "cookie"]] },
    { titulo: "Churrasco ou feijoada? 🍖", gancho: "Escolha seu almoço!", pares: [["churrasco", "feijoada"], ["lasanha", "strogonoff"], ["sushi", "macarrao"], ["frango", "peixe"], ["risoto", "yakisoba"]] },
    { titulo: "Panqueca ou waffle? 🥞", gancho: "Monte seu café da manhã!", pares: [["panqueca", "waffle"], ["croissant", "paofrances"], ["tapioca", "cuscuz"], ["cafe", "achocolatado"], ["suco", "vitamina"]] },
    { titulo: "Manga ou morango? 🍓", gancho: "Qual fruta você escolhe?", pares: [["manga", "morango"], ["melancia", "abacaxi"], ["uva", "banana"], ["maracuja", "goiaba"], ["pessego", "kiwi"]] },
    { titulo: "Peru ou pernil? 🎄", gancho: "Monte sua ceia de Natal!", pares: [["peru", "pernil"], ["panetone", "rabanada"], ["farofa", "arroz"], ["tender", "salpicao"], ["pave", "manjar"]] },
  ],
  // foto: [resposta, artigo]; do mais fácil ao mais difícil
  foto: [
    { titulo: "Que animal é esse? 🐾", gancho: "Você acerta os 8 animais?", itens: [["Leão", "Lion"], ["Panda", "Giant panda"], ["Coala", "Koala"], ["Suricato", "Meerkat"], ["Lêmure", "Ring-tailed lemur"], ["Ocapi", "Okapi"], ["Axolote", "Axolotl"], ["Pangolim", "File:Pangolin monitoring at working with wildlife.jpg"]] },
    { titulo: "Bicho do mar: qual é? 🐙", gancho: "Quantos bichos do mar você conhece?", itens: [["Golfinho", "Common bottlenose dolphin"], ["Polvo", "Common octopus"], ["Cavalo-marinho", "Seahorse"], ["Água-viva", "Jellyfish"], ["Arraia", "Manta ray"], ["Peixe-leão", "Pterois"], ["Narval", "Narwhal"], ["Peixe-lua", "Ocean sunfish"]] },
    { titulo: "Que lugar é esse? 🌍", gancho: "Você conhece estes lugares?", itens: [["Cristo Redentor", "Christ the Redeemer (statue)"], ["Torre Eiffel", "Eiffel Tower"], ["Coliseu", "Colosseum"], ["Taj Mahal", "Taj Mahal"], ["Machu Picchu", "Machu Picchu"], ["Petra", "Petra"], ["Angkor Wat", "Angkor Wat"], ["Alhambra", "Alhambra"]] },
    { titulo: "Que fruta é essa? 🍍", gancho: "A última quase ninguém acerta!", itens: [["Abacaxi", "File:Ananas~May 2008-1.jpg"], ["Kiwi", "File:Kiwi aka.jpg"], ["Romã", "Pomegranate"], ["Cereja", "Cherry"], ["Pitaia", "Pitaya"], ["Lichia", "Lychee"], ["Carambola", "Carambola"], ["Mangostão", "File:Mangosteens - whole and opened.jpg"]] },
    { titulo: "Que ave é essa? 🦜", gancho: "Você acerta as 8 aves?", itens: [["Pinguim", "Emperor penguin"], ["Flamingo", "Flamingo"], ["Tucano", "Toco toucan"], ["Coruja", "Barn owl"], ["Pavão", "Indian peafowl"], ["Pelicano", "Pelican"], ["Calau", "Great hornbill"], ["Kiwi", "Kiwi (bird)"]] },
    { titulo: "Que comida é essa? 🍽️", gancho: "Comidas do mundo: você acerta?", itens: [["Sushi", "Sushi"], ["Taco", "Taco"], ["Paella", "Paella"], ["Lasanha", "Lasagne"], ["Croissant", "Croissant"], ["Ceviche", "Ceviche"], ["Falafel", "Falafel"], ["Baklava", "Baklava"]] },
  ],
};
