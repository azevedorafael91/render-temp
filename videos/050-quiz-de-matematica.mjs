// 050 — QUIZ DE MATEMÁTICA, 50 CONTAS (motor "semvogais" + tela ItemConta). Só PT. Longo de SEXTA 15/01/2027 18h.
// Pesquisa: pesquisa/analises/2026-12-30-concorrentes-matematica.md. Molde dos mais vistos: conta gigante, A/B/C embaixo, barra de tempo, cor por nível.
// Nosso diferencial: um truque curto de cálculo depois de cada resposta (nenhum concorrente visto explica).
// M(linhas, [certa, errada, errada], truque, { c: posição da certa, fala: pergunta falada }). As contas são conferidas aqui embaixo.
const POS = [1, 0, 2, 1, 0, 2, 2, 1, 0, 2, 0, 1, 1, 2, 0, 1, 2, 0, 1, 2];
let k = 0;
export const falar = (t) => t
  .replace(/√(\d+)/g, "raiz quadrada de $1").replace(/\^2/g, " ao quadrado").replace(/\^3/g, " ao cubo").replace(/\^10/g, " elevado a 10")
  .replace(/²/g, " ao quadrado").replace(/%/g, " por cento").replace(/\s*×\s*/g, " vezes ").replace(/\s*÷\s*/g, " dividido por ")
  .replace(/\s*−\s*/g, " menos ").replace(/\s*\+\s*/g, " mais ").replace(/\s*=\s*/g, " dá ").replace(/\.\.\./g, " até ").replace(/ {2,}/g, " ").trim();
const M = (x, [certa, a, b], truque, o = {}) => {
  const linhas = [].concat(x), p = POS[k++ % POS.length], c = o.c ?? p, alt = [a, b];
  alt.splice(c, 0, certa);
  if (new Set(alt).size !== 3) throw new Error(`alternativa repetida: ${x}`);
  return { e: "🧮", x: linhas, q: { pt: o.fala ?? `${falar(linhas[0])}?` }, alt, c, pt: [certa, truque, undefined, `${certa}! ${falar(truque)}`] };
};

const video = {
  id: "050", formato: "semvogais", fps: 24, musica: "matterhorn.mp3", idiomas: ["pt"], contaShort: 4,
  vozes: { pt: "pt-BR-AntonioNeural" },
  emojiIntro: "🧮",
  cor: ["#0a4fb0", "#35b0ff"],
  conta: [5, 5, 5, 6, 7],
  aberturaDireta: true, escada: true, semMeio: true,
  rotuloN: "CONTA",
  visual: "cheio",
  cabeca: ["QUANTO", "É?"],
  textos: {
    pt: {
      titulo: ["QUIZ DE", "MATEMÁTICA"],
      intro: "Cinquenta contas, sem calculadora!",
      cedo: "Vinte contas! Se você está indo bem, se inscreve no canal: toda semana tem desafio novo. Agora fica mais difícil!",
      blocos: ["Fácil", "Médio", "Difícil", "Expert", "Impossível"],
      ganchos: ["", "Acertou a primeira? Agora a conta aumenta.", "Aqui a pegadinha derruba muita gente.", "Sem truque, quase ninguém faz de cabeça."],
      final: "Rodada final, nível impossível! E a última conta tem cinco noves. Quem acerta cinco aqui já é gênio.",
      outro: "E aí, quantas você acertou? Até vinte e cinco: bom começo. Até quarenta: mandou bem. Mais de quarenta: você é gênio. Comenta o seu placar e assista o próximo desafio na tela!",
    },
  },
  blocos: [
    [ // Fácil
      M("8 + 2 × 5", ["18", "50", "20"], "A multiplicação vem primeiro! 10 + 8 = 18.", { c: 1, fala: "Quanto é 8 mais 2 vezes 5?" }),
      M("7 + 8", ["15", "14", "16"], "7 + 7 = 14. Mais 1."),
      M("50 − 15", ["35", "45", "25"], "Tire 10 e depois tire 5."),
      M("6 × 7", ["42", "48", "36"], "5 × 7 = 35. Mais um 7."),
      M("99 + 11", ["110", "100", "111"], "99 + 1 = 100. Mais 10."),
      M("36 ÷ 6", ["6", "7", "8"], "Porque 6 × 6 = 36."),
      M("25 × 4", ["100", "80", "125"], "São 4 moedas de 25 centavos."),
      M("9 × 8", ["72", "81", "64"], "10 × 8 = 80. Tire um 8."),
      M("90 ÷ 2", ["45", "40", "35"], "Metade de 80 mais metade de 10."),
      M("10 − 3 + 2", ["9", "5", "11"], "Da esquerda para a direita: 7 + 2."),
    ],
    [ // Médio
      M(["🍓 + 🍓 = 10", "🍓 × 🍓"], ["25", "20", "50"], "Cada morango vale 5, e 5 × 5 = 25.", { fala: "Morango mais morango dá 10. E morango vezes morango?" }),
      M("15 × 10", ["150", "105", "1.500"], "Vezes 10, é só pôr um zero no fim."),
      M("12 × 12", ["144", "124", "142"], "12 × 10 = 120. Mais 24.", { c: 1 }),
      M("63 ÷ 7", ["9", "8", "7"], "Porque 7 × 9 = 63."),
      M("20 − 4 × 3", ["8", "48", "12"], "Primeiro a multiplicação: 20 − 12 = 8."),
      M("1.000 − 375", ["625", "725", "635"], "999 − 375 = 624. Mais 1."),
      M("10% de 250", ["25", "50", "2,5"], "Para achar 10%, divida por 10."),
      M("6^2", ["36", "12", "18"], "É 6 × 6, e não 6 × 2."),
      M("48 + 27", ["75", "65", "85"], "48 + 2 = 50. Mais 25."),
      M("5 × 5 + 5", ["30", "50", "25"], "A multiplicação vem antes: 25 + 5."),
    ],
    [ // Difícil
      M("15 × 15", ["225", "215", "250"], "1 × 2 = 2. Ponha 25 no fim."),
      M("25% de 80", ["20", "25", "40"], "25% é um quarto: 80 ÷ 4."),
      M("11 × 23", ["253", "233", "243"], "2 + 3 = 5. Ponha o 5 no meio do 23."),
      M("100 ÷ 0,5", ["200", "50", "20"], "Dividir por meio é o mesmo que dobrar."),
      M("√144", ["12", "14", "72"], "Porque 12 × 12 = 144."),
      M("2 + 2 × 2 + 2", ["8", "10", "16"], "Multiplique antes: 2 + 4 + 2 = 8."),
      M("8 × 7 − 6", ["50", "46", "8"], "8 × 7 = 56. Menos 6."),
      M("99 × 5", ["495", "485", "505"], "100 × 5 = 500. Menos 5."),
      M(["🍋 + 🍋 + 🍋 = 21", "🍋 × 🍋"], ["49", "42", "63"], "21 ÷ 3 = 7, e 7 × 7 = 49.", { fala: "Três limões somam 21. Quanto é limão vezes limão?" }),
      M("7 × 0 + 7", ["7", "0", "14"], "Vezes zero dá zero. Sobra o 7."),
    ],
    [ // Expert
      M("25 × 16", ["400", "350", "425"], "25 × 4 = 100, e 100 × 4 = 400."),
      M("2^3 + 3^2", ["17", "12", "15"], "2 × 2 × 2 = 8, e 3 × 3 = 9."),
      M("18 × 5", ["90", "85", "95"], "18 × 10 = 180. Pegue a metade."),
      M("35 × 35", ["1.225", "1.025", "1.250"], "3 × 4 = 12. Ponha 25 no fim."),
      M("(15 − 7) × 9", ["72", "63", "81"], "Parênteses primeiro: 8 × 9 = 72.", { fala: "15 menos 7 entre parênteses, vezes 9?" }),
      M("15% de 200", ["30", "15", "35"], "10% é 20, e 5% é 10."),
      M("144 ÷ 12 × 2", ["24", "6", "12"], "Da esquerda para a direita: 12 × 2."),
      M("48 × 25", ["1.200", "1.000", "1.250"], "Divida 48 por 4 e multiplique por 100."),
      M(["🍎 + 🍎 = 20", "🍎 + 🍌 = 13", "🍎 × 🍌"], ["30", "33", "23"], "A maçã vale 10 e a banana vale 3.", { fala: "Duas maçãs somam 20. Maçã mais banana dá 13. E maçã vezes banana?" }),
      M("√81 + √16", ["13", "15", "97"], "Raiz de 81 é 9 e raiz de 16 é 4.", { fala: "Raiz de 81 mais raiz de 16?" }),
    ],
    [ // Impossível
      M("6 ÷ 2 × (1 + 2)", ["9", "1", "6"], "Parênteses primeiro. Depois, da esquerda para a direita: 3 × 3 = 9.", { fala: "6 dividido por 2, vezes 1 mais 2 entre parênteses?" }),
      M("98 × 97", ["9.506", "9.406", "9.606"], "Faltam 2 e 3 para 100. 100 − 5 = 95, e 2 × 3 = 6."),
      M("37 × 3", ["111", "101", "121"], "E olha só: 37 × 6 = 222!"),
      M("2^10", ["1.024", "20", "512"], "É o 2 dobrado: 4, 8, 16, até 1.024."),
      M("1 + 2 + 3 + ... + 100", ["5.050", "5.000", "10.100"], "São 50 pares que somam 101.", { fala: "Quanto dá a soma de todos os números de 1 até 100?" }),
      M("17 × 13", ["221", "211", "231"], "15 × 15 = 225. Menos 2 × 2."),
      M("16% de 25", ["4", "6", "8"], "Inverta: é igual a 25% de 16."),
      M("11 × 11 × 11", ["1.331", "1.111", "1.221"], "11 × 11 = 121. E 1.210 + 121 = 1.331."),
      M("1,1 × 1,1", ["1,21", "1,11", "2,2"], "11 × 11 = 121. Volte duas casas da vírgula."),
      M("9 − 9 ÷ 9 + 9 × 9", ["89", "81", "153"], "Divida e multiplique antes: 9 − 1 + 81 = 89."),
    ],
  ],
  shorts: [
    [0, 0, 3, "MUITA GENTE ERRA A PRIMEIRA CONTA!"],
    [1, 0, 3, "QUANTO VALE O MORANGO?"],
    [2, 5, 3, "3 CONTAS COM PEGADINHA!"],
    [4, 0, 2, "NÍVEL IMPOSSÍVEL: VOCÊ PASSA?"],
  ],
  thumbs: { pt: [] },
  // Miniaturas A/B/C: ThumbDesafio DG-050-A/B/C (src/data/thumbs-desafio.json), arquivos em videos/050-quiz-de-matematica/ na raiz do projeto.
  metadados: {
    pt: {
      titulo: "🧮 99% ERRAM! Quiz de Matemática | 50 Contas do Fácil ao Impossível",
      titulosAB: ["🧮 99% ERRAM! Quiz de Matemática | 50 Contas do Fácil ao Impossível", "🧮 Você Passa Neste Quiz de Matemática? 50 Contas, Fácil ao Impossível"],
      abre: "🧮 São 50 contas de matemática com alternativas A, B e C, do fácil ao impossível: soma, multiplicação, porcentagem, raiz e contas com pegadinha. Depois de cada resposta tem um truque para fazer de cabeça. Sem calculadora! Conte seus pontos e diga nos comentários quantas você acertou.",
      hashtags: "#quiz #matematica #desafiomatematico #choquemental",
      completos: "As 50 contas:",
      tags: ["quiz de matemática", "matemática", "desafio de matemática", "quiz", "contas de cabeça", "cálculo mental", "50 contas", "quiz fácil médio difícil", "teste de matemática", "quiz com alternativas", "choque mental"],
    },
  },
};
export default video;

// conferência automática: conta principal e toda igualdade escrita nos truques
const num = (s) => Number(s.replace(/\./g, "").replace(",", "."));
const calc = (s) => Function(`return (${s.replace(/1 \+ 2 \+ 3 \+ \.\.\. \+ 100/, "5050").replace(/(\d)\.(\d{3})/g, "$1$2").replace(/(\d),(\d)/g, "$1.$2").replace(/([\d.]+)% de ([\d.]+)/g, "($1*$2/100)")
  .replace(/√(\d+)/g, "Math.sqrt($1)").replace(/\^/g, "**").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")})`)();
const FRUTA = { "🍓": 5, "🍋": 7, "🍎": 10, "🍌": 3 };
for (const it of video.blocos.flat()) {
  const x = it.x.map((l) => l.replace(/\p{Extended_Pictographic}/gu, (e) => FRUTA[e]));
  const v = calc(x.at(-1)); if (Math.abs(v - num(it.pt[0])) > 1e-9) throw new Error(`conta errada: ${x} = ${v}, e não ${it.pt[0]}`);
  for (const l of x.slice(0, -1)) { const [a, b] = l.split("="); if (calc(a) !== num(b.trim())) throw new Error(l); }
  for (const m of it.pt[1].matchAll(/((?:[\d.,]*\d) [×÷+−] (?:[\d.,]*\d)(?: [×÷+−] [\d.,]*\d)*) = ([\d.,]*\d)/g)) if (Math.abs(calc(m[1]) - num(m[2])) > 1e-9) throw new Error(`truque errado: ${m[0]}`);
}
