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
  // PRIVADO: não agenda nada, só escolhe "Particular" (a data é definida depois, depois da checagem de direitos)
  await page.getByRole("radio", { name: /Particular|Privado/ }).first().click();
  await page.waitForTimeout(800);
  log.push("privado");
  const dlg = await page.locator("ytcp-uploads-dialog").innerText().catch(() => "");
  const linkVis = (dlg.match(/https:\/\/youtu\.be\/[\w-]+/) || [])[0];
  // espera o arquivo terminar de subir (sair antes cancela o envio)
  for (let i = 0; i < 300; i++) {
    const t = await page.locator("ytcp-uploads-dialog").innerText().catch(() => "");
    if (!/Envio em \d+|Enviando|Uploading/i.test(t)) break;
    await page.waitForTimeout(2000);
  }
  await page.evaluate(() => [...document.querySelectorAll('ytcp-uploads-dialog button')].find((b) => b.offsetParent && /^(Salvar|Concluído)$/.test((b.getAttribute("aria-label") || b.innerText || "").trim())).click());
  await page.waitForTimeout(3000);
  for (let i = 0; i < 10; i++) {
    const ok = page.getByRole("button", { name: /^Ok$/ }).filter({ visible: true });
    if (await ok.count()) await ok.last().click().catch(() => {});
    if (!(await page.locator("ytcp-uploads-dialog:visible").count())) break;
    await page.waitForTimeout(1500);
  }
  await page.waitForTimeout(1500);
  for (let i = 0; i < 300; i++) { const t = await page.locator("body").innerText().catch(() => ""); if (!/Envio em \d+/.test(t)) break; await page.waitForTimeout(2000); }
  return { link: linkVis, quando: "PRIVADO (sem data)", log };
}
