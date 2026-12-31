// 033 — CAPITAIS SEM AS VOGAIS (formato "semvogais"): 60 capitais, dica = bandeira do país. Só PT.
// Longo de SÁBADO 16/01 18h (experimento longo-no-sabado). Segue a skill checklist-video-choque:
//  - aberturaDireta: o 1º item já está na tela no quadro 0 e a intro curta é falada por cima dele;
//  - o 1º item não é o mais fácil (Buenos Aires) e o 2º (~20 s) é a pegadinha forte (Washington, não Nova York);
//  - escada + ganchos a cada bloco + rodada final prometida na intro.
const P = { ar: "🇦🇷", us: "🇺🇸", fr: "🇫🇷", jp: "🇯🇵", it: "🇮🇹", gb: "🇬🇧", pt: "🇵🇹", es: "🇪🇸", br: "🇧🇷", cl: "🇨🇱", pe: "🇵🇪", co: "🇨🇴", uy: "🇺🇾", py: "🇵🇾", ve: "🇻🇪", ec: "🇪🇨",
  de: "🇩🇪", ru: "🇷🇺", gr: "🇬🇷", nl: "🇳🇱", be: "🇧🇪", at: "🇦🇹", ie: "🇮🇪", se: "🇸🇪", cn: "🇨🇳", kr: "🇰🇷", in: "🇮🇳", th: "🇹🇭", eg: "🇪🇬", ke: "🇰🇪", ma: "🇲🇦", tr: "🇹🇷",
  au: "🇦🇺", ca: "🇨🇦", ch: "🇨🇭", nz: "🇳🇿", ng: "🇳🇬", vn: "🇻🇳", pk: "🇵🇰", mx: "🇲🇽", cu: "🇨🇺", no: "🇳🇴", fi: "🇫🇮", pl: "🇵🇱", id: "🇮🇩", sa: "🇸🇦",
  hu: "🇭🇺", cz: "🇨🇿", dk: "🇩🇰", ir: "🇮🇷", ph: "🇵🇭", is: "🇮🇸", gh: "🇬🇭", kz: "🇰🇿", mn: "🇲🇳", bt: "🇧🇹", mm: "🇲🇲", bf: "🇧🇫", tz: "🇹🇿", si: "🇸🇮" };
const C = (p, nome, cur) => ({ e: P[p], pt: [nome, cur] });

export default {
  id: "033", formato: "semvogais", fps: 24, musica: "treasure-hunt.mp3", idiomas: ["pt"], contaShort: 4,
  vozes: { pt: "pt-BR-AntonioNeural" },
  emojiIntro: "🌍",
  cor: ["#0b2350", "#1f6fb2"],
  conta: [7, 7, 6, 6, 6, 6, 5, 5],
  aberturaDireta: true,
  escada: true,
  textos: {
    pt: {
      titulo: ["SEM", "VOGAIS"],
      intro: "Que capital é essa sem as vogais? Sessenta capitais, do fácil ao impossível. Valendo!",
      blocos: ["Aquecimento", "América do Sul", "Europa", "Ásia e África", "Pegadinhas", "Pelo Mundo", "Difíceis", "Rodada final"],
      ganchos: [
        "Esse foi o aquecimento. Agora vamos para a nossa vizinhança!",
        "Se você mandou bem na América do Sul, a Europa vai te testar.",
        "Agora a viagem vai longe. Ásia e África confundem muita gente!",
        "Metade do caminho! O próximo bloco é só de pegadinhas, capitais que quase todo mundo erra.",
        "Quantas pegadinhas te pegaram? Agora uma volta pelo mundo.",
        "Faltam dois blocos. Daqui pra frente só para quem estudou geografia!",
        "Último bloco antes da rodada final. Conte seus pontos!",
        "",
      ],
      final: "Chegou a rodada final! Sete capitais que quase ninguém acerta. Se você acertar três, já é gênio. Valendo!",
      outro: "E aí, quantas das sessenta capitais você acertou? E na rodada final? Conta aqui nos comentários e se inscreva no Choque Mental!",
    },
  },
  blocos: [
    [
      C("ar", "Buenos Aires", "Buenos Aires tem a avenida Nove de Julho, uma das mais largas do mundo."),
      C("us", "Washington", "Pegadinha! A capital dos Estados Unidos não é Nova York, é Washington."),
      C("fr", "Paris", "A Torre Eiffel foi construída para uma feira mundial em 1889."),
      C("jp", "Tóquio", "A região de Tóquio é a área urbana mais populosa do mundo."),
      C("it", "Roma", "Dentro de Roma existe outro país inteiro, o Vaticano."),
      C("gb", "Londres", "Big Ben é o nome do sino, e não da torre do relógio de Londres."),
      C("pt", "Lisboa", "Lisboa é uma das capitais mais antigas da Europa."),
      C("es", "Madri", "Madri fica bem no centro da Espanha."),
    ],
    [
      C("br", "Brasília", "Brasília foi inaugurada em 1960 e, vista de cima, tem o formato de um avião."),
      C("cl", "Santiago", "Santiago fica ao pé da Cordilheira dos Andes."),
      C("pe", "Lima", "Lima foi fundada pelos espanhóis em 1535."),
      C("co", "Bogotá", "Bogotá fica a mais de dois mil e seiscentos metros de altitude."),
      C("uy", "Montevidéu", "Montevidéu recebeu a final da primeira Copa do Mundo, em 1930."),
      C("py", "Assunção", "Assunção é uma das cidades mais antigas da América do Sul."),
      C("ve", "Caracas", "Caracas fica num vale cercado de montanhas."),
      C("ec", "Quito", "Quito fica pertinho da linha do Equador, que dá nome ao país."),
    ],
    [
      C("de", "Berlim", "Berlim ficou dividida por um muro até 1989."),
      C("ru", "Moscou", "A Praça Vermelha, em Moscou, é uma das praças mais famosas do mundo."),
      C("gr", "Atenas", "Atenas tem mais de três mil anos e é o berço da democracia."),
      C("nl", "Amsterdã", "Amsterdã tem mais bicicletas do que moradores."),
      C("be", "Bruxelas", "Bruxelas abriga a sede da União Europeia."),
      C("at", "Viena", "Mozart e Beethoven viveram e trabalharam em Viena."),
      C("ie", "Dublin", "Dublin é a capital da Irlanda e fica na foz do rio Liffey."),
      C("se", "Estocolmo", "Estocolmo foi construída sobre catorze ilhas."),
    ],
    [
      C("cn", "Pequim", "Pequim abriga a Cidade Proibida, o antigo palácio dos imperadores."),
      C("kr", "Seul", "Quase metade da população da Coreia do Sul vive na região de Seul."),
      C("in", "Nova Délhi", "Nova Délhi foi planejada pelos ingleses no começo do século vinte."),
      C("th", "Bangcoc", "O nome completo de Bangcoc em tailandês é um dos nomes de cidade mais longos do mundo."),
      C("eg", "Cairo", "As pirâmides de Gizé ficam bem perto do Cairo."),
      C("ke", "Nairóbi", "Nairóbi tem um parque nacional com leões e girafas ao lado da cidade."),
      C("ma", "Rabat", "A capital do Marrocos é Rabat, e não Marrakech nem Casablanca."),
      C("tr", "Ancara", "A capital da Turquia é Ancara, e não Istambul."),
    ],
    [
      C("au", "Camberra", "A capital da Austrália não é Sydney, é Camberra, uma cidade planejada."),
      C("ca", "Ottawa", "A capital do Canadá é Ottawa, e não Toronto nem Montreal."),
      C("ch", "Berna", "O governo da Suíça fica em Berna, e não em Zurique nem Genebra."),
      C("nz", "Wellington", "Wellington é a capital de país mais ao sul do mundo."),
      C("ng", "Abuja", "A Nigéria trocou Lagos por Abuja como capital em 1991."),
      C("vn", "Hanói", "A capital do Vietnã é Hanói, e não Ho Chi Minh."),
      C("pk", "Islamabad", "Islamabad foi construída nos anos sessenta para ser a capital do Paquistão."),
    ],
    [
      C("mx", "Cidade do México", "A Cidade do México foi construída sobre um antigo lago."),
      C("cu", "Havana", "Havana é famosa pelos carros antigos que ainda rodam nas ruas."),
      C("no", "Oslo", "É em Oslo que o Prêmio Nobel da Paz é entregue todo ano."),
      C("fi", "Helsinque", "Helsinque fica à beira do mar Báltico."),
      C("pl", "Varsóvia", "Varsóvia foi quase toda reconstruída depois da Segunda Guerra."),
      C("id", "Jacarta", "Jacarta está afundando, e a Indonésia está construindo uma capital nova."),
      C("sa", "Riad", "Riad fica no meio do deserto da Arábia Saudita."),
    ],
    [
      C("hu", "Budapeste", "Budapeste nasceu da união de duas cidades, Buda e Peste."),
      C("cz", "Praga", "Praga tem um relógio astronômico com mais de seiscentos anos."),
      C("dk", "Copenhague", "A estátua da Pequena Sereia é um dos símbolos de Copenhague."),
      C("ir", "Teerã", "Teerã fica ao pé de montanhas com estações de esqui."),
      C("ph", "Manila", "Manila é uma das cidades mais densamente povoadas do mundo."),
      C("is", "Reykjavík", "Reykjavík é a capital de país mais ao norte do mundo."),
      C("gh", "Acra", "Acra é a capital de Gana, na costa oeste da África."),
    ],
    [
      C("kz", "Astana", "A capital do Cazaquistão já mudou de nome várias vezes."),
      C("mn", "Ulan Bator", "Ulan Bator é considerada a capital mais fria do mundo."),
      C("bt", "Thimphu", "Thimphu é uma das poucas capitais do mundo sem nenhum semáforo."),
      C("mm", "Naypyidaw", "Naypyidaw, capital de Mianmar, tem avenidas enormes quase vazias."),
      C("bf", "Uagadugu", "Uagadugu recebe o maior festival de cinema da África."),
      C("tz", "Dodoma", "A capital da Tanzânia é Dodoma, e não Dar es Salaam."),
      C("si", "Liubliana", "O símbolo de Liubliana, capital da Eslovênia, é um dragão."),
    ],
  ],
  shorts: [
    [7, 0, 3, "SÓ GÊNIOS ACERTAM ESSAS CAPITAIS!"],
    [4, 0, 3, "99% ERRAM ESSAS CAPITAIS!"],
    [0, 0, 3, "QUE CAPITAL É ESSA SEM AS VOGAIS?"],
    [1, 0, 3, "CAPITAIS DA AMÉRICA DO SUL SEM VOGAIS!"],
  ],
  thumbs: {
    pt: [
      { faixa: ["ADIVINHE A", "CAPITAL"], nome: "WASHINGTON", emoji: "🇺🇸", dica: "SEM AS\nVOGAIS!", selo: "60 CAPITAIS", cor: ["#0b2350", "#1f6fb2"] },
      // B = DG-033-B (múltipla escolha Sydney/Melbourne/C_MB_RR_) e C = DG-033-C (quadro cheio de bandeiras), em src/data/thumbs-desafio.json
    ],
  },
  metadados: {
    pt: {
      titulo: "🌍 99% ERRAM! Adivinhe a Capital Sem as Vogais | 60 Capitais do Fácil ao Impossível",
      titulosAB: [
        "🌍 99% ERRAM! Adivinhe a Capital Sem as Vogais | 60 Capitais do Fácil ao Impossível",
        "Quiz de Geografia 🌍 Adivinhe a Capital Sem as Vogais | 60 Capitais com a Bandeira como Dica",
        "🌍 60 Capitais Sem as Vogais! Quantas você acerta? | Quiz de Geografia",
      ],
      abre: "🌍 Você reconhece 60 capitais só pelas consoantes? Com a bandeira como dica, um bloco só de pegadinhas e uma rodada final impossível. Anote os pontos!",
      hashtags: "#quizdegeografia #capitais #adivinheacapital #choquemental",
      tags: ["adivinhe a capital", "quiz de geografia", "capitais do mundo", "capitais sem vogais", "sem as vogais", "quiz de capitais", "geografia", "bandeiras", "choque mental"],
    },
  },
};
