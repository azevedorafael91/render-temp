import { montarVideo } from "./_comum.mjs";

// Sem vogais + bandeira da seleção visível como dica. [bandeira, nome PT, nome EN]
// PT: craques e lendas do Brasil + estrelas mundiais. EN (itensEn): só estrelas mundiais, nomes sem acento.
// Só nomes e bandeiras: nada de foto, escudo ou imagem de clube.
const ING = "🏴󠁧󠁢󠁥󠁮󠁧󠁿";
export default montarVideo({
  id: "008", imagemNaPergunta: true, musica: "cued-for-liftoff.mp3",
  ultimo: { pt: "Último jogador! Valendo!", en: "Final player! Here we go!" },
  itens: {
    facil: [
      ["BR", "Pelé", ""], ["BR", "Neymar", ""], ["AR", "Messi", ""], ["PT", "Cristiano Ronaldo", ""], ["BR", "Ronaldinho", ""],
      ["BR", "Vinícius Júnior", ""], ["BR", "Romário", ""], ["BR", "Kaká", ""], ["FR", "Mbappé", ""], ["BR", "Ronaldo", ""],
      ["BR", "Zico", ""], ["AR", "Maradona", ""], ["BR", "Rivaldo", ""], ["NO", "Haaland", ""], ["BR", "Casemiro", ""],
    ],
    medio: [
      ["BR", "Marta", ""], ["BR", "Cafu", ""], ["BR", "Roberto Carlos", ""], ["FR", "Zidane", ""], [ING, "Beckham", ""],
      ["SE", "Ibrahimović", ""], ["UY", "Suárez", ""], ["HR", "Modrić", ""], ["PL", "Lewandowski", ""], ["EG", "Salah", ""],
      [ING, "Harry Kane", ""], ["FR", "Griezmann", ""], ["BR", "Thiago Silva", ""], ["BR", "Alisson", ""], ["BR", "Raphinha", ""],
      ["BR", "Rodrygo", ""], ["BR", "Endrick", ""], [ING, "Bellingham", ""], ["IT", "Pirlo", ""], ["IT", "Buffon", ""],
      ["FR", "Henry", ""],
    ],
    dificil: [
      ["BR", "Sócrates", ""], ["BR", "Garrincha", ""], ["BR", "Rivelino", ""], ["BR", "Zagallo", ""], ["BR", "Bebeto", ""],
      ["BR", "Taffarel", ""], ["BR", "Dunga", ""], ["NL", "Cruyff", ""], ["HU", "Puskás", ""], ["PT", "Eusébio", ""],
      ["DE", "Beckenbauer", ""], ["IT", "Maldini", ""],
    ],
    impossivel: [
      ["BR", "Didi", ""], ["BR", "Tostão", ""], ["BR", "Falcão", ""], ["BR", "Careca", ""], ["BR", "Leônidas", ""],
      ["BR", "Jairzinho", ""], ["RU", "Yashin", ""], ["AR", "Di Stéfano", ""], ["DE", "Gerd Müller", ""], ["FR", "Platini", ""],
      ["NL", "Van Basten", ""], ["NL", "Bergkamp", ""],
    ],
  },
  itensEn: {
    facil: [
      ["AR", "", "Messi"], ["PT", "", "Cristiano Ronaldo"], ["BR", "", "Neymar"], ["FR", "", "Mbappe"], ["NO", "", "Haaland"],
      ["BR", "", "Pele"], ["AR", "", "Maradona"], [ING, "", "Beckham"], ["BR", "", "Ronaldinho"], ["FR", "", "Zidane"],
      ["EG", "", "Salah"], [ING, "", "Harry Kane"], ["PL", "", "Lewandowski"], ["BR", "", "Vinicius Junior"], [ING, "", "Bellingham"],
    ],
    medio: [
      ["BR", "", "Ronaldo"], ["BR", "", "Kaka"], ["FR", "", "Henry"], ["HR", "", "Modric"], ["UY", "", "Suarez"],
      ["SE", "", "Ibrahimovic"], ["FR", "", "Griezmann"], ["BE", "", "De Bruyne"], ["BE", "", "Hazard"], [ING, "", "Rooney"],
      [ING, "", "Gerrard"], [ING, "", "Lampard"], ["ES", "", "Iniesta"], ["ES", "", "Xavi"], ["ES", "", "Casillas"],
      ["ES", "", "Sergio Ramos"], ["IT", "", "Pirlo"], ["IT", "", "Buffon"], ["DE", "", "Neuer"], ["DE", "", "Thomas Muller"],
      ["KR", "", "Son"],
    ],
    dificil: [
      ["NL", "", "Cruyff"], ["DE", "", "Beckenbauer"], ["HU", "", "Puskas"], ["PT", "", "Eusebio"], ["IT", "", "Maldini"],
      ["BR", "", "Romario"], ["BR", "", "Rivaldo"], ["BR", "", "Cafu"], ["BR", "", "Roberto Carlos"], ["PT", "", "Figo"],
      ["IT", "", "Baggio"], ["CI", "", "Drogba"],
    ],
    impossivel: [
      ["RU", "", "Yashin"], ["AR", "", "Di Stefano"], ["DE", "", "Gerd Muller"], ["FR", "", "Platini"], ["NL", "", "Van Basten"],
      ["NL", "", "Bergkamp"], ["BR", "", "Garrincha"], ["BR", "", "Socrates"], [ING, "", "Bobby Charlton"], ["BR", "", "Zico"],
      ["NL", "", "Gullit"], ["DE", "", "Matthaus"],
    ],
  },
  pt: {
    cabecalho: "QUE CRAQUE É ESSE?", unidade: "JOGADORES", unidadeShort: "JOGADORES", exemplo: "Neymar",
    intro: "Você conhece mesmo futebol? Adivinhe o jogador só com as consoantes, e a bandeira da seleção ajuda. São sessenta craques, do fácil ao impossível. Anota quantos você acertar e conta nos comentários. Valendo!",
    titulo: "ADIVINHE O JOGADOR SEM AS VOGAIS ⚽🤔 | 60 Craques do Fácil ao Impossível | Quiz de Futebol",
    abre: "Você conhece mesmo futebol? ⚽ Adivinhe o jogador só com as consoantes: 60 craques, do fácil ao impossível! Anote quantos acertou e conte nos comentários 👇",
    hashtags: "#quiz #futebol #adivinheojogador #choquemental",
    tags: ["adivinhe o jogador", "quiz de futebol", "adivinhe o jogador sem vogais", "jogadores de futebol", "quiz", "desafio", "futebol", "seleção brasileira", "choque mental"],
  },
  en: {
    cabecalho: "GUESS THE PLAYER", unidade: "PLAYERS", unidadeShort: "PLAYERS", exemplo: "Messi",
    intro: "How well do you really know soccer? Guess the player using only the consonants, with the national team flag as a hint. Sixty stars, from easy to impossible. Keep score and tell us in the comments. Let's go!",
    titulo: "GUESS THE SOCCER PLAYER WITHOUT VOWELS ⚽🤔 | 60 Stars from Easy to Impossible | Football Quiz",
    abre: "How well do you know soccer? ⚽ Guess the player using only the consonants: 60 stars, from easy to impossible! Keep score and tell us in the comments 👇",
    hashtags: "#quiz #soccer #football #mindblow",
    tags: ["guess the player", "football quiz", "soccer quiz", "guess the footballer", "quiz", "trivia", "soccer", "football", "mindblow"],
  },
  thumb: {
    pt: { exemplo: "Neymar", titulo: "ADIVINHE O |CRAQUE", selo: "60 CRAQUES", dica: "SEM AS VOGAIS!", img: "BR" },
    en: { exemplo: "Messi", titulo: "GUESS THE |PLAYER", selo: "60 PLAYERS", dica: "NO VOWELS!", img: "AR" },
  },
});
