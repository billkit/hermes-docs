const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

marked.setOptions({
  breaks: true,
  gfm: true,
});

const pages = [
  { file: 'README.md', output: 'index.html', title: 'Hermes 使用方法' },
  { file: 'install.md', output: 'install.html', title: '安装配置' },
  { file: 'basics.md', output: 'basics.html', title: '基础用法' },
  { file: 'tools.md', output: 'tools.html', title: '工具集' },
  { file: 'model-config.md', output: 'model-config.html', title: '模型配置' },
  { file: 'advanced.md', output: 'advanced.html', title: '高级功能' },
  { file: 'kanban.md', output: 'kanban.html', title: 'Kanban 多智能体任务编排' },
  { file: 'config.md', output: 'config.html', title: '常用配置项' },
  { file: 'troubleshooting.md', output: 'troubleshooting.html', title: '常见问题' },
];

const navItems = [
  { name: '安装配置', href: 'install.html' },
  { name: '基础用法', href: 'basics.html' },
  { name: '工具集', href: 'tools.html' },
  { name: '模型配置', href: 'model-config.html' },
  { name: '高级功能', href: 'advanced.html' },
  { name: 'Kanban', href: 'kanban.html' },
  { name: '常用配置', href: 'config.html' },
  { name: '常见问题', href: 'troubleshooting.html' },
];

const css = `
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0f172a;--panel:#1e293b;--text:#e2e8f0;--muted:#94a3b8;--brand:#7c3aed;--brand2:#06b6d4;--line:#334155;--card:#1e293b;--code:#0f172a}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans SC",sans-serif;background:var(--bg);color:var(--text);line-height:1.7;display:flex;min-height:100vh}
a{color:#67e8f9;text-decoration:none}
a:hover{text-decoration:underline}
.sidebar{width:260px;position:sticky;top:0;height:100vh;padding:24px 16px;border-right:1px solid var(--line);background:rgba(15,23,42,.9);overflow-y:auto;flex-shrink:0}
.brand{margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.brand h1{font-size:16px;color:#f1f5f9}
.brand a{color:var(--brand);font-size:12px}
.nav a{display:block;color:var(--muted);padding:7px 10px;border-radius:8px;font-size:13px;margin-bottom:2px}
.nav a:hover{background:#334155;color:#f1f5f9;text-decoration:none}
.main{flex:1;padding:32px 48px 60px;max-width:900px;overflow-x:hidden}
.main h1{font-size:28px;margin-bottom:16px;color:#f1f5f9}
.main h2{font-size:22px;margin:28px 0 12px;color:#e2e8f0;border-bottom:1px solid var(--line);padding-bottom:6px}
.main h3{font-size:18px;margin:22px 0 10px;color:#cbd5e1}
.main p{margin:10px 0}
.main ul,.main ol{margin:10px 0 10px 24px}
.main li{margin:4px 0}
.main blockquote{border-left:3px solid var(--brand);padding:8px 16px;margin:12px 0;background:rgba(124,58,237,.08);border-radius:0 8px 8px 0}
.main table{width:100%;border-collapse:collapse;margin:14px 0}
.main th,.main td{border:1px solid var(--line);padding:8px 12px;text-align:left}
.main th{background:#1e293b;color:#e2e8f0}
.main code{background:#0f172a;padding:2px 6px;border-radius:4px;font-size:13px;font-family:"SF Mono",Monaco,Consolas,monospace}
.main pre{background:#0f172a;border:1px solid var(--line);border-radius:10px;padding:14px 18px;margin:14px 0;overflow-x:auto}
.main pre code{background:none;padding:0}
.main hr{border:none;border-top:1px solid var(--line);margin:24px 0}
.main .back{display:inline-block;margin-top:24px;color:var(--muted);font-size:13px}
.main .back:hover{color:#67e8f9}
@media(max-width:768px){
  body{flex-direction:column}
  .sidebar{width:100%;height:auto;position:static;border-right:none;border-bottom:1px solid var(--line)}
  .main{padding:20px 16px}
}
`;

const outDir = '_site';
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

for (const page of pages) {
  const input = path.join('.', page.file);
  const raw = fs.readFileSync(input, 'utf-8');
  const htmlBody = marked.parse(raw);

  const navLinks = navItems.map(n =>
    `<a href="${n.href}">${n.name}</a>`
  ).join('\n');

  const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${page.title} · Hermes 使用手册</title>
<style>${css}</style>
</head>
<body>
<aside class="sidebar">
  <div class="brand">
    <h1>Hermes 使用手册</h1>
    <a href="index.html">← 返回首页</a>
  </div>
  <nav class="nav">${navLinks}</nav>
</aside>
<main class="main">
${htmlBody}
</main>
</body>
</html>`;

  fs.writeFileSync(path.join(outDir, page.output), fullHtml);
  console.log(`  ✓ ${page.output}`);
}

console.log(`\nDone! Built ${pages.length} pages.`);
