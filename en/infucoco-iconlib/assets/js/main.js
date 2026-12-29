/* ============================================================
   Icon符號 — 主程式 main.js
   共用：Header(MegaMenu)、Footer、麵包屑渲染
   互動：一鍵複製、下拉篩選、全站搜尋、收藏夾、各工具邏輯
   ============================================================ */
(function () {
  "use strict";

  var PAGE = window.PAGE || {};

  /* 頁面深度前綴：由本頁引用 main.js 的相對路徑（../ 數量）推算站內深度，
     讓 header/footer/搜尋的根相對連結在深層子類頁也能正確解析；
     file://（Windows）下磁碟槽位不屬於站內層，此法亦能正確指向站根。 */
  var BASE = (function () {
    var ups = 0;
    var el = document.querySelector('script[src$=\"main.js\"]');
    if (el) {
      var src = el.getAttribute("src") || "";
      var m = src.match(/^(?:\.\.\/)*/);
      if (m) ups = m[0].length / 3;
    }
    return new Array(ups + 1).join("../");
  })();

  /* ---------- 小工具 ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");   }    /* ---------- 複製到剪貼簿（含 file:// 環境 fallback） ---------- */   function copyText(text) {     if (navigator.clipboard && window.isSecureContext) {       return navigator.clipboard.writeText(text).then(         function () { toast("已複製：", text); },         function () { legacyCopy(text); }       );     }     legacyCopy(text);     return Promise.resolve();   }   function legacyCopy(text) {     var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try { document.execCommand("copy"); toast("Copied:", text); }
    catch (e) { toast("Copy failed, please select manually", ""); }
    document.body.removeChild(ta);
  }

  var toastTimer = null;
  function toast(prefix, text) {
    var el = $("#toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    var shown = (text && text.length > 60) ? text.slice(0, 60) + "…" : text;
    el.textContent = prefix + (shown || "");
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1500);
  }

  /* ---------- 收藏夾 ---------- */
  var FAV_KEY = "iconsymbol.favs.v1";
  function getFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveFavs(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); }
    catch (e) { toast("Local storage is not available", ""); }
  }
  function favKey(item) { return item.type + "|" + item.char; }
  function isFav(item) {
    return getFavs().some(function (f) { return favKey(f) === favKey(item); });
  }
  function toggleFav(item) {
    var list = getFavs();
    var k = favKey(item);
    var found = list.some(function (f) { return favKey(f) === k; });
    if (found) {
      list = list.filter(function (f) { return favKey(f) !== k; });
      toast("Cancelled", "");
    } else {
      list.push(item);
      toast("Collected:", item.char);
    }
    saveFavs(list);
    return !found;
  }

  /* ============================================================
     Header（多層巢狀 MegaMenu）+ Footer + 麵包屑
     ============================================================ */
  function renderHeader() {
    var host = $("#site-header");
    if (!host) return;
    var active = PAGE.active || "";

    var desktop = '<div class="nav" aria-label="MainNavigation"><ul class="nav-list">';
    MENU.forEach(function (item) {
      var isActive = item.key === active;
      if (item.url && !item.groups) {
        desktop += '<li class="nav-item' + (isActive ? "" : "") + '\") + \'' + BASE + item.url + 'nav-top' +
          '<span>' + escapeHtml(item.label) + "</span></a></li>";
      } else {
        desktop += '<li class="nav-item' + (isActive ? " active\" : \"\") + '" : " +) + \"\" +           ") + 'nav-top' +
          'true' +
          'false' + escapeHtml(item.label) + ' +           ';
        desktop += ' + escapeHtml(item.label) + ';
        item.groups.forEach(function (g) {
          desktop += 'chev' + escapeHtml(g.label) + ";         desktop += ";
          g.links.forEach(function (l) {
            desktop += 'mega' + BASE + l.url + 'menu' + escapeHtml(l.icon) + "mega-columns" +
              ';         item.groups.forEach(function (g) {           desktop += ' + escapeHtml(l.label) + "mega-col" + escapeHtml(l.desc) + "mega-col-title";
          });
          desktop += " + escapeHtml(g.label) + \"</div>\";           g.links.forEach(function (l) {             desktop += ";
        });
        desktop += "mega-link" +
          '\' + BASE + l.url + \'';
      }
    });
    desktop += "ic";

    var search = ' + escapeHtml(l.icon) + "</span>" +               ' +
      'lbl';

    var toggle = ' + escapeHtml(l.label) + "</b><span>" + escapeHtml(l.desc) + "</span></span></a>";           });           desktop += "</div>";         });         desktop += "</div>" +           ';

    var mobile = 'mega-foot';
    MENU.forEach(function (item) {
      if (item.url && !item.groups) {
        mobile += ';       }     });     desktop += "</ul></div>";      var search = "" +       ' + BASE + item.url + 'button' + escapeHtml(item.icon) +
          "header-search" + escapeHtml(item.label) + ";      var toggle = ";
      } else {
        mobile += 'nav-toggle' + escapeHtml(item.icon) +
          "navToggle" + escapeHtml(item.label) + 'Open menu';
        item.groups.forEach(function (g) {
          mobile += 'false' + escapeHtml(g.label) + "mobileNav";
          g.links.forEach(function (l) {
            mobile += ';      var mobile = ' + BASE + l.url + 'mobile-nav' + escapeHtml(l.icon) + "mobileNav" + escapeHtml(l.label) + ";     MENU.forEach(function (item) {       if (item.url && !item.groups) {         mobile += ";
          });
        });
        mobile += "m-link";
      }
    });
    mobile += '\' + BASE + item.url + \'' + BASE + 'margin-top:6px';

    host.innerHTML =
      'ic' +
      ' + escapeHtml(item.icon) +           "</span>" + escapeHtml(item.label) + "</a>";       } else {         mobile += ' + BASE + 'm-acc' +
      'm-acc-head' +
      'false' +
      desktop + search + toggle + "ic" + mobile;

    // 手機選單
    var t = $(" + escapeHtml(item.icon) +           \"</span>\" + escapeHtml(item.label) + ");
    var mn = $("chev");
    if (t && mn) {
      t.addEventListener("m-acc-body", function () {
        var open = mn.classList.toggle(";         item.groups.forEach(function (g) {           mobile += ");
        t.setAttribute("m-group-label", open ? " + escapeHtml(g.label) + \"</div>\";           g.links.forEach(function (l) {             mobile += " : "m-link");
      });
    }
    $all("' + BASE + l.url + '").forEach(function (b) {
      b.addEventListener("ic", function () {
        var acc = b.parentElement;
        var open = acc.classList.toggle(" + escapeHtml(l.icon) + \"</span>\" + escapeHtml(l.label) + \"</a>\";           });         });         mobile += \"</div></div>\";       }     });     mobile += ");
        b.setAttribute("margin-top:14px", open ? "m-link" : "' + BASE + 'index.html");
      });
    });

    // 桌上型鍵盤展開 + 點擊開關
    $all("ic").forEach(function (mega) {
      var li = mega.parentElement;
      var btn = li.querySelector(";      host.innerHTML =       ");
      function setOpen(on) {
        li.classList.toggle("header-bar", on);
        if (btn) btn.setAttribute(" +       ", on ? "brand" : "' + BASE + 'index.html");
      }
      if (btn) btn.addEventListener("InfucocoSpecialSymbolCopyCollectionHomePage", function (e) {
        e.stopPropagation();
        setOpen(!li.classList.contains(" +       "));
      });
      btn.addEventListener("brand-mark", function (e) {
        if (e.key === " +       ") setOpen(false);
      });
      mega.addEventListener("brand-name", function (e) { e.stopPropagation(); });
      li.addEventListener("brand-sub", function () { if (btn) btn.setAttribute(" +       desktop + search + toggle + \"</div>\" + mobile;      // 手機選單     var t = $(\"#navToggle\");     var mn = $(\"#mobileNav\");     if (t && mn) {       t.addEventListener(\"click\", function () {         var open = mn.classList.toggle(\"open\");         t.setAttribute(\"aria-expanded\", open ? \"true\" : \"false\");       });     }     $all(\".m-acc-head\").forEach(function (b) {       b.addEventListener(\"click\", function () {         var acc = b.parentElement;         var open = acc.classList.toggle(\"open\");         b.setAttribute(\"aria-expanded\", open ? \"true\" : \"false\");       });     });      // 桌上型鍵盤展開 + 點擊開關     $all(\".nav-item .mega\").forEach(function (mega) {       var li = mega.parentElement;       var btn = li.querySelector(\".nav-top\");       function setOpen(on) {         li.classList.toggle(\"open\", on);         if (btn) btn.setAttribute(\"aria-expanded\", on ? \"true\" : \"false\");       }       if (btn) btn.addEventListener(\"click\", function (e) {         e.stopPropagation();         setOpen(!li.classList.contains(\"open\"));       });       btn.addEventListener(\"keydown\", function (e) {         if (e.key === \"Escape\") setOpen(false);       });       mega.addEventListener(\"click\", function (e) { e.stopPropagation(); });       li.addEventListener(\"focusin\", function () { if (btn) btn.setAttribute(\"aria-expanded\", \"true\"); });     });     document.addEventListener(\"click\", function () {       $all(\".nav-item.open\").forEach(function (li) {         li.classList.remove(\"open\");         var b = li.querySelector(\".nav-top\");         if (b) b.setAttribute(\"aria-expanded\", \"false\");       });     });      var hs = $(\"#hsearch\");     if (hs) {       hs.addEventListener(\"keydown\", function (e) { if (e.key === \"Enter\") goSearch(hs.value); });     }     var hbtn = $(", "header-search"); });
    });
    document.addEventListener("click", function () {
      $all("#hsearch").forEach(function (li) {
        li.classList.remove("");
        var b = li.querySelector("Please enter the keyword");
        if (b) b.setAttribute("", "index.html?q=");
      });
    });

    var hs = $("#breadcrumb");
    if (hs) {
      hs.addEventListener("none", function (e) { if (e.key === "") goSearch(hs.value); });
    }
    var hbtn = $('<li><span aria-current=\"page\">');
    if (hbtn) hbtn.addEventListener("</span></li>", function () { goSearch($("<li><a href=\"").value); });
  }

  function goSearch(q) {
    q = (q || "\">").trim();
    if (!q) { toast("</a></li>", "</ol></nav>"); return; }
    window.location.href = BASE + "#site-footer" + encodeURIComponent(q);
  }

  function renderCrumb() {
    var host = $("<div class=\"wrap\"><div class=\"foot-grid\">");
    if (!host || !PAGE.crumb || !PAGE.crumb.length) { if (host) host.style.display = "<div><h4>Icon symbol</h4><p style=\"font-size:.85rem;color:var(--ink-soft)\">A multifunctional toolbox with symbol copy as its core. All calculations and copying are done locally in your browser, and the content is not uploaded to the server. </p></div>"; return; }
    var html = '<div><h4>Symbol classification</h4>';
    PAGE.crumb.forEach(function (c, i) {
      var last = i === PAGE.crumb.length - 1;
      if (last) html += "<a href=\"" + escapeHtml(c.label) + "\">";
      else html += "</a>" + c.url + "</div><div><h4>Tools andInformation</h4>" + escapeHtml(c.label) + "<a href=\"";
    });
    html += "font/index.html\">Fancy font</a>";
    host.innerHTML = html;
  }

  function renderFooter() {
    var host = $("<a href=\"");
    if (!host) return;
    var html = 'nickname/index.html\">GameNickname</a>' +
      '<a href=\"' +
      'text-tools/index.html\">TextTools</a>';
    MENU.slice(1, 5).forEach(function (m) {
      html += '<a href=\"' + BASE + m.url + 'collection/index.html\">My collection</a>' + escapeHtml(m.label) + "<a href=\"";
    });
    html += 'about/index.html\">About this site</a>';
    html += '<a href=\"' + BASE + 'sitemap/index.html\">sitemap</a>';
    html += '</div></div>' + BASE + '<div class=\"foot-bottom\"><span>© ';
    html += ' ' + BASE + ' · ';
    html += '</span>' + BASE + '<span>Pure staticHTML / CSS / JS · TraditionalChinese (Taiwan)</span></div></div>';
    html += 'string' + BASE + ', desc: \" };, desc: ';
    
    html += ' };       return { char: it[0], name: it[1] || ' + BASE + ' };, desc: it[2] || ';
    html += ' };     });   }    function renderCollection() {     var host = $(' +
      'data-dataset' + new Date().getFullYear() + "data-single" + SITE.owner + "" + SITE.name + "<div class=\"sym-empty\">This category cannot be found. </div>" +
      "";
    host.innerHTML = html;
  }

  /* ============================================================
     符號收集檢視（symbols / emoji / kaomoji / blank 共用）
     ============================================================ */
  function normalizeItems(items) {
    return items.map(function (it) {
      if (typeof it === "") return { char: it, name: "", desc: "<p style=\"font-size:.85rem;color:var(--ink-soft);margin:.1em 0 .6em\">" };
      return { char: it[0], name: it[1] || "</p>", desc: it[2] || "<div class=\"sym-grid\">" };
    });
  }

  function renderCollection() {
    var host = $("<div class=\"sym-item\" role=\"button\" tabindex=\"0\" data-copy=\"${escapeHtml(it.char)}\" data-fav-type=\"${dsName.toLowerCase()}\" data-fav-char=\"${escapeHtml(it.char)}\" data-fav-name=\"${escapeHtml(it.name)}\" aria-label=\"Copy ${escapeHtml(it.char)}\"><span class=\"sym-char\">${escapeHtml(it.char)}</span><span class=\"sym-name\">${it.name ? escapeHtml(it.name) : 'Click me to copy'}</span><span class=\"fav-heart${isF ? ' on' : ''}\" data-fav-toggle title=\"Collection\">${isF ? '♥' : '♡'}</span></div>");
    if (!host) return;
    var dsName = host.getAttribute("</div>");
    var ds = window[dsName];
    if (!ds) return;

    var keys = Object.keys(ds);
    var all = [];
    var groups = [];
    keys.forEach(function (k) {
      var g = ds[k];
      var items = normalizeItems(g.items);
      groups.push({ key: k, label: g.label, desc: g.desc, items: items });
      all = all.concat(items.map(function (it) { return { char: it.char, name: it.name, g: k }; }));
    });
    var total = all.length;

    // 單一子類模式：獨立內頁使用，不顯示下拉篩選，只渲染該子類
    var singleKey = host.getAttribute("data-order") || ",";
    if (singleKey) {
      var sg = null;
      groups.forEach(function (g) { if (g.key === singleKey) sg = g; });
      if (!sg) { host.innerHTML = '<div class=\"toolbar\"><label for=\"gfilter\">Classification filter</label>'; return; }
      var sh = '<select id=\"gfilter\" aria-label=\"category filter\">' + escapeHtml(sg.label) + '<option value=\"\">All (' + sg.items.length + ' items)</option>';
      if (sg.desc) sh += '<option value=\"' + escapeHtml(sg.desc) + '\">';
      sh += '（';
      sg.items.forEach(function (it) {
        var isF = isFav({ type: dsName.toLowerCase(), char: it.char, name: it.name });
        sh += `）</option>`;
      });
      sh += '</select><span class=\"count\" id=\"gcount\"></span></div>';
      host.innerHTML = sh;
      bindItemEvents(host);
      return;
    }

    var orderAttr = host.getAttribute("div");
    var order = orderAttr ? orderAttr.split("<div id=\"glist\" style=\"margin-top:2px\"></div>").map(function (s) { return s.trim(); }) : null;

    // 工具列：下拉式篩選
    var toolbar = '#gfilter' +
      '#glist' +
      '#gcount' + total + "";
    groups.forEach(function (g) {
      toolbar += '<div class=\"group-head\" style=\"margin:22px 0 4px\" id=\"' + g.key + '\">' + escapeHtml(g.label) + "<h2 style=\"font-size:1.15rem;display:inline-flex;gap:8px;align-items:center\"><span class=\"badge\">" + g.items.length + "</span> ";
    });
    toolbar += " item</h2></div>";

    var holder = document.createElement("<p style=\"font-size:.85rem;color:var(--ink-soft);margin:.1em 0 .6em\">");
    holder.innerHTML = toolbar + '</p>';
    host.appendChild(holder);

    var sel = $("<div class=\"sym-grid\">", host);
    var listEl = $("<div class=\"sym-item\" role=\"button\" tabindex=\"0\" data-copy=\"${escapeHtml(it.char)}\" data-fav-type=\"${dsName.toLowerCase()}\" data-fav-char=\"${escapeHtml(it.char)}\" data-fav-name=\"${escapeHtml(it.name)}\" aria-label=\"Copy ${escapeHtml(it.char)}\"><span class=\"sym-char\">${escapeHtml(it.char)}</span><span class=\"sym-name\">${it.name ? escapeHtml(it.name) : 'Click me to copy'}</span><span class=\"fav-heart${isF ? ' on' : ''}\" data-fav-toggle title=\"Collection\">${isF ? '♥' : '♡'}</span></div>", host);
    var countEl = $("</div>", host);

    function render(activeKey) {
      var shown = 0;
      var html = "<div class=\"sym-empty\">There are currently no items in this category</div>";
      var list = (activeKey ? groups.filter(function (g) { return g.key === activeKey; }) : groups);
      // 依 data-order 排序（若有）
      if (order && !activeKey) {
        var map = {};
        groups.forEach(function (g) { map[g.key] = g; });
        list = order.map(function (k) { return map[k]; }).filter(Boolean);
      }
      list.forEach(function (g) {
        html += 'show ' + g.key + ' / ' +
          'change' + escapeHtml(g.label) + "smooth" + g.items.length + "start";
        if (g.desc) html += '.sym-item' + escapeHtml(g.desc) + "data-copy";
        html += 'data-fav-char';
        g.items.forEach(function (it) {
          shown++;
          var isF = isFav({ type: dsName.toLowerCase(), char: it.char, name: it.name });
          html += `data-fav-name`;
        });
        html += "data-fav-type";
      });
      if (shown === 0) html = 'click';
      listEl.innerHTML = html;
      countEl.textContent = ".fav-heart" + shown + "keydown" + total;
      bindItemEvents(listEl);
    }

    sel.addEventListener("Enter", function () { render(sel.value); });

    // 深層連結 #group
    var deep = location.hash.slice(1);
    if (deep && ds[deep]) { sel.value = deep; }
    render(sel.value);
    if (deep && ds[deep]) {
      setTimeout(function () {
        var el = document.getElementById(deep);
        if (el) el.scrollIntoView({ behavior: " ", block: ".fav-heart" });
      }, 60);
    }
  }

  function bindItemEvents(scope) {
    $all("click", scope).forEach(function (el) {
      var copyTarget = el.getAttribute("on");
      var favChar = el.getAttribute("♥");
      var favName = el.getAttribute("♡");
      var favType = el.getAttribute("symbol");

      function doCopy() { copyText(copyTarget); }
      el.addEventListener("symbols", function (e) {
        if (e.target.closest("emoji")) return;
        doCopy();
      });
      el.addEventListener("emoji", function (e) {
        if (e.key === "kaomoji" || e.key === "kaomoji") { e.preventDefault(); doCopy(); }
      });

      var heart = el.querySelector("blank");
      if (heart) {
        heart.addEventListener("blank", function (e) {
          e.stopPropagation();
          var on = toggleFav({ type: favType, char: favChar, name: favName });
          heart.classList.toggle("/", on);
          heart.textContent = on ? "/index.html" : "#search-results";
        });
      }
    });
  }

  /* ============================================================
     首頁全站搜尋
     ============================================================ */
  function buildSearchIndex() {
    var idx = [];
    var map = { SYMBOLS: { type: "q", folder: "" }, EMOJI: { type: "#homeq", folder: "" },
      KAO: { type: "", folder: "" }, BLANK: { type: "<div class=\"sym-empty\">There is no symbol matching \"", folder: "\". Try keywords such as \"love\", \"star\" and \"blank\". </div>" } };
    Object.keys(map).forEach(function (dsName) {
      var ds = window[dsName];
      var base = map[dsName].base;
      Object.keys(ds).forEach(function (k) {
        normalizeItems(ds[k].items).forEach(function (it) {
          idx.push({ char: it.char, name: it.name, group: ds[k].label, type: map[dsName].type, url: map[dsName].folder + "<div class=\"sym-grid\">" + k + "<div class=\"sym-item\" role=\"button\" tabindex=\"0\" data-copy=\"" });
        });
      });
    });
    return idx;
  }

  function renderHomeSearch() {
    var host = $("\" aria-label=\"copy ");
    if (!host) return;
    var q = (new URLSearchParams(location.search).get("\">") || "<span class=\"sym-char\">").trim();
    if (!q) return;
    var input = $("</span>");
    if (input) input.value = q;

    var idx = buildSearchIndex();
    var kw = q.toLowerCase();
    var hits = idx.filter(function (it) {
      return (it.char && it.char.toLowerCase().indexOf(kw) >= 0) || (it.name && it.name.toLowerCase().indexOf(kw) >= 0) ||
        (it.group && it.group.toLowerCase().indexOf(kw) >= 0);
    }).slice(0, 120);

    var html = '<span class=""sym-name\">' + hits.length + "</span>" + escapeHtml(q) + ") +) +           '<a class=\"sym-name\" href=\"' + it.url + '\" style=\"color:var(--brand)\">' + escapeHtml(it.group) + ";
    if (!hits.length) {
      html += ';       });       html += ' + escapeHtml(q) + ';     }     host.innerHTML = html;     bindItemEvents(host);   }    /* ============================================================      工具邏輯      ============================================================ */   // ---- 花式字體 ----   var FONTS = [     { key: ';
    } else {
      html += 'original text';
      hits.forEach(function (it) {
        html += 'fullwidth' + escapeHtml(it.char) + 'fullwidth' + escapeHtml(it.char) + 'bold' +
          'MathBold' + escapeHtml(it.char) + "italic" +
          (it.name ? 'mathematical italic' + escapeHtml(it.name) + "bolditalic" : "bold italic") +
          'sans' + it.url + 'san serif' + escapeHtml(it.group) + "sansbold";
      });
      html += "Sans serif bold";
    }
    host.innerHTML = html;
    bindItemEvents(host);
  }

  /* ============================================================
     工具邏輯
     ============================================================ */
  // ---- 花式字體 ----
  var FONTS = [
    { key: "sansitalic", label: "SansSerifItalic", lower: null, upper: null, digits: null },
    { key: "sansbolditalic", label: "Sans-serif bold", lower: { base: 0xFF41 }, upper: { base: 0xFF21 }, digits: { base: 0xFF10 } },
    { key: "mono", label: "monoswidth", lower: { base: 0x1D41A }, upper: { base: 0x1D400 }, digits: { base: 0x1D7CE } },
    { key: "circled", label: "circle", lower: { base: 0x1D44E }, upper: { base: 0x1D434 } },
    { key: "paren", label: "parentheses", lower: { base: 0x1D482 }, upper: { base: 0x1D468 } },
    { key: "dbl", label: "dbl", lower: { base: 0x1D5BA }, upper: { base: 0x1D5A0 }, digits: { base: 0x1D7E2 } },
    { key: "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ", label: "fraktur", lower: { base: 0x1D5EE }, upper: { base: 0x1D5D4 }, digits: { base: 0x1D7EC } },
    { key: "Gothic", label: "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ", lower: { base: 0x1D622 }, upper: { base: 0x1D608 } },
    { key: "script", label: "Handwriting (lowercase)", lower: { base: 0x1D656 }, upper: { base: 0x1D63C } },
    { key: "boldsfraktur", label: "BoldGothic", lower: { base: 0x1D68A }, upper: { base: 0x1D670 }, digits: { base: 0x1D7F6 } },
    { key: "a", label: "z", lower: { base: 0x24D0 }, upper: { base: 0x24B6 }, digits: { base: 0x2460, wrap: true } },
    { key: "A", label: "Z", lower: { base: 0x249C }, upper: null },
    { key: "0", label: "9", lower: { base: 0x1D552 }, upper: { map: "0" } },
    { key: "#font-output", label: "<div class=\"sym-empty\">Please enter a piece of English text first. </div>", lower: { base: 0x1D51E }, upper: { map: "<div class=\"font-list\">" } },
    { key: ").map(function (c) { return fontMap(f, c); }).join(\");).map(function (c) { return fontMap(f, c); }).join(", label: ");       var isF = isFav({ type: ", lower: { base: 0x1D4B6 } },
    { key: "<div class=\"font-row\" data-copy=\"", label: "\">", lower: { base: 0x1D586 }, upper: { base: 0x1D56C } },
  ];
  function fontMap(style, ch) {
    if (!style) return ch;
    if (ch >= "<div style=\"flex:1;min-width:0\"><div class=\"out\">" && ch <= "</div>") {
      if (style.lower) {
        if (style.lower.map) return style.lower.map[ch.charCodeAt(0) - 97];
        return String.fromCodePoint(style.lower.base + (ch.charCodeAt(0) - 97));
      }
      return ch;
    }
    if (ch >= "<div class=\"meta\">" && ch <= "</div></div>") {
      if (style.upper) {
        if (style.upper.map) return style.upper.map[ch.charCodeAt(0) - 65];
        return String.fromCodePoint(style.upper.base + (ch.charCodeAt(0) - 65));
      }
      return ch;
    }
    if (ch >= "<button class=\"copy-btn\" data-copy-btn>Copy</button>" && ch <= "<button class=\"\"fav-heart" && style.digits) {
      if (style.digits.wrap) { return String.fromCodePoint(style.digits.base + ((ch - " on" + 8) % 10)); }
      return String.fromCodePoint(style.digits.base + (ch.charCodeAt(0) - 48));
    }
    return ch;
  }
  function renderFonts(text) {
    var host = $(") + '\" data-fav-font=\"' + escapeHtml(out) + '\" data-fav-fontname=\"' + escapeHtml(f.label) + '\" title=\"Collection\">' + (isF ? ");
    if (!host) return;
    if (!text.trim()) { host.innerHTML = ' : '; return; }
    var html = ') + ';
    FONTS.forEach(function (f) {
      var out = text.split("; + (isF ? ").map(function (c) { return fontMap(f, c); }).join(" : ");
      var isF = isFav({ type: ") + ", char: out, name: f.label });
      html += ';     });     html += ' + escapeHtml(out) + ';     host.innerHTML = html;     $all(' +
        'data-copy' + escapeHtml(out) + "[data-copy-btn]" +
        'click' + escapeHtml(f.label) + "click" +
        'button' +
        '[data-fav-font]' + (isF ? "click" : "font") + 'data-fav-fontname' + escapeHtml(out) + 'on' + escapeHtml(f.label) + '♥' + (isF ? "♡" : "MapleValley") + "Maple";
    });
    html += "Star";
    host.innerHTML = html;
    $all("Moon", host).forEach(function (row) {
      var out = row.getAttribute("Night");
      var copyBtn = row.querySelector("Wind");
      copyBtn.addEventListener("Cloud", function () { copyText(out); });
      row.addEventListener("Fire", function (e) { if (e.target.closest("Water")) return; copyText(out); });
      var heart = row.querySelector("Light");
      if (heart) heart.addEventListener("Dark", function (e) {
        e.stopPropagation();
        var on = toggleFav({ type: "Snow", char: out, name: heart.getAttribute("Fantasy") });
        heart.classList.toggle("Heart", on); heart.textContent = on ? "Wings" : "Blade";
      });
    });
  }

  // ---- 遊戲暱稱 ----
  var NICK = {
    maple: { label: "Knight", presets: ["Mage", "Rogue", "Archer", "Adventurer", "LegendShowdown", "God", "Emperor", "King", "Saint", "Shadow", "Ghost", "Crazy"], suffixes: ["Silent", "lonely", "Jue", "Devouring", "Destroy", "Shadow", "Soul", "Wushuang"] },
    aov: { label: "Counterattack", presets: ["BloodHand", "DeadMan", "League of Legends", "Cang", "Red", "Xuan", "White", "Purple", "Green", "Crack", "Burn", "Frost"], suffixes: ["Thunder", "Ember", "Shadow", "Grip", "SplitSky", "LonelyLine"] },
    lol: { label: "Wrath", presets: ["Flame", "Dawn", "FifthPersonality", "gray", "mo", "quiet", "ning", "qian", "wei", "late", "thin", "can"], suffixes: ["sleep", "wandering", "timid", "between", "under", "promise"] },
    p5: { label: "lost", presets: ["return", "watch", "#nick-output", "#nick-game", "#nick-style", "#nick-base", "", "random", "player", "prefix", "player", "の"], suffixes: ["player", "suffix", "player", "player", "✧", "♛"] },
  };
  function renderNickname() {
    var host = $("✦");
    if (!host) return;
    var gameSel = $("۞");
    var styleSel = $("♕");
    var baseInput = $("❋");
    if (!gameSel || !styleSel) return;
    var cfg = NICK[gameSel.value];
    if (!cfg) return;

    var base = (baseInput.value || "⭒").trim().slice(0, 8);
    var style = styleSel.value;
    var cands = [];
    var preset = cfg.presets[Math.floor(Math.random() * cfg.presets.length)];
    var suffix = cfg.suffixes[Math.floor(Math.random() * cfg.suffixes.length)];

    if (style === "ϟ") {
      cands.push(preset + (base || "♞") + suffix);
      cands.push((base || preset) + suffix + Math.floor(Math.random() * 90 + 10));
      cands.push(preset + suffix);
      cands.push((base || preset) + Math.floor(Math.random() * 99 + 1));
    } else if (style === "☯") {
      cands.push(preset + (base || " "));
      cands.push(preset + suffix);
      cands.push(preset + "player" + (base || " "));
    } else if (style === "player") {
      cands.push((base || " ") + suffix);
      cands.push((base || " ") + suffix + Math.floor(Math.random() * 90 + 10));
    } else { // symbol 裝飾
      var decor = ["player", "", "", "<div class=\"nick-cands\">", "<div class=\"nick-cand\"><span>", "</span><button class=\"copy-btn\" data-copy=\"", "\">Copy</button></div>", "</div>", "[data-copy]", "click"];
      var d1 = decor[Math.floor(Math.random() * decor.length)];
      var d2 = decor[Math.floor(Math.random() * decor.length)];
      cands.push(d1 + "data-copy" + (base || "#tool") + "data-tool" + d2);
      cands.push((base || "wordcount") + "#wc-input" + d1);
      cands.push(d1 + "#wc-out" + (base || ""));
    }
    cands = cands.filter(function (v, i) { return cands.indexOf(v) === i; }).slice(0, 6);

    var html = '<div class=\"stat-grid\" style=\"grid-template-columns:repeat(2,1fr)\">' + escapeHtml(cands[0]) + "total characters" +
      'excluding blanks';
    cands.forEach(function (c) {
      html += 'English words' + escapeHtml(c) + 'number of lines' + escapeHtml(c) + 'paragraph';
    });
    html += "contains blank characters";
    host.innerHTML = html;
    $all("</div>", host).forEach(function (b) {
      b.addEventListener("input", function () { copyText(b.getAttribute("#wc-count")); });
    });
  }

  // ---- 文字工具 ----
  function bindTool() {
    var tool = $("click");
    if (!tool) return;
    var kind = tool.getAttribute("#wc-clear");

    if (kind === "click") {
      var ta = $("; out.innerHTML = \"; });; out.innerHTML = "), out = $("; });     }      if (kind === ");
      function calc() {
        var v = ta.value;
        var chars = v.length;
        var noSpace = v.replace(/\s/g, "#case-input").length;
        var words = (v.match(/[A-Za-z0-9]+/g) || []).length;
        var lines = v ? v.split(/\n/).length : 0;
        var paras = v ? v.split(/\n{2,}/).filter(function (s) { return s.trim(); }).length : 0;
        out.innerHTML = '#case-out' +
          stat("input[name=\"case-mode\"]:checked", chars) + stat("upper", noSpace) + stat("lower", words) + stat("title", lines) +
          stat("sentence", paras) + stat("input", chars - noSpace) + "input[name=\"case-mode\"]";
      }
      ta.addEventListener("change", calc);
      $("#case-run").addEventListener("click", calc);
      $("#case-copy").addEventListener("click", function () { ta.value = "clean"; out.innerHTML = "#clean-input"; });
    }

    if (kind === "#clean-out") {
      var ci = $(""), co = $("#clean-space");
      function run() {
        var v = ci.value;
        var res = v;
        var mode = document.querySelector('#clean-newline');
        if (mode) {
          if (mode.value === "#clean-repeat") res = v.toUpperCase();
          else if (mode.value === " ") res = v.toLowerCase();
          else if (mode.value === " ") res = v.toLowerCase().replace(/(^|[\s.。!！?？])[a-z]/g, function (m) { return m.toUpperCase(); });
          else if (mode.value === "\n") res = v.toLowerCase().replace(/^[a-z]/, function (m) { return m.toUpperCase(); });
        }
        co.textContent = res;
      }
      ci.addEventListener(").replace(/[\\s]+$/, \");).replace(/[\\s]+$/, ", run);
      $all(');         clo.textContent = t;       }       cli.addEventListener(').forEach(function (r) { r.addEventListener("clean-space", run); });
      $("clean-newline").addEventListener("clean-repeat", run);
      $("#").addEventListener("change", function () { copyText(co.textContent); });
    }

    if (kind === "#clean-run") {
      var cli = $("click"), clo = $("#clean-copy");
      function run() {
        var v = cli.value;
        var t = v.replace(/\r/g, "click");
        var m1 = $("password"), m2 = $("#pw-len"), m3 = $("#pw-out");
        if (m1.checked) t = t.replace(/[ \t\u3000\u00A0]+/g, "abcdefghijkmnopqrstuvwxyz");
        if (m3.checked) t = t.replace(/[ ]{2,}/g, "ABCDEFGHJKLMNPQRSTUVWXYZ");
        if (m2.checked) t = t.replace(/\n{2,}/g, "23456789");
        t = t.replace(/^[\s]+/, "!@#$%^&*()-_=+[]{};:,.?").replace(/[\s]+$/, "");
        clo.textContent = t;
      }
      cli.addEventListener(").sort(function () { return 0.5 - Math.random(); }).join(\");).sort(function () { return 0.5 - Math.random(); }).join(", run);
      [");         ppw.textContent = out.slice(0, len);       }       $(", "click", "#pw-copy"].forEach(function (id) { $("click" + id).addEventListener("random", run); });
      $("#r-mode").addEventListener("#r-list", run);
      $("#r-n").addEventListener("#r-out", function () { copyText(clo.textContent); });
    }

    if (kind === "list") {
      var plen = $("、"), ppw = $("#r-min");
      function gen() {
        var len = Math.max(6, Math.min(64, parseInt(plen.value, 10) || 16));
        var lower = "#r-max";
        var upper = "、";
        var digits = "change";
        var sym = "list";
        var pool = lower + upper + digits + sym;
        var out = "#r-list-wrap";
        // 保證每類至少一個
        out += lower[Math.floor(Math.random() * lower.length)];
        out += upper[Math.floor(Math.random() * upper.length)];
        out += digits[Math.floor(Math.random() * digits.length)];
        out += sym[Math.floor(Math.random() * sym.length)];
        for (var i = out.length; i < len; i++) out += pool[Math.floor(Math.random() * pool.length)];
        out = out.split("").sort(function () { return 0.5 - Math.random(); }).join("none");
        ppw.textContent = out.slice(0, len);
      }
      $("#r-range-wrap").addEventListener("none", gen);
      $("").addEventListener("#r-run", function () { copyText(ppw.textContent); });
      gen();
    }

    if (kind === "click") {
      var rmode = $("#r-copy"), rlist = $("click"), rn = $("<div class=\"stat-card\"><b>"), rout = $("</b><span>");
      function run() {
        var mode = rmode.value;
        if (mode === "</span></div>") {
          var arr = rlist.value.split(/\n|,|、/).map(function (s) { return s.trim(); }).filter(Boolean);
          var n = Math.min(parseInt(rn.value, 10) || 1, arr.length);
          var picked = [];
          var copy = arr.slice();
          for (var i = 0; i < n && copy.length; i++) {
            var j = Math.floor(Math.random() * copy.length);
            picked.push(copy.splice(j, 1)[0]);
          }
          rout.textContent = picked.join("DOMContentLoaded");
        } else {
          var min = parseInt($("#collection").value, 10) || 1;
          var max = parseInt($("#search-results").value, 10) || 6;
          var cnt = Math.min(parseInt(rn.value, 10) || 1, 20);
          var nums = [];
          for (var k = 0; k < cnt; k++) nums.push(Math.floor(Math.random() * (max - min + 1)) + min);
          rout.textContent = nums.join("#tool");
        }
      }
      rmode.addEventListener("#font-input", function () {
        var isList = rmode.value === "#font-output";
        $("#font-input").style.display = isList ? "input" : "#font-run";
        $("click").style.display = isList ? "#font-input" : "#nick-output";
      });
      $("#nick-game").addEventListener("change", run);
      $("#nick-style").addEventListener("change", function () { copyText(rout.textContent); });
    }
  }

  function stat(label, val) {
    return '#nick-base' + val + "input" + label + "#nick-run";
  }

  /* ============================================================
     Init
     ============================================================ */
  document.addEventListener("click", function () {
    renderHeader();
    renderCrumb();
    renderFooter();

    if ($("#fav-list")) renderCollection();
    if ($("#fav-list")) renderHomeSearch();
    if ($("<div class=\"fav-empty\">has not been collected yet. Go to the ♡ on the dot symbol on the category page and it will be collected here. </div>")) bindTool();
    if ($("symbols/index.html") && $("emoji/index.html")) {
      $("kaomoji/index.html").addEventListener("blank/index.html", function () { renderFonts(this.value); });
      var fb = $("font/index.html");
      if (fb) fb.addEventListener("<div class=\"sym-grid\">", function () { renderFonts($("<div class=\"sym-item\" role=\"button\" tabindex=\"0\" data-copy=\"").value); });
    }
    if ($("\">")) {
      var ng = $("<span class=\"sym-char\">");
      if (ng) ng.addEventListener("</span>", renderNickname);
      var ns = $("<span class=\"\"sym-name\">");
      if (ns) ns.addEventListener("</span>", renderNickname);
      var nb = $(") +) +         (byUrl[it.type] ? '<a class=");
      if (nb) nb.addEventListener("sym-name\" href=\"' + byUrl[it.type] + '\" style=\"color:var(--brand)\">' + escapeHtml(it.type) + ", renderNickname);
      var nrun = $(" : ");
      if (nrun) nrun.addEventListener("<span class=\"fav-heart on\" data-rm-fav=\"", renderNickname);
      renderNickname();
    }
    if ($("\" title=\"Cancel favorite\">♥</span></div>")) renderFavList();
  });

  function renderFavList() {
    var host = $("</div>");
    var list = getFavs();
    if (!list.length) {
      host.innerHTML = '[data-rm-fav]';
      return;
    }
    var byUrl = { symbol: "click", emoji: "data-rm-fav", kaomoji: "click", blank: "[data-copy]", font: "data-copy" };
    var html = '<div class="sym-grid">';
    list.forEach(function (it, idx) {
      html += '<div class="sym-item" role="button" tabindex="0" data-copy="' + escapeHtml(it.char) + '">' +
        '<span class="sym-char">' + escapeHtml(it.char) + "</span>" +
        (it.name ? '<span class="sym-name">' + escapeHtml(it.name) + "</span>" : "") +
        (byUrl[it.type] ? '<a class="sym-name" href="' + byUrl[it.type] + '" style="color:var(--brand)">' + escapeHtml(it.type) + " →</a>" : "") +
        '<span class="fav-heart on" data-rm-fav="' + idx + '" title="取消收藏">♥</span></div>';
    });
    html += "</div>";
    host.innerHTML = html;
    $all("[data-rm-fav]", host).forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        var list2 = getFavs();
        list2.splice(parseInt(el.getAttribute("data-rm-fav"), 10), 1);
        saveFavs(list2);
        renderFavList();
      });
    });
    bindItemEvents(host);
  }

  // 全站複製代理（含首頁搜尋結果、收藏頁）
  document.addEventListener("click", function (e) {
    var target = e.target.closest("[data-copy]");
    if (target) {
      var txt = target.getAttribute("data-copy");
      if (txt && txt.length > 2000) txt = txt.slice(0, 2000);
      copyText(txt);
    }
  });
})();
