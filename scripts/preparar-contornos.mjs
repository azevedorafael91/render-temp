// Gera src/data/contornos.json: iso2 -> { d: path SVG (viewBox 0 0 512 512), bbox } a partir de dados geográficos públicos.
// Fonte: pacote npm "world-atlas" (countries-10m.json, derivado do Natural Earth 1:10m, domínio público) + topojson-client + d3-geo.
// Usa só a geometria bruta das fronteiras (projeção azimutal de áreas iguais centrada em cada país), nada de mapa estilizado de terceiros.
// Roda no PC e o JSON resultante fica commitado: o render na nuvem não depende de rede nem destas libs.
// Uso: node scripts/preparar-contornos.mjs   (lê os iso2 de videos/030-pais-pelo-contorno.mjs e de qualquer videos/*.mjs com formato "contorno")
import fs from "fs";
import { createRequire } from "module";
import { feature } from "topojson-client";
import { geoPath, geoAzimuthalEqualArea, geoCentroid, geoArea, geoDistance } from "d3-geo";
const require = createRequire(import.meta.url);
const topo = require("world-atlas/countries-10m.json");

// código numérico ISO 3166-1 (id no world-atlas) por iso2
const NUM = { IT: "380", BR: "076", US: "840", AR: "032", AU: "036", GB: "826", JP: "392", MX: "484", EG: "818", IN: "356", CA: "124", CL: "152", NO: "578",
  KR: "410", NZ: "554", VN: "704", TR: "792", SA: "682", ZA: "710", ES: "724", TD: "148", NA: "516", HR: "191", PT: "620", GR: "300", FI: "246", UA: "804",
  PE: "604", MG: "450", MA: "504", BT: "064", LA: "418", GM: "270", LS: "426", SZ: "748", BN: "096", QA: "634", KW: "414", ME: "499", SM: "674" };
// ilhas distantes do território principal poluem a silhueta: descarta polígonos pequenos a mais de X km do maior polígono
const KM = { default: 2000, US: 3000, CA: 6000, CL: 2500, NO: 1000, ES: 1200, PT: 700, GB: 1500, NZ: 1500, AU: 3000, JP: 3500, GR: 1000 };

const arqs = fs.readdirSync("videos").filter((f) => f.endsWith(".mjs"));
const isos = new Set();
for (const a of arqs) {
  const v = (await import(`../videos/${a}`)).default ?? {};
  if (v.formato === "contorno") for (const nv of v.niveis) for (const it of nv.itens) isos.add(it.iso2);
}
const paises = feature(topo, topo.objects.countries).features;
// ids repetidos (ex.: 036 = Austrália e Ashmore & Cartier): fica o de maior área
const porId = new Map();
for (const f of paises) { const k = String(f.id).padStart(3, "0"); const a = geoArea(f); if (!porId.has(k) || a > porId.get(k).a) porId.set(k, { f, a }); }
const R = 6371, TAM = 512, MARGEM = 24;
const saida = {};
for (const iso of [...isos].sort()) {
  const f = porId.get(NUM[iso])?.f;
  if (!f) throw new Error(`país ${iso} (${NUM[iso]}) não existe no world-atlas`);
  let polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  const pol = polys.map((c) => ({ c, g: { type: "Polygon", coordinates: c } }));
  pol.forEach((p) => { p.area = geoArea(p.g); p.cen = geoCentroid(p.g); });
  const maior = pol.reduce((a, b) => (b.area > a.area ? b : a));
  const lim = KM[iso] ?? KM.default;
  const total = pol.reduce((s, p) => s + p.area, 0);
  // descarta ilhotas minúsculas (< 0,15% da área total) para o arquivo não crescer à toa; o maior polígono sempre fica
  const mantidos = pol.filter((p) => p === maior || ((p.area > maior.area * 0.15 || geoDistance(p.cen, maior.cen) * R <= lim) && p.area >= total * 0.0015));
  const geo = { type: "MultiPolygon", coordinates: mantidos.map((p) => p.c) };
  const cen = geoCentroid(geo);
  const proj = geoAzimuthalEqualArea().rotate([-cen[0], -cen[1]]).fitExtent([[MARGEM, MARGEM], [TAM - MARGEM, TAM - MARGEM]], geo);
  // afina o contorno: descarta pontos a menos de 0,9 px do anterior (o 10m é detalhado demais para um viewBox de 512)
  const afina = { stream: (sink) => { let ux = null, uy = null; return proj.stream({
    point(x, y) { if (ux === null || Math.hypot(x - ux, y - uy) >= 0.9) { ux = x; uy = y; sink.point(x, y); } },
    lineStart() { ux = null; sink.lineStart(); }, lineEnd() { sink.lineEnd(); },
    polygonStart() { sink.polygonStart(); }, polygonEnd() { sink.polygonEnd(); }, sphere() { sink.sphere(); } }); } };
  const gp = geoPath(afina).digits(1);
  const [[x0, y0], [x1, y1]] = gp.bounds(geo);
  saida[iso] = { nome: f.properties.name, d: gp(geo), bbox: [x0, y0, x1, y1].map((n) => Math.round(n * 10) / 10), poligonos: `${mantidos.length}/${pol.length}` };
  console.log(iso, f.properties.name, saida[iso].poligonos, `${Math.round(saida[iso].d.length / 1024)}KB`);
}
fs.writeFileSync("src/data/contornos.json", JSON.stringify(saida));
console.log(`gravado src/data/contornos.json (${isos.size} países, ${Math.round(fs.statSync("src/data/contornos.json").size / 1024)}KB)`);
