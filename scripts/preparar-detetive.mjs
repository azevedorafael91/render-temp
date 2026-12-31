// Prepara um vídeo do formato "detetive" (ex.: 016): narração (Edge TTS, grátis; narrador + vozes diferentes por suspeito),
// efeitos sonoros e linha do tempo do longo e dos Shorts (1 caso por Short) → src/data/detetive-<id>.json.
// As cenas ilustradas ficam em public/v<id>/cenas/<id>-cenaNN.png (geradas no Google Flow).
// Uso: node scripts/preparar-detetive.mjs 016-detetive
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 016-detetive");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000, PENSAR = video.pensar ?? 10;
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
const fr = (s) => Math.round(s * FPS);
const QUEBRAS = [3, 6, 12]; // bolinha com o placar (não coincide com troca de nível)

// vozes dos suspeitos: PT só tem Antonio/Francisca/Thalita, então os homens variam o tom; EN tem vozes distintas
const VOZES = {
  pt: {
    m: [{ voz: "pt-BR-AntonioNeural", pitch: "-10%" }, { voz: "pt-BR-AntonioNeural", pitch: "+8%" }, { voz: "pt-BR-AntonioNeural", pitch: "-20%" }],
    vm: [{ voz: "pt-BR-AntonioNeural", pitch: "-22%", rate: "-6%" }],
    cm: [{ voz: "pt-BR-AntonioNeural", pitch: "+28%", rate: "+12%" }],
    f: [{ voz: "pt-BR-FranciscaNeural" }, { voz: "pt-BR-ThalitaMultilingualNeural" }],
    vf: [{ voz: "pt-BR-FranciscaNeural", pitch: "-14%", rate: "-8%" }],
    cf: [{ voz: "pt-BR-ThalitaMultilingualNeural", pitch: "+18%", rate: "+10%" }],
  },
  en: {
    m: [{ voz: "en-US-BrianNeural" }, { voz: "en-US-GuyNeural" }, { voz: "en-US-ChristopherNeural" }],
    vm: [{ voz: "en-US-RogerNeural", pitch: "-8%" }],
    cm: [{ voz: "en-US-AnaNeural", pitch: "-12%" }],
    f: [{ voz: "en-US-JennyNeural" }, { voz: "en-US-AriaNeural" }, { voz: "en-US-EmmaNeural" }],
    vf: [{ voz: "en-US-MichelleNeural", pitch: "-14%", rate: "-8%" }],
    cf: [{ voz: "en-US-AnaNeural" }],
  },
};

let erroSolto = null;
process.on("uncaughtException", (e) => { erroSolto = e; });
async function falar(cfg, texto, arq) {
  if (fs.existsSync(arq) && fs.statSync(arq).size > 1000) return arq;
  const pasta = path.resolve(path.dirname(arq));
  fs.mkdirSync(pasta, { recursive: true });
  for (let t = 1; t <= 6; t++) {
    erroSolto = null;
    try {
      const tmp = path.join(pasta, "audio.mp3");
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
      const tts = new MsEdgeTTS();
      await tts.setMetadata(cfg.voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      let pararVigia = () => {};
      const vigia = new Promise((_, rej) => {
        const ini = Date.now();
        const id = setInterval(() => {
          if (erroSolto) { clearInterval(id); rej(erroSolto); }
          else if (Date.now() - ini > 30000) { clearInterval(id); rej(new Error("tempo esgotado na síntese")); }
        }, 200);
        pararVigia = () => clearInterval(id);
      });
      const opts = { rate: cfg.rate ?? "+6%", ...(cfg.pitch ? { pitch: cfg.pitch } : {}) };
      let res;
      try { res = await Promise.race([tts.toFile(pasta, texto, opts), vigia]); } finally { pararVigia(); }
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
  // revelação do culpado: acorde dramático descendente
  wav(`${PUB}/sfx/culpado.wav`, 1.2, (t) => [392, 311, 262].reduce((a, f, k) => a + (t > k * 0.12 ? S(P * f * (t - k * 0.12)) * Math.exp(-(t - k * 0.12) * 2.6) : 0), 0) * 0.22);
  // "plim" de pista / fala
  wav(`${PUB}/sfx/plim.wav`, 0.35, (t) => S(P * 1320 * t) * Math.exp(-t * 14) * 0.25);
}

sfx();
const casos = video.niveis.flatMap((nv) => nv.casos.map((c) => ({ ...c, nivel: nv.id, cor: nv.cor })));
const total = casos.length;
// visual "claro" (045+): sem abertura, caso 1 no quadro zero, pergunta própria de cada caso na faixa vermelha,
// sem áudio de título/pergunta (só história, falas, 10 s de relógio e a resposta), cartão de nível só quando há fala.
const CLARO = video.visual === "claro";
const saida = { id: video.id, fps: FPS, musica: video.musica, visual: video.visual ?? "escuro", idiomas: video.idiomas ?? ["pt", "en"], thumbs: video.thumbs };
for (const lang of saida.idiomas) {
  const T = video.textos[lang], narrador = { voz: video.vozes[lang] };
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0;
  if (T.intro) {
    await falar(narrador, T.intro, `${dir}/intro.mp3`);
    const dIntro = fr(durSeg(`${dir}/intro.mp3`) + 0.4);
    cenas.push({ tipo: "intro", from: t, dur: dIntro, audio: rel("intro") }); t += dIntro;
  }
  if (!CLARO) await falar(narrador, `${T.pergunta} ${T.pense}`, `${dir}/pergunta.mp3`);
  let n = 0, nivelAtual = null;
  const montarCaso = async (c, n) => {
    const k = String(n).padStart(2, "0");
    const fT = `${dir}/c${k}-titulo.mp3`, fH = `${dir}/c${k}-historia.mp3`, fR = `${dir}/c${k}-revela.mp3`;
    if (!CLARO) await falar(narrador, `${lang === "pt" ? "Caso" : "Case"} ${n}. ${c.titulo[lang]}`, fT);
    await falar(narrador, c.historia[lang], fH);
    await falar(narrador, `${T.revela} ${c.culpado}! ${c.explicacao[lang]}`, fR);
    const partes = [];
    let s = 0;
    const add = (o, dur) => { partes.push({ ...o, ini: s, dur }); s += dur; };
    if (!CLARO) add({ tipo: "titulo", audio: rel(`c${k}-titulo`) }, fr(durSeg(fT) + 0.4));
    add({ tipo: "historia", audio: rel(`c${k}-historia`), texto: c.historia[lang] }, fr(durSeg(fH) + (CLARO ? 0.3 : 0.5)));
    if (c.falas) {
      const cont = {};
      for (const [i, fala] of c.falas[lang].entries()) {
        const tipo = c.vozesSuspeitos[i]; const lista = VOZES[lang][tipo]; cont[tipo] = (cont[tipo] ?? -1) + 1;
        const fF = `${dir}/c${k}-fala${i + 1}.mp3`;
        await falar(lista[cont[tipo] % lista.length], fala, fF);
        add({ tipo: "fala", audio: rel(`c${k}-fala${i + 1}`), texto: c.falasTela?.[lang]?.[i] ?? fala, suspeito: i }, fr(durSeg(fF) + 0.35));
      }
    }
    if (CLARO) add({ tipo: "pergunta" }, fr(PENSAR));
    else add({ tipo: "pergunta", audio: rel("pergunta") }, fr(durSeg(`${dir}/pergunta.mp3`) + 0.2) + fr(PENSAR));
    add({ tipo: "revela", audio: rel(`c${k}-revela`), texto: c.explicacaoTela?.[lang] ?? c.explicacao[lang] }, fr(durSeg(fR) + 1.2));
    return {
      tipo: "caso", dur: s, n, total, nivel: c.nivel, cor: c.cor, titulo: c.titulo?.[lang] ?? c.pergunta[lang].join(" ").replace(" ?", "?"), culpado: c.culpado,
      ...(CLARO ? { pergunta: c.pergunta[lang], numY: c.numY, pista: c.pista ?? null, nomeNivel: T.nomesNivel[c.nivel], falas: c.falas ? (c.falasTela?.[lang] ?? c.falas[lang]) : undefined } : {}),
      suspeitos: c.suspeitos?.[lang] ?? [], posX: c.posX, imagem: `v${video.id}/cenas/${video.id}-cena${k}.png`, partes, pensar: fr(PENSAR),
    };
  };
  const casosLang = [];
  for (const c of casos) {
    n++;
    if (c.nivel !== nivelAtual) {
      nivelAtual = c.nivel;
      if (T.niveis[c.nivel]) {
        await falar(narrador, T.niveis[c.nivel], `${dir}/nivel-${c.nivel}.mp3`);
        const dN = fr(durSeg(`${dir}/nivel-${c.nivel}.mp3`) + 0.6);
        cenas.push({ tipo: "nivel", from: t, dur: dN, audio: rel(`nivel-${c.nivel}`), nivel: c.nivel, nomeNivel: T.nomesNivel[c.nivel], cor: c.cor, texto: T.ganchos?.[c.nivel] }); t += dN;
      }
    }
    const caso = await montarCaso(c, n);
    caso.quebra = QUEBRAS.includes(n);
    casosLang.push(caso);
    cenas.push({ ...caso, from: t }); t += caso.dur;
  }
  await falar(narrador, T.outro, `${dir}/outro.mp3`);
  const dOutro = fr(CLARO ? Math.max(durSeg(`${dir}/outro.mp3`) + 1.5, 12) : durSeg(`${dir}/outro.mp3`) + 1.5); // claro: 12 s para caber a tela final
  cenas.push({ tipo: "outro", from: t, dur: dOutro, audio: rel("outro") }); t += dOutro;

  // Shorts: gancho + 1 caso + CTA
  const shorts = [];
  const fc = `${dir}/short-cta.mp3`;
  await falar(narrador, lang === "pt" ? "Acertou? Comenta o número e se inscreve!" : "Did you get it? Comment the number and subscribe!", fc);
  for (const [k, [numCaso, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    let s = 0; const lista = [];
    if (!CLARO) { // no visual claro o desafio já está no 1º quadro (a pergunta na faixa), sem tela de gancho
      const fg = `${dir}/short${k + 1}-gancho.mp3`;
      await falar(narrador, gancho.charAt(0) + gancho.slice(1).toLowerCase(), fg);
      const dG = fr(durSeg(fg) + 0.3);
      lista.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho }); s += dG;
    }
    const c = casosLang[numCaso - 1];
    lista.push({ ...c, from: s, quebra: false }); s += c.dur;
    const dC = fr(durSeg(fc) + 0.8);
    lista.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta") }); s += dC;
    shorts.push({ total: s, cenas: lista, gancho });
  }
  saida[lang] = { lang, total: t, cenas, shorts, textos: { pergunta: T.pergunta, nomesNivel: T.nomesNivel, titulo: lang === "pt" ? ["QUEM É O", "CULPADO?"] : ["WHO IS THE", "CULPRIT?"], culpado: lang === "pt" ? "CULPADO!" : "CULPRIT!", caso: lang === "pt" ? "CASO" : "CASE", fim: lang === "pt" ? "Quantos casos você resolveu? 👇" : "How many cases did you solve? 👇", bolinha: lang === "pt" ? ["Já foram {n} casos!", "Quantos você resolveu?"] : ["{n} cases down!", "How many did you solve?"], comoJogar: lang === "pt" ? "Observe a cena, ouça os suspeitos e responda em 10 segundos!" : "Watch the scene, listen to the suspects and answer in 10 seconds!" } };
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · ${n} casos · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/detetive-${video.id}.json`, JSON.stringify(saida));
