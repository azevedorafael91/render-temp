// Gera imagens com o Gemini (chave GEMINI_API_KEY, só no GitHub). Roda no workflow "Gerar imagem".
// Uso: PROMPTS='[{"nome":"a","prompt":"..."}]' node scripts/gerar-imagem.mjs
// Opcional: REFERENCIA=caminho.png (mantém o mesmo personagem nas variações). Saída: saida-imagens/<nome>.png
import fs from "fs";

const chave = process.env.GEMINI_API_KEY;
if (!chave) throw new Error("GEMINI_API_KEY ausente");
const pedidos = JSON.parse(process.env.PROMPTS || "[]");
const ref = process.env.REFERENCIA && fs.existsSync(process.env.REFERENCIA) ? fs.readFileSync(process.env.REFERENCIA).toString("base64") : null;
const MODELOS = [process.env.MODELO_IMAGEM, "gemini-3.1-flash-image", "gemini-2.5-flash-image", "gemini-3.1-flash-image-preview", "nano-banana-pro-preview", "gemini-3-pro-image"].filter(Boolean);
fs.mkdirSync("saida-imagens", { recursive: true });
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

for (const { nome, prompt } of pedidos) {
  let ok = false;
  for (let rodada = 0; rodada < 3 && !ok; rodada++) {
    for (const m of MODELOS) {
      const partes = [{ text: prompt }];
      if (ref) partes.push({ inline_data: { mime_type: "image/png", data: ref } });
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: "POST", headers: { "x-goog-api-key": chave, "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: partes }], generationConfig: { responseModalities: ["IMAGE", "TEXT"] } }),
      });
      const j = await r.json().catch(() => ({}));
      const img = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData || p.inline_data);
      if (img) {
        const d = img.inlineData ?? img.inline_data;
        fs.writeFileSync(`saida-imagens/${nome}.png`, Buffer.from(d.data, "base64"));
        console.log(`${nome}: OK com ${m}`);
        ok = true; break;
      }
      console.log(`${nome} (${m}): ${r.status} ${JSON.stringify(j.error ?? j).slice(0, 180)}`);
    }
    if (!ok) await espera(20000 * (rodada + 1));
  }
  if (!ok) console.log(`${nome}: FALHOU`);
}
