// 047 Diga um TIME para cada LETRA de A a Z (refaz o 020 com a mecânica dos concorrentes; só PT).
// Pesquisa: pesquisa/analises/2026-12-26-concorrentes-az-ordem-contorno-comida.md
// Respostas: [bandeira, nome na tela, fala (opcional)] na ordem fácil (1 ponto), média (2) e rara (3).
// Regra: a letra é a do nome popular do time (nada de sobrenome). Sem escudo nem foto: só texto, bandeira e emoji.
const T = (letra, r, cur) => ({ letra, r, cur });
export default {
  id: "047", formato: "diga", fps: 24, voz: "pt-BR-AntonioNeural", musica: "cued-for-liftoff.mp3",
  regra: "O fácil vale um ponto, o médio vale dois e o raro vale três!",
  niveis: [
    { id: "n1", nome: "FÁCIL", cor: "#22C55E", pensar: 8, alvo: "TIME", itens: [
      T("A", [["🇧🇷", "ATLÉTICO MINEIRO"], ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "ARSENAL"], ["🇳🇱", "AJAX", "Aiax"]], "O Arsenal foi campeão inglês em 2004 sem perder nenhum jogo."),
      T("B", [["🇪🇸", "BARCELONA"], ["🇧🇷", "BOTAFOGO"], ["🇧🇷", "BAHIA"]], "O Bahia ganhou o Brasileiro de 1959 em cima do Santos de Pelé!"),
      T("C", [["🇧🇷", "CORINTHIANS"], ["🇧🇷", "CRUZEIRO"], ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "CHELSEA"]], "Dois times com C: em 2012, o Corinthians venceu o Chelsea na final do Mundial."),
      T("D", [["🇺🇦", "DÍNAMO DE KIEV"], ["🇪🇸", "DEPORTIVO LA CORUÑA", "Deportivo La Corunha"], ["🇦🇷", "DEFENSA Y JUSTICIA", "Defensa i Rusticia"]], "O Deportivo La Corunha só tem um título espanhol, o do ano 2000."),
      T("E", [["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "EVERTON"], ["🇦🇷", "ESTUDIANTES"], ["🇪🇸", "ESPANYOL", "Espanhol, de Barcelona"]], "O Estudiantes ganhou três Libertadores seguidas, de 1968 a 1970."),
      T("F", [["🇧🇷", "FLAMENGO"], ["🇧🇷", "FLUMINENSE"], ["🇧🇷", "FORTALEZA"]], "O Fluminense ganhou a primeira Libertadores dele em 2023, no Maracanã."),
      T("G", [["🇧🇷", "GRÊMIO"], ["🇧🇷", "GOIÁS"], ["🇧🇷", "GUARANI"]], "O Guarani, de Campinas, foi campeão brasileiro em 1978."),
    ] },
    { id: "n2", nome: "MÉDIO", cor: "#FACC15", pensar: 7, alvo: "TIME", itens: [
      T("H", [["🇩🇪", "HAMBURGO"], ["🇦🇷", "HURACÁN", "Uracán"], ["🇮🇹", "HELLAS VERONA", "Élas Verona"]], "O Hamburgo perdeu a final do Mundial de 1983 para o Grêmio!"),
      T("I", [["🇧🇷", "INTERNACIONAL"], ["🇮🇹", "INTER DE MILÃO"], ["🇦🇷", "INDEPENDIENTE"]], "O Independiente, da Argentina, tem sete Libertadores."),
      T("J", [["🇮🇹", "JUVENTUS"], ["🇧🇷", "JUVENTUDE"], ["🇰🇷", "JEONBUK", "Djeonbuk"]], "O Juventude ganhou a Copa do Brasil de 1999 dentro do Maracanã."),
      T("K", [["🇯🇵", "KASHIMA ANTLERS", "Kashima Antlers"], ["🇩🇪", "KAISERSLAUTERN", "Kaiserslautern"], ["🇿🇦", "KAIZER CHIEFS", "Kaizer Chifs"]], "O Zico jogou no Kashima, no Japão, e virou ídolo por lá."),
      T("L", [["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "LIVERPOOL"], ["🇫🇷", "LYON", "Lion, da França"], ["🇪🇨", "LDU", "éli dê ú, do Equador"]], "A LDU foi campeã da Libertadores de 2008 nos pênaltis, no Maracanã."),
      T("M", [["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "MANCHESTER CITY"], ["🇮🇹", "MILAN"], ["🇧🇷", "MIRASSOL"]], "O Mirassol jogou a Série A pela primeira vez em 2025."),
      T("N", [["🇮🇹", "NAPOLI"], ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "NEWCASTLE", "Niucássel"], ["🇧🇷", "NÁUTICO"]], "O primeiro título italiano do Napoli veio em 1987, com o Maradona."),
    ] },
    { id: "n3", nome: "DIFÍCIL", cor: "#FB923C", pensar: 6, alvo: "TIME", itens: [
      T("O", [["🇫🇷", "OLYMPIQUE DE MARSELHA", "Olimpique de Marselha"], ["🇵🇾", "OLIMPIA", "Olímpia, do Paraguai"], ["🇧🇷", "OPERÁRIO"]], "O Olímpia, do Paraguai, tem três Libertadores."),
      T("P", [["🇧🇷", "PALMEIRAS"], ["🇫🇷", "PSG", "Pê ésse gê"], ["🇵🇹", "PORTO"]], "O Palmeiras ganhou as Libertadores de 2020 e de 2021, uma atrás da outra."),
      T("Q", [["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "QUEENS PARK RANGERS", "Cuins Park Rengers"], ["🇲🇽", "QUERÉTARO"], ["🇦🇷", "QUILMES", "Quilmes"]], "O Ronaldinho Gaúcho já jogou no Querétaro, do México."),
      T("R", [["🇪🇸", "REAL MADRID"], ["🇦🇷", "RIVER PLATE", "River Pleit"], ["🇮🇹", "ROMA"]], "O Real Madrid ganhou as cinco primeiras Copas da Europa, sem parar."),
      T("S", [["🇧🇷", "SÃO PAULO"], ["🇧🇷", "SANTOS"], ["🇧🇷", "SPORT"]], "O São Paulo foi campeão mundial em 1992, 1993 e 2005."),
      T("T", [["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "TOTTENHAM", "Tótenham"], ["🇲🇽", "TIGRES"], ["🇮🇹", "TORINO"]], "O Tigres, do México, eliminou o Palmeiras no Mundial de 2020."),
    ] },
    { id: "n4", nome: "IMPOSSÍVEL", cor: "#EF4444", pensar: 6, alvo: "TIME", itens: [
      T("U", [["🇨🇱", "UNIVERSIDAD DE CHILE", "Universidade de Chile"], ["🇮🇹", "UDINESE", "Udinêze"], ["🇩🇪", "UNION BERLIN", "Únion Berlim"]], "A torcida do Union Berlin ajudou a reformar o estádio com as próprias mãos."),
      T("V", [["🇧🇷", "VASCO"], ["🇧🇷", "VITÓRIA"], ["🇪🇸", "VALENCIA", "Valência"]], "O Vasco foi campeão carioca de 1923 com negros e operários no time."),
      T("W", [["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "WEST HAM", "Uést Ram"], ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "WOLVERHAMPTON", "Vulverrampton"], ["🇩🇪", "WOLFSBURG", "Vólfsburgo"]], "O brasileiro Grafite foi artilheiro do Campeonato Alemão pelo Wolfsburgo."),
      T("X", [["🇧🇷", "XV DE PIRACICABA", "Quinze de Piracicaba"], ["🇪🇸", "XEREZ", "Cherês, da Espanha"], ["🇬🇹", "XELAJÚ", "Chelarrú, da Guatemala"]], "O XV se lê quinze: é o 15 de novembro, dia em que o clube foi fundado."),
      T("Y", [["🇨🇭", "YOUNG BOYS", "Iang Bóis, da Suíça"], ["🇧🇷", "YPIRANGA", "Ipiranga, de Erechim"], ["🇯🇵", "YOKOHAMA MARINOS", "Iocorrama Marinos"]], "O Young Boys joga onde foi a final da Copa de 1954."),
      T("Z", [["🇷🇺", "ZENIT", "Zenít"], ["🇪🇸", "ZARAGOZA", "Saragoça"], ["🇪🇬", "ZAMALEK"]], "O Zaragoza ganhou uma final europeia com um gol de quase meio campo no último minuto!"),
    ] },
    { id: "bonus", nome: "BÔNUS: JOGADOR", cor: "#A855F7", pensar: 6, alvo: "JOGADOR", itens: [
      T("I", [["🇪🇸", "INIESTA"], ["🇸🇪", "IBRAHIMOVIĆ", "Ibraimóvitch"], ["🇸🇪", "ISAK", "Isáque"]], "O Iniesta fez o gol do título da Espanha na Copa de 2010."),
      T("K", [["🇧🇷", "KAKÁ"], ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "KANE", "Quêin"], ["🇩🇪", "KLOSE", "Clôze"]], "O Kaká foi eleito o melhor do mundo em 2007."),
      T("Q", [["🇵🇹", "QUARESMA"], ["🇨🇴", "QUINTERO"], ["🇮🇹", "QUAGLIARELLA", "Quaharela"]], "O Quintero fez um golaço na final da Libertadores de 2018, pelo River."),
      T("W", [["🇧🇷", "WEVERTON", "Uéverton"], ["🇧🇷", "WILLIAN", "Uílian"], ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "WALKER", "Uóquer"]], "O Weverton pegou um pênalti na final olímpica de 2016, no Maracanã."),
      T("X", [["🇪🇸", "XAVI", "Chávi"], ["🇪🇸", "XABI ALONSO", "Chábi Alonso"], ["🇨🇭", "XHAKA", "Djáca"]], "O Xabi Alonso foi campeão alemão invicto como técnico do Leverkusen."),
      T("Y", [["🇪🇸", "YAMAL", "Iamál"], ["🇨🇮", "YAYA TOURÉ", "Iáia Turê"], ["🇷🇺", "YASHIN", "Iáchin"]], "O Yashin é o único goleiro que já ganhou a Bola de Ouro."),
    ] },
  ],
  paineis: {
    n2: { tela: ["Quantos pontos você já fez?", "AGORA SÃO 7 SEGUNDOS"], fala: "Fim do nível fácil! Quantos pontos você já fez? Comenta aí e se inscreve! Agora são só sete segundos." },
    n3: { tela: ["Metade do alfabeto!", "SÓ 6 SEGUNDOS"], fala: "Metade do alfabeto já foi! Agora são seis segundos, e tem uma letra aqui que quase ninguém acerta." },
    n4: { tela: ["Chegou o nível impossível", "DE U ATÉ Z"], fala: "Chegou o nível impossível! De U a Z. Quem acerta a letra X?" },
    bonus: { tela: ["RODADA BÔNUS", "AGORA É JOGADOR!"], fala: "Rodada bônus, valendo em dobro! Agora é nome de jogador, só com as letras mais difíceis." },
    outro: { tela: ["Quantos pontos você fez?", "COMENTE AQUI 👇"], fala: "E aí, quantos pontos você fez? Comenta, desafia um amigo e já vai pro próximo desafio de futebol, que tá aparecendo na tela!" },
  },
  // Shorts: [nível, letras, título]
  shorts: [
    ["n4", "WXY", "Diga um time com W, X e Y! ⚽ #futebol #shorts"],
    ["bonus", "IKQ", "Diga um jogador com I, K e Q! ⚽ #futebol #shorts"],
    ["n2", "HKJ", "Diga um time com H, J e K! ⚽ #futebol #shorts"],
    ["n3", "QOT", "Só 1% acerta o time com a letra Q! ⚽ #futebol #shorts"],
  ],
  meta: {
    titulo: "⚽ Diga um TIME para cada LETRA de A a Z | Só 1% Acerta Todas",
    abre: "⚽ Diga um time de futebol para cada letra, de A a Z, antes do tempo acabar! O fácil vale 1 ponto, o médio vale 2 e o raro vale 3. No final tem rodada bônus de jogadores. Comente quantos pontos você fez 👇",
    hashtags: "#futebol #quizdefutebol #choquemental",
    tags: ["diga um time", "time com a letra", "times de a a z", "futebol de a a z", "quiz de futebol", "diga um jogador", "desafio do alfabeto", "quiz", "choque mental"],
  },
};
