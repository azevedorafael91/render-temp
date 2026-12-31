// Depois do upload, fase 2: publica a legenda já enviada (rascunho) e cria a tela final (inscrição + vídeo, últimos 6s).
// Fase 1 (antes): para cada vídeo, Idiomas → "Enviar manualmente" → "Continuar" → browser_file_upload com o .srt.
// Gerado por scripts/pos-upload.mjs; rodar com browser_run_code_unsafe filename=... com o canal certo ativo.
async (page) => {
  const LISTA = /*ARGS*/ [];
  const res = [];
  const ir = (u) => page.goto(u, { waitUntil: "domcontentloaded", timeout: 90000 });
  for (const V of LISTA) {
    const r = { video: V.id };
    try {
      // 1) publicar legenda: "Editar legendas" abre o rascunho do idioma original
      await ir(`https://studio.youtube.com/video/${V.id}/translations`); await page.waitForTimeout(6000);
      await page.getByRole("button", { name: "Editar legendas" }).click(); await page.waitForTimeout(5000);
      const d = page.locator("tp-yt-paper-dialog:visible, ytcp-dialog:visible").last();
      const primeira = await d.locator("textarea").first().inputValue().catch(() => "");
      if (primeira.replace(/\s+/g, " ").trim() !== V.primeiraLinha) throw new Error(`legenda inesperada: "${primeira.slice(0, 60)}"`);
      const pub = d.getByRole("button", { name: "Publicar" });
      if (await pub.isEnabled()) { await pub.click(); await page.waitForTimeout(5000); r.legenda = "publicada"; }
      else { await page.keyboard.press("Escape"); r.legenda = "já publicada"; }
      // 2) tela final
      await ir(`https://studio.youtube.com/video/${V.id}/edit`); await page.waitForTimeout(6000);
      const b = page.getByText("Tela final", { exact: true }).first(); await b.scrollIntoViewIfNeeded(); await b.click(); await page.waitForTimeout(7000);
      if (!(await page.locator("ytve-endscreen-row #element").count())) {
        await page.locator('div[role=gridcell][aria-label="1 vídeo, 1 botão de inscrição"]').first().click(); await page.waitForTimeout(3000);
      }
      const fim = await page.locator("ytve-formatted-input input").nth(1).inputValue();
      const [m, s, f] = fim.split(":").map(Number); const tot = m * 60 + s - 6;
      const ini = `${Math.floor(tot / 60)}:${String(tot % 60).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
      const setIni = async () => { const i = page.locator("ytve-formatted-input input").first(); await i.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(ini); await page.keyboard.press("Enter"); await page.waitForTimeout(1200); };
      for (const nome of [/Inscrever-se/, /Vídeo/]) {
        const barra = page.locator("ytve-endscreen-row #element").filter({ hasText: nome }).first();
        const box = await barra.boundingBox(); await page.mouse.click(box.x + box.width - 30, box.y + box.height / 2); await page.waitForTimeout(1500);
        await setIni();
      }
      const bs = page.getByRole("button", { name: "Salvar" }); const n = await bs.count();
      for (let i = n - 1; i >= 0; i--) { if (await bs.nth(i).isEnabled() && await bs.nth(i).isVisible()) { await bs.nth(i).click(); break; } }
      await page.waitForTimeout(5000);
      r.telaFinal = `${ini}–${fim}`;
    } catch (e) { r.erro = String(e).slice(0, 200); }
    res.push(r);
  }
  return res;
}
