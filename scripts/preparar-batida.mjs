// Prepara o formato "batida" (diga a palavra no ritmo): figuras 3D, vozes, batida própria com a voz-guia já mixada → src/data/batida-<id>.json
// Uso: node scripts/preparar-batida.mjs 049-ritmo-da-batida
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 049-ritmo-da-batida");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps, PUB = "public", dir = `${PUB}/v${video.id}/pt`, rel = (n) => `v${video.id}/pt/${n}`, SR = 44100;
fs.mkdirSync(dir, { recursive: true }); fs.mkdirSync(`${PUB}/fluent`, { recursive: true });
let erroSolto = null;
process.on("uncaughtException", (e) => { erroSolto = e; });
const regF = `${dir}/textos.json`, reg = fs.existsSync(regF) ? JSON.parse(fs.readFileSync(regF)) : {};
async function falar(n, texto, rate = "+10%") {
  const arq = `${dir}/${n}.mp3`, chave = `${rate}|${texto}`;
  if (reg[n] === chave && fs.existsSync(arq) && fs.statSync(arq).size > 1000) return;
  for (let t = 1; t <= 6; t++) {
    erroSolto = null; let id;
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(video.voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const vigia = new Promise((_, rej) => { const ini = Date.now(); id = setInterval(() => { if (erroSolto) rej(erroSolto); else if (Date.now() - ini > 30000) rej(new Error("tempo esgotado")); }, 200); });
      const res = await Promise.race([tts.toFile(path.resolve(dir), texto, { rate }), vigia]);
      if (fs.statSync(res.audioFilePath).size < 1000) throw new Error("áudio vazio");
      fs.renameSync(res.audioFilePath, arq); tts.close?.();
      reg[n] = chave; fs.writeFileSync(regF, JSON.stringify(reg)); return;
    } catch (e) { if (t === 6) throw e; await new Promise((r) => setTimeout(r, 2500 * t)); } finally { clearInterval(id); }
  }
}
// mp3 → amostras, sem o silêncio das pontas (a voz-guia precisa cair em cima da batida)
function amostras(n) {
  const w = `${dir}/${n}.tmp.wav`;
  execFileSync("npx", ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", `"${dir}/${n}.mp3"`, "-ar", String(SR), "-ac", "1", "-c:a", "pcm_s16le", `"${w}"`], { shell: true, stdio: ["ignore", "ignore", "inherit"] });
  const b = fs.readFileSync(w); fs.unlinkSync(w);
  const i0 = b.indexOf("data") + 8, a = new Float32Array((b.length - i0) >> 1);
  for (let i = 0; i < a.length; i++) a[i] = b.readInt16LE(i0 + i * 2) / 32768;
  let ini = 0, fim = a.length - 1; while (ini < fim && Math.abs(a[ini]) < 0.02) ini++; while (fim > ini && Math.abs(a[fim]) < 0.012) fim--;
  const r = a.slice(Math.max(0, ini - 200), fim + 400); let pico = 0; for (const x of r) pico = Math.max(pico, Math.abs(x));
  return r.map((x) => (x / pico) * 0.8);
}
async function figura(k) {
  const c = video.cartas[k]; if (c.txt) return null;
  return baixar(c.fig, c.tom);
}
async function baixar(fig, tom) {
  const a = fig.toLowerCase().replace(/ /g, "_"), r = `fluent/${a}.png`;
  if (!fs.existsSync(`${PUB}/${r}`)) {
    const x = await fetch(`https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/${encodeURIComponent(fig)}/${tom ? `Default/3D/${a}_3d_default` : `3D/${a}_3d`}.png`);
    if (!x.ok) throw new Error(`figura ${fig}: ${x.status}`);
    fs.writeFileSync(`${PUB}/${r}`, Buffer.from(await x.arrayBuffer()));
  }
  return r;
}
for (const f of ["Megaphone", "High voltage", "Musical notes", "Radio", "Party popper"]) await baixar(f);

// ---- batida própria ----
const S = Math.sin, P = Math.PI * 2, hz = (m) => 440 * 2 ** ((m - 69) / 12), ruido = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return (s / 2147483647) * 2 - 1; }; })();
class Trilha {
  constructor(seg) { this.b = new Float32Array(Math.ceil(seg * SR)); }
  som(t, dur, fn) { const i0 = Math.round(t * SR), n = Math.floor(dur * SR); for (let i = 0; i < n && i0 + i < this.b.length; i++) this.b[i0 + i] += fn(i / SR, i); }
  pcm(t, a, v) { const i0 = Math.round(t * SR); for (let i = 0; i < a.length && i0 + i < this.b.length; i++) this.b[i0 + i] += a[i] * v; }
  bumbo(t, v = 0.75) { this.som(t, 0.28, (x) => S(P * (48 * x + 9 * (1 - Math.exp(-x * 28)))) * Math.exp(-x * 11) * v); }
  caixa(t, v = 0.3) { this.som(t, 0.18, (x) => (ruido() * 0.8 + S(P * 190 * x) * 0.5) * Math.exp(-x * 24) * v); }
  prato(t, v = 0.1) { let a = 0; this.som(t, 0.05, (x) => { const r = ruido(), y = r - a; a = r; return y * Math.exp(-x * 80) * v; }); }
  baixo(t, m, d, v = 0.3) { const f = hz(m); this.som(t, d, (x) => Math.tanh(S(P * f * x) * 1.8 + S(P * 2 * f * x) * 0.5) * Math.min(1, x * 200) * Math.min(1, (d - x) * 40) * v); }
  nota(t, m, v = 0.2) { const f = hz(m); this.som(t, 0.4, (x) => (S(P * f * x) + S(P * 3 * f * x) * 0.3 * Math.exp(-x * 20) + S(P * 2 * f * x) * 0.3) * Math.min(1, x * 400) * Math.exp(-x * 9) * v); }
  palma(t, v = 0.7) { for (const d of [0, 0.011, 0.022]) this.som(t + d, 0.13, (x) => ruido() * Math.exp(-x * (d === 0.022 ? 28 : 160)) * v * 0.7); }
  gravar(f) {
    const q = this.b.length, b = Buffer.alloc(44 + q * 2);
    b.write("RIFF", 0); b.writeUInt32LE(36 + q * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
    b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(q * 2, 40);
    for (let i = 0; i < q; i++) b.writeInt16LE(Math.round(Math.tanh(this.b[i] * 0.95) * 31000), 44 + i * 2);
    fs.writeFileSync(f, b);
  }
}
const BAIXO = [0, 0, 7, 7, 9, 9, 5, 5], SOBE = [0, 2, 4, 7, 9, 12, 14, 16], CANTA = [12, 12, 7, 12, 9, 9, 7, 4];
// base leve para painel e curiosidade (a voz fica por cima)
const leve = (T, t0, n, b, tom) => { for (let i = 0; i < n; i++) { const t = t0 + i * b; if (i % 2 === 0) T.bumbo(t, 0.22); T.prato(t + b / 2, 0.05); T.baixo(t, 36 + tom + BAIXO[i % 8], b * 0.7, 0.08); } };
// 8 batidas olhando (escala subindo) + 8 batidas falando (batida cheia)
const rodada = (T, t0, b, tom, cartas, guia, baixa) => {
  for (let i = 0; i < 16; i++) {
    const t = t0 + i * b, fala = i >= 8, v = !fala && baixa ? 0.45 : 1;
    T.bumbo(t, (fala ? 0.75 : i % 2 ? 0 : 0.45) * v); if (i % 2) T.caixa(t, (fala ? 0.3 : 0.15) * v);
    T.prato(t, 0.07 * v); T.prato(t + b / 2, 0.12 * v);
    T.baixo(t, 36 + tom + BAIXO[i % 8], b * 0.45, 0.26 * v); if (fala) T.baixo(t + b / 2, 48 + tom + BAIXO[i % 8], b * 0.3, 0.13);
    T.nota(t, 60 + tom + (fala ? CANTA : SOBE)[i % 8], (fala ? 0.13 : 0.2) * v);
    if (fala) { const c = cartas[i - 8]; if (c.som === "palma") T.palma(t); else if (guia && c.som !== "nada") T.pcm(t, vozes[c.diz], 0.95); }
  }
};

// valida e grava as vozes das palavras
const diz = (nv, k) => (nv.contrario ? video.cartas[k].contra : k);
for (const n of video.niveis) { if (n.rodadas.length !== 5) throw new Error(n.id); for (const r of n.rodadas) { if (r.length !== 8) throw new Error(`${n.id} ${r}`); for (const l of r) if (!video.cartas[n.chave[l]]) throw new Error(`${n.id}: ${l}`); } }
const vozes = {};
for (const k of new Set(video.niveis.flatMap((n) => Object.values(n.chave).map((c) => diz(n, c))))) { const c = video.cartas[k]; if (c.som) continue; await falar(`w-${k}`, c.nome.toLowerCase() + "!", "+25%"); vozes[k] = amostras(`w-${k}`); console.log(`voz ${k} ${(vozes[k].length / SR).toFixed(2)} s`); }
const seg = (n) => (fs.statSync(`${dir}/${n}.mp3`).size * 8) / 96000;
const figs = {}; for (const k of Object.keys(video.cartas)) figs[k] = await figura(k);
const cartasDe = (nv, i) => [...nv.rodadas[i]].map((l) => { const k = nv.chave[l], c = video.cartas[k], d = diz(nv, k); return { k, fig: figs[k], txt: c.txt, nome: c.nome, diz: d, dizNome: video.cartas[d].nome, som: c.som }; });
const cenaRodada = (nv, i, from, extra) => ({ tipo: "rodada", from, dur: 16 * nv.quadros, q: nv.quadros, nivel: nv.id, num: nv.id === "bonus" ? "BÔNUS" : `NÍVEL ${nv.id.slice(1)}`, nomeNivel: nv.nome, cor: nv.cor, rodada: i + 1, total: 5, contrario: !!nv.contrario, legenda: i < (nv.contrario ? 2 : 3), guia: i === 0, cartas: cartasDe(nv, i), ...extra });

const cenas = [], audios = []; let t = 0;
for (const [j, nv] of video.niveis.entries()) {
  const q = nv.quadros, b = q / FPS, tom = j % 6, ini = t;
  await falar(`${nv.id}-a`, nv.fala); await falar(`${nv.id}-c`, `Sabia? ${nv.cur}`);
  const pBat = j === 0 ? 0 : Math.ceil((seg(`${nv.id}-a`) + 0.15) / b / 2) * 2, cBat = Math.ceil((seg(`${nv.id}-c`) + 0.7) / b);
  const T = new Trilha((pBat + 80 + cBat) * b);
  if (pBat) { cenas.push({ tipo: "painel", from: t, dur: pBat * q, q, nivel: nv.id, num: nv.id === "bonus" ? "RODADA BÔNUS" : `NÍVEL ${nv.id.slice(1)}`, nomeNivel: nv.nome, cor: nv.cor, itens: Object.values(nv.chave).map((k) => ({ fig: figs[k], txt: video.cartas[k].txt, nome: video.cartas[k].nome })), audio: rel(`${nv.id}-a.mp3`), fala: nv.fala }); leve(T, 0, pBat, b, tom); t += pBat * q; }
  for (let i = 0; i < 5; i++) {
    const primeira = j === 0 && i === 0;
    cenas.push(cenaRodada(nv, i, t, primeira ? { audio: rel(`${nv.id}-a.mp3`), fala: nv.fala } : {}));
    rodada(T, (pBat + i * 16) * b, b, tom, cenas.at(-1).cartas, i === 0, primeira); t += 16 * q;
  }
  const k = Object.values(nv.chave).find((x) => nv.cur.toLowerCase().includes(video.cartas[x].nome.toLowerCase())) ?? Object.values(nv.chave)[0];
  cenas.push({ tipo: "cur", from: t, dur: cBat * q, q, nivel: nv.id, cor: nv.cor, fig: nv.figCur ? await baixar(nv.figCur) : figs[k], cur: nv.cur, audio: rel(`${nv.id}-c.mp3`), fala: `Sabia? ${nv.cur}` });
  leve(T, (pBat + 80) * b, cBat, b, tom); t += cBat * q;
  T.gravar(`${dir}/bat-${nv.id}.wav`); audios.push({ from: ini, dur: t - ini, src: rel(`bat-${nv.id}.wav`) });
}
const fecho = async (id, extraSeg) => { const o = video[id]; await falar(id, o.fala); const q = 12, n = Math.ceil((seg(id) + extraSeg) * FPS / q), T = new Trilha(n * q / FPS); leve(T, 0, n, q / FPS, 0); T.gravar(`${dir}/bat-${id}.wav`); return { q, dur: n * q, tela: o.tela, fala: o.fala, audio: rel(`${id}.mp3`), cor: ["#22C55E", "#0B7A36"] }; };
const fo = await fecho("outro", 9); cenas.push({ tipo: "outro", from: t, ...fo }); audios.push({ from: t, dur: fo.dur, src: rel("bat-outro.wav") }); t += fo.dur;
const fc = await fecho("cta", 0.4), shorts = [];
for (const [i, sh] of video.shorts.entries()) {
  let s = 0; const lst = [], au = [];
  await falar(`s${i + 1}-a`, sh.fala, "+18%");
  for (const [j, [id, r]] of sh.r.entries()) {
    const nv = video.niveis.find((n) => n.id === id), b = nv.quadros / FPS, misto = new Set(sh.r.map((x) => x[0])).size > 1;
    if (j === 0 && seg(`s${i + 1}-a`) > 8 * b + 0.25) console.log(`AVISO: fala do Short ${i + 1} (${seg(`s${i + 1}-a`).toFixed(1)} s) passa das 8 batidas (${(8 * b).toFixed(1)} s)`);
    const c = cenaRodada(nv, r - 1, s, { rodada: j + 1, total: sh.r.length, legenda: j < 3 || misto, guia: j === 0, ...(j === 0 ? { audio: rel(`s${i + 1}-a.mp3`), fala: sh.fala } : {}) });
    if (misto) c.num = `NÍVEL ${j + 1}`;
    const T = new Trilha(16 * b); rodada(T, 0, b, j % 6, c.cartas, j === 0, j === 0); T.gravar(`${dir}/bat-s${i + 1}-${j + 1}.wav`);
    lst.push(c); au.push({ from: s, dur: c.dur, src: rel(`bat-s${i + 1}-${j + 1}.wav`) }); s += c.dur;
  }
  lst.push({ tipo: "outro", cta: true, from: s, ...fc }); au.push({ from: s, dur: fc.dur, src: rel("bat-cta.wav") }); s += fc.dur;
  shorts.push({ total: s, cenas: lst, audios: au, titulo: sh.titulo });
}
fs.writeFileSync(`src/data/batida-${video.id}.json`, JSON.stringify({ id: video.id, fps: FPS, pt: { total: t, cenas, audios, shorts } }));
console.log(`longo ${(t / FPS / 60).toFixed(2)} min · ${video.niveis.length} níveis · Shorts ${shorts.map((x) => (x.total / FPS).toFixed(1) + "s").join(", ")}`);
process.exit(0);
