/* AI Prompt Atlas — 站內入口（共用外掛）
   用法：<script src=".../entry.js" data-atlas=".../ai-prompts.html" defer></script>
   同一外掛會自動偵測同目錄的 story-atlas.html，多顯示「創作指令包 100」。 */
(function () {
  try {
    var s = document.currentScript;
    if (!s) return;
    var url = s.getAttribute('data-atlas');
    if (!url) return;
    if (window.__PA_ENTRY_LOADED__) return;
    window.__PA_ENTRY_LOADED__ = 1;

    var storyUrl = url.replace(/ai-prompts\.html/, 'story-atlas.html');
    if (storyUrl === url) storyUrl = '';
    var resUrl = url.replace(/ai-prompts\.html/, 'ai-resources.html');
    if (resUrl === url) resUrl = '';

    var KEY = 'pa_entry_hidden_until';
    try {
      var until = parseInt(localStorage.getItem(KEY) || '0', 10);
      if (until && Date.now() < until) return;
    } catch (e) {}

    var host = document.createElement('div');
    host.setAttribute('data-pa-entry', '1');
    host.style.cssText = 'all:initial;position:fixed;right:16px;bottom:16px;z-index:2147483000;';
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

    var css = ''
      + '.box{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif;'
      + 'display:flex;flex-direction:column;align-items:flex-end;gap:8px;position:relative;}'
      + '.go{display:flex;align-items:center;gap:8px;text-decoration:none;cursor:pointer;color:#fff;'
      + 'padding:9px 14px 9px 12px;border-radius:999px;font-size:12.5px;font-weight:700;letter-spacing:.3px;white-space:nowrap;'
      + 'transition:transform .18s ease,box-shadow .18s ease;}'
      + '.go:hover{transform:translateY(-2px);}'
      + '.go svg{width:14px;height:14px;flex:none;}'
      + '.n{font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:500;opacity:.9;background:rgba(255,255,255,.2);padding:1px 5px;border-radius:4px;}'
      + '.a1{background:linear-gradient(135deg,#0d9478,#3552cc 70%,#6d3bd4);box-shadow:0 8px 24px -8px rgba(13,148,120,.65),0 2px 8px rgba(16,27,42,.18);}'
      + '.a1:hover{box-shadow:0 14px 30px -10px rgba(13,148,120,.75);}'
      + '.a2{background:linear-gradient(135deg,#7c3aed,#c026d3);box-shadow:0 8px 24px -8px rgba(124,58,237,.6),0 2px 8px rgba(25,19,37,.16);}'
      + '.a2:hover{box-shadow:0 14px 30px -10px rgba(124,58,237,.72);}'
      + '.a3{background:linear-gradient(135deg,#0e7490,#0d9478);box-shadow:0 8px 24px -8px rgba(14,116,144,.6),0 2px 8px rgba(16,27,42,.16);}'
      + '.a3:hover{box-shadow:0 14px 30px -10px rgba(14,116,144,.7);}'
      + '.x{position:absolute;top:-7px;right:-6px;width:17px;height:17px;border-radius:50%;border:none;cursor:pointer;'
      + 'background:#22303f;color:#cdd8e4;font-size:10px;line-height:1;display:flex;align-items:center;justify-content:center;'
      + 'box-shadow:0 2px 6px rgba(0,0,0,.25);padding:0;z-index:2;}'
      + '.x:hover{background:#3a4b5f;color:#fff;}'
      + '@media(max-width:520px){.go{font-size:11.5px;padding:8px 11px 8px 10px;}.hide-sm{display:none;}}';

    var iconList = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M4 6h16M4 12h10M4 18h7"/><path d="M17 15l3 3-3 3"/></svg>';
    var iconPen = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M4 20l4-1 10-10-3-3L5 16z"/><path d="M14 6l4 4"/></svg>';

    var iconBox = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M3 8l9-5 9 5-9 5-9-5z"/><path d="M3 8v8l9 5 9-5V8"/></svg>';

    var html = '<style>' + css + '</style><div class="box">'
      + '<button class="x" type="button" aria-label="隱藏入口" title="隱藏 7 天">&#10005;</button>'
      + '<a class="go a1" target="_blank" rel="noopener" href="' + url + '" title="AI 主題指令庫 1000（100 主題 × 10 任務型態）">'
      + iconList + '<span class="hide-sm">AI 指令庫</span><span class="n">1000</span></a>';

    if (storyUrl) {
      html += '<a class="go a2" target="_blank" rel="noopener" href="' + storyUrl + '" title="小說・電影創作指令包 100 組">'
        + iconPen + '<span class="hide-sm">創作指令包</span><span class="n">100</span></a>';
    }
    if (resUrl) {
      html += '<a class="go a3" target="_blank" rel="noopener" href="' + resUrl + '" title="AI 資源庫 320（模型、資料集、工具、評測）">'
        + iconBox + '<span class="hide-sm">AI 資源庫</span><span class="n">320</span></a>';
    }
    html += '</div>';

    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    root.appendChild(wrap);

    document.body.appendChild(host);

    var closeBtn = root.querySelector('.x');
    if (closeBtn) {
      closeBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        host.style.display = 'none';
        try { localStorage.setItem(KEY, String(Date.now() + 7 * 24 * 3600 * 1000)); } catch (e) {}
      });
    }
  } catch (e) {}
})();
