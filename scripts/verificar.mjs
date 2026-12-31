// Conferência DEPOIS do render: duração de cada MP4 x linha do tempo, áudio, telas pretas, silêncios; gera as legendas.
// Uso: node scripts/verificar.mjs <pasta-do-video> [pastaDosArquivos]   (padrão: ../../videos/<pasta>)
import fs from "fs";
import { execFileSync } from "child_process";
import { pathToFileURL } from "url";
const nome = process.argv[2];
const pasta = process.argv[3] ?? `../../videos/${nome}`;
const { gerar } = await import(pathToFileURL(process.cwd() + "/scripts/legendas.mjs").href);
const esp = await gerar(nome, pasta);
const probe = (f) => JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,duration,width,height,r_frame_rate,nb_frames:format=duration", "-of", "json", f]).toString());
const linhas = [];
for (const lang of ["pt", "en"]) {
  const lista = [["video-longo.mp4", esp[lang].longo, 1920], ...esp[lang].shorts.map((d, i) => [`short-${i + 1}.mp4`, d, 1080])];
  for (const [arq, dEsp, w] of lista) {
    const f = `${pasta}/${lang}/${arq}`;
    if (!fs.existsSync(f)) { linhas.push(`${lang} ${arq}: FALTANDO`); continue; }
    const p = probe(f);
    const v = p.streams.find((s) => s.codec_type === "video"), a = p.streams.find((s) => s.codec_type === "audio");
    const dv = +v.duration, da = a ? +a.duration : 0;
    let extra = "";
    try {
      const { spawnSync } = await import("child_process");
      const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-vf", "blackdetect=d=1.5:pix_th=0.05", "-af", "silencedetect=n=-50dB:d=4", "-f", "null", "-"], { encoding: "utf8" });
      const pretos = (r.stderr.match(/black_start/g) ?? []).length, silencios = (r.stderr.match(/silence_start/g) ?? []).length;
      if (pretos || silencios) extra = ` ⚠ pretos=${pretos} silencios>4s=${silencios}`;
    } catch (e) { extra = " (filtros falharam)"; }
    const ok = Math.abs(dv - dEsp) < 0.15 && a && Math.abs(da - dv) < 0.3 && v.width === w;
    linhas.push(`${ok ? "OK " : "ERRO"} ${lang} ${arq}: video ${dv.toFixed(2)}s esperado ${dEsp.toFixed(2)}s audio ${da.toFixed(2)}s ${v.width}x${v.height} ${v.r_frame_rate}${extra}`);
  }
  for (const x of ["thumbnail.png", "metadados.json", "shorts.json", "legendas.srt"]) if (!fs.existsSync(`${pasta}/${lang}/${x}`)) linhas.push(`${lang} ${x}: FALTANDO`);
}
console.log(`== ${nome}\n` + linhas.join("\n"));
