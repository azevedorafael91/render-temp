// Gera os 3 scripts (envio da legenda, publicação, tela final) para longos de um idioma.
// Uso: node scripts/legendas-tela.mjs <pt|en> <sufixo> <pasta1> [pasta2 ...]  → out/leg-envio-<lang>-<sufixo>.js, out/leg-pub-..., out/tela-...
import fs from "fs";
import path from "path";
const [lang, suf, ...pastas] = process.argv.slice(2);
const idioma = lang === "pt" ? "Português" : "Inglês";
const lista = pastas.map((p) => {
  const id = JSON.parse(fs.readFileSync(`../../videos/${p}/links.json`, "utf8"))[lang].split("/").pop();
  const f = path.resolve(`../../videos/${p}/${lang}/legendas.srt`);
  const primeiraLinha = fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n\n")[0].split("\n").slice(2).join(" ").replace(/\s+/g, " ").trim();
  return { id, idioma, srt: f, primeiraLinha };
});
const gera = (tpl, nome, args) => { const s = fs.readFileSync(`scripts/${tpl}`, "utf8").replace("/*ARGS*/ []", JSON.stringify(args)); const o = path.resolve(`out/${nome}-${lang}-${suf}.js`); fs.writeFileSync(o, s); console.log(o); };
gera("legendas-envio.template.js", "leg-envio", lista);
gera("publicar-legendas.template.js", "leg-pub", lista);
gera("tela-final.template.js", "tela", lista.map((x) => x.id));
lista.forEach((x) => console.log(x.id, "|", x.primeiraLinha.slice(0, 50)));
