// Monta a configuração padrão (versão 2) de um vídeo de "adivinhe" a partir de poucos campos.
// cfg: { id, modo, musica, itens:{facil,medio,dificil,impossivel}, pt:{...}, en:{...}, thumb:{pt,en} }
// pt/en: { cabecalho, unidade, exemplo, intro, titulo, abre, hashtags, tags, unidadeShort }
const NIVEIS = [
  ["facil", 3, "#22C55E"], ["medio", 3, "#FFD60A"], ["dificil", 4, "#F97316"], ["impossivel", 4, "#EF4444"],
];
const EXTENSO = { pt: ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"], en: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"] };

export function montarVideo(cfg) {
  // cfg.segundos: [fácil, médio, difícil, impossível] (padrão 3,3,4,4); cfg.itensEn: lista própria do inglês (mesmas quantidades por nível)
  const seg = cfg.segundos ?? NIVEIS.map((x) => x[1]);
  const n = Object.values(cfg.itens).reduce((s, l) => s + l.length, 0);
  const [f, m, d] = ["facil", "medio", "dificil"].map((k) => cfg.itens[k].length);
  const uP = cfg.pt.unidadeShort, uE = cfg.en.unidadeShort;
  // quantidades mínimas por nível para os 8 Shorts caberem
  const [nf, nm, nd, ni] = ["facil", "medio", "dificil", "impossivel"].map((k) => cfg.itens[k].length);
  if (nf < 6 || nm < 21 || nd < 12 || ni < 11) throw new Error(`níveis pequenos demais para 8 Shorts: ${nf}/${nm}/${nd}/${ni} (mínimo 6/21/12/11)`);
  if (cfg.itensEn) for (const k of ["facil", "medio", "dificil", "impossivel"]) if (cfg.itensEn[k].length !== cfg.itens[k].length) throw new Error(`itensEn.${k} com quantidade diferente do PT`);
  // pt.feminino: true para BANDEIRAS, COMIDAS etc. (ESSAS/TODAS em vez de ESSES/TODOS)
  const fem = !!cfg.pt.feminino, esses = fem ? "ESSAS" : "ESSES", todos = fem ? "TODAS" : "TODOS", quantos = fem ? "QUANTAS" : "QUANTOS";
  const faixas = [Math.round(n * 0.29), Math.round(n * 0.57), Math.round(n * 0.79)];
  const placar = (lang) => {
    const t = lang === "pt" ? ["Bom começo", "Mandou bem", "Craque!", "GÊNIO! 🧠"] : ["Nice start", "Well done", "Pro!", "GENIUS! 🧠"];
    return [`0–${faixas[0]}: ${t[0]}`, `${faixas[0] + 1}–${faixas[1]}: ${t[1]}`, `${faixas[1] + 1}–${faixas[2]}: ${t[2]}`, `${faixas[2] + 1}–${n}: ${t[3]}`];
  };
  const outro = {
    pt: `E aí, ${cfg.pt.feminino ? "quantas" : "quantos"} você acertou? Até ${faixas[0]}: bom começo. De ${faixas[0] + 1} a ${faixas[1]}: mandou bem. De ${faixas[1] + 1} a ${faixas[2]}: você é craque. E mais de ${faixas[2]}… você é um gênio! Comenta aqui embaixo e se inscreve no Choque Mental pra mais desafios. Até o próximo choque!`,
    en: `So, how many did you get? Up to ${faixas[0]}: nice start. ${faixas[0] + 1} to ${faixas[1]}: well done. ${faixas[1] + 1} to ${faixas[2]}: you're a pro. And over ${faixas[2]}… you're a genius! Drop your score in the comments and subscribe to MindBlow for more challenges. See you next time!`,
  };
  const comum = {
    pt: { voz: "pt-BR-FranciscaNeural", canal: "Choque Mental", inscrevase: "INSCREVA-SE", niveis: { facil: "FÁCIL", medio: "MÉDIO", dificil: "DIFÍCIL", impossivel: "IMPOSSÍVEL" },
      falaNivel: { facil: "Nível fácil!", medio: "Nível médio! Agora começa a ficar sério.", dificil: `Se você tá mandando bem, deixa o like e se inscreve no Choque Mental! Nível difícil!${seg[2] !== seg[1] ? ` Agora você tem ${EXTENSO.pt[seg[2]]} segundos.` : ""}`, impossivel: "Nível impossível! Pouquíssimas pessoas chegam até aqui." } },
    en: { voz: "en-US-AvaMultilingualNeural", canal: "MindBlow", inscrevase: "SUBSCRIBE", niveis: { facil: "EASY", medio: "MEDIUM", dificil: "HARD", impossivel: "IMPOSSIBLE" },
      falaNivel: { facil: "Easy level!", medio: "Medium level! Now it gets serious.", dificil: `If you're doing great, hit like and subscribe to MindBlow! Hard level!${seg[2] !== seg[1] ? ` Now you get ${EXTENSO.en[seg[2]]} seconds.` : ""}`, impossivel: "Impossible level! Very few people make it this far." } },
  };
  const textos = {};
  for (const l of ["pt", "en"]) {
    const c = cfg[l];
    textos[l] = { ...comum[l], cabecalho: c.cabecalho, unidade: c.unidade, exemplo: c.exemplo, intro: c.intro, outro: outro[l], placar: placar(l) };
  }
  const iImp = f + m + d, iDif = f + m;
  return {
    id: cfg.id, v2: true, fps: 24, leve: true, musica: cfg.musica, modo: cfg.modo ?? "sem-vogais", imagemNaPergunta: !!cfg.imagemNaPergunta, feminino: !!cfg.pt.feminino,
    // ultimo: fala antes do último item, ex.: { pt: "Último animal! Valendo!", en: "Final animal! Here we go!" } (padrão: país)
    ultimo: cfg.ultimo ?? null,
    niveis: NIVEIS.map(([id, , cor], k) => ({ id, segundos: seg[k], cor, itens: cfg.itens[id], itensEn: cfg.itensEn?.[id] ?? null })),
    textos,
    // 8 Shorts por vídeo (2 por dia), cada gancho combinando com a dificuldade do trecho
    shorts: [
      [iImp, 5, `SÓ GÊNIOS ACERTAM ${esses} 5 ${uP}!`, `ONLY GENIUSES GET THESE 5 ${uE}!`],
      [f, 6, `VOCÊ ACERTA ${todos}?`, "CAN YOU GET THEM ALL?"],
      [iDif, 5, `90% ERRA ${esses} ${uP}…`, `90% GET THESE ${uE} WRONG…`],
      [0, 6, `TESTE RÁPIDO: ${quantos} VOCÊ ACERTA?`, "QUICK TEST: HOW MANY CAN YOU GET?"],
      [iImp + 6, 5, "NÍVEL IMPOSSÍVEL: VOCÊ CONSEGUE?", "IMPOSSIBLE LEVEL: CAN YOU DO IT?"],
      [f + 8, 6, "TESTE SEU CÉREBRO!", "TEST YOUR BRAIN!"],
      [iDif + 6, 6, "DIFÍCIL DEMAIS? DUVIDO VOCÊ ACERTAR!", "TOO HARD? I BET YOU CAN'T!"],
      [f + 15, 6, `${quantos} VOCÊ ACERTA EM ${seg[1]} SEGUNDOS?`, `HOW MANY CAN YOU GET IN ${seg[1]} SECONDS?`],
    ],
    meta: {
      pt: { titulo: cfg.pt.titulo, abre: cfg.pt.abre, hashtags: cfg.pt.hashtags, tags: cfg.pt.tags },
      en: { titulo: cfg.en.titulo, abre: cfg.en.abre, hashtags: cfg.en.hashtags, tags: cfg.en.tags },
    },
    thumb: cfg.thumb,
  };
}
