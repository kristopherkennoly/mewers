// Grava telas da Mewers em 375 px via protocolo do Chrome (sessão simulada), mede quadros com CPU 4x e sincronia som × animação.
// uso: node grava-mewers.mjs <saida> <cenario> [cpu=4] [reduz=0] [fotos=1]
import { spawn } from 'node:child_process'; import fs from 'node:fs';
const [,, out, cen, cpuArg = '4', reduzArg = '0', fotosArg = '1'] = process.argv;
const CPU = Number(cpuArg), REDUZ = reduzArg === '1', FOTOS = fotosArg === '1';
const W = 375, H = 812, port = 9350 + Math.floor(Math.random() * 40), B = process.env.B || 'http://localhost:3133';
fs.mkdirSync(out, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + out + '/prof', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let list; for (let i = 0; i < 120; i++) { await sleep(250); try { list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (list.find(t => t.type === 'page')) break; } catch (e) {} }
const ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result ?? d.error); pend.delete(d.id); } };
const cmd = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await cmd('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }))?.result?.value;
await cmd('Page.enable'); await cmd('Runtime.enable');
await cmd('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: true });
await cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: REDUZ ? 'reduce' : 'no-preference' }] });

const U = '00000000-0000-0000-0000-000000000000';
const PRODS = (process.env.PRODS || 'mandibula-21,ritual-desliga,testosterona-30').split(',');
const NOME = process.env.NOME ?? 'Kris Teste';
const mock = `(()=>{window.__semDemo=true;const U='${U}';const now=Math.floor(Date.now()/1000);const s={access_token:'x',token_type:'bearer',expires_in:36000,expires_at:now+36000,refresh_token:'y',user:{id:U,aud:'authenticated',role:'authenticated',email:'teste@local.test',user_metadata:{full_name:'${NOME}'},app_metadata:{},created_at:new Date().toISOString()}};document.cookie='sb-placeholder-auth-token='+encodeURIComponent(JSON.stringify(s))+'; path=/';sessionStorage.setItem('mewers-resgate-'+U,'1');
window.__prods=${JSON.stringify(PRODS)};window.__marcas=[];const T=n=>window.__marcas.push([n,performance.now()]);window.__T=T;
const st=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){T('som:'+this.buffer.duration.toFixed(2));return st.apply(this,a)};
const OA=window.Audio;window.Audio=function(u){T('audio:'+String(u).split('/').pop());return new OA(u)};
document.addEventListener('animationstart',e=>{const c=String(e.target.className&&e.target.className.baseVal!==undefined?e.target.className.baseVal:e.target.className);if(/mv-clarao|medalha-segura|mv-faisca|comemora/.test(c)&&!window.__marcas.find(m=>m[0]==='anim:'+e.animationName))T('anim:'+e.animationName)},true);
const of=window.fetch;window.fetch=(u,o)=>{const x=String(u&&u.url||u);if(x.includes('placeholder.supabase.co')){const acc=new Headers((o&&o.headers)||{}).get('accept')||'';let body='[]';if(acc.includes('vnd.pgrst.object'))body='{"has_access":false,"full_name":"${NOME}"}';else if(x.includes('user_products'))body=JSON.stringify(window.__prods.map(p=>({product_id:p})));else if(x.includes('progress')&&!x.includes('program_progress'))body=JSON.stringify([1,2,3].map(n=>({night_id:n,completed:true})));return Promise.resolve(new Response(body,{status:200,headers:{'content-type':'application/json'}}));}return of(u,o)};})();`;
await cmd('Page.addScriptToEvaluateOnNewDocument', { source: mock });

let n = 0;
async function shoot(tag, ms) { if (!FOTOS) { await sleep(ms); return; } const t0 = Date.now(); while (Date.now() - t0 < ms) { const r = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 60 }); if (r && r.data) fs.writeFileSync(`${out}/${tag}-${String(n++).padStart(4, '0')}-${Date.now() - t0}ms.jpg`, Buffer.from(r.data, 'base64')); await sleep(40); } }
const frames = () => ev(`(()=>{window.__q=[];let l=performance.now();const f=t=>{window.__q.push(t-l);l=t;if(window.__q.length<400)requestAnimationFrame(f)};requestAnimationFrame(f);return 1})()`);
const relFrames = async tag => { const q = await ev('window.__q||[]'); const s = (q||[]).slice(1); if (!s.length) { console.log(tag, 'sem quadros medidos'); return; } s.sort((a, b) => a - b); const p = k => s[Math.min(s.length - 1, Math.floor(s.length * k))]; console.log(`${tag}: quadros=${s.length} p50=${p(.5).toFixed(1)}ms p95=${p(.95).toFixed(1)}ms max=${s[s.length - 1].toFixed(1)}ms engasgos>50ms=${s.filter(x => x > 50).length}`); };
const go = async (path, prep) => { await cmd('Page.navigate', { url: B + '/login?anim=1' }); await sleep(1500); if (prep) await ev(prep); await cmd('Page.navigate', { url: B + path }); };
const tap = async sel => { const r = await ev(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})].find(x=>x.offsetParent);if(!e)return null;e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]})()`); if (!r) { console.log('sem', sel); return false; } await sleep(120); await ev('window.__T&&__T("toque")'); for (const type of ['mousePressed', 'mouseReleased']) await cmd('Input.dispatchMouseEvent', { type, x: r[0], y: r[1], button: 'left', clickCount: 1 }); return true; };
const waitFor = async (expr, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(expr)) return true; await sleep(200); } return false; };
const marcas = async tag => { const m = await ev('window.__marcas'); const t0 = (m.find(x => x[0] === 'toque') || [0, 0])[1]; console.log(tag, m.filter(x => x[1] >= t0).map(([k, t]) => `${k}@${Math.round(t - t0)}`).join('  ')); };
const vistos = PRODS.map(p => `'${p}'`).join(',');
const SEED = `localStorage.setItem('mewers-liberados-${U}',JSON.stringify([${vistos}]));'ok'`;
const LIMPA = `localStorage.removeItem('mewers-liberados-${U}');Object.keys(localStorage).filter(k=>k.startsWith('mewers-prog-')).forEach(k=>localStorage.removeItem(k));'ok'`;

if (CPU > 1) await cmd('Emulation.setCPUThrottlingRate', { rate: CPU });
const sufixo = REDUZ ? '' : '?anim=1';

if (cen === 'area') {
  await go('/area' + sufixo, SEED); await shoot('a-area-entra', 2200); await frames(); await sleep(800); await relFrames('area entra (depois de carregar)');
  await waitFor(`!!document.querySelector('.tile.locked')`);
  if (process.env.SEMCAMADA) await ev(`(()=>{const st=document.createElement('style');st.textContent='html.mv-camada main.screen{transform:none!important;opacity:1!important}.sheet-wrap{backdrop-filter:none!important}';document.head.appendChild(st)})()`); await tap('.tile.locked .mv-respira'); await frames(); await shoot('b-folha', 1200); await relFrames('folha abre');
  await ev(`document.querySelector('.sheet-wrap')?.click()`); await sleep(500);
  await tap('.tabbar a[href="/area/feed"]'); await sleep(50); await frames(); await shoot('c-aba-feed', 900); await relFrames('troca de aba');
}
if (cen === 'obrigada') {
  await go('/obrigada' + sufixo, LIMPA); await frames(); await shoot('a-chega', 1500); await relFrames('obrigada chega');
  await waitFor(`!!document.querySelector('.liberado .btn.big:not([disabled])')`);
  await tap('.liberado .btn.big'); await frames(); await shoot('b-libera', 3000); await relFrames('desbloqueio'); await marcas('sincronia');
  console.log('festa visível:', await ev(`(()=>{const f=document.querySelector('.mv-festa');return f?getComputedStyle(f).display:'sem festa'})()`));
}
if (cen === 'concluir') {
  await go('/area/p/mandibula-21/0' + sufixo, SEED); await waitFor(`[...document.querySelectorAll('button.btn')].some(b=>/Concluir/.test(b.textContent))`);
  await sleep(600); await tap('button.btn[data-sem-som]'); await frames(); await shoot('a-concluir', 1300); await relFrames('concluir'); await marcas('sincronia');
}
if (cen === 'conquista') {
  const k = await (async () => { await go('/area/p/mandibula-21' + sufixo, SEED); await sleep(3000); return ev(`Math.max(...[...document.querySelectorAll('a[href^="/area/p/mandibula-21/"]')].map(a=>+a.getAttribute('href').split('/').pop()))`); })(); console.log('última etapa', k);
  await go(`/area/p/mandibula-21/${k}` + sufixo, SEED); await waitFor(`!!document.querySelector('button.btn[data-sem-som]')`);
  await sleep(600); await tap('button.btn[data-sem-som]'); await frames(); await shoot('a-rank', 3400); await relFrames('rank-up'); await marcas('sincronia');
}
if (cen === 'venda') {
  await cmd('Page.navigate', { url: B + '/p/' + (process.env.SLUG || 'faceskin') + sufixo }); await sleep(2500);
  const H = await ev('document.documentElement.scrollHeight'); let y = 0, k = 0;
  while (y < H) { await ev(`window.scrollTo(0,${y})`); await sleep(1100); const r = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); fs.writeFileSync(`${out}/v-${String(k++).padStart(2,'0')}.jpg`, Buffer.from(r.data, 'base64')); y += 760; }
  console.log('altura', H, 'telas', k);
}
if (cen === 'telas') {
  // TELAS="caminho@scrollY,caminho@scrollY" → t-0.png, t-1.png… (telas reais do app para a página de venda)
  let k = 0;
  for (const item of (process.env.TELAS || '').split(',').filter(Boolean)) {
    const [path, y = '0'] = item.split('@'); await go(path, SEED); await sleep(3500);
    await ev(`window.scrollTo(0,${Number(y)})`); await sleep(900);
    const r = await cmd('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/t-${k++}.png`, Buffer.from(r.data, 'base64'));
  }
}
if (cen === 'rolagem') {
  // ROLA="caminho@y0:y1:seg,caminho@y:y:seg" → f-00000.jpg em 30 qps (rolagem suave quadro a quadro; y igual = pausa). Abre o caminho só quando muda.
  let k = 0, atual = '';
  for (const item of (process.env.ROLA || '').split(',').filter(Boolean)) {
    const [path, r = '0:0:1'] = item.split('@'); const [y0, y1, seg] = r.split(':').map(Number);
    if (path !== atual) { await go(path, SEED); await sleep(3500); atual = path; }
    const nq = Math.max(1, Math.round(seg * 30));
    for (let i = 0; i < nq; i++) { const t = nq === 1 ? 1 : i / (nq - 1); const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      await ev(`window.scrollTo(0,${Math.round(y0 + (y1 - y0) * e)})`); await sleep(y0 === y1 && i > 0 ? 0 : 45);
      const s = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 88 }); fs.writeFileSync(`${out}/f-${String(k++).padStart(5, '0')}.jpg`, Buffer.from(s.data, 'base64')); }
  }
  console.log('quadros', k);
}
if (cen === 'carga') {
  await cmd('Network.enable'); await cmd('Network.setCacheDisabled', { cacheDisabled: true });
  await cmd('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
  await cmd('Page.addScriptToEvaluateOnNewDocument', { source: `window.__m={cls:0};new PerformanceObserver(l=>{for(const e of l.getEntries())window.__m.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__m.cls+=e.value}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())window.__m.tbt=(window.__m.tbt||0)+Math.max(0,e.duration-50)}).observe({type:'longtask',buffered:true});` });
  await cmd('Page.navigate', { url: B + '/p/' + (process.env.SLUG || 'faceskin') }); await sleep(9000);
  const m = await ev(`(()=>{const p=performance.getEntriesByName('first-contentful-paint')[0];const n=performance.getEntriesByType('navigation')[0];const r=performance.getEntriesByType('resource');return {fcp:Math.round(p?p.startTime:-1),lcp:Math.round(window.__m.lcp||-1),cls:+window.__m.cls.toFixed(3),tbt:Math.round(window.__m.tbt||0),carregou:Math.round(n.loadEventEnd),kb:Math.round(r.reduce((s,x)=>s+(x.transferSize||0),0)/1024+(n.transferSize||0)/1024)}})()`);
  console.log('carga (4G simulado, CPU ' + CPU + 'x):', JSON.stringify(m));
}
ws.close(); chrome.kill(); process.exit(0);
