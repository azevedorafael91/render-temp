// Cria/ajusta a tela final (inscrição + vídeo recomendado nos últimos 6s) de uma lista de vídeos e devolve o estado.
async (page) => {
  const IDS = /*ARGS*/ [];
  const res = [];
  for (const id of IDS) {
    const r = { id };
    try {
      await page.goto(`https://studio.youtube.com/video/${id}/edit`, { waitUntil: "domcontentloaded", timeout: 90000 }); await page.waitForTimeout(6000);
      const b = page.getByText("Tela final", { exact: true }).first(); await b.scrollIntoViewIfNeeded(); await b.click(); await page.waitForTimeout(7000);
      if (!(await page.locator("ytve-endscreen-row #element").count())) {
        await page.locator('div[role=gridcell][aria-label="1 vídeo, 1 botão de inscrição"]').first().click(); await page.waitForTimeout(3000);
      }
      const fim = await page.locator("ytve-formatted-input input").nth(1).inputValue();
      const [m, s, f] = fim.split(":").map(Number); const tot = m * 60 + s - 6;
      const ini = `${Math.floor(tot / 60)}:${String(tot % 60).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
      for (const nome of [/Inscrever-se/, /Vídeo/]) {
        const barra = page.locator("ytve-endscreen-row #element").filter({ hasText: nome }).first();
        const box = await barra.boundingBox(); await page.mouse.click(box.x + box.width - 30, box.y + box.height / 2); await page.waitForTimeout(1500);
        const i = page.locator("ytve-formatted-input input").first();
        if ((await i.inputValue()) !== ini) { await i.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(ini); await page.keyboard.press("Enter"); await page.waitForTimeout(1200); }
      }
      const bs = page.getByRole("button", { name: "Salvar" }); const n = await bs.count(); let salvou = false;
      for (let k = n - 1; k >= 0; k--) { if (await bs.nth(k).isEnabled() && await bs.nth(k).isVisible()) { await bs.nth(k).click(); salvou = true; break; } }
      await page.waitForTimeout(5000);
      r.elementos = await page.locator("ytve-endscreen-row #element").allInnerTexts().catch(() => []);
      r.janela = `${ini}–${fim}`; r.salvou = salvou;
    } catch (e) { r.erro = String(e).slice(0, 200); }
    res.push(r);
  }
  return res;
}
