// 049 Diga a palavra no RITMO DA BATIDA: 10 níveis + bônus "fale o contrário" (só PT).
// Pesquisa: pesquisa/analises/2026-12-30-concorrentes-ritmo-da-batida.md
// Batida 100% própria, gerada por código em scripts/preparar-batida.mjs. Figuras: Fluent Emoji 3D, da Microsoft (licença MIT).
// quadros = quadros por batida a 24 fps (15 = 96 bpm, 9 = 160 bpm). Cada rodada: 8 batidas olhando + 8 batidas falando.
export default {
  id: "049", formato: "batida", fps: 24, voz: "pt-BR-AntonioNeural",
  cartas: {
    gato: { fig: "Cat face", nome: "GATO" }, rato: { fig: "Mouse face", nome: "RATO" },
    bola: { fig: "Soccer ball", nome: "BOLA" }, bala: { fig: "Candy", nome: "BALA" },
    pao: { fig: "Bread", nome: "PÃO" }, cao: { fig: "Dog face", nome: "CÃO" }, mao: { fig: "Raised hand", tom: true, nome: "MÃO" },
    tres: { txt: "3", nome: "TRÊS" }, seis: { txt: "6", nome: "SEIS" }, dez: { txt: "10", nome: "DEZ" },
    pato: { fig: "Duck", nome: "PATO" }, prato: { fig: "Fork and knife with plate", nome: "PRATO" },
    palma: { fig: "Clapping hands", tom: true, nome: "PALMA", som: "palma" }, silencio: { fig: "Shushing face", nome: "SILÊNCIO", som: "nada" },
    sapo: { fig: "Frog", nome: "SAPO" }, sopa: { fig: "Pot of food", nome: "SOPA" },
    bolo: { fig: "Birthday cake", nome: "BOLO" }, lobo: { fig: "Wolf", nome: "LOBO" }, globo: { fig: "Globe showing americas", nome: "GLOBO" },
    uva: { fig: "Grapes", nome: "UVA" }, luva: { fig: "Gloves", nome: "LUVA" }, chuva: { fig: "Cloud with rain", nome: "CHUVA" },
    tigre: { fig: "Tiger face", nome: "TIGRE" }, trigo: { fig: "Sheaf of rice", nome: "TRIGO" }, triste: { fig: "Crying face", nome: "TRISTE" },
    sol: { fig: "Sun", nome: "SOL", contra: "lua" }, lua: { fig: "Full moon", nome: "LUA", contra: "sol" },
    fogo: { fig: "Fire", nome: "FOGO", contra: "gelo" }, gelo: { fig: "Ice", nome: "GELO", contra: "fogo" },
  },
  // chave: letra usada nas rodadas → carta
  niveis: [
    { id: "n1", nome: "AQUECIMENTO", quadros: 15, cor: ["#22C55E", "#0B7A36"], chave: { G: "gato", R: "rato" }, rodadas: ["GGGGRRRR", "GGRRGGRR", "GRGRGRGR", "GRRGGRRG", "RGGRGRRG"],
      fala: "Fale a palavra quando o cartão acender!", cur: "O gato dorme de doze a dezesseis horas por dia." },
    { id: "n2", nome: "FÁCIL", quadros: 14, cor: ["#14B8A6", "#0B6B66"], chave: { B: "bola", L: "bala" }, rodadas: ["BBBBLLLL", "BBLLBBLL", "BLBLBLBL", "LBBLLBBL", "BLLBLBLL"],
      fala: "Nível dois! Bola e bala. Não troca, hein?", cur: "Na final da Copa de 1930, cada tempo foi jogado com uma bola diferente." },
    { id: "n3", nome: "ESQUENTANDO", quadros: 14, cor: ["#38BDF8", "#0B5FA8"], chave: { P: "pao", C: "cao", M: "mao" }, rodadas: ["PPPPCCCC", "PPCCMMMM", "PCPCMMPP", "PCMPCMPP", "CMPMCPMC"],
      fala: "Nível três! Pão, cão e mão.", cur: "O focinho de cada cão é único, como a impressão digital da nossa mão." },
    { id: "n4", nome: "MÉDIO", quadros: 13, cor: ["#3B82F6", "#1E3A9E"], chave: { 3: "tres", 6: "seis", X: "dez" }, rodadas: ["33336666", "3366XXXX", "36363X3X", "36X36X63", "X6336X36"],
      fala: "Nível quatro! Agora são números: três, seis e dez.", figCur: "Game die", cur: "Num dado comum, os lados opostos sempre somam sete." },
    { id: "n5", nome: "PALMA E SILÊNCIO", quadros: 13, cor: ["#8B5CF6", "#4C1D95"], chave: { P: "pato", G: "gato", K: "palma", S: "silencio" }, rodadas: ["PPKKPPKK", "PGKKGPKK", "PSPSGKGK", "PKSGPKSG", "KSGKPSKG"],
      fala: "Nível cinco! Na palma, bata palma. No silêncio, fique quieto!", cur: "A pena do pato tem uma camada de óleo, e a água escorre sem molhar." },
    { id: "n6", nome: "DIFÍCIL", quadros: 12, cor: ["#EC4899", "#9D174D"], chave: { A: "sapo", O: "sopa" }, rodadas: ["AAAAOOOO", "AAOOAAOO", "AOAOAOAO", "OAAOOAAO", "AOOAOAAO"],
      fala: "Nível seis! Sapo e sopa. Parece fácil, mas acelerou!", cur: "O sapo não bebe água pela boca: ele absorve pela pele." },
    { id: "n7", nome: "MUITO DIFÍCIL", quadros: 12, cor: ["#FACC15", "#C27803"], chave: { B: "bolo", L: "lobo", A: "bola", G: "globo" }, rodadas: ["BBLLBBLL", "BLBLAAGG", "BALGBALG", "LBGALBGA", "GLBABLAG"],
      fala: "Nível sete! Bolo, lobo, bola e globo.", cur: "O uivo de um lobo pode ser ouvido a quilômetros de distância." },
    { id: "n8", nome: "EXTREMO", quadros: 11, cor: ["#FB923C", "#B8430B"], chave: { U: "uva", V: "luva", C: "chuva" }, rodadas: ["UUVVCCUU", "UVUVCCVV", "UVCUVCUV", "CVUCVUVC", "VCUVUCVU"],
      fala: "Nível oito! Uva, luva e chuva. Aqui muita gente trava!", cur: "A uva-passa é só uma uva que perdeu quase toda a água." },
    { id: "n9", nome: "IMPOSSÍVEL", quadros: 10, cor: ["#EF4444", "#8E1212"], chave: { P: "pato", T: "prato", G: "gato", R: "rato" }, rodadas: ["PPTTPPTT", "GGRRPPTT", "PTPTGRGR", "PTGRPTGR", "TRPGRTGP"],
      fala: "Nível nove, o impossível! Pato, prato, gato e rato.", cur: "Os dentes da frente do rato nunca param de crescer." },
    { id: "n10", nome: "INSANO", quadros: 9, cor: ["#A21CAF", "#3B0764"], chave: { T: "tigre", I: "trigo", P: "prato", S: "triste" }, rodadas: ["TTIITTII", "TITIPPSS", "TIPSTIPS", "STITPSIT", "ITSPTSIP"],
      fala: "Nível dez, o insano! Tigre, trigo, prato e triste. Boa sorte!", cur: "As listras do tigre não são só no pelo: elas também estão na pele." },
    { id: "bonus", nome: "FALE O CONTRÁRIO", contrario: true, quadros: 14, cor: ["#6366F1", "#111844"], chave: { S: "sol", L: "lua", F: "fogo", G: "gelo" }, rodadas: ["SSSSLLLL", "SLSLSLSL", "FFGGFGFG", "SFLGSFLG", "GSFLFGLS"],
      fala: "Rodada bônus! Agora fale o contrário. Se aparecer o sol, você fala lua!", cur: "A Lua se afasta da Terra quase quatro centímetros por ano." },
  ],
  outro: { tela: ["ATÉ QUAL NÍVEL", "VOCÊ FOI SEM ERRAR?"], fala: "Até qual nível você foi sem errar? Comenta aí, desafia um amigo e já vai pro próximo desafio, que tá aparecendo na tela!" },
  cta: { tela: ["ERROU ALGUMA?", "COMENTE 👇"], fala: "Errou alguma? Comenta e se inscreve!" },
  // Shorts: [[nível, rodada (1 a 5)], …], fala de abertura (cabe nas 8 primeiras batidas), título
  shorts: [
    { r: [["n1", 3], ["n3", 4], ["n6", 4], ["n8", 4], ["n10", 3]], fala: "Fale a palavra quando o cartão acender!", titulo: "Diga a palavra no ritmo da batida! 🥁 Do fácil ao insano #shorts" },
    { r: [["n8", 1], ["n8", 2], ["n8", 3], ["n8", 4], ["n8", 5]], fala: "Uva, luva, chuva: fale sem travar!", titulo: "UVA, LUVA, CHUVA no ritmo da batida! 🍇 #shorts" },
    { r: [["bonus", 1], ["bonus", 2], ["bonus", 4], ["bonus", 5]], fala: "Fale o contrário! Sol é lua, lua é sol!", titulo: "Fale o CONTRÁRIO no ritmo da batida! ☀️ #shorts" },
    { r: [["n9", 1], ["n9", 2], ["n9", 3], ["n9", 4], ["n9", 5]], fala: "Fale sem travar!", titulo: "PATO, PRATO, GATO, RATO: fale sem errar! 🦆 #shorts" },
  ],
  meta: {
    titulo: "🥁 Diga a PALAVRA no Ritmo da BATIDA | Níveis 1 a 10, Fácil ao Insano",
    abre: "🥁 Diga a palavra no ritmo da batida! Olhe os 8 cartões e fale cada palavra na hora em que o cartão acender. São 10 níveis, do fácil ao insano, e uma rodada bônus em que você fala o contrário. Comente até qual nível você foi sem errar 👇",
    hashtags: "#diganabatida #ritmodabatida #choquemental",
    tags: ["diga a palavra no ritmo da batida", "diga a palavra na batida", "fale no ritmo", "desafio do ritmo", "say the word on beat", "desafio de palavras", "trava língua", "desafio em família", "choque mental"],
  },
};
