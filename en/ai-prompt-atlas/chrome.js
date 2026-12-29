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
      { k: 'home', n: 'Home', c: '2,720', h: H.home || './index.html' },
      { k: 'main', n: 'Command collection', c: '300', h: H.main || './ai-prompt-atlas.html' },
      { k: 'prompts', n: 'Theme library', c: '1,000', h: P },
      { k: 'story', n: 'CreationPackage', c: '100', h: H.story || './story-atlas.html' },
      { k: 'product', n: 'BusinessOpportunityPackage', c: '110', h: H.prod || './product-atlas.html' },
      { k: 'mgmt', n: 'Five-tube bag', c: '250', h: H.mgmt || './mgmt-atlas.html' },
      { k: 'ind', n: 'Industrial package', c: '240', h: H.ind || './ind-atlas.html' },
      { k: 'soc', n: 'Community package', c: '322', h: H.soc || './all-atlas.html' },
      { k: 'res', n: 'ResourceLibrary', c: '320', h: H.res || './ai-resources.html' },
      { k: 'all', n: 'all list', c: '4,642', h: H.all || './all-atlas.html' }
    ];

    var ddc = [['all', 'ALL', 'All topics'], ['0', '000', 'General category·InformationScience'], ['1', '100', 'Philosophy andPsychology'],
      ['3', '300', 'SocialSciences'], ['4', '400', 'Language'], ['5', '500', 'NaturalSciences'],
      ['6', '600', 'TechnicalApplication'], ['7', '700', 'ArtLeisure'], ['8', '800', 'Literature'], ['9', '900', 'HistoricalTourism']];
    var groups = ['Marketing andGrowth', 'Product andAI', 'Engineering andEfficiency', 'Organization andTalent', 'Operation andFinance',
      'Industry andOperations', 'Regulations andHealth', 'Education andResearch', 'Life andConsumption', 'Design andPublic'];
    var modes = ["", "", "", "", "",
      'Script writing', 'Risk assessment', 'Optimization suggestions', 'Automated design', 'Trend prediction'];

    var nav = '<div class=\"pah-nav\"><div class=\"pah-in\"><span class=\"pah-lb\">PROMPTATLAS</span>'
      + pages.map(function (p) {
        return '<a href=\"' + p.h + '\"' + (p.k === page ? ' class=\"on\"' : '') + '>' + p.n + '</a>';
      }).join('')
      + '<button class=\"pah-btn\" id=\"pahBtn\" type=\"button\" aria-expanded=\"false\">Full site classification ▾</button></div></div>';

    var mega = '<div class=\"pah-mega\" id=\"pahMega\"><div class=\"pah-mg\">'
      + '<div class=\"pah-mcol\"><h4>Seven databases</h4>'
      + pages.map(function (p) { return '<a href=\"' + p.h + '\"><b>' + p.n + '</b><span>' + p.c + '</span></a>'; }).join('')
      + '</div>'
      + '<div class=\"pah-mcol\"><h4>DDCTopTenCategories</h4>'
      + ddc.map(function (d) {
        return '<a href=\"' + P + '#ddc=' + d[0] + '\"><em>' + d[1] + '</em>' + d[2] + '</a>';
      }).join('')
      + '</div>'
      + '<div class=\"pah-mcol\"><h4>10 major areas</h4>'
      + '<a href=\"' + P + '#group=all\"><em>ALL</em>All fields</a>'
      + groups.map(function (g, i) {
        return '<a href=\"' + P + '#group=' + encodeURIComponent(g) + '\"><em>' + ('0' + (i + 1)).slice(-2) + '</em>' + g + '</a>';
      }).join('')
      + '</div>'
      + '<div class=\"pah-mcol\"><h4>10 task types</h4>'
      + '<a href=\"' + P + '#mode=all\"><em>ALL</em>All types</a>'
      + modes.map(function (m, i) {
        return '<a href=\"' + P + '#mode=' + encodeURIComponent(m) + '\"><em>' + ('0' + (i + 1)).slice(-2) + '</em>' + m + '</a>';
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
        btn.textContent = on ? 'Whole-site classification ▴' : 'Whole-site classification ▾';
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('#pahMega') && !e.target.closest('#pahBtn')) {
          meg.classList.remove('on'); btn.classList.remove('on'); btn.textContent = 'Site-wide classification ▾';
        }
      });
    }

    /* 站尾 */
    var ft = document.querySelector('footer');
    if (ft && !ft.classList.contains('pah-ft')) {
      ft.className = 'pah-ft';
      ft.innerHTML = '<div class=\"pah-fg\">'
        + '<div class=\"pah-fc\"><h5>PROMPTATLAS</h5><a href=\"' + (H.main || '../../ai-prompt-atlas.html') + '\"><b>AICommandCollection</b></a>'
        + '<p>Treat prompt words as infrastructure: unified cataloging, unified variables, and unified output format. The entire site is coded according to theDDCDeweyDecimalClassification and is indexable, transferable and traceable. </p></div>'
        + '<div class=\"pah-fc\"><h5>All databases</h5>'
        + pages.map(function (p) { return '<a href=\"' + p.h + '\">' + p.n + ' · ' + p.c + '</a>'; }).join('')
        + '</div>'
        + '<div class=\"pah-fc\"><h5>DDCClassification</h5>'
        + ['0', '3', '6', '7', '8', '9'].map(function (k) {
          var d = ddc.filter(function (x) { return x[0] === k; })[0];
          return '<a href=\"' + P + '#ddc=' + k + '\">' + d[1] + ' ' + d[2] + '</a>';
        }).join('')
        + '</div>'
        + '<div class=\"pah-fc\"><h5>Quick entry</h5>'
        + '<a href=\"' + P + '#mode=' + encodeURIComponent('ProblemDiagnosis') + '\">ProblemDiagnosisCommand</a>'
        + '<a href=\"' + P + '#mode=' + encodeURIComponent('Compare selection') + '\">Compare selection command</a>'
        + '<a href=\"' + P + '#mode=' + encodeURIComponent('automated design') + '\">Automated design command</a>'
        + '<a href=\"' + P + '\">Theme library 1000</a>'
        + '</div></div>'
        + '<div class=\"pah-bot\"><span>© 2026 PROMPTATLAS</span><span>100 TOPICS × 10 MODES = 1000</span>'
        + '<span>DDCDEWEYDECIMALCLASSIFICATION</span><span>This machine is available offline · No external dependencies</span></div>';
    }
  } catch (e) {}
})();
