// Preenche o campo "Vídeo relacionado" dos Shorts (o link na descrição de Short não é clicável; este campo é o único caminho do Short para o longo).
// Uso: trocar /*ARGS*/ [] por [[idDoShort, tituloExatoDoLongo], ...] e rodar pelo browser_run_code_unsafe (lotes de até 25).
// O longo precisa estar PÚBLICO: o seletor não lista vídeo privado nem agendado. A fila fica em pesquisa/video-relacionado-pendente.json.
// O "?c=<canal>" é obrigatório: sem ele o Studio abre a página do vídeo com o outro canal ativo e o seletor vem vazio.
async (page) => {
  const CANAL = "UC271EDU0oTn5G6SMN0li5og";
  const L = /*ARGS*/ [];
  const out = [];
  for (const [s, lt] of L) {
    try {
      await page.goto(`https://studio.youtube.com/video/${s}/edit?c=${CANAL}`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector("#linked-video-editor-link", { timeout: 30000 }); await page.waitForTimeout(3500);
      const atual = await page.evaluate(() => document.querySelector("ytcp-shorts-content-links-picker").innerText.replace(/\s+/g, " "));
      if (!/Nenhum/.test(atual)) { out.push(`${s}=JA ${atual.slice(18, 50)}`); continue; }
      await page.click("#linked-video-editor-link");
      await page.waitForSelector("ytcp-video-pick-dialog-contents ytcp-entity-card", { timeout: 20000 });
      const q = lt.replace(/^[^A-Za-zÀ-ú0-9]+/, "").split("|")[0].trim();
      await page.locator("#search-yours").fill(q); await page.keyboard.press("Enter"); await page.waitForTimeout(3500);
      const card = page.locator("ytcp-video-pick-dialog-contents ytcp-entity-card").filter({ hasText: lt.slice(0, 60) });
      const n = await card.count();
      if (n !== 1) { out.push(`${s}=CARDS ${n}`); await page.keyboard.press("Escape"); continue; }
      await card.first().click(); await page.waitForTimeout(2000);
      await page.locator("#save").first().click();
      await page.waitForFunction(() => { const b = document.querySelector("#save"); return b && (b.hasAttribute("disabled") || b.getAttribute("aria-disabled") === "true" || b.querySelector("button")?.disabled); }, null, { timeout: 25000 }).catch(() => {});
      await page.waitForTimeout(1500);
      out.push(`${s}=OK`);
    } catch (e) { out.push(`${s}=ERRO ${String(e).slice(0, 90)}`); }
  }
  return out.join("\n");
}
