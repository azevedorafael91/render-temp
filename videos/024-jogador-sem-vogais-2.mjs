// 024 — JOGADOR SEM AS VOGAIS 2 (formato "semvogais"): 80 craques em 8 blocos, do fácil ao impossível.
// Continuação do 008, com nomes novos (nenhum repete o 008). Dica = bandeira da seleção (Twemoji). Só letras, emoji e a bolinha:
// nada de foto, escudo ou logo. Pedido de inscrição cedo (depois do bloco 2), na pausa do meio e no fim (regra cta-inscreva-se-cedo).
// Embalagem antes do roteiro: 3 títulos (A/B no Studio) + miniaturas A/B/C no molde de letras (vencedor dos A/B 005/006).
// Sem estrutura MrBeast (fica só no 023, experimento estrutura-mrbeast).
const B = (cc) => String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
const ING = "🏴󠁧󠁢󠁥󠁮󠁧󠁿";
// [bandeira, resposta PT, curiosidade PT, curiosidade EN, resposta EN (se diferente)]
const J = (e, nome, pt, en, nomeEn) => ({ e, pt: [nome, pt], en: [nomeEn ?? nome.normalize("NFD").replace(/[̀-ͯ]/g, ""), en] });

export default {
  id: "024", formato: "semvogais", fps: 24, musica: "treasure-hunt.mp3",
  vozes: { pt: "pt-BR-FranciscaNeural", en: "en-US-AvaMultilingualNeural" },
  emojiIntro: "⚽",
  cor: ["#0c3b1e", "#1f8a4c"],
  conta: [7, 7, 6, 6, 6, 6, 5, 5],
  textos: {
    pt: {
      titulo: ["SEM", "VOGAIS"],
      intro: "Oitenta craques do futebol, sem as vogais! A bandeira da seleção é a sua dica. Do Yamal até o nível impossível: quantos você acerta? Pegue papel e caneta e anote seus pontos!",
      blocos: ["Craques de hoje", "Seleção Brasileira", "Lendas do Brasil", "Goleiros", "Argentina e Uruguai", "Lendas do mundo", "Estrelas do mundo", "Impossível"],
      outro: "E aí, quantos dos oitenta craques você acertou? Conta aqui nos comentários e se inscreva no Choque Mental para o próximo desafio de futebol!",
    },
    en: {
      titulo: ["NO", "VOWELS"],
      intro: "Eighty football stars, with no vowels! The national team flag is your hint. From Yamal all the way to impossible: how many can you get? Grab a pen and keep score!",
      blocos: ["Today's Stars", "Brazil Squad", "Brazil Legends", "Goalkeepers", "Argentina and Uruguay", "World Legends", "World Stars", "Impossible"],
      outro: "So, how many out of eighty did you get? Tell us in the comments and subscribe to MindBlow for the next football challenge!",
    },
  },
  blocos: [
    [ // 1 Craques de hoje
      J(B("es"), "Yamal", "Na Euro de 2024, com dezesseis anos, ele virou o jogador mais jovem a marcar um gol na história do torneio.", "At Euro 2024, aged sixteen, he became the youngest player ever to score at the tournament."),
      J(B("es"), "Rodri", "Ele ganhou a Bola de Ouro de 2024.", "He won the 2024 Ballon d'Or."),
      J(B("es"), "Pedri", "Com só dezoito anos, ele foi eleito o melhor jogador jovem da Euro 2020.", "At just eighteen, he was named Young Player of the Tournament at Euro 2020."),
      J(B("de"), "Kroos", "Ele ganhou a Liga dos Campeões seis vezes: uma pelo Bayern e cinco pelo Real Madrid.", "He won the Champions League six times: once with Bayern and five times with Real Madrid."),
      J(ING, "Foden", "Ele torce para o Manchester City desde criança e foi revelado pelo próprio clube.", "He has supported Manchester City since he was a kid and came through the club's academy."),
      J(ING, "Saka", "Ele entrou nas categorias de base do Arsenal com apenas sete anos.", "He joined Arsenal's academy when he was just seven."),
      J(B("uy"), "Valverde", "O apelido dele é Pajarito, que quer dizer passarinho em espanhol.", "His nickname is Pajarito, Spanish for little bird."),
      J(B("de"), "Musiala", "Ele nasceu na Alemanha, cresceu na Inglaterra e escolheu jogar pela seleção alemã.", "He was born in Germany, grew up in England and chose to play for Germany."),
      J(B("de"), "Wirtz", "Ele foi campeão alemão invicto com o Bayer Leverkusen, em 2024.", "He won the German league unbeaten with Bayer Leverkusen in 2024."),
      J(B("no"), "Odegaard", "Ele estreou na seleção da Noruega com apenas quinze anos.", "He made his debut for Norway at just fifteen."),
    ],
    [ // 2 Seleção Brasileira
      J(B("br"), "Estêvão", "Revelado pelo Palmeiras, ele ganhou o apelido de Messinho.", "Developed by Palmeiras, he earned the nickname Messinho, little Messi."),
      J(B("br"), "Gabriel Jesus", "Em 2014 ele pintava as ruas do bairro para a Copa. Quatro anos depois, jogou a Copa pela Seleção.", "In 2014 he was painting his street for the World Cup. Four years later, he played in one for Brazil."),
      J(B("br"), "Marquinhos", "Ele era o capitão do PSG no primeiro título da Liga dos Campeões do clube, em 2025.", "He captained PSG to the club's first Champions League title, in 2025."),
      J(B("br"), "Paquetá", "Revelado pelo Flamengo, ele jogou no Milan, no Lyon e no West Ham.", "A Flamengo product, he played for Milan, Lyon and West Ham."),
      J(B("br"), "Ederson", "Goleiro famoso pelos lançamentos longos, ele já deu assistência para gol no Campeonato Inglês.", "A keeper famous for his long passes, he has even set up goals in the Premier League."),
      J(B("br"), "Militão", "Ele foi revelado pelo São Paulo e passou pelo Porto antes de chegar ao Real Madrid.", "He came through São Paulo and played for Porto before joining Real Madrid."),
      J(B("br"), "Bruno Guimarães", "Ele saiu do Athletico Paranaense, passou pelo Lyon e virou ídolo do Newcastle.", "He left Athletico Paranaense, played for Lyon and became a Newcastle favorite."),
      J(B("br"), "Martinelli", "Ele foi descoberto no Ituano e foi direto para o Arsenal, com dezoito anos.", "He was discovered at small club Ituano and went straight to Arsenal at eighteen."),
      J(B("br"), "Savinho", "Ele saiu do Atlético Mineiro, brilhou no Girona e foi para o Manchester City.", "He left Atlético Mineiro, shone at Girona and moved to Manchester City."),
      J(B("br"), "João Pedro", "Ele foi revelado pelo Fluminense e foi para a Inglaterra com só dezoito anos.", "He came through Fluminense and moved to England at just eighteen."),
    ],
    [ // 3 Lendas do Brasil
      J(B("br"), "Adriano", "Na Itália, por causa dos gols pela Inter de Milão, ele ganhou o apelido de Imperador.", "In Italy, thanks to his goals for Inter Milan, he was nicknamed The Emperor."),
      J(B("br"), "Marcelo", "Ele ganhou cinco Ligas dos Campeões com o Real Madrid.", "He won five Champions League titles with Real Madrid."),
      J(B("br"), "Rogério Ceni", "Goleiro, ele marcou mais de cem gols na carreira, de falta e de pênalti.", "A goalkeeper who scored over one hundred career goals, from free kicks and penalties."),
      J(B("br"), "Edmundo", "O apelido dele é Animal.", "His nickname is The Animal."),
      J(B("br"), "Júlio César", "Goleiro, ele ganhou a Tríplice Coroa com a Inter de Milão, em 2010.", "A goalkeeper, he won the treble with Inter Milan in 2010."),
      J(B("br"), "Denílson", "Em 1998, ele virou o jogador mais caro do mundo ao ir para o Betis.", "In 1998, he became the world's most expensive player when he joined Real Betis."),
      J(B("br"), "Lúcio", "Zagueiro, ele foi campeão do mundo em 2002 e da Liga dos Campeões com a Inter, em 2010.", "A center back, he won the 2002 World Cup and the 2010 Champions League with Inter."),
      J(B("br"), "Juninho Pernambucano", "Mestre das faltas, ele foi heptacampeão francês com o Lyon.", "A free kick master, he won seven straight French titles with Lyon."),
      J(B("br"), "Zé Roberto", "Ele jogou em alto nível até os quarenta e três anos, no Palmeiras.", "He kept playing at the top level until he was forty-three, at Palmeiras."),
      J(B("br"), "Alex", "Ele foi campeão da Libertadores pelo Palmeiras e virou ídolo na Turquia, no Fenerbahçe.", "He won the Copa Libertadores with Palmeiras and became a legend in Turkey, at Fenerbahçe."),
    ],
    [ // 4 Goleiros
      J(B("de"), "Neuer", "Ele ajudou a popularizar o goleiro-líbero, que sai da área para jogar com os pés.", "He helped popularize the sweeper keeper, who leaves the box to play with his feet."),
      J(B("es"), "Casillas", "Ele levantou a taça da Copa de 2010 como capitão da Espanha.", "He lifted the 2010 World Cup trophy as Spain's captain."),
      J(B("be"), "Courtois", "Ele foi eleito o melhor goleiro da Copa do Mundo de 2018.", "He won the Golden Glove at the 2018 World Cup."),
      J(B("ar"), "Emiliano Martínez", "Ele defendeu um pênalti na decisão da Copa de 2022 e foi eleito o melhor goleiro do torneio.", "He saved a penalty in the 2022 World Cup final shootout and won the Golden Glove."),
      J(B("it"), "Donnarumma", "Ele foi eleito o melhor jogador da Euro 2020, algo raríssimo para um goleiro.", "He was named Player of the Tournament at Euro 2020, very rare for a goalkeeper."),
      J(B("de"), "Ter Stegen", "Ele chegou ao Barcelona em 2014 e ganhou a Liga dos Campeões logo na primeira temporada.", "He joined Barcelona in 2014 and won the Champions League in his very first season."),
      J(B("cr"), "Keylor Navas", "Ele é da Costa Rica e ganhou três Ligas dos Campeões seguidas com o Real Madrid.", "He's from Costa Rica and won three Champions Leagues in a row with Real Madrid."),
      J(B("si"), "Oblak", "Ele joga pela Eslovênia e é ídolo do Atlético de Madrid.", "He plays for Slovenia and is an Atlético Madrid legend."),
      J(B("br"), "Dida", "Na final da Liga dos Campeões de 2003, ele defendeu três pênaltis e deu o título ao Milan.", "In the 2003 Champions League final, he saved three penalties to win it for Milan."),
      J(B("ma"), "Bono", "Ele levou o Marrocos à semifinal da Copa de 2022, a primeira de uma seleção africana.", "He helped Morocco reach the 2022 World Cup semifinals, a first for an African team."),
    ],
    [ // 5 Argentina e Uruguai
      J(B("ar"), "Agüero", "Ele marcou o gol do título inglês do Manchester City aos noventa e três minutos, em 2012.", "He scored Manchester City's title-winning goal in the ninety-third minute in 2012."),
      J(B("ar"), "Tévez", "Ele virou ídolo do Corinthians e foi campeão brasileiro em 2005.", "He became a Corinthians idol and won the Brazilian league in 2005."),
      J(B("ar"), "Julián Álvarez", "O apelido dele é Aranha, e ele foi campeão do mundo em 2022.", "His nickname is The Spider, and he won the 2022 World Cup."),
      J(B("ar"), "Enzo Fernández", "Ele foi eleito o melhor jogador jovem da Copa de 2022.", "He was named Best Young Player at the 2022 World Cup."),
      J(B("ar"), "Batistuta", "O apelido dele é Batigol, e ele é ídolo eterno da Fiorentina.", "His nickname is Batigol, and he's an eternal Fiorentina legend."),
      J(B("ar"), "Riquelme", "Ídolo do Boca Juniors, ele ganhou três Libertadores com o clube.", "A Boca Juniors idol, he won three Copa Libertadores titles with the club."),
      J(B("uy"), "Darwin Núñez", "Ele foi revelado pelo Peñarol e brilhou no Benfica antes de ir para o Liverpool.", "He came through Peñarol and shone at Benfica before moving to Liverpool."),
      J(B("ar"), "Mac Allister", "O pai dele, Carlos Mac Allister, também jogou pela seleção argentina.", "His father, Carlos Mac Allister, also played for Argentina."),
      J(B("uy"), "Godín", "Zagueiro, ele foi capitão do Uruguai e ídolo do Atlético de Madrid.", "A center back, he captained Uruguay and became an Atlético Madrid legend."),
      J(B("uy"), "Francescoli", "O Zidane deu ao filho o nome de Enzo em homenagem a ele.", "Zidane named his son Enzo in his honor."),
    ],
    [ // 6 Lendas do mundo
      J(B("es"), "Iniesta", "Ele marcou o gol do título da Espanha na final da Copa de 2010.", "He scored Spain's winning goal in the 2010 World Cup final."),
      J(ING, "Rooney", "Ele é o maior artilheiro da história do Manchester United, com duzentos e cinquenta e três gols.", "He is Manchester United's all-time top scorer, with two hundred fifty-three goals."),
      J(B("es"), "Xavi", "Ele jogou mais de setecentas partidas pelo Barcelona.", "He played more than seven hundred games for Barcelona."),
      J(B("it"), "Totti", "Ele jogou a carreira inteira na Roma, por vinte e cinco anos.", "He spent his whole career at Roma, twenty-five years."),
      J(B("pt"), "Figo", "Quando trocou o Barcelona pelo Real Madrid, a torcida jogou até uma cabeça de porco no campo.", "After he swapped Barcelona for Real Madrid, fans even threw a pig's head onto the pitch."),
      J(B("de"), "Klose", "Ele é o maior artilheiro da história das Copas, com dezesseis gols.", "He is the World Cup's all-time top scorer, with sixteen goals."),
      J(B("it"), "Baggio", "Ele perdeu o pênalti decisivo da final da Copa de 1994, contra o Brasil.", "He missed the decisive penalty in the 1994 World Cup final against Brazil."),
      J(B("cm"), "Eto'o", "Ele ganhou a Tríplice Coroa duas vezes seguidas: com o Barcelona e com a Inter.", "He won the treble two years in a row, with Barcelona and with Inter."),
      J(B("ua"), "Shevchenko", "Ele ganhou a Bola de Ouro de 2004 jogando pelo Milan.", "He won the 2004 Ballon d'Or while playing for Milan."),
      J(B("lr"), "Weah", "Ele ganhou a Bola de Ouro em 1995 e depois virou presidente da Libéria.", "He won the 1995 Ballon d'Or and later became president of Liberia."),
    ],
    [ // 7 Estrelas do mundo
      J(B("fr"), "Benzema", "Ele ganhou a Bola de Ouro de 2022.", "He won the 2022 Ballon d'Or."),
      J(B("nl"), "Van Dijk", "Zagueiro, ele ficou em segundo na Bola de Ouro de 2019, atrás só do Messi.", "A center back, he finished second in the 2019 Ballon d'Or, behind only Messi."),
      J(B("fr"), "Kanté", "Ele foi campeão inglês com o Leicester e, no ano seguinte, com o Chelsea.", "He won the Premier League with Leicester, then again the next year with Chelsea."),
      J(B("be"), "Lukaku", "Ele é o maior artilheiro da história da seleção da Bélgica.", "He is Belgium's all-time top scorer."),
      J(B("ma"), "Hakimi", "Ele nasceu em Madri, foi revelado pelo Real Madrid e joga pelo Marrocos.", "He was born in Madrid, came through Real Madrid and plays for Morocco."),
      J(B("fr"), "Dembélé", "Ele ganhou a Bola de Ouro de 2025 jogando pelo PSG.", "He won the 2025 Ballon d'Or playing for PSG."),
      J(B("ng"), "Osimhen", "Ele foi eleito o melhor jogador da África em 2023.", "He was named African Footballer of the Year in 2023."),
      J(B("se"), "Isak", "Ele é sueco, filho de pais da Eritreia, e brilhou no Newcastle.", "He's Swedish, with Eritrean parents, and shone at Newcastle."),
      J(B("se"), "Gyökeres", "Ele fez mais de cinquenta gols numa única temporada pelo Sporting.", "He scored more than fifty goals in a single season for Sporting."),
      J(B("ge"), "Kvaratskhelia", "Ele é da Geórgia, e em Nápoles ganhou o apelido de Kvaradona.", "He's from Georgia, and in Naples fans nicknamed him Kvaradona."),
    ],
    [ // 8 Impossível
      J(B("fr"), "Cantona", "Depois de parar de jogar, ele virou ator de cinema.", "After retiring, he became a movie actor."),
      J(B("co"), "Valderrama", "O cabelo loiro e enorme virou a marca registrada dele.", "His huge blond hair became his trademark."),
      J(B("co"), "Higuita", "Goleiro, ele ficou famoso pela defesa do escorpião, contra a Inglaterra, em 1995.", "A goalkeeper famous for his scorpion kick save against England in 1995."),
      J(B("ro"), "Hagi", "Ele é chamado de Maradona dos Cárpatos.", "He's known as the Maradona of the Carpathians."),
      J(B("bg"), "Stoichkov", "Ele dividiu a artilharia da Copa de 1994 e ganhou a Bola de Ouro naquele ano.", "He shared the 1994 World Cup Golden Boot and won the Ballon d'Or that year."),
      J(B("cl"), "Zamorano", "Na Inter, ele usou a camisa um mais oito, porque o Ronaldo ficou com a nove.", "At Inter, he wore the number one plus eight, because Ronaldo took the nine."),
      J(B("dk"), "Laudrup", "Ele jogou no Barcelona e no Real Madrid e foi campeão espanhol pelos dois.", "He played for both Barcelona and Real Madrid and won La Liga with each."),
      J(B("py"), "Chilavert", "Goleiro, ele marcou mais de sessenta gols na carreira, de falta e de pênalti.", "A goalkeeper who scored more than sixty career goals, from free kicks and penalties."),
      J(B("ng"), "Okocha", "Os torcedores do Bolton diziam que ele era tão bom que ganhou o nome duas vezes: Jay-Jay.", "Bolton fans said he was so good they named him twice: Jay-Jay."),
      J(B("fi"), "Litmanen", "Ele é o maior ídolo do futebol da Finlândia e brilhou no Ajax.", "He's Finland's greatest football hero and starred for Ajax."),
    ],
  ],
  // 8 Shorts: [bloco 0-7, índice inicial, quantidade, gancho PT, gancho EN]; o último item de cada Short é o mais difícil do trecho
  shorts: [
    [0, 0, 4, "SÓ QUEM ACOMPANHA FUTEBOL ACERTA!", "ONLY REAL FANS GET THEM ALL!"],
    [1, 5, 5, "CRAQUES DA SELEÇÃO SEM VOGAIS!", "BRAZIL STARS, NO VOWELS!"],
    [2, 0, 5, "LENDAS DO BRASIL! QUANTAS VOCÊ ACERTA?", "BRAZIL LEGENDS! HOW MANY CAN YOU GET?"],
    [3, 5, 5, "GOLEIROS SEM AS VOGAIS!", "GOALKEEPERS, NO VOWELS!"],
    [4, 0, 5, "ARGENTINOS SEM AS VOGAIS!", "ARGENTINA STARS, NO VOWELS!"],
    [5, 5, 5, "90% ERRAM O ÚLTIMO!", "90% MISS THE LAST ONE!"],
    [6, 5, 5, "VOCÊ ACERTA O ÚLTIMO?", "CAN YOU GET THE LAST ONE?"],
    [7, 5, 5, "NÍVEL IMPOSSÍVEL!", "IMPOSSIBLE LEVEL!"],
  ],
  // miniaturas no molde de letras (vencedor dos A/B 005/006). PT: A/B/C para o teste do Studio.
  thumbs: {
    pt: [
      { faixa: ["ADIVINHE O", "CRAQUE"], nome: "YAMAL", emoji: "⚽", dica: "SEM AS\nVOGAIS!", selo: "80 CRAQUES", cor: ["#0c3b1e", "#1f8a4c"] },
      { faixa: ["ADIVINHE O", "CRAQUE"], nome: "ADRIANO", emoji: "🇧🇷", dica: "SEM AS\nVOGAIS!", selo: "80 CRAQUES", cor: ["#0b2e6b", "#2f6fdc"] },
      { faixa: ["ADIVINHE O", "GOLEIRO"], nome: "NEUER", emoji: "🧤", dica: "SEM AS\nVOGAIS!", selo: "80 CRAQUES", cor: ["#3b0d6b", "#7b2fd6"] },
    ],
    en: [
      { faixa: ["GUESS THE", "PLAYER"], nome: "YAMAL", emoji: "⚽", dica: "NO\nVOWELS!", selo: "80 STARS", cor: ["#0c3b1e", "#1f8a4c"] },
    ],
  },
  metadados: {
    pt: {
      titulo: "⚽ 99% ERRAM! Adivinhe o Jogador Sem as Vogais | 80 Craques do Fácil ao Impossível | Quiz de Futebol",
      // A/B do Studio (mesma ordem das miniaturas A, B, C)
      titulosAB: [
        "⚽ 99% ERRAM! Adivinhe o Jogador Sem as Vogais | 80 Craques do Fácil ao Impossível | Quiz de Futebol",
        "⚽ Só 1% ACERTA os 80 Craques Sem as Vogais! | Do Fácil ao Impossível | Quiz de Futebol",
        "⚽ Adivinhe o Craque Sem as Vogais 2 | 80 Jogadores do Fácil ao Impossível | Quiz de Futebol",
      ],
      abre: "⚽ Você reconhece 80 craques só pelas consoantes? A bandeira da seleção é a dica! Do Yamal ao Litmanen, passando pela Seleção, lendas do Brasil, goleiros e argentinos, com uma curiosidade em cada resposta. Jogue com a família e anote os pontos!",
      hashtags: "#quizdefutebol #futebol #adivinheojogador #choquemental",
      tags: ["adivinhe o jogador", "quiz de futebol", "adivinhe o jogador sem vogais", "sem as vogais", "jogadores de futebol", "quiz futebol", "desafio de futebol", "quiz em família", "futebol", "choque mental"],
    },
    en: {
      titulo: "⚽ 99% FAIL! Guess the Player With No Vowels | 80 Stars from Easy to Impossible | Football Quiz",
      abre: "⚽ Can you name 80 football stars from consonants alone? The national team flag is your hint! From Yamal to Litmanen, with a fun fact in every answer. Play with your family and keep score!",
      hashtags: "#footballquiz #soccer #guesstheplayer #mindblow",
      tags: ["football quiz", "guess the player", "guess the footballer", "no vowels quiz", "soccer quiz", "football challenge", "family quiz", "football", "mindblow"],
    },
  },
};
