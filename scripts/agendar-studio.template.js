async (page) => {
  page.removeAllListeners("dialog"); page.on("dialog", (d) => d.accept().catch(() => {}));
  const LISTA = /*ARGS*/ [];
  const MESES = ["jan.","fev.","mar.","abr.","mai.","jun.","jul.","ago.","set.","out.","nov.","dez."];
  const res = [];
  for (const A of LISTA) {
    try {
      await page.goto(`https://studio.youtube.com/video/${A.id}/edit`, { waitUntil: "domcontentloaded", timeout: 90000 });
      const tit = page.getByRole("textbox", { name: /Adicione um título/ });
      await tit.waitFor({ timeout: 60000 }); await page.waitForTimeout(2500);
      if (A.titulo) await tit.fill(A.titulo);
      await page.locator("ytcp-video-metadata-visibility").click(); await page.waitForTimeout(2000);
      const d = page.locator("tp-yt-paper-dialog:visible, ytcp-dialog:visible").last();
      if (A.privado) {
        await d.getByText("Salvar ou publicar", { exact: true }).click(); await page.waitForTimeout(1000);
        await d.getByRole("radio", { name: /^Privado/ }).click(); await page.waitForTimeout(600);
      } else {
        const alvo = `${A.dia} de ${MESES[A.m - 1]} de ${A.ano}`;
        await d.locator("ytcp-datetime-picker ytcp-dropdown-trigger").first().click(); await page.waitForTimeout(800);
        const di = page.locator("ytcp-date-picker input:visible, tp-yt-paper-dialog#dialog input:visible").filter({ hasNot: page.locator("x") });
        const inputs = await di.all(); let ok = false;
        for (const i of inputs) { const v = await i.inputValue(); if (/de \d{4}/.test(v)) { await i.fill(alvo); await i.press("Enter"); ok = true; break; } }
        if (!ok) throw new Error("sem campo de data");
        await page.waitForTimeout(800);
        const h = page.locator("ytcp-datetime-picker:visible #time-of-day-container input:visible").first();
        await h.click(); await h.fill(A.hora); await h.press("Enter"); await page.waitForTimeout(800);
      }
      await page.locator("tp-yt-paper-dialog:visible, ytcp-dialog:visible").getByRole("button", { name: "Concluir" }).last().click(); await page.waitForTimeout(1500);
      const salvar = page.locator("ytcp-button#save").first();
      if (await salvar.getAttribute("disabled") === null) { await salvar.click(); await page.waitForTimeout(4500); }
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.getByRole("textbox", { name: /Adicione um título/ }).waitFor({ timeout: 60000 }); await page.waitForTimeout(3000);
      const t = (await page.getByRole("textbox", { name: /Adicione um título/ }).innerText()).trim();
      const v = (await page.locator("ytcp-video-metadata-visibility").innerText()).replace(/\s+/g, " ").trim();
      res.push({ id: A.id, okTitulo: (!A.titulo || t === A.titulo), vis: v });
    } catch (e) { res.push({ id: A.id, erro: String(e).slice(0, 200) }); }
  }
  return res;
}
