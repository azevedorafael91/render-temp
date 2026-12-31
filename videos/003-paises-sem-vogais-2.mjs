import { montarVideo } from "./_comum.mjs";

// Parte 2: 70 países que não apareceram no vídeo 001. [ISO, nome PT, nome EN]
export default montarVideo({
  id: "003", musica: "matterhorn.mp3",
  itens: {
    facil: [
      ["GB", "Reino Unido", "United Kingdom"], ["ZA", "África do Sul", "South Africa"], ["AE", "Emirados Árabes Unidos", "United Arab Emirates"],
      ["SG", "Singapura", "Singapore"], ["HT", "Haiti", "Haiti"], ["DO", "República Dominicana", "Dominican Republic"],
      ["GT", "Guatemala", "Guatemala"], ["SN", "Senegal", "Senegal"], ["GH", "Gana", "Ghana"], ["CM", "Camarões", "Cameroon"],
      ["TN", "Tunísia", "Tunisia"], ["DZ", "Argélia", "Algeria"], ["AF", "Afeganistão", "Afghanistan"], ["BD", "Bangladesh", "Bangladesh"],
      ["MC", "Mônaco", "Monaco"], ["VA", "Vaticano", "Vatican City"], ["QA", "Catar", "Qatar"], ["SY", "Síria", "Syria"],
    ],
    medio: [
      ["CZ", "Tchéquia", "Czechia"], ["RS", "Sérvia", "Serbia"], ["BG", "Bulgária", "Bulgaria"], ["SK", "Eslováquia", "Slovakia"],
      ["SI", "Eslovênia", "Slovenia"], ["AL", "Albânia", "Albania"], ["CY", "Chipre", "Cyprus"], ["MT", "Malta", "Malta"],
      ["GE", "Geórgia", "Georgia"], ["AM", "Armênia", "Armenia"], ["LB", "Líbano", "Lebanon"], ["JO", "Jordânia", "Jordan"],
      ["KW", "Kuwait", "Kuwait"], ["OM", "Omã", "Oman"], ["YE", "Iêmen", "Yemen"], ["MM", "Mianmar", "Myanmar"],
      ["KH", "Camboja", "Cambodia"], ["LA", "Laos", "Laos"], ["UG", "Uganda", "Uganda"], ["TZ", "Tanzânia", "Tanzania"],
      ["SO", "Somália", "Somalia"], ["SV", "El Salvador", "El Salvador"],
    ],
    dificil: [
      ["EE", "Estônia", "Estonia"], ["LV", "Letônia", "Latvia"], ["LT", "Lituânia", "Lithuania"], ["BY", "Bielorrússia", "Belarus"],
      ["MD", "Moldávia", "Moldova"], ["BA", "Bósnia", "Bosnia"], ["ME", "Montenegro", "Montenegro"], ["AD", "Andorra", "Andorra"],
      ["SM", "San Marino", "San Marino"], ["BH", "Bahrein", "Bahrain"], ["LY", "Líbia", "Libya"], ["SD", "Sudão", "Sudan"],
      ["ML", "Mali", "Mali"], ["NE", "Níger", "Niger"], ["TD", "Chade", "Chad"], ["ZM", "Zâmbia", "Zambia"],
      ["NA", "Namíbia", "Namibia"], ["RW", "Ruanda", "Rwanda"],
    ],
    impossivel: [
      ["MK", "Macedônia do Norte", "North Macedonia"], ["GA", "Gabão", "Gabon"], ["CG", "Congo", "Congo"], ["MW", "Malawi", "Malawi"],
      ["FJ", "Fiji", "Fiji"], ["WS", "Samoa", "Samoa"], ["TO", "Tonga", "Tonga"], ["BS", "Bahamas", "Bahamas"],
      ["BB", "Barbados", "Barbados"], ["TT", "Trinidad e Tobago", "Trinidad and Tobago"], ["NI", "Nicarágua", "Nicaragua"], ["LK", "Sri Lanka", "Sri Lanka"],
    ],
  },
  pt: {
    cabecalho: "ADIVINHE O PAÍS", unidade: "NOVOS PAÍSES", unidadeShort: "PAÍSES", exemplo: "Haiti",
    intro: "Você pediu e voltamos! Adivinhe o país só com as consoantes, parte dois. São setenta países novos, do fácil ao impossível. Anota quantos você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE O PAÍS SEM AS VOGAIS 2 🤔🌎 | 70 Novos Países do Fácil ao Impossível",
    abre: "Parte 2! Você consegue adivinhar o país só com as consoantes? 🤔 São 70 países novos, do fácil ao impossível! Anote quantos acertou e conte nos comentários 👇",
    hashtags: "#quiz #geografia #adivinheopais #choquemental",
    tags: ["adivinhe o país", "adivinhe o país sem vogais", "quiz de países", "quiz de geografia", "quiz", "países sem vogais", "desafio", "conhecimentos gerais", "choque mental"],
  },
  en: {
    cabecalho: "GUESS THE COUNTRY", unidade: "NEW COUNTRIES", unidadeShort: "COUNTRIES", exemplo: "Haiti",
    intro: "You asked for it! Guess the country using only the consonants, part two. Seventy new countries, from easy to impossible. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE COUNTRY WITHOUT VOWELS 2 🤔🌎 | 70 New Countries from Easy to Impossible",
    abre: "Part 2! Can you guess the country using only the consonants? 🤔 70 new countries, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #geography #guessthecountry #mindblow",
    tags: ["guess the country", "guess the country without vowels", "country quiz", "geography quiz", "quiz", "countries without vowels", "trivia", "general knowledge", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Senegal", titulo: "ADIVINHE O |PAÍS 2", selo: "70 PAÍSES", dica: "SEM AS VOGAIS!", img: "SN" },
    en: { exemplo: "Senegal", titulo: "GUESS THE |COUNTRY 2", selo: "70 COUNTRIES", dica: "NO VOWELS!", img: "SN" },
  },
});
