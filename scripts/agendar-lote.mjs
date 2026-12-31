// Monta um lote de uploads agendados num único script para o Playwright MCP (browser_run_code_unsafe filename=...).
// Uso: node scripts/agendar-lote.mjs <arquivo-agenda.json> <lang> <de> <ate>   (índices da lista filtrada por idioma)
// agenda.json: [{ pasta, lang, peca, data: "DD/MM", hora: "HH:MM", link?: "https://youtu.be/..", playlists?: ["..."] }]
// Os Shorts usam o link do longo: se "link" não vier, procura em ../../videos/<pasta>/links.json.
import fs from "fs";
import path from "path";

const [arq, lang, de = "0", ate = "999"] = process.argv.slice(2);
const CANAIS = { pt: "UC271EDU0oTn5G6SMN0li5og", en: "UColr5PWhXyfyifDYRVXrQbA" };
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const agenda = JSON.parse(fs.readFileSync(arq, "utf8")).filter((x) => x.lang === lang).slice(+de, +ate);

const lista = agenda.map((x) => {
  const base = path.resolve(`../../videos/${x.pasta}/${x.lang}`);
  const [dia, mesNum] = x.data.split("/").map(Number);
  let a;
  if (x.peca === "longo") {
    const m = JSON.parse(fs.readFileSync(`${base}/metadados.json`, "utf8"));
    a = { titulo: m.titulo, descricao: m.descricao, tags: m.tags, arquivo: `${base}/video-longo.mp4`, thumb: `${base}/thumbnail.png` };
  } else {
    const links = fs.existsSync(`../../videos/${x.pasta}/links.json`) ? JSON.parse(fs.readFileSync(`../../videos/${x.pasta}/links.json`, "utf8")) : {};
    const link = x.link ?? links[x.lang];
    if (!link) throw new Error(`sem link do longo para ${x.pasta} ${x.lang}`);
    const s = JSON.parse(fs.readFileSync(`${base}/shorts.json`, "utf8"))[Number(x.peca.replace("short", "")) - 1];
    a = { titulo: s.titulo, descricao: s.descricao.replace("{{LINK_VIDEO_LONGO}}", link), tags: s.tags, arquivo: `${base}/${s.arquivo}`, thumb: null };
  }
  if (!fs.existsSync(a.arquivo)) throw new Error(`arquivo não existe: ${a.arquivo}`);
  return { ...a, canal: CANAIS[x.lang], dia, mes: `${MESES[mesNum - 1]}. de`, hora: x.hora, playlists: x.playlists ?? [], continuar: !!x.continuar, peca: `${x.pasta.slice(0, 3)} ${x.lang} ${x.peca} ${x.data} ${x.hora}` };
});

const modelo = fs.readFileSync("scripts/upload-studio.template.js", "utf8")
  .replace(/async \(page\) => \{\s*const A = \/\*ARGS\*\/ \{\};/, "async (page, A) => {");
const saida = `out/lote-${lang}-${de}-${ate}.js`;
fs.writeFileSync(saida, `async (page) => {
  const up = ${modelo.replace(/^\/\/.*\n/gm, "")};
  const LISTA = ${JSON.stringify(lista)};
  const res = [];
  for (const A of LISTA) {
    try { const r = await up(page, A); res.push({ peca: A.peca, ...r, log: undefined }); }
    catch (e) { res.push({ peca: A.peca, erro: String(e).slice(0, 300) }); break; }
  }
  return res;
}
`);
console.log(path.resolve(saida), lista.length, "peças:", lista.map((x) => x.peca).join(" | "));
