// Modelo de upload agendado no YouTube Studio (executado pelo Playwright MCP com browser_run_code_unsafe filename=...).
// A linha ARGS é substituída por scripts/gerar-upload.mjs. O canal ativo precisa ser o mesmo de A.canal.
async (page) => {
  const A = /*ARGS*/ {};
  const log = [];
  if (!A.continuar) { // continuar=true: o arquivo já foi entregue nesta tela
    await page.goto(`https://studio.youtube.com/channel/${A.canal}/videos/upload?d=ud`, { waitUntil: "domcontentloaded", timeout: 90000 });
    const input = page.locator('ytcp-uploads-file-picker input[type="file"]');
    await input.waitFor({ state: "attached", timeout: 60000 });
    await input.setInputFiles(A.arquivo);
  }
  const titulo = page.getByRole("textbox", { name: /Adicione um título/ });
  await titulo.waitFor({ timeout: 120000 });
  await page.waitForTimeout(2500);
  await titulo.fill(A.titulo);
  await page.getByRole("textbox", { name: /Fale sobre seu vídeo/ }).fill(A.descricao);
  log.push("titulo+descricao");
  if (A.thumb) {
    await page.locator('input#file-loader, ytcp-thumbnail-uploader input[type="file"]').first().setInputFiles(A.thumb);
    await page.waitForTimeout(6000); log.push("thumb");
  }
  if (A.playlists?.length) {
    await page.locator("ytcp-video-metadata-playlists ytcp-dropdown-trigger, ytcp-video-metadata-playlists #basics").first().click();
    await page.waitForTimeout(1500);
    for (const p of A.playlists) {
      const item = page.locator("ytcp-playlist-dialog #items label, ytcp-playlist-dialog ytcp-ve").filter({ hasText: p }).first();
      await item.click(); await page.waitForTimeout(400);
    }
    await page.locator("ytcp-playlist-dialog").getByRole("button", { name: /Concluído|Concluir/ }).click();
    await page.waitForTimeout(1000); log.push("playlists");
  }
  const kids = page.getByRole("radio", { name: /Não, não é conteúdo para crianças/ });
  if (await kids.count()) await kids.first().click();
  await page.getByRole("button", { name: "Exibir configurações avançadas" }).click();
  await page.getByRole("radio", { name: /Não, meu vídeo não inclui/ }).click();
  await page.getByRole("radio", { name: /Não, a IA não foi usada/ }).click();
  await page.getByRole("textbox", { name: "Tags" }).pressSequentially(A.tags.join(",") + ",");
  log.push("avancado");
  for (let i = 0; i < 3; i++) { await page.getByRole("button", { name: "Avançar" }).click(); await page.waitForTimeout(1200); }
  await page.getByText("Programar", { exact: true }).click();
  await page.waitForTimeout(800);
  // data: abre o calendário e clica no dia dentro do mês certo ("nov. de 2026", "dez. de 2026")
  await page.locator("ytcp-datetime-picker").getByText(/ de (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\./).first().click();
  await page.waitForTimeout(800);
  const mes = page.getByRole("listitem", { name: A.mes });
  await mes.scrollIntoViewIfNeeded();
  await mes.getByText(String(A.dia), { exact: true }).click();
  await page.waitForTimeout(600);
  // hora
  // hora digitada (a lista de horários só mostra parte dos itens)
  const hora = page.locator("ytcp-datetime-picker input").last();
  await hora.evaluate((e) => { e.focus(); e.select(); });
  await page.keyboard.type(A.hora);
  await page.keyboard.press("Tab");
  await page.waitForTimeout(800);
  if ((await hora.inputValue()) !== A.hora) throw new Error("hora não aceita: " + (await hora.inputValue()));
  const fuso = page.locator('button[aria-label="Fuso horário"]:visible').first(); // o Studio passou a ter 2 botões (21/11)
  if (await fuso.count()) { await fuso.click(); await page.waitForTimeout(600); const op = page.getByText("(GMT-0300) Horário local"); if (await op.count()) await op.first().click(); }
  const quandoTela = await page.locator("ytcp-datetime-picker").innerText();
  log.push(`agenda ${quandoTela.replace(/\s+/g, " ")}`);
  // espera o arquivo terminar de subir (sair antes cancela o envio)
  for (let i = 0; i < 300; i++) {
    const t = await page.locator("ytcp-uploads-dialog").innerText().catch(() => "");
    if (!/Envio em \d+|Enviando|Uploading/i.test(t)) break;
    await page.waitForTimeout(2000);
  }
  await page.evaluate(() => [...document.querySelectorAll('ytcp-uploads-dialog button[aria-label="Programar"]')].find((b) => b.offsetParent).click());
  await page.waitForTimeout(3000);
  // avisos que pedem "Ok" (ex.: "Ainda estamos verificando seu conteúdo", que não fica em #confirmation-dialog)
  for (let i = 0; i < 10; i++) {
    if (await page.locator("ytcp-video-share-dialog:visible, tp-yt-paper-dialog:visible").filter({ hasText: /público em|Vídeo programado/ }).count()) break;
    const ok = page.getByRole("button", { name: /^Ok$/ }).filter({ visible: true });
    if (await ok.count()) await ok.last().click().catch(() => {});
    await page.waitForTimeout(1500);
  }
  await page.locator("ytcp-video-share-dialog:visible, tp-yt-paper-dialog:visible").filter({ hasText: /público em|Vídeo publicado|Vídeo programado/ }).first().waitFor({ state: "visible", timeout: 120000 });
  const texto = await page.locator("ytcp-video-share-dialog:visible, tp-yt-paper-dialog:visible").filter({ hasText: /público em|Vídeo publicado|Vídeo programado/ }).first().innerText();
  const link = (texto.match(/https:\/\/youtu\.be\/[\w-]+/) || [])[0];
  const quando = (texto.match(/em (.+? às \d\d:\d\d)/) || [])[1];
  await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find((x) => x.offsetParent && x.closest("ytcp-video-share-dialog, tp-yt-paper-dialog, ytcp-dialog") && /^Fechar$/.test((x.getAttribute("aria-label") || x.innerText).trim())); if (b) b.click(); });
  await page.waitForTimeout(1500);
  // garante que nenhum envio ficou pela metade antes do próximo vídeo
  for (let i = 0; i < 300; i++) { const t = await page.locator("body").innerText().catch(() => ""); if (!/Envio em \d+/.test(t)) break; await page.waitForTimeout(2000); }
  return { link, quando, log };
}
