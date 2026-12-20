/* ── PROMPT ATLAS 共用站頭／站尾（Header / Megamenu / Footer） ──
   用法：
   <script>window.PA_CHROME={page:'story',href:{main:'../../ai-prompt-atlas.html',prompts:'./ai-prompts.html',story:'./story-atlas.html',res:'./ai-resources.html'}};</script>
   <script src="./chrome.js" defer></script>
*/
(function () {
  try {
    var cfg = window.PA_CHROME || {};
    var H = cfg.href || {};
    var page = cfg.page || '';
    var P = H.prompts || './ai-prompts.html';

    var css = ''
      + '.pah-nav{border-top:1px solid var(--line);background:rgba(255,255,255,.96)}'
      + '.pah-in{max-width:1460px;margin:0 auto;padding:6px 18px;display:flex;align-items:center;gap:4px;flex-wrap:wrap}'
      + '.pah-lb{font-family:var(--mono,monospace);font-size:9.5px;color:var(--txt3,#7d8ea3);letter-spacing:1.2px;margin-right:4px}'
      + '.pah-in a,.pah-btn{font-size:12.5px;padding:4px 10px;border-radius:7px;color:var(--txt2,#455869);text-decoration:none;background:transparent;border:1px solid transparent;cursor:pointer;font-family:inherit}'
      + '.pah-in a:hover,.pah-btn:hover{background:rgba(31,43,61,.06);color:var(--acc,#1f2b3d)}'
      + '.pah-in a.on{background:rgba(31,43,61,.9);border-color:rgba(31,43,61,.9);color:var(--acc,#1f2b3d);font-weight:700}'
      + '.pah-btn{margin-left:auto}'
      + '.pah-btn.on{background:rgba(31,43,61,.9);border-color:rgba(31,43,61,.9);color:var(--acc,#1f2b3d)}'
      + '.pah-mega{display:none;border-top:1px solid var(--line,#e2e8f1);background:#fff}'
      + '.pah-mega.on{display:block}'
      + '.pah-mg{max-width:1460px;margin:0 auto;padding:16px 20px 20px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}'
      + '.pah-mcol h4{font-family:var(--mono,monospace);font-size:10px;color:var(--acc,#1f2b3d);letter-spacing:1.2px;margin-bottom:8px;padding-bottom:5px;border-bottom:1px dashed var(--line2,#ccd7e5)}'
      + '.pah-mcol a{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--txt2,#455869);text-decoration:none;padding:4px 6px;border-radius:6px}'
      + '.pah-mcol a:hover{background:rgba(31,43,61,.05);color:var(--acc,#1f2b3d)}'
      + '.pah-mcol a em{font-style:normal;font-family:var(--mono,monospace);font-size:9.5px;color:var(--txt3,#7d8ea3);min-width:42px}'
      + '.pah-mcol a b{font-weight:600;color:var(--txt,#101b2a)}'
      + '.pah-mcol a span{margin-left:auto;font-family:var(--mono,monospace);font-size:9.5px;color:var(--txt3,#7d8ea3)}'
      + 'footer.pah-ft{border-top:1px solid var(--line,#e2e8f1);background:#fff;padding:26px 20px 18px;margin-top:14px;text-align:left;font-family:var(--sans,inherit)}'
      + '.pah-fg{max-width:1460px;margin:0 auto;display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:22px}'
      + '.pah-fc h5{font-family:var(--mono,monospace);font-size:10px;color:var(--txt3,#7d8ea3);letter-spacing:1.2px;margin-bottom:8px}'
      + '.pah-fc a{display:block;font-size:11.5px;color:var(--txt2,#455869);text-decoration:none;padding:2px 0}'
      + '.pah-fc a:hover{color:var(--acc,#1f2b3d)}'
      + '.pah-fc p{font-size:11.5px;color:var(--txt3,#7d8ea3);margin-top:8px;max-width:300px;line-height:1.75;text-align:left}'
      + '.pah-bot{max-width:1460px;margin:16px auto 0;padding-top:12px;border-top:1px solid var(--line,#e2e8f1);display:flex;gap:14px;flex-wrap:wrap;font-family:var(--mono,monospace);font-size:10px;color:var(--txt3,#7d8ea3)}'
      + '@media(max-width:760px){.pah-mg{grid-template-columns:1fr 1fr}.pah-fg{grid-template-columns:1fr 1fr}}';

    var st = document.createElement('style');
    st.setAttribute('data-pa-chrome', '1');
    st.textContent = css;
    document.head.appendChild(st);

    /* 移除舊的橫向導覽 */
    var old = document.querySelector('.xnav');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var pages = [
      { k: 'home', n: '首頁', c: '2,720', h: H.home || './index.html' },
      { k: 'main', n: '指令大全', c: '300', h: H.main || './ai-prompt-atlas.html' },
      { k: 'prompts', n: '主題庫', c: '1,000', h: P },
      { k: 'story', n: '創作包', c: '100', h: H.story || './story-atlas.html' },
      { k: 'product', n: '商機包', c: '110', h: H.prod || './product-atlas.html' },
      { k: 'mgmt', n: '五管包', c: '250', h: H.mgmt || './mgmt-atlas.html' },
      { k: 'ind', n: '產業包', c: '240', h: H.ind || './ind-atlas.html' },
      { k: 'soc', n: '社群包', c: '322', h: H.soc || './all-atlas.html' },
      { k: 'res', n: '資源庫', c: '320', h: H.res || './ai-resources.html' },
      { k: 'all', n: '全部清單', c: '4,642', h: H.all || './all-atlas.html' }
    ];

    var ddc = [['all', 'ALL', '全部主題'], ['0', '000', '總類・資訊科學'], ['1', '100', '哲學與心理'],
      ['3', '300', '社會科學'], ['4', '400', '語言'], ['5', '500', '自然科學'],
      ['6', '600', '技術應用'], ['7', '700', '藝術休閒'], ['8', '800', '文學'], ['9', '900', '史地旅遊']];
    var groups = ['行銷與成長', '產品與 AI', '工程與效率', '組織與人才', '經營與財務',
      '產業與營運', '法規與健康', '教育與研究', '生活與消費', '設計與公共'];
    var modes = ['入門指南', '深度解析', '比較選型', '問題診斷', '執行清單',
      '腳本撰寫', '風險評估', '優化建議', '自動化設計', '趨勢預測'];

    var nav = '<div class="pah-nav"><div class="pah-in"><span class="pah-lb">PROMPT ATLAS</span>'
      + pages.map(function (p) {
        return '<a href="' + p.h + '"' + (p.k === page ? ' class="on"' : '') + '>' + p.n + '</a>';
      }).join('')
      + '<button class="pah-btn" id="pahBtn" type="button" aria-expanded="false">全站分類 ▾</button></div></div>';

    var mega = '<div class="pah-mega" id="pahMega"><div class="pah-mg">'
      + '<div class="pah-mcol"><h4>七大資料庫</h4>'
      + pages.map(function (p) { return '<a href="' + p.h + '"><b>' + p.n + '</b><span>' + p.c + '</span></a>'; }).join('')
      + '</div>'
      + '<div class="pah-mcol"><h4>DDC 十大類</h4>'
      + ddc.map(function (d) {
        return '<a href="' + P + '#ddc=' + d[0] + '"><em>' + d[1] + '</em>' + d[2] + '</a>';
      }).join('')
      + '</div>'
      + '<div class="pah-mcol"><h4>10 大領域</h4>'
      + '<a href="' + P + '#group=all"><em>ALL</em>全部領域</a>'
      + groups.map(function (g, i) {
        return '<a href="' + P + '#group=' + encodeURIComponent(g) + '"><em>' + ('0' + (i + 1)).slice(-2) + '</em>' + g + '</a>';
      }).join('')
      + '</div>'
      + '<div class="pah-mcol"><h4>10 種任務型態</h4>'
      + '<a href="' + P + '#mode=all"><em>ALL</em>全部型態</a>'
      + modes.map(function (m, i) {
        return '<a href="' + P + '#mode=' + encodeURIComponent(m) + '"><em>' + ('0' + (i + 1)).slice(-2) + '</em>' + m + '</a>';
      }).join('')
      + '</div></div></div>';

    var hd = document.querySelector('header');
    if (hd) {
      var bar = hd.querySelector('.bar') || hd;
      var tmp = document.createElement('div');
      tmp.innerHTML = nav + mega;
      var node = tmp.firstChild;
      while (node) {
        var next = node.nextSibling;
        if (bar.nextSibling) hd.insertBefore(node, bar.nextSibling);
        else hd.appendChild(node);
        node = next;
      }
    }

    var btn = document.getElementById('pahBtn');
    var meg = document.getElementById('pahMega');
    if (btn && meg) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var on = meg.classList.toggle('on');
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
        btn.textContent = on ? '全站分類 ▴' : '全站分類 ▾';
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('#pahMega') && !e.target.closest('#pahBtn')) {
          meg.classList.remove('on'); btn.classList.remove('on'); btn.textContent = '全站分類 ▾';
        }
      });
    }

    /* 站尾 */
    var ft = document.querySelector('footer');
    if (ft && !ft.classList.contains('pah-ft')) {
      ft.className = 'pah-ft';
      ft.innerHTML = '<div class="pah-fg">'
        + '<div class="pah-fc"><h5>PROMPT ATLAS</h5><a href="' + (H.main || '../../ai-prompt-atlas.html') + '"><b>AI 指令大全</b></a>'
        + '<p>把提示詞當成基礎設施：統一編目、統一變數、統一輸出格式。全站依 DDC 杜威十進分類編碼，可索引、可交接、可追溯。</p></div>'
        + '<div class="pah-fc"><h5>全部資料庫</h5>'
        + pages.map(function (p) { return '<a href="' + p.h + '">' + p.n + ' · ' + p.c + '</a>'; }).join('')
        + '</div>'
        + '<div class="pah-fc"><h5>DDC 分類</h5>'
        + ['0', '3', '6', '7', '8', '9'].map(function (k) {
          var d = ddc.filter(function (x) { return x[0] === k; })[0];
          return '<a href="' + P + '#ddc=' + k + '">' + d[1] + ' ' + d[2] + '</a>';
        }).join('')
        + '</div>'
        + '<div class="pah-fc"><h5>快速入口</h5>'
        + '<a href="' + P + '#mode=' + encodeURIComponent('問題診斷') + '">問題診斷指令</a>'
        + '<a href="' + P + '#mode=' + encodeURIComponent('比較選型') + '">比較選型指令</a>'
        + '<a href="' + P + '#mode=' + encodeURIComponent('自動化設計') + '">自動化設計指令</a>'
        + '<a href="' + P + '">主題庫 1000</a>'
        + '</div></div>'
        + '<div class="pah-bot"><span>© 2026 PROMPT ATLAS</span><span>100 TOPICS × 10 MODES = 1000</span>'
        + '<span>DDC DEWEY DECIMAL CLASSIFICATION</span><span>本機離線可用 · 無外部依賴</span></div>';
    }
  } catch (e) {}
})();
