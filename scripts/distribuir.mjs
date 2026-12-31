// Gera a agenda e as legendas para repostar os Shorts no TikTok, Instagram/Facebook (Reels) e Kwai.
// Uso: node scripts/distribuir.mjs <inicio DD/MM> [posts por dia, padrão 2]
//   ex.: node scripts/distribuir.mjs 17/11 2
// Saída: out/agenda-social.json (para os scripts de upload) e out/social-<lang>.md (para conferência).
// Regra: nunca posta numa rede antes de o Short sair no YouTube (data da out/agenda.json).
import fs from "fs";

const [inicioArg, porDiaArg] = process.argv.slice(2);
if (!inicioArg) throw new Error("Informe a data de início, ex.: 17/11");
const porDia = Number(porDiaArg ?? 2);
const ANO = 2026;
const VIDEOS = "../../videos";

// Horários de Brasília. EN mira os EUA (Brasília = ET + 2h em nov–fev).
const HORAS = { pt: ["12:30", "19:30", "16:00"], en: ["13:30", "21:30", "17:00"] };
const REDES = {
  pt: ["tiktok", "meta", "kwai"], // meta = Instagram + Facebook Reels juntos (Meta Business Suite)
  en: ["tiktok", "meta"],
};
const CANAL = { pt: "Choque Mental", en: "MindBlow" };

const paraData = (dm) => { const [d, m] = dm.split("/").map(Number); return new Date(m < 11 ? ANO + 1 : ANO, m - 1, d); };
const fmt = (dt) => `${String(dt.getDate()).padStart(2, "0")}/${String(dt.getMonth() + 1).padStart(2, "0")}`;

const agendaYT = fs.existsSync("out/agenda.json") ? JSON.parse(fs.readFileSync("out/agenda.json", "utf8")) : [];
const dataYT = (pasta, lang, n) => agendaYT.find((a) => a.pasta === pasta && a.lang === lang && a.peca === `short${n}`)?.data;

function legenda(lang, short) {
  const gancho = short.titulo.replace(/\s*#\w+/g, "").trim();
  const linhas = short.descricao.split("\n");
  const pergunta = linhas[0];
  const tagsVideo = (linhas.find((l) => l.trim().startsWith("#")) ?? "").split(/\s+/)
    .filter((t) => t.startsWith("#") && !/^#(shorts|choquemental|mindblow)$/i.test(t));
  const extra = lang === "pt" ? ["#quiz", "#desafio"] : ["#quiz", "#trivia"];
  const tags = [...new Set([...tagsVideo, ...extra])].slice(0, 5); // Instagram aceita no máx. 5
  const fim = lang === "pt"
    ? `🎬 Versão completa (9 min, do fácil ao impossível) no YouTube: ${CANAL.pt} — link na bio`
    : `🎬 Full version (9 min, easy to impossible) on YouTube: ${CANAL.en} — link in bio`;
  return `${gancho}\n\n${pergunta}\n\n${fim}\n\n${tags.join(" ")}`;
}

const saida = [];
for (const lang of ["pt", "en"]) {
  // fila: todos os Shorts prontos, em ordem de saída no YouTube (sem data = no fim, por pasta)
  const fila = [];
  for (const pasta of fs.readdirSync(VIDEOS).sort()) {
    const arq = `${VIDEOS}/${pasta}/${lang}/shorts.json`;
    if (!fs.existsSync(arq)) continue;
    JSON.parse(fs.readFileSync(arq, "utf8")).forEach((s, i) => {
      if (!fs.existsSync(`${VIDEOS}/${pasta}/${lang}/${s.arquivo}`)) return;
      const yt = dataYT(pasta, lang, i + 1) ?? (pasta.startsWith("001") ? "12/11" : null);
      fila.push({ pasta, arquivo: s.arquivo, yt, legenda: legenda(lang, s) });
    });
  }
  fila.sort((a, b) => (a.yt ? paraData(a.yt) : 9e15) - (b.yt ? paraData(b.yt) : 9e15) || a.pasta.localeCompare(b.pasta));

  let dia = paraData(inicioArg), slot = 0;
  for (const item of fila) {
    if (item.yt && paraData(item.yt) > dia) { dia = paraData(item.yt); slot = 0; }
    for (const rede of REDES[lang]) {
      saida.push({ rede, lang, pasta: item.pasta, arquivo: item.arquivo, data: fmt(dia), hora: HORAS[lang][slot], ytData: item.yt, legenda: item.legenda });
    }
    if (++slot >= porDia) { slot = 0; dia = new Date(dia.getTime() + 864e5); }
  }
}

fs.writeFileSync("out/agenda-social.json", JSON.stringify(saida, null, 1));
for (const lang of ["pt", "en"]) {
  const itens = saida.filter((s) => s.lang === lang && s.rede === "tiktok");
  const md = [`# Agenda social ${lang.toUpperCase()} — ${itens.length} Shorts × ${REDES[lang].join(" + ")}`, ""];
  for (const s of itens) md.push(`## ${s.data} ${s.hora} — ${s.pasta}/${s.arquivo} (YouTube: ${s.ytData ?? "a definir"})`, "", "```", s.legenda, "```", "");
  fs.writeFileSync(`out/social-${lang}.md`, md.join("\n"));
  const ult = itens.at(-1);
  console.log(`${lang}: ${itens.length} Shorts × ${REDES[lang].length} redes, de ${itens[0]?.data} até ${ult?.data}`);
}
