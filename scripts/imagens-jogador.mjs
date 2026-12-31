// Baixa as imagens do formato "jogador" (015+) UMA vez, no PC, e grava public/v<id>/img/ + creditos.json (vai para o Git).
// - Fotos dos jogadores: imagem principal do artigo na Wikipedia (EN), só se estiver no Wikimedia Commons com licença livre (CC/PD).
// - Escudos: logo do clube no Wikidata (P154 só aceita arquivos do Commons); só se a licença for livre. Senão, o vídeo desenha o escudo.
// - Bandeiras: flagcdn.com (bandeiras nacionais são domínio público).
// Uso: node scripts/imagens-jogador.mjs 015-jogador-clube-pais
import fs from "fs";

const nome = process.argv[2];
const video = (await import(`../videos/${nome}.mjs`)).default;
const DIR = `public/v${video.id}/img`;
const UA = { "User-Agent": "quiz-video-tool/1.0 (educational video; images credited)" };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const LIVRE = /^(CC0|CC BY|CC-BY|Public domain|PD|Attribution)/i;

async function getJson(url) {
  for (let t = 1; t <= 6; t++) {
    const r = await fetch(url, { headers: UA });
    const txt = await r.text();
    try { await espera(900); return JSON.parse(txt); } catch { await espera(4000 * t); }
  }
  throw new Error("API sem resposta: " + url);
}
// Se o Commons recusar o download (429 = muitos pedidos), o arquivo vai para pendentes.json e é baixado pelo navegador
// (Playwright: abrir a URL e salvar o <img> em PNG, uma por vez). Licença e autor já ficam registrados.
const pendentes = [];
async function baixar(url, arq) {
  const png = arq.replace(/.(jpe?g)$/i, ".png");
  if (fs.existsSync(arq) || fs.existsSync(png)) return fs.existsSync(arq) ? arq : png;
  const r = await fetch(url, { headers: UA });
  if (r.ok) { fs.writeFileSync(arq, Buffer.from(await r.arrayBuffer())); await espera(3000); return arq; }
  pendentes.push({ url, arq: png }); await espera(1500); return png;
}
const limpa = (h) => (h || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
// informações de um arquivo do Commons: licença, autor, URL de miniatura
async function arquivoCommons(arquivo, largura) {
  const j = await getJson(`https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|url&iiurlwidth=${largura}&titles=${encodeURIComponent("File:" + arquivo)}`);
  const p = Object.values(j.query.pages)[0];
  const ii = p.imageinfo?.[0];
  if (!ii) return null;
  const m = ii.extmetadata ?? {};
  return { arquivo, licenca: m.LicenseShortName?.value ?? "", autor: limpa(m.Artist?.value).slice(0, 80), url: (ii.thumburl ?? ii.url).split("?")[0], pagina: ii.descriptionurl };
}

fs.mkdirSync(`${DIR}/jogadores`, { recursive: true });
fs.mkdirSync(`${DIR}/clubes`, { recursive: true });
fs.mkdirSync(`${DIR}/bandeiras`, { recursive: true });
const CRED = `${DIR}/creditos.json`;
const cred = fs.existsSync(CRED) ? JSON.parse(fs.readFileSync(CRED, "utf8")) : { jogadores: {}, clubes: {} };

// bandeiras
const paises = [...new Set(video.niveis.flatMap((n) => n.itens.map((i) => i.pais)))];
for (const p of paises) await baixar(`https://flagcdn.com/w640/${p}.png`, `${DIR}/bandeiras/${p}.png`);
console.log(`bandeiras: ${paises.length}`);

// jogadores
for (const it of video.niveis.flatMap((n) => n.itens)) {
  const s = slug(it.j);
  if (cred.jogadores[s] !== undefined) continue;
  const j = await getJson(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=${encodeURIComponent(it.wiki)}`);
  const pg = Object.values(j.query.pages)[0];
  const info = pg.pageimage ? await arquivoCommons(pg.pageimage, 500) : null;
  if (info && LIVRE.test(info.licenca)) {
    const ext = info.url.match(/\.(png|jpe?g)$/i)?.[1]?.toLowerCase().replace("jpeg", "jpg") ?? "jpg";
    const arq = await baixar(info.url, `${DIR}/jogadores/${s}.${ext}`);
    cred.jogadores[s] = { ...info, local: arq.replace("public/", "") };
    console.log(`foto ok  ${it.j} (${info.licenca}, ${info.autor})`);
  } else { cred.jogadores[s] = null; console.log(`SEM foto livre: ${it.j} ${info ? info.licenca : "(sem imagem)"}`); }
  fs.writeFileSync(CRED, JSON.stringify(cred, null, 1));
}

// escudos (logo do Wikidata, só se livre)
const usados = [...new Set(video.niveis.flatMap((n) => n.itens.flatMap((i) => i.clubes)))];
for (const id of usados) {
  if (cred.clubes[id] !== undefined) continue;
  const c = video.clubes[id];
  const j = await getJson(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageprops&ppprop=wikibase_item&titles=${encodeURIComponent(c.wiki)}`);
  const q = Object.values(j.query.pages)[0]?.pageprops?.wikibase_item;
  let info = null;
  if (q) {
    const w = await getJson(`https://www.wikidata.org/w/api.php?action=wbgetclaims&format=json&property=P154&entity=${q}`);
    const arq = w.claims?.P154?.[0]?.mainsnak?.datavalue?.value;
    if (arq) info = await arquivoCommons(arq, 330);
  }
  if (info && LIVRE.test(info.licenca)) {
    await baixar(info.url, `${DIR}/clubes/${id}.png`);
    cred.clubes[id] = { ...info, local: `v${video.id}/img/clubes/${id}.png` };
    console.log(`escudo ok ${c.pt} (${info.licenca})`);
  } else { cred.clubes[id] = null; console.log(`escudo desenhado: ${c.pt}${info ? " (" + info.licenca + ")" : ""}`); }
  fs.writeFileSync(CRED, JSON.stringify(cred, null, 1));
}
fs.writeFileSync(`${DIR}/pendentes.json`, JSON.stringify(pendentes.map((p) => ({ ...p, arq: (process.cwd() + "/" + p.arq).split(String.fromCharCode(92)).join("/") })), null, 1));
console.log(`pendentes para o navegador: ${pendentes.length}`);
const nJ = Object.values(cred.jogadores).filter(Boolean).length, nC = Object.values(cred.clubes).filter(Boolean).length;
console.log(`FIM: ${nJ}/${Object.keys(cred.jogadores).length} fotos livres · ${nC}/${Object.keys(cred.clubes).length} escudos livres`);
