// Baixa (no PC) as fotos dos Shorts de teste → public/vt01/img/ + creditos.json. Só arquivos do Commons com licença livre.
// Uso: node scripts/imagens-testes.mjs t01-shorts-teste
import fs from "fs";

const video = (await import(`../videos/${process.argv[2]}.mjs`)).default;
const DIR = `public/v${video.id}/img`, CRED = `${DIR}/creditos.json`;
fs.mkdirSync(DIR, { recursive: true });
const cred = fs.existsSync(CRED) ? JSON.parse(fs.readFileSync(CRED, "utf8")) : {};
const UA = { "User-Agent": "quiz-video-tool/1.0 (educational video; images credited)" };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const LIVRE = /^(CC0|CC BY|CC-BY|Public domain|PD|Attribution)/i;
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
async function pedir(url) {
  for (let t = 1; t <= 6; t++) {
    const r = await fetch(url, { headers: UA });
    if (r.ok) { await espera(700); return r; }
    await espera(5000 * t);
  }
  return null;
}
const json = async (url) => (await pedir(url))?.json();
const artigos = new Set([...Object.values(video.itens).map((i) => i[1]), ...video.foto.flatMap((f) => f.itens.map((i) => i[1]))]);
const falhas = [];
for (const art of artigos) {
  if (cred[art] && fs.existsSync(`public/${cred[art].local}`)) continue;
  const direto = art.startsWith("File:") ? art.slice(5) : null; // arquivo escolhido à mão no Commons
  const j = !direto && await json(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=${encodeURIComponent(art)}`);
  const nomeArq = direto || Object.values(j?.query?.pages ?? {})[0]?.pageimage;
  const c = nomeArq && await json(`https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|url&iiurlwidth=1280&titles=${encodeURIComponent("File:" + nomeArq)}`);
  const ii = Object.values(c?.query?.pages ?? {})[0]?.imageinfo?.[0];
  const lic = ii?.extmetadata?.LicenseShortName?.value ?? "";
  if (!ii || !LIVRE.test(lic)) { falhas.push(`${art}: ${nomeArq ?? "sem imagem"} ${lic}`); continue; }
  const url = (ii.thumburl ?? ii.url).split("?")[0];
  const r = await pedir(url);
  if (!r) { falhas.push(`${art}: download recusado`); continue; }
  const ext = url.match(/\.(png|jpe?g)$/i)?.[1]?.toLowerCase() ?? "jpg";
  const local = `v${video.id}/img/${slug(art)}.${ext}`;
  fs.writeFileSync(`public/${local}`, Buffer.from(await r.arrayBuffer()));
  const autor = (ii.extmetadata.Artist?.value ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
  cred[art] = { local, licenca: lic, autor, pagina: ii.descriptionurl };
  fs.writeFileSync(CRED, JSON.stringify(cred, null, 1));
  await espera(1500);
}
console.log(`fotos: ${Object.keys(cred).length}/${artigos.size}\n${falhas.join("\n")}`);
