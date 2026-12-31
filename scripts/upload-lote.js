async (page) => {
  const items = [{"pasta":"030-pais-pelo-contorno","peca":"short4","titulo":"Você conhece o mapa do mundo? 🗺️ #quizdegeografia #shorts","descricao":"Quantos você acertou? 👇\n\n▶ Os 40 contornos completos: https://youtu.be/At61dXqND8U\n\n#geografia #mapas #quizdegeografia #curiosidades #choquemental #shorts","tags":["geografia","quiz de geografia","mapa mundi","adivinhe o país","contorno dos países","curiosidades","quiz","choque mental"],"arquivo":"C:\\Users\\Design\\Choque Mental\\videos\\030-pais-pelo-contorno\\pt\\short-4.mp4","canal":"UC271EDU0oTn5G6SMN0li5og","dia":12,"mes":"fev. de","hora":"20:00","playlists":[]},{"pasta":"030-pais-pelo-contorno","peca":"short5","titulo":"Países pequenos quase impossíveis! 🗺️ #quizdegeografia #shorts","descricao":"Quantos você acertou? 👇\n\n▶ Os 40 contornos completos: https://youtu.be/At61dXqND8U\n\n#geografia #mapas #quizdegeografia #curiosidades #choquemental #shorts","tags":["geografia","quiz de geografia","mapa mundi","adivinhe o país","contorno dos países","curiosidades","quiz","choque mental"],"arquivo":"C:\\Users\\Design\\Choque Mental\\videos\\030-pais-pelo-contorno\\pt\\short-5.mp4","canal":"UC271EDU0oTn5G6SMN0li5og","dia":13,"mes":"fev. de","hora":"12:00","playlists":[]},{"pasta":"030-pais-pelo-contorno","peca":"short6","titulo":"Você sabe esse contorno famoso? 🗺️ #quizdegeografia #shorts","descricao":"Quantos você acertou? 👇\n\n▶ Os 40 contornos completos: https://youtu.be/At61dXqND8U\n\n#geografia #mapas #quizdegeografia #curiosidades #choquemental #shorts","tags":["geografia","quiz de geografia","mapa mundi","adivinhe o país","contorno dos países","curiosidades","quiz","choque mental"],"arquivo":"C:\\Users\\Design\\Choque Mental\\videos\\030-pais-pelo-contorno\\pt\\short-6.mp4","canal":"UC271EDU0oTn5G6SMN0li5og","dia":13,"mes":"fev. de","hora":"20:00","playlists":[]},{"pasta":"030-pais-pelo-contorno","peca":"short7","titulo":"Só quem ama geografia acerta! 🗺️ #quizdegeografia #shorts","descricao":"Quantos você acertou? 👇\n\n▶ Os 40 contornos completos: https://youtu.be/At61dXqND8U\n\n#geografia #mapas #quizdegeografia #curiosidades #choquemental #shorts","tags":["geografia","quiz de geografia","mapa mundi","adivinhe o país","contorno dos países","curiosidades","quiz","choque mental"],"arquivo":"C:\\Users\\Design\\Choque Mental\\videos\\030-pais-pelo-contorno\\pt\\short-7.mp4","canal":"UC271EDU0oTn5G6SMN0li5og","dia":14,"mes":"fev. de","hora":"12:00","playlists":[]},{"pasta":"030-pais-pelo-contorno","peca":"short8","titulo":"Adivinhe pelo formato do mapa! 🗺️ #quizdegeografia #shorts","descricao":"Quantos você acertou? 👇\n\n▶ Os 40 contornos completos: https://youtu.be/At61dXqND8U\n\n#geografia #mapas #quizdegeografia #curiosidades #choquemental #shorts","tags":["geografia","quiz de geografia","mapa mundi","adivinhe o país","contorno dos países","curiosidades","quiz","choque mental"],"arquivo":"C:\\Users\\Design\\Choque Mental\\videos\\030-pais-pelo-contorno\\pt\\short-8.mp4","canal":"UC271EDU0oTn5G6SMN0li5og","dia":14,"mes":"fev. de","hora":"20:00","playlists":[]}];
  page.on("dialog", (d) => d.accept().catch(() => {}));
  const resultados = [];
  for (const A of items) {
    const log = [];
    try {
      await page.goto(`https://studio.youtube.com/channel/${A.canal}/videos/upload?d=ud`, { waitUntil: "domcontentloaded", timeout: 90000 });
      const input = page.locator('ytcp-uploads-file-picker input[type="file"]');
      await input.waitFor({ state: "attached", timeout: 60000 });
      await input.setInputFiles(A.arquivo);
      const titulo = page.getByRole("textbox", { name: /Adicione um título/ });
      await titulo.waitFor({ timeout: 120000 });
      await page.waitForTimeout(2500);
      await titulo.fill(A.titulo);
      await page.getByRole("textbox", { name: /Fale sobre seu vídeo/ }).fill(A.descricao);
      log.push("titulo+descricao");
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
      await page.locator("ytcp-datetime-picker").getByText(/ de (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\./).first().click();
      await page.waitForTimeout(800);
      const mes = page.getByRole("listitem", { name: A.mes });
      await mes.scrollIntoViewIfNeeded();
      await mes.getByText(String(A.dia), { exact: true }).click();
      await page.waitForTimeout(600);
      const hora = page.locator("ytcp-datetime-picker input").last();
      await hora.evaluate((e) => { e.focus(); e.select(); });
      await page.keyboard.type(A.hora);
      await page.keyboard.press("Tab");
      await page.waitForTimeout(800);
      if ((await hora.inputValue()) !== A.hora) throw new Error("hora não aceita: " + (await hora.inputValue()));
      const fuso = page.locator('button[aria-label="Fuso horário"]:visible').first();
      if (await fuso.count()) { await fuso.click(); await page.waitForTimeout(600); const op = page.getByText("(GMT-0300) Horário local"); if (await op.count()) await op.first().click(); }
      const quandoTela = await page.locator("ytcp-datetime-picker").innerText();
      log.push(`agenda ${quandoTela.replace(/\s+/g, " ")}`);
      for (let i = 0; i < 300; i++) {
        const t = await page.locator("ytcp-uploads-dialog").innerText().catch(() => "");
        if (!/Envio em \d+|Enviando|Uploading/i.test(t)) break;
        await page.waitForTimeout(2000);
      }
      await page.evaluate(() => [...document.querySelectorAll('ytcp-uploads-dialog button[aria-label="Programar"]')].find((b) => b.offsetParent).click());
      await page.waitForTimeout(3000);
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
      for (let i = 0; i < 300; i++) { const t = await page.locator("body").innerText().catch(() => ""); if (!/Envio em \d+/.test(t)) break; await page.waitForTimeout(2000); }
      resultados.push({ peca: A.peca, pasta: A.pasta, ok: true, link, quando, log });
    } catch (e) {
      resultados.push({ peca: A.peca, pasta: A.pasta, ok: false, erro: String(e), log });
    }
  }
  return resultados;
}
