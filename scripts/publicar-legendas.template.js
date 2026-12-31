// Publica rascunhos de legenda manual pelo painel do idioma (Idiomas → <idioma> → ⋮ Legendas manuais → Editar → Publicar).
// Confere a 1ª fala antes de publicar (para nunca publicar a legenda automática por engano).
async (page) => {
  const LISTA = /*ARGS*/ [];
  const res = [];
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  const fechar = async () => { for (let i = 0; i < 2; i++) { await page.keyboard.press("Escape"); await page.waitForTimeout(600); const d = page.getByRole("button", { name: /Descartar/ }); if (await d.count() && await d.last().isVisible()) { await d.last().click(); await page.waitForTimeout(800); } } };
  for (const V of LISTA) {
    const r = { id: V.id };
    try {
      await page.goto(`https://studio.youtube.com/video/${V.id}/translations`, { waitUntil: "domcontentloaded", timeout: 90000 }); await page.waitForTimeout(6000);
      const linha = page.locator("tr, ytgn-video-translation-row").filter({ hasText: V.idioma }).first();
      r.antes = (await linha.count()) ? norm(await linha.innerText()) : "(sem linha)";
      if (/rascunho/i.test(r.antes)) {
        await page.getByRole("button", { name: V.idioma }).first().click(); await page.waitForTimeout(3000);
        const rasc = page.getByText("Legendas manuais").locator('xpath=ancestor::*[.//*[contains(text(),"Rascunho")]][1]');
        await rasc.locator("button, ytcp-icon-button").last().click(); await page.waitForTimeout(1000);
        await page.locator("tp-yt-paper-item").filter({ hasText: "Editar" }).last().click(); await page.waitForTimeout(4000);
        const d = page.locator("tp-yt-paper-dialog:visible, ytcp-dialog:visible").last();
        const p = norm(await d.locator("textarea").first().inputValue().catch(() => ""));
        if (!p.startsWith(V.primeiraLinha.slice(0, 20))) { r.erro = `texto inesperado: ${p.slice(0, 50)}`; await fechar(); res.push(r); continue; }
        await d.getByRole("button", { name: "Publicar" }).click(); await page.waitForTimeout(5000);
        r.toast = (await page.locator("body").innerText()).match(/Legendas em [^\n]*/)?.[0];
      }
    } catch (e) { r.erro = String(e).slice(0, 200); await fechar(); }
    res.push(r);
  }
  return res;
}
