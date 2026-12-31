import { montarVideo } from "./_comum.mjs";

// Modo "bandeira": a bandeira aparece e só a 1ª letra de cada palavra é mostrada. [ISO, nome PT, nome EN]
export default montarVideo({
  id: "002", modo: "bandeira", musica: "cued-for-liftoff.mp3",
  itens: {
    facil: [
      ["BR", "Brasil", "Brazil"], ["AR", "Argentina", "Argentina"], ["PT", "Portugal", "Portugal"], ["US", "Estados Unidos", "United States"],
      ["JP", "Japão", "Japan"], ["IT", "Itália", "Italy"], ["FR", "França", "France"], ["DE", "Alemanha", "Germany"],
      ["ES", "Espanha", "Spain"], ["MX", "México", "Mexico"], ["CA", "Canadá", "Canada"], ["GB", "Reino Unido", "United Kingdom"],
      ["CN", "China", "China"], ["KR", "Coreia do Sul", "South Korea"], ["CH", "Suíça", "Switzerland"], ["IN", "Índia", "India"],
      ["CL", "Chile", "Chile"], ["UY", "Uruguai", "Uruguay"],
    ],
    medio: [
      ["CO", "Colômbia", "Colombia"], ["PE", "Peru", "Peru"], ["PY", "Paraguai", "Paraguay"], ["BO", "Bolívia", "Bolivia"],
      ["VE", "Venezuela", "Venezuela"], ["EC", "Equador", "Ecuador"], ["GR", "Grécia", "Greece"], ["SE", "Suécia", "Sweden"],
      ["NO", "Noruega", "Norway"], ["DK", "Dinamarca", "Denmark"], ["FI", "Finlândia", "Finland"], ["IE", "Irlanda", "Ireland"],
      ["BE", "Bélgica", "Belgium"], ["AT", "Áustria", "Austria"], ["PL", "Polônia", "Poland"], ["TR", "Turquia", "Turkey"],
      ["EG", "Egito", "Egypt"], ["ZA", "África do Sul", "South Africa"], ["AU", "Austrália", "Australia"], ["NZ", "Nova Zelândia", "New Zealand"],
      ["IL", "Israel", "Israel"], ["JM", "Jamaica", "Jamaica"],
    ],
    dificil: [
      ["UA", "Ucrânia", "Ukraine"], ["RO", "Romênia", "Romania"], ["HU", "Hungria", "Hungary"], ["CZ", "Tchéquia", "Czechia"],
      ["HR", "Croácia", "Croatia"], ["RS", "Sérvia", "Serbia"], ["IS", "Islândia", "Iceland"], ["MA", "Marrocos", "Morocco"],
      ["NG", "Nigéria", "Nigeria"], ["KE", "Quênia", "Kenya"], ["SA", "Arábia Saudita", "Saudi Arabia"], ["IR", "Irã", "Iran"],
      ["PK", "Paquistão", "Pakistan"], ["VN", "Vietnã", "Vietnam"], ["TH", "Tailândia", "Thailand"], ["PH", "Filipinas", "Philippines"],
      ["ID", "Indonésia", "Indonesia"], ["MY", "Malásia", "Malaysia"],
    ],
    impossivel: [
      ["BT", "Butão", "Bhutan"], ["NP", "Nepal", "Nepal"], ["KZ", "Cazaquistão", "Kazakhstan"], ["MN", "Mongólia", "Mongolia"],
      ["LK", "Sri Lanka", "Sri Lanka"], ["KH", "Camboja", "Cambodia"], ["BN", "Brunei", "Brunei"], ["MV", "Maldivas", "Maldives"],
      ["SC", "Seicheles", "Seychelles"], ["MU", "Maurício", "Mauritius"], ["BZ", "Belize", "Belize"], ["GY", "Guiana", "Guyana"],
    ],
  },
  pt: {
    feminino: true,
    cabecalho: "QUE PAÍS É ESSE?", unidade: "BANDEIRAS", unidadeShort: "BANDEIRAS", exemplo: "Brasil",
    intro: "Você reconhece o país só pela bandeira? São setenta bandeiras, do fácil ao impossível, e eu te dou só a primeira letra de dica. Anota quantas você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE O PAÍS PELA BANDEIRA 🚩🌎 | 70 Bandeiras do Fácil ao Impossível | Quiz de Bandeiras",
    abre: "Você reconhece o país só pela bandeira? 🚩 São 70 bandeiras, do fácil ao impossível! Anote quantas acertou e conte nos comentários 👇",
    hashtags: "#quiz #bandeiras #adivinheopais #choquemental",
    tags: ["quiz de bandeiras", "adivinhe o país pela bandeira", "bandeiras do mundo", "quiz de países", "quiz de geografia", "quiz", "desafio", "conhecimentos gerais", "choque mental"],
  },
  en: {
    cabecalho: "WHICH COUNTRY IS THIS?", unidade: "FLAGS", unidadeShort: "FLAGS", exemplo: "Brazil",
    intro: "Can you recognize the country just by its flag? Seventy flags, from easy to impossible, and I'll only give you the first letter as a hint. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE COUNTRY BY THE FLAG 🚩🌎 | 70 Flags from Easy to Impossible | Flag Quiz",
    abre: "Can you recognize the country just by its flag? 🚩 70 flags, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #flags #flagquiz #mindblow",
    tags: ["flag quiz", "guess the country by the flag", "flags of the world", "country quiz", "geography quiz", "quiz", "trivia", "general knowledge", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Japão", titulo: "QUE PAÍS |É ESSE?", selo: "70 BANDEIRAS", dica: "SÓ 1% ACERTA TODAS!", img: "JP" },
    en: { exemplo: "Japan", titulo: "GUESS THE |FLAG", selo: "70 FLAGS", dica: "ONLY 1% GET THEM ALL!", img: "JP" },
  },
});
