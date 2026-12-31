// Edita vídeos já enviados: título (A.titulo) e/ou data de agendamento (A.dia, A.mes "nov. de") e/ou visibilidade (A.naoListado).
// Gerado por scripts/editar-studio.mjs; rodar com browser_run_code_unsafe filename=... com o canal certo ativo.
async (page) => {
  page.removeAllListeners("dialog"); page.on("dialog", (d) => d.accept().catch(() => {})); // aviso "sair sem salvar" na recarga
  const LISTA = /*ARGS*/ [];
  const res = [];
  for (const A of LISTA) {
    try {
      await page.goto(`https://studio.youtube.com/video/${A.id}/edit`, { waitUntil: "domcontentloaded", timeout: 90000 });
      const tit = page.getByRole("textbox", { name: /Adicione um título/ });
      await tit.waitFor({ timeout: 60000 }); await page.waitForTimeout(2500);
      if (A.titulo) await tit.fill(A.titulo);
      if (A.dia || A.naoListado) {
        await page.locator("ytcp-video-metadata-visibility").click(); await page.waitForTimeout(2000);
        const d = page.locator("tp-yt-paper-dialog:visible, ytcp-dialog:visible").last();
        if (A.naoListado) {
          await d.getByRole("radio", { name: /Não listado/ }).click();
        } else {
          await d.locator("ytcp-datetime-picker ytcp-dropdown-trigger").first().click(); await page.waitForTimeout(800);
          const mes = page.getByRole("listitem", { name: A.mes });
          await mes.scrollIntoViewIfNeeded();
          await mes.getByText(String(A.dia), { exact: true }).click(); await page.waitForTimeout(600);
        }
        await d.getByRole("button", { name: "Concluir" }).click(); await page.waitForTimeout(1200);
      }
      const salvar = page.locator("ytcp-button#save, #save").first();
      await salvar.click(); await page.waitForTimeout(4000);
      await page.reload({ waitUntil: "domcontentloaded" }); await page.waitForTimeout(6000);
      const t = await page.getByRole("textbox", { name: /Adicione um título/ }).innerText();
      const v = (await page.locator("ytcp-video-metadata-visibility").innerText()).replace(/\s+/g, " ");
      let quando = "";
      if (A.dia) { await page.locator("ytcp-video-metadata-visibility").click(); await page.waitForTimeout(1500); quando = (await page.locator("tp-yt-paper-dialog:visible ytcp-datetime-picker, ytcp-dialog:visible ytcp-datetime-picker").last().innerText()).replace(/\s+/g, " "); await page.keyboard.press("Escape"); }
      res.push({ id: A.id, ok: (!A.titulo || t.trim() === A.titulo), titulo: t.slice(0, 50), vis: v, quando });
    } catch (e) { res.push({ id: A.id, erro: String(e).slice(0, 200) }); }
  }
  return res;
}
