// Gera src/data/mapas-thumb.json: recorte de mapa (1280x570) com o país em destaque e os vizinhos, para miniaturas.
// Fonte: world-atlas (Natural Earth, domínio público). Uso: node scripts/preparar-mapa-thumb.mjs
import fs from "fs";
import { createRequire } from "module";
import { feature } from "topojson-client";
import { geoPath, geoMercator } from "d3-geo";
const topo = createRequire(import.meta.url)("world-atlas/countries-50m.json");
const fs_ = feature(topo, topo.objects.countries).features;
// [id, longitude/latitude do centro, escala, posição do centro no quadro]
const M = { IT: ["380", [12.5, 41.9], 2350, [400, 290]], IN: ["356", [82, 22], 900, [400, 285]] };
const r = (d) => d && d.replace(/\d+\.\d+/g, (n) => (+n).toFixed(1));
const out = {};
for (const [k, [id, c, esc, t]] of Object.entries(M)) {
  const p = geoPath(geoMercator().center(c).scale(esc).translate(t).clipExtent([[-20, -20], [1300, 590]]));
  out[k] = { alvo: r(p(fs_.find((f) => f.id === id))), outros: fs_.filter((f) => f.id !== id).map((f) => r(p(f))).filter(Boolean).join("") };
}
fs.writeFileSync("src/data/mapas-thumb.json", JSON.stringify(out));
