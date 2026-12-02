// Composes the hero: the README's buyTool() code beside the recorded chat, sped up, light or dark.
import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path';
const THEME = process.argv[2] || 'light'; const REC = process.env.REC || 'rec'; const FPS = 15;
const OUT = `hero-${THEME}`; fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const { frames } = JSON.parse(fs.readFileSync(`${REC}/index.json`));
// [source start ms, source end ms, output seconds, code lit while the agent works]
const SEG = [[0, 911, 0.5, 0], [911, 4600, 1.9, 0], [4600, 9000, 1.0, 1], [9000, 27100, 1.2, 1], [27100, 30800, 2.2, 0], [30800, 33000, 1.0, 1], [33000, 60600, 1.0, 1], [60600, 64000, 3.2, 0]];
const plan = [];
for (const [a, b, sec, lit] of SEG) { const n = Math.round(sec * FPS); for (let i = 0; i < n; i++) { const t = a + (b - a) * i / n; const f = frames.reduce((x, y) => (y.t <= t && y.t > x.t ? y : x), frames[0]); plan.push({ f: path.resolve(f.f), lit }); } }
const dark = THEME === 'dark';
const C = dark ? { bg: '#0d1117', panel: '#161b22', border: '#30363d', text: '#e6edf3', mute: '#7d8590', kw: '#ff7b72', str: '#a5d6ff', fn: '#d2a8ff', lit: 'rgba(46,58,232,.28)', litBar: '#5b65ff' }
               : { bg: '#ffffff', panel: '#f6f8fa', border: '#d0d7de', text: '#1f2328', mute: '#6e7781', kw: '#cf222e', str: '#0a3069', fn: '#8250df', lit: 'rgba(46,58,232,.10)', litBar: '#2e3ae8' };
const code = `<span class=k>import</span> { AgentcardClient, buyTool } <span class=k>from</span> <span class=s>"@agent-cards/commerce-sdk"</span>;

<span class=k>const</span> agentcard = <span class=k>new</span> <span class=f>AgentcardClient</span>({ clientId, clientSecret });
<div id=blk><span class=k>const</span> buy = <span class=f>buyTool</span>({
  agentcard,
  externalUserId: shopper.id,
  sendLink: (link) =&gt; <span class=f>sendToShopper</span>(shopper.id, link),
});</div>
<span class=m>// Give \`buy\` to your model as a tool.</span>`;
const html = `<!doctype html><html><head><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:720px;background:${C.bg};font-family:-apple-system,BlinkMacSystemFont,"Inter",sans-serif;display:flex;align-items:center;justify-content:center;gap:36px;position:relative}
.col{display:flex;flex-direction:column;gap:12px}.code{width:690px;background:${C.panel};border:1px solid ${C.border};border-radius:14px;overflow:hidden}
.bar{display:flex;gap:7px;align-items:center;padding:12px 16px;border-bottom:1px solid ${C.border}}
.bar i{width:11px;height:11px;border-radius:50%;background:${C.border};display:block}
.bar span{margin-left:10px;font:13px ui-monospace,"SF Mono",Menlo,monospace;color:${C.mute}}
pre{padding:22px 0;font:14px/1.8 ui-monospace,"SF Mono",Menlo,monospace;color:${C.text};white-space:pre}
pre>*:not(#blk),pre{padding-left:0}
.ln{padding:0 22px}
#blk{margin:0 -22px;padding:0 19px;border-left:3px solid transparent;transition:none}
#blk.on{background:${C.lit};border-left-color:${C.litBar}}
.k{color:${C.kw}}.s{color:${C.str}}.f{color:${C.fn}}.m{color:${C.mute}}
.chat{width:404px;height:690px;border-radius:22px;overflow:hidden;border:1px solid ${C.border};box-shadow:0 18px 50px rgba(0,0,0,${dark ? .5 : .12});background:#fff}
.chat img{width:100%;display:block}
.tag{padding-left:4px;font:12px ui-monospace,"SF Mono",Menlo,monospace;color:${C.mute};letter-spacing:.02em}
</style></head><body>
<div class=col><div class=code><div class=bar><i></i><i></i><i></i><span>agent.ts</span></div><pre class=ln>${code}</pre></div><div class=tag>▸▸ sped up</div></div>
<div class=chat><img id=shot></div>
</body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 720 }, deviceScaleFactor: 1.6 });
fs.writeFileSync(`${OUT}.html`, html); await p.goto('file://' + path.resolve(`${OUT}.html`));
for (let i = 0; i < plan.length; i++) {
  await p.evaluate(({ src, lit }) => new Promise((r) => { const im = document.getElementById('shot'); document.getElementById('blk').classList.toggle('on', !!lit); if (im.dataset.src === src) return r(); im.onload = r; im.onerror = r; im.dataset.src = src; im.src = src; }), { src: 'file://' + plan[i].f, lit: plan[i].lit });
  await p.screenshot({ path: `${OUT}/o${String(i).padStart(4, '0')}.png` });
}
await b.close(); console.log(OUT, plan.length, 'frames');
