const fs=require('fs');const V='C:/Users/Design/Choque Mental/producao/estudio/videos/';
// data e hora vazias = vídeo já público (pula a conferência da data)
const L=[["047","Im9RupwigC4","Diga um TIME","3 de jan. de 2027","18:00","C:/Users/Design/Choque Mental/videos/047-diga-um-time-a-z/pt/",["thumb-ab-B.png","thumb-ab-C.png"]],
["030","At61dXqND8U","Que País é Esse","6 de jan. de 2027","18:00","C:/Users/Design/Choque Mental/videos/030-pais-pelo-contorno/pt/",["thumb-nova-B.png","thumb-nova-C.png"]],
["033","zn1517P0SRs","Adivinhe a Capital Sem as Vogais","8 de jan. de 2027","18:00","C:/Users/Design/Choque Mental/",["producao/estudio/videos/033-capitais-sem-vogais/thumbs-ab/thumb-ab-australia.png","videos/033-capitais-sem-vogais/thumbs-ab/thumb-ab-C.png"]],
["045","cFv2NHE7XC4","15 Enigmas de Detetive","9 de jan. de 2027","18:00","C:/Users/Design/Choque Mental/videos/045-detetive-visual/pt/",["thumb-ab-B.png","thumb-ab-C.png"]],
["048","cK2WYkTN38I","Quiz de Conhecimentos Gerais","17 de jan. de 2027","11:00","C:/Users/Design/Choque Mental/videos/048-conhecimentos-gerais-100/nuvem/pt/",["thumb-ab-A.png","thumb-ab-C.png"]],
["034","rmgtOs6SfvQ","60 Charadas","23 de jan. de 2027","18:00","C:/Users/Design/Choque Mental/producao/estudio/videos/034-charadas-sem-vogais/thumbs-ab/",["thumb-ab-B.png","thumb-ab-C.png"]],
["027","GbqNotsKDRw","Adivinhe a Comida Sem as Vogais 2","24 de jan. de 2027","18:00","C:/Users/Design/Choque Mental/videos/027-comidas-sem-vogais-2/pt/",["thumb-nova-B.png","thumb-nova-C.png"]],
["028","VXt9ulBLFXA","Coloque em Ordem","","","C:/Users/Design/Choque Mental/videos/028-coloque-em-ordem/pt/",["thumb-nova-B.png","thumb-nova-C.png"]],
["035","xT-9pb0dvis","Adivinhe 50 Comidas pelos Emojis","","","C:/Users/Design/Choque Mental/videos/035-comida-pelos-emojis/thumbs-ab/",["thumb-ab-B.png","thumb-ab-C.png"]]];
for(const[n,id,tit,data,hora,dir,imgs]of L){for(const i of imgs)if(!fs.existsSync(dir+i))throw i;
fs.writeFileSync('C:/Users/Design/Choque Mental/.playwright-mcp/ab-'+n+'.js',`async (page) => {
const url='https://studio.youtube.com/video/${id}/edit?c=UC271EDU0oTn5G6SMN0li5og';const log={};
const S='C:/Users/Design/Choque Mental/.playwright-mcp/ab-${n}';
const dlg=()=>page.evaluate(()=>{const o=[];const w=r=>{for(const e of r.querySelectorAll('*')){if(e.shadowRoot)w(e.shadowRoot);if(/DIALOG/i.test(e.tagName)&&e.getClientRects().length){const t=(e.innerText||'').trim();if(t)o.push(t.slice(0,900))}}};w(document);return [...new Set(o)].join(' ## ')});
const tit=()=>page.locator('#title-textarea #textbox').first().innerText();
const quando=async()=>{await page.locator('ytcp-video-metadata-visibility').first().click();await page.waitForTimeout(3000);const r=await page.evaluate(()=>{const o=[];const w=r=>{for(const e of r.querySelectorAll('*')){if(e.shadowRoot)w(e.shadowRoot);if(/DATETIME-PICKER/i.test(e.tagName)){o.push((e.innerText||'').trim());e.querySelectorAll('input').forEach(i=>o.push(i.value))}}};w(document);return o.join(' ')});await page.keyboard.press('Escape');await page.waitForTimeout(1200);return r.replace(/\\s+/g,' ')};
await page.goto(url);await page.waitForTimeout(9000);
log.titulo=await tit();if(!log.titulo.includes(${JSON.stringify(tit)}))return {parou:'titulo',log};
log.data=await quando();if(!log.data.includes(${JSON.stringify(data)})||!log.data.includes('${hora}'))return {parou:'data',log};
await page.goto(url);await page.waitForTimeout(9000);
await page.locator('#ab-test-button').first().click();await page.waitForTimeout(3000);
let d=await dlg();if(!/Teste A\\/B/.test(d)||/Relatório/.test(d))return {parou:'dialogo',d,log};
await page.mouse.click(1073,407);await page.waitForTimeout(3000);
await page.getByText('Somente miniatura',{exact:true}).first().click();await page.waitForTimeout(2500);
const inp=page.locator('input#file-loader');if(await inp.count()!==4)return {parou:'inputs',n:await inp.count(),log};
await page.screenshot({path:S+'-1.png'});
await inp.nth(2).setInputFiles(${JSON.stringify(dir+imgs[0])});await page.waitForTimeout(5000);
await inp.nth(3).setInputFiles(${JSON.stringify(dir+imgs[1])});await page.waitForTimeout(6000);
await page.mouse.move(600,400);await page.mouse.wheel(0,600);await page.waitForTimeout(1500);await page.screenshot({path:S+'-2.png'});
d=await dlg();if(!/Miniaturas prontas/.test(d))return {parou:'miniaturas',d,log};
await page.locator('#set-test-button').first().click();await page.waitForTimeout(4000);
if(await tit()!==log.titulo)return {parou:'titulo mudou',log};
await page.locator('ytcp-button#save').first().click();
for(let i=0;i<15;i++){await page.waitForTimeout(1000);if(await page.getByText('Alterações salvas').count()){log.salvo=true;break}}
await page.waitForTimeout(2000);await page.goto(url);await page.waitForTimeout(9000);
log.tituloDepois=await tit();log.dataDepois=await quando();
await page.goto(url);await page.waitForTimeout(9000);
await page.locator('#ab-test-button').first().click();await page.waitForTimeout(4000);
log.relatorio=(await dlg()).replace(/\\n/g,' / ');await page.screenshot({path:S+'-3.png'});return log;}`)}
