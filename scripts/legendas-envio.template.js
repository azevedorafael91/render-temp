// Fase 1 das legendas: envia o .srt como legenda manual (rascunho) pelo "Enviar manualmente" → "Continuar" (com marcação de tempo).
// Gerado por scripts/legendas-tela.mjs. Depois rodar publicar-legendas e tela-final.
async (page) => {
  const LISTA = /*ARGS*/ [];
  const res = [];
  for (const V of LISTA) {
    const r = { id: V.id };
    try {
      await page.goto(`https://studio.youtube.com/video/${V.id}/translations`, { waitUntil: "domcontentloaded", timeout: 90000 }); await page.waitForTimeout(6000);
      const linha = page.locator("tr, ytgn-video-translation-row").filter({ hasText: V.idioma }).first();
      r.antes = (await linha.count()) ? (await linha.innerText()).replace(/\s+/g, " ").trim() : "(sem linha)";
      const btn = page.getByRole("button", { name: "Enviar manualmente" });
      if (!(await btn.count())) { r.pulado = "sem botão Enviar manualmente"; res.push(r); continue; }
      await btn.first().click(); await page.waitForTimeout(1500);
      const fc = page.waitForEvent("filechooser", { timeout: 20000 });
      await page.getByText("Continuar", { exact: true }).last().click();
      const ch = await fc; await ch.setFiles(V.srt);
      await page.waitForTimeout(7000);
      if (await page.getByText("Não foi possível analisar").count()) r.erro = "arquivo não analisado";
      const l2 = page.locator("tr, ytgn-video-translation-row").filter({ hasText: V.idioma }).first();
      r.depois = (await l2.count()) ? (await l2.innerText()).replace(/\s+/g, " ").trim() : "(sem linha)";
    } catch (e) { r.erro = String(e).slice(0, 200); await page.keyboard.press("Escape").catch(() => {}); }
    res.push(r);
  }
  return res;
}
