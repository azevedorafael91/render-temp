// Prepara um vídeo do formato "jogador" (015+): narração (Edge TTS, grátis), imagens já baixadas por scripts/imagens-jogador.mjs,
// efeitos sonoros e linha do tempo do longo e dos Shorts nos dois idiomas → src/data/jogador-<id>.json. Roda no PC e no GitHub Actions.
// Uso: node scripts/preparar-jogador.mjs 015-jogador-clube-pais
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 015-jogador-clube-pais");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000;
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
const fr = (s) => Math.round(s * FPS);
const QUEBRA = 5; // a cada 5 jogadores a bolinha entra com o placar parcial

// O serviço de voz às vezes fecha o stream no meio ("Stream closed before the synthesis completed") e a biblioteca
// lança o erro fora da promise, derrubando o processo. Aqui o erro vira rejeição e a fala é refeita.
let erroSolto = null;
process.on("uncaughtException", (e) => { erroSolto = e; });
async function falar(voz, texto, arq) {
  if (fs.existsSync(arq) && fs.statSync(arq).size > 1000) return arq;
  const pasta = path.resolve(path.dirname(arq));
  fs.mkdirSync(pasta, { recursive: true });
  for (let t = 1; t <= 6; t++) {
    erroSolto = null;
    try {
      const tmp = path.join(pasta, "audio.mp3");
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      let pararVigia = () => {};
      const vigia = new Promise((_, rej) => {
        const ini = Date.now();
        const id = setInterval(() => {
          if (erroSolto) { clearInterval(id); rej(erroSolto); }
          else if (Date.now() - ini > 30000) { clearInterval(id); rej(new Error("tempo esgotado na síntese")); }
        }, 200);
        pararVigia = () => clearInterval(id);
      });
      const tarefa = tts.toFile(pasta, texto, { rate: "+8%" });
      let res;
      try { res = await Promise.race([tarefa, vigia]); } finally { pararVigia(); }
      if (erroSolto) throw erroSolto;
      if (fs.statSync(res.audioFilePath).size < 1000) throw new Error("áudio vazio");
      fs.renameSync(res.audioFilePath, arq);
      tts.close?.();
      return arq;
    } catch (e) {
      if (t === 6) throw e;
      console.log(`  voz falhou (${String(e.message).slice(0, 60)}), tentando de novo…`);
      await new Promise((r) => setTimeout(r, 2500 * t));
    }
  }
}
async function emoji(e) {
  const cps = [...e].map((c) => c.codePointAt(0).toString(16));
  const ehBandeira = cps.length === 2 && cps.every((c) => parseInt(c, 16) >= 0x1f1e6 && parseInt(c, 16) <= 0x1f1ff);
  const keycap = cps.includes("20e3");
  const nomeArq = (cps.includes("200d") || ehBandeira || keycap ? cps : cps.filter((c) => c !== "fe0f")).join("-");
  const rel = `emoji/${nomeArq}.svg`, f = `${PUB}/${rel}`;
  if (!fs.existsSync(f)) {
    fs.mkdirSync(`${PUB}/emoji`, { recursive: true });
    let r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${nomeArq}.svg`);
    if (!r.ok && keycap) r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cps.filter((c) => c !== "fe0f").join("-")}.svg`);
    if (!r.ok) throw new Error(`emoji ${e} (${nomeArq}): ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return rel;
}

// ---------- efeitos sonoros (WAV 16 bits sintetizado) ----------
function wav(arquivo, segundos, fn) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const sr = 44100, n = Math.floor(sr * segundos), buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, fn(i / sr))) * 32000), 44 + i * 2);
  fs.writeFileSync(arquivo, buf);
}
function sfx() {
  const S = Math.sin, P = Math.PI * 2;
  wav(`${PUB}/sfx/tick.wav`, 0.06, (t) => S(P * 1800 * t) * Math.exp(-t * 90) * 0.6);
  let ult = 0;
  wav(`${PUB}/sfx/whoosh.wav`, 0.45, (t) => { const r = Math.random() * 2 - 1; ult = ult + (0.08 + 0.5 * Math.sin(Math.PI * t / 0.45)) * (r - ult); return ult * Math.sin(Math.PI * t / 0.45) * 0.9; });
  wav(`${PUB}/sfx/nivel.wav`, 0.7, (t) => { const notas = [523, 659, 784, 1047]; const k = Math.min(3, Math.floor(t / 0.11)); return S(P * notas[k] * t) * Math.exp(-(t - k * 0.11) * 6) * 0.3; });
  // revelação: "tã-dã" em duas notas
  wav(`${PUB}/sfx/revela.wav`, 0.8, (t) => (S(P * 659 * t) * Math.exp(-t * 7) + (t > 0.12 ? S(P * 988 * (t - 0.12)) * Math.exp(-(t - 0.12) * 4) : 0)) * 0.33);
  // "tempo esgotado": buzina curta
  wav(`${PUB}/sfx/buzina.wav`, 0.35, (t) => (S(P * 196 * t) > 0 ? 1 : -1) * 0.16 * Math.min(1, (0.35 - t) * 20));
}

sfx();
await emoji("⚽");
const IMG = `${PUB}/v${video.id}/img`;
const cred = JSON.parse(fs.readFileSync(`${IMG}/creditos.json`, "utf8"));
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const FEM = new Set(["juventus", "roma", "realsociedad", "inter"]); // "na Juventus", "na Roma"…
const clube = (id) => { const c = video.clubes[id]; return { id, pt: c.pt, en: c.en, cores: c.cores, sigla: c.sigla, img: cred.clubes[id]?.local ?? null }; };
const lista = (arr, e) => (arr.length === 1 ? arr[0] : `${arr.slice(0, -1).join(", ")} ${e} ${arr.at(-1)}`);

const saida = { id: video.id, fps: FPS, musica: video.musica };
for (const lang of ["pt", "en"]) {
  const T = video.textos[lang], voz = video.vozes[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0;
  await falar(voz, T.intro, `${dir}/intro.mp3`);
  const dIntro = fr(durSeg(`${dir}/intro.mp3`) + 0.4);
  cenas.push({ tipo: "intro", from: t, dur: dIntro, audio: rel("intro") }); t += dIntro;
  let n = 0;
  const total = video.niveis.reduce((s, nv) => s + nv.itens.length, 0);
  for (const nv of video.niveis) {
    await falar(voz, T.niveis[nv.id], `${dir}/nivel-${nv.id}.mp3`);
    const dN = fr(durSeg(`${dir}/nivel-${nv.id}.mp3`) + 0.6);
    cenas.push({ tipo: "nivel", from: t, dur: dN, audio: rel(`nivel-${nv.id}`), nivel: nv.id, nomeNivel: T.nomesNivel[nv.id], cor: nv.cor, conta: nv.conta }); t += dN;
    for (const [i, it] of nv.itens.entries()) {
      n++;
      const P = video.paises[it.pais];
      const nomesClubes = it.clubes.map((id) => (lang === "pt" ? `${FEM.has(id) ? "na" : "no"} ${video.clubes[id].pt}` : video.clubes[id].en));
      const pergunta = lang === "pt" ? T.pergunta(P[0], lista(nomesClubes, "e")) : T.pergunta(P[2], lista(nomesClubes, "and"));
      const curiosidade = it[lang];
      const fa = `${dir}/${nv.id}-${i + 1}-a.mp3`, fb = `${dir}/${nv.id}-${i + 1}-b.mp3`;
      await falar(voz, pergunta, fa);
      await falar(voz, `${T.resposta} ${it.j}! ${curiosidade}`, fb);
      const leitura = fr(durSeg(fa) + 0.2), revela = leitura + fr(nv.conta), dur = revela + fr(durSeg(fb) + 1.0);
      const quebra = n % QUEBRA === 0 && i < nv.itens.length - 1;
      const foto = cred.jogadores[slug(it.j)]?.local ?? null;
      cenas.push({
        tipo: "item", from: t, dur, n, total, nivel: nv.id, cor: nv.cor, conta: nv.conta, quebra,
        jogador: it.j, pais: lang === "pt" ? P[1] : P[2].replace(/^the /, "").toUpperCase(), bandeira: `v${video.id}/img/bandeiras/${it.pais}.png`,
        clubes: it.clubes.map(clube), foto, pergunta, curiosidade,
        audioA: rel(`${nv.id}-${i + 1}-a`), audioB: rel(`${nv.id}-${i + 1}-b`), leitura, revela,
      });
      t += dur;
    }
    // pedido de inscrição falado + botão na tela ao fim do 1º nível (dez/2026: gargalo da meta são os inscritos)
    if (nv === video.niveis[0] && T.inscricao) {
      await falar(voz, T.inscricao, `${dir}/inscricao.mp3`);
      const dI = fr(durSeg(`${dir}/inscricao.mp3`) + 1.0);
      cenas.push({ tipo: "inscricao", from: t, dur: dI, audio: rel("inscricao") }); t += dI;
    }
  }
  await falar(voz, T.outro, `${dir}/outro.mp3`);
  const dOutro = fr(durSeg(`${dir}/outro.mp3`) + 1.5);
  cenas.push({ tipo: "outro", from: t, dur: dOutro, audio: rel("outro") }); t += dOutro;

  // Shorts: gancho falado + jogadores seguidos + CTA curto
  const shorts = [];
  const fc = `${dir}/short-cta.mp3`;
  await falar(voz, lang === "pt" ? "Quantos você acertou? Comenta e se inscreve!" : "How many did you get? Comment and subscribe!", fc);
  for (const [k, [nivel, ini, qtd, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    await falar(voz, gancho.charAt(0) + gancho.slice(1).toLowerCase(), fg);
    const itens = cenas.filter((c) => c.tipo === "item" && c.nivel === nivel).slice(ini, ini + qtd);
    let s = 0; const lst = [];
    const dG = fr(durSeg(fg) + 0.3);
    lst.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho }); s += dG;
    for (const c of itens) { lst.push({ ...c, from: s, quebra: false }); s += c.dur; }
    const dC = fr(durSeg(fc) + 0.8);
    lst.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta") }); s += dC;
    shorts.push({ total: s, cenas: lst, gancho });
  }
  const { titulo, pista, fim, bolinha, comoJogar, nomesNivel, inscrevase, inscricaoTela } = T;
  saida[lang] = { lang, total: t, cenas, shorts, textos: { titulo, pista, fim, bolinha, comoJogar, nomesNivel, inscrevase, inscricaoTela } };
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · ${n} jogadores · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/jogador-${video.id}.json`, JSON.stringify(saida));
