import { montarVideo } from "./_comum.mjs";

// Bandeiras parte 2: 70 países que não apareceram no vídeo 002. [ISO, nome PT, nome EN]
export default montarVideo({
  id: "006", modo: "bandeira", musica: "fun-vibe.mp3",
  itens: {
    facil: [
      ["RU", "Rússia", "Russia"], ["CU", "Cuba", "Cuba"], ["SG", "Singapura", "Singapore"], ["AE", "Emirados Árabes Unidos", "United Arab Emirates"],
      ["QA", "Catar", "Qatar"], ["VA", "Vaticano", "Vatican City"], ["MC", "Mônaco", "Monaco"], ["LB", "Líbano", "Lebanon"],
      ["HT", "Haiti", "Haiti"], ["DO", "República Dominicana", "Dominican Republic"], ["PA", "Panamá", "Panama"], ["CR", "Costa Rica", "Costa Rica"],
      ["GT", "Guatemala", "Guatemala"], ["SN", "Senegal", "Senegal"], ["GH", "Gana", "Ghana"], ["CM", "Camarões", "Cameroon"],
      ["SY", "Síria", "Syria"], ["KW", "Kuwait", "Kuwait"],
    ],
    medio: [
      ["AL", "Albânia", "Albania"], ["BG", "Bulgária", "Bulgaria"], ["SK", "Eslováquia", "Slovakia"], ["SI", "Eslovênia", "Slovenia"],
      ["CY", "Chipre", "Cyprus"], ["MT", "Malta", "Malta"], ["GE", "Geórgia", "Georgia"], ["AM", "Armênia", "Armenia"],
      ["JO", "Jordânia", "Jordan"], ["OM", "Omã", "Oman"], ["YE", "Iêmen", "Yemen"], ["MM", "Mianmar", "Myanmar"],
      ["LA", "Laos", "Laos"], ["UG", "Uganda", "Uganda"], ["TZ", "Tanzânia", "Tanzania"], ["SO", "Somália", "Somalia"],
      ["SV", "El Salvador", "El Salvador"], ["HN", "Honduras", "Honduras"], ["NI", "Nicarágua", "Nicaragua"], ["ET", "Etiópia", "Ethiopia"],
      ["AO", "Angola", "Angola"], ["MZ", "Moçambique", "Mozambique"],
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
      ["BB", "Barbados", "Barbados"], ["TT", "Trinidad e Tobago", "Trinidad and Tobago"], ["KG", "Quirguistão", "Kyrgyzstan"], ["TJ", "Tajiquistão", "Tajikistan"],
    ],
  },
  pt: {
    feminino: true,
    cabecalho: "QUE PAÍS É ESSE?", unidade: "NOVAS BANDEIRAS", unidadeShort: "BANDEIRAS", exemplo: "Cuba",
    intro: "Voltamos com as bandeiras, parte dois! São setenta bandeiras novas, do fácil ao impossível, e eu te dou só a primeira letra de dica. Anota quantas você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE O PAÍS PELA BANDEIRA 2 🚩🌎 | 70 Novas Bandeiras do Fácil ao Impossível",
    abre: "Parte 2! Você reconhece o país só pela bandeira? 🚩 São 70 bandeiras novas, do fácil ao impossível! Anote quantas acertou e conte nos comentários 👇",
    hashtags: "#quiz #bandeiras #adivinheopais #choquemental",
    tags: ["quiz de bandeiras", "adivinhe o país pela bandeira", "bandeiras do mundo", "quiz de países", "quiz de geografia", "quiz", "desafio", "conhecimentos gerais", "choque mental"],
  },
  en: {
    cabecalho: "WHICH COUNTRY IS THIS?", unidade: "NEW FLAGS", unidadeShort: "FLAGS", exemplo: "Cuba",
    intro: "Flags are back, part two! Seventy new flags, from easy to impossible, and I'll only give you the first letter as a hint. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE COUNTRY BY THE FLAG 2 🚩🌎 | 70 New Flags from Easy to Impossible",
    abre: "Part 2! Can you recognize the country just by its flag? 🚩 70 new flags, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #flags #flagquiz #mindblow",
    tags: ["flag quiz", "guess the country by the flag", "flags of the world", "country quiz", "geography quiz", "quiz", "trivia", "general knowledge", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Líbano", titulo: "QUE PAÍS |É ESSE?", selo: "70 BANDEIRAS", dica: "PARTE 2!", img: "LB" },
    en: { exemplo: "Lebanon", titulo: "GUESS THE |FLAG", selo: "70 FLAGS", dica: "PART 2!", img: "LB" },
  },
});
