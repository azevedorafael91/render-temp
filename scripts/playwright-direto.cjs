// Executa uma função async (page) => {...} num Chrome com o perfil já logado do Playwright (mesmo perfil do MCP).
const { chromium } = require("C:/Users/Design/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright-core");
const fs = require("fs");
(async () => {
  const ctx = await chromium.launchPersistentContext("C:/Users/Design/AppData/Local/ms-playwright-mcp/mcp-chrome-53a490c", { channel: "chrome", headless: false, viewport: { width: 1366, height: 800 }, args: ["--disable-blink-features=AutomationControlled"] });
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  const fn = eval(fs.readFileSync(process.argv[2], "utf8"));
  try { const r = await fn(page); console.log("RESULTADO " + JSON.stringify(r)); } catch (e) { console.log("ERRO " + e.message.slice(0, 600)); }
  await ctx.close();
})();
