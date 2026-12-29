/* ============================================================
   Infucoco special symbol copy collection — site.js (interactive layer)
   The entire site content has been statically burned into each HTML; this file is only responsible for interaction:
   One-click copying, collection, drop-down filtering, site-wide search, fancy fonts, game nicknames, text tools, and collection pages.
   No page structure or content is produced.
   ============================================================ */
(function () {
  "use strict";

  /* Relative prefix of site root: Determine the depth of the site based on the relative path (../ number) referenced by this file.
     The disk slot under file:// (Windows) does not belong to the internal layer of the site. This method still correctly points to the site root. */
  var BASE = (function () {
    var ups = 0;
    var el = document.querySelector('script[src$=\"site.js\"]');
    if (el) {
      var src = el.getAttribute("src") || "";
      var m = src.match(/^(?:\.\.\/)*/);
      if (m) ups = m[0].length / 3;
    }
    return new Array(ups + 1).join("../");
  })();

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------- Copy (including file:// fallback) ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { toast("Copied:", text); },
        function () { legacyCopy(text); }
      );
    }
    legacyCopy(text);
    return Promise.resolve();
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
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

  /* ---------- Collection (localStorage) ---------- */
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

  /* ---------- Global interaction (event delegation, applicable to burned static DOM) ---------- */
  document.addEventListener("click", function (e) {
    var ft = e.target.closest("[data-fav-toggle]");
    if (ft) {
      e.preventDefault();
      copyText(ft.getAttribute("data-fav-char") || "");
      return;
    }
    var ff = e.target.closest("[data-fav-font]");
    if (ff) {
      e.preventDefault();
      copyText(ff.getAttribute("data-fav-font") || "");
      return;
    }
    var rm = e.target.closest("[data-rm-fav]");
    if (rm) {
      e.preventDefault();
      var l = getFavs();
      l.splice(parseInt(rm.getAttribute("data-rm-fav"), 10), 1);
      saveFavs(l);
      renderFavList();
      return;
    }
    var cb = e.target.closest("[data-copy-btn]");
    if (cb) {
      var crow = cb.closest("[data-copy]");
      if (crow) copyText(crow.getAttribute("data-copy"));
      return;
    }
    var c = e.target.closest("[data-copy]");
    if (c) {
      var txt = c.getAttribute("data-copy");
      if (txt && txt.length > 2000) txt = txt.slice(0, 2000);
      copyText(txt);
    }
  });

  /* ---------- Header interaction (menu switch, mobile menu, site search) ---------- */
  function bindHeader() {
    var t = $("#navToggle"), mn = $("#mobileNav");
    if (t && mn) {
      t.addEventListener("click", function () {
        var open = mn.classList.toggle("open");
        t.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    $all(".m-acc-head").forEach(function (b) {
      b.addEventListener("click", function () {
        var acc = b.parentElement;
        var open = acc.classList.toggle("open");
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    $all(".mega-col-title").forEach(function (title) {
      title.addEventListener("click", function (e) {
        e.stopPropagation();
        var col = title.parentElement;
        var open = col.classList.toggle("open");
        title.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    var MEGA_ICON = {
      "Arrow symbol": "→", "Heart symbol": "♥", "Star symbol": "★", "Check and cross": "✓", "Currency symbol": "$",
      "Mathematical symbols": "∑", "Greek letters": "α", "Keyboard and punctuation": "⌨", "Constellation symbols": "♈", "Music symbols": "♪",
      "Weather symbol": "☀", "Frame symbol": "▢", "Card symbol": "♠", "Game symbol": "🎲", "Game nickname": "🎮",
      "SmileyEmotion": "😊", "CharacterGesture": "👋", "AnimalNature": "🐾", "Food andDrink": "🍜", "ActivityTravel": "✈",
      "ItemTool": "🧰", "FlagSymbol": "🚩", "AllEmoji": "😀", "HappyEmoticon": "◠", "SadEmoticon": "◡",
      "angry kaomoji": "ง", "shy kaomoji": "⁄", "heart kaomoji": "♥", "action kaomoji": "ノ", "animal kaomoji": "ʕ",
      "White space symbol": "␣", "Separator": "─", "Fancy decoration": "✿", "Separator tool": "━", "IG fancy font": "𝓕",
      "WordCount": "Word", "CaseConversion": "Aa", "RemoveWhitespace": "␣", "PasswordGenerator": "🔒", "RandomDraw": "🎲",
      "QR Code":"▚","MyFavorites":"♥","About this site":"ℹ","SiteMap":"🗺","Home":"⌂"
    };
    $all(".mega a.mega-link").forEach(function (a) {
      if (a.querySelector(".ic")) return;
      var b = a.querySelector(".lbl b");
      var t = b ? b.textContent.trim() : "";
      var ic = document.createElement("span");
      ic.className = "ic";
      ic.textContent = MEGA_ICON[t] || t.charAt(0) || "";
      a.insertBefore(ic, a.firstChild);
    });
    $all(".nav-item .mega").forEach(function (mega) {
      var li = mega.parentElement;
      var btn = li.querySelector(".nav-top");
      function setOpen(on) {
        li.classList.toggle("open", on);
        if (btn) btn.setAttribute("aria-expanded", on ? "true" : "false");
      }
      if (btn) btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var toOpen = !li.classList.contains("open");
        if (toOpen) {
          $all(".nav-item.open").forEach(function (o) { if (o !== li) { o.classList.remove("open"); var ob = o.querySelector(".nav-top"); if (ob) ob.setAttribute("aria-expanded", "false"); } });
        }
        setOpen(toOpen);
      });
      if (btn) btn.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
      mega.addEventListener("click", function (e) { e.stopPropagation(); });
      li.addEventListener("focusin", function () { if (btn) btn.setAttribute("aria-expanded", "true"); });
      li.addEventListener("mouseenter", function () {
        $all(".nav-item.open").forEach(function (o) { if (o !== li) { o.classList.remove("open"); var ob = o.querySelector(".nav-top"); if (ob) ob.setAttribute("aria-expanded", "false"); } });
      });
    });
    document.addEventListener("click", function () {
      $all(".nav-item.open").forEach(function (li) {
        li.classList.remove("open");
        var b = li.querySelector(".nav-top");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    });
    var hs = $("#hsearch");
    if (hs) hs.addEventListener("keydown", function (e) { if (e.key === "Enter") goSearch(hs.value); });
    var hbtn = $('[data-action="header-search"]');
    if (hbtn) hbtn.addEventListener("click", function () { goSearch($("#hsearch").value); });
  }
  function goSearch(q) {
    q = (q || "").trim();
    if (!q) { toast("Please enter the keyword", ""); return; }
    window.location.href = BASE + "index.html?q=" + encodeURIComponent(q);
  }

  /* ---------- Category filtering (operate the burned #glist, data-group switch display) ---------- */
  function bindFilter() {
    var sel = $("#gfilter"), list = $("#glist"), count = $("#gcount");
    if (!sel || !list) return;
    var totalItems = list.querySelectorAll(".sym-item").length;
    var update = function () {
      var v = sel.value;
      var shownGroups = 0;
      list.querySelectorAll("[data-group]").forEach(function (el) {
        var on = (!v || el.getAttribute("data-group") === v);
        el.style.display = on ? "" : "none";
        if (on && el.classList.contains("group-head")) shownGroups++;
      });
      if (count) count.textContent = "Show " + shownGroups + " Groups / " + totalItems + " Items";
    };
    sel.addEventListener("change", update);
    update();
  }

  /* ---------- Home page full site search (read burned #search-index JSON) ---------- */
  function buildIndexFromJSON() {
    var el = $("#search-index");
    if (!el) return [];
    try { return JSON.parse(el.textContent) || []; }
    catch (e) { return []; }
  }
  function renderHomeSearch() {
    var host = $("#search-results");
    if (!host) return;
    var q = (new URLSearchParams(location.search).get("q") || "").trim();
    if (!q) return;
    var input = $("#homeq");
    if (input) input.value = q;
    var idx = buildIndexFromJSON();
    var kw = q.toLowerCase();
    var hits = idx.filter(function (it) {
      return (it.char && it.char.toLowerCase().indexOf(kw) >= 0) || (it.name && it.name.toLowerCase().indexOf(kw) >= 0) ||
        (it.group && it.group.toLowerCase().indexOf(kw) >= 0);
    }).slice(0, 120);
    
    if (!hits.length) {
      html += '<div class="sym-empty">There is no symbol matching "' + escapeHtml(q) + '". Try keywords such as "love", "star" and "blank". </div>';
    } else {
      html += '<div class="sym-grid">';
      hits.forEach(function (it) {
        html += '<div class="sym-item" role="button" tabindex="0" data-copy="' + escapeHtml(it.char) + '" aria-label="copy ' + escapeHtml(it.char) + '">' +
          '<span class="sym-char">' + escapeHtml(it.char) + "</span>" +
          (it.name ? '<span class="sym-name">' + escapeHtml(it.name) + "</span>" : "") +
          '<a class="sym-name" href="' + it.url + '" style="color:var(--brand)">' + escapeHtml(it.group) + " →</a></div>";
      });
      html += "</div>";
    }
    host.innerHTML = html;
  }

  /* ---------- fancy font ---------- */
  var FONTS = [
    { key: "none", label: "original text", lower: null, upper: null, digits: null },
    { key: "fullwidth", label: "fullwidth", lower: { base: 0xFF41 }, upper: { base: 0xFF21 }, digits: { base: 0xFF10 } },
    { key: "bold", label: "MathBold", lower: { base: 0x1D41A }, upper: { base: 0x1D400 }, digits: { base: 0x1D7CE } },
    { key: "italic", label: "mathematical italic", lower: { base: 0x1D44E }, upper: { base: 0x1D434 } },
    { key: "bolditalic", label: "bold italic", lower: { base: 0x1D482 }, upper: { base: 0x1D468 } },
    { key: "sans", label: "san serif", lower: { base: 0x1D5BA }, upper: { base: 0x1D5A0 }, digits: { base: 0x1D7E2 } },
    { key: "sansbold", label: "Sans serif bold", lower: { base: 0x1D5EE }, upper: { base: 0x1D5D4 }, digits: { base: 0x1D7EC } },
    { key: "sansitalic", label: "SansSerifItalic", lower: { base: 0x1D622 }, upper: { base: 0x1D608 } },
    { key: "sansbolditalic", label: "Sans-serif bold", lower: { base: 0x1D656 }, upper: { base: 0x1D63C } },
    { key: "mono", label: "monoswidth", lower: { base: 0x1D68A }, upper: { base: 0x1D670 }, digits: { base: 0x1D7F6 } },
    { key: "circled", label: "circle", lower: { base: 0x24D0 }, upper: { base: 0x24B6 }, digits: { base: 0x2460, wrap: true } },
    { key: "paren", label: "parentheses", lower: { base: 0x249C }, upper: null },
    { key: "dbl", label: "dbl", lower: { base: 0x1D552 }, upper: { map: "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ" } },
    { key: "fraktur", label: "Gothic", lower: { base: 0x1D51E }, upper: { map: "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ" } },
    { key: "script", label: "Handwriting (lowercase)", lower: { base: 0x1D4B6 } },
    { key: "boldsfraktur", label: "boldsfraktur", lower: { base: 0x1D586 }, upper: { base: 0x1D56C } }
  ];
  function fontMap(style, ch) {
    if (!style) return ch;
    if (ch >= "a" && ch <= "z") {
      if (style.lower) {
        if (style.lower.map) return style.lower.map[ch.charCodeAt(0) - 97];
        return String.fromCodePoint(style.lower.base + (ch.charCodeAt(0) - 97));
      }
      return ch;
    }
    if (ch >= "A" && ch <= "Z") {
      if (style.upper) {
        if (style.upper.map) return style.upper.map[ch.charCodeAt(0) - 65];
        return String.fromCodePoint(style.upper.base + (ch.charCodeAt(0) - 65));
      }
      return ch;
    }
    if (ch >= "0" && ch <= "9" && style.digits) {
      if (style.digits.wrap) return String.fromCodePoint(style.digits.base + ((ch - "0" + 8) % 10));
      return String.fromCodePoint(style.digits.base + (ch.charCodeAt(0) - 48));
    }
    return ch;
  }
  function renderFonts(text) {
    var host = $("#font-output");
    if (!host) return;
    if (!text.trim()) { host.innerHTML = '<div class="sym-empty">Please enter a piece of English text first. </div>'; return; }
    var html = '<div class="font-list">';
    FONTS.forEach(function (f) {
      var out = text.split("").map(function (c) { return fontMap(f, c); }).join("");
      html += '<div class="font-row" data-copy="' + escapeHtml(out) + '">' +
        '<div style="flex:1;min-width:0"><div class="out">' + escapeHtml(out) + "</div>" +
        '<div class="meta">' + escapeHtml(f.label) + "</div></div>" +
        '<button class="copy-btn" data-copy-btn>​​Copy</button>' +
        '<button class="fav-heart" data-fav-font="' + escapeHtml(out) + '" data-fav-fontname="' + escapeHtml(f.label) + '" title="Collection">♡</button></div>';
    });
    html += "</div>";
    host.innerHTML = html;
  }

  /* ---------- Game nickname ---------- */
  var NICK = {
    maple: { label: "MapleValley", presets: ["Maple", "Star", "Moon", "Night", "Wind", "Cloud", "Fire", "Water", "Light", "Dark", "Snow", "Fantasy"], suffixes: ["Heart", "Wings", "Blade", "Knight", "Mage", "Rogue", "Archer", "Adventurer"] },
    aov: { label: "LegendShowdown", presets: ["God", "Emperor", "King", "Saint", "Shadow", "Ghost", "Crazy", "Silent", "lonely", "Jue", "Devouring", "Destroy"], suffixes: ["Shadow", "Soul", "Wushuang", "Counterattack", "BloodHand", "DeadMan"] },
    lol: { label: "League of Legends", presets: ["Cang", "Red", "Xuan", "White", "Purple", "Green", "Crack", "Burn", "Frost", "Thunder", "Ember", "Shadow"], suffixes: ["Grip", "SplitSky", "LonelyLine", "Wrath", "Flame", "Dawn"] },
    p5: { label: "FifthPersonality", presets: ["gray", "mo", "quiet", "ning", "qian", "wei", "late", "thin", "can", "sleep", "wandering", "timid"], suffixes: ["between", "under", "promise", "lost", "return", "watch"] }
  };
  function renderNickname() {
    var host = $("#nick-output");
    if (!host) return;
    var gameSel = $("#nick-game"), styleSel = $("#nick-style"), baseInput = $("#nick-base");
    if (!gameSel || !styleSel) return;
    var cfg = NICK[gameSel.value];
    if (!cfg) return;
    var base = (baseInput.value || "").trim().slice(0, 8);
    var style = styleSel.value;
    var cands = [];
    var preset = cfg.presets[Math.floor(Math.random() * cfg.presets.length)];
    var suffix = cfg.suffixes[Math.floor(Math.random() * cfg.suffixes.length)];
    if (style === "random") {
      cands.push(preset + (base || "player") + suffix);
      cands.push((base || preset) + suffix + Math.floor(Math.random() * 90 + 10));
      cands.push(preset + suffix);
      cands.push((base || preset) + Math.floor(Math.random() * 99 + 1));
    } else if (style === "prefix") {
      cands.push(preset + (base || "player"));
      cands.push(preset + suffix);
      cands.push(preset + "の" + (base || "player"));
    } else if (style === "suffix") {
      cands.push((base || "player") + suffix);
      cands.push((base || "player") + suffix + Math.floor(Math.random() * 90 + 10));
    } else {
      var decor = ["✧", "♛", "✦", "۞", "♕", "❋", "⭒", "ϟ", "♞", "☯"];
      var d1 = decor[Math.floor(Math.random() * decor.length)];
      var d2 = decor[Math.floor(Math.random() * decor.length)];
      cands.push(d1 + " " + (base || "player") + " " + d2);
      cands.push((base || "player") + " " + d1);
      cands.push(d1 + " " + (base || "player"));
    }
    cands = cands.filter(function (v, i) { return cands.indexOf(v) === i; }).slice(0, 6);
    
      '<div class="nick-cands">';
    cands.forEach(function (c) {
      html += '<div class="nick-cand"><span>' + escapeHtml(c) + '</span><button class="copy-btn" data-copy="' + escapeHtml(c) + '">Copy</button></div>';
    });
    html += "</div>";
    host.innerHTML = html;
  }

  /* ---------- Text tool ---------- */
  function bindTool() {
    var tool = $("#tool");
    if (!tool) return;
    var kind = tool.getAttribute("data-tool");
    function stat(label, val) { return '<div class="stat-card"><b>' + val + "</b><span>" + label + "</span></div>"; }
    if (kind === "wordcount") {
      var ta = $("#wc-input"), out = $("#wc-out");
      function calc() {
        var v = ta.value;
        var chars = v.length, noSpace = v.replace(/\s/g, "").length;
        var words = (v.match(/[A-Za-z0-9]+/g) || []).length;
        var lines = v ? v.split(/\n/).length : 0;
        var paras = v ? v.split(/\n{2,}/).filter(function (s) { return s.trim(); }).length : 0;
        out.innerHTML = '<div class="stat-grid" style="grid-template-columns:repeat(2,1fr)">' +
          stat("total characters", chars) + stat("excluding blanks", noSpace) + stat("English words", words) + stat("number of lines", lines) +
          stat("paragraph", paras) + stat("contains blank characters", chars - noSpace) + "</div>";
      }
      ta.addEventListener("input", calc);
      $("#wc-count").addEventListener("click", calc);
      $("#wc-clear").addEventListener("click", function () { ta.value = ""; out.innerHTML = ""; });
    }
    if (kind === "case") {
      var ci = $("#case-input"), co = $("#case-out");
      function run() {
        var v = ci.value, res = v;
        var mode = document.querySelector('input[name="case-mode"]:checked');
        if (mode) {
          if (mode.value === "upper") res = v.toUpperCase();
          else if (mode.value === "lower") res = v.toLowerCase();
          else if (mode.value === "title") res = v.toLowerCase().replace(/(^|[\s.。!！?？])[a-z]/g, function (m) { return m.toUpperCase(); });
          else if (mode.value === "sentence") res = v.toLowerCase().replace(/^[a-z]/, function (m) { return m.toUpperCase(); });
        }
        co.textContent = res;
      }
      ci.addEventListener("input", run);
      $all('input[name="case-mode"]').forEach(function (r) { r.addEventListener("change", run); });
      $("#case-run").addEventListener("click", run);
      $("#case-copy").addEventListener("click", function () { copyText(co.textContent); });
    }
    if (kind === "clean") {
      var cli = $("#clean-input"), clo = $("#clean-out");
      function run() {
        var v = cli.value, t = v.replace(/\r/g, "");
        var m1 = $("#clean-space"), m2 = $("#clean-newline"), m3 = $("#clean-repeat");
        if (m1.checked) t = t.replace(/[ \t\u3000\u00A0]+/g, " ");
        if (m3.checked) t = t.replace(/[ ]{2,}/g, " ");
        if (m2.checked) t = t.replace(/\n{2,}/g, "\n");
        t = t.replace(/^[\s]+/, "").replace(/[\s]+$/, "");
        clo.textContent = t;
      }
      cli.addEventListener("input", run);
      ["clean-space", "clean-newline", "clean-repeat"].forEach(function (id) { $("#" + id).addEventListener("change", run); });
      $("#clean-run").addEventListener("click", run);
      $("#clean-copy").addEventListener("click", function () { copyText(clo.textContent); });
    }
    if (kind === "password") {
      var plen = $("#pw-len"), ppw = $("#pw-out");
      function gen() {
        var len = Math.max(6, Math.min(64, parseInt(plen.value, 10) || 16));
        var lower = "abcdefghijkmnopqrstuvwxyz", upper = "ABCDEFGHJKLMNPQRSTUVWXYZ", digits = "23456789", sym = "!@#$%^&*()-_=+[]{};:,.?";
        var pool = lower + upper + digits + sym, out = "";
        out += lower[Math.floor(Math.random() * lower.length)];
        out += upper[Math.floor(Math.random() * upper.length)];
        out += digits[Math.floor(Math.random() * digits.length)];
        out += sym[Math.floor(Math.random() * sym.length)];
        for (var i = out.length; i < len; i++) out += pool[Math.floor(Math.random() * pool.length)];
        out = out.split("").sort(function () { return 0.5 - Math.random(); }).join("");
        ppw.textContent = out.slice(0, len);
      }
      $("#pw-gen").addEventListener("click", gen);
      $("#pw-copy").addEventListener("click", function () { copyText(ppw.textContent); });
      gen();
    }
    if (kind === "random") {
      var rmode = $("#r-mode"), rlist = $("#r-list"), rn = $("#r-n"), rout = $("#r-out");
      function run() {
        var mode = rmode.value;
        if (mode === "list") {
          var arr = rlist.value.split(/\n|,|、/).map(function (s) { return s.trim(); }).filter(Boolean);
          var n = Math.min(parseInt(rn.value, 10) || 1, arr.length);
          var picked = [], copy = arr.slice();
          for (var i = 0; i < n && copy.length; i++) { var j = Math.floor(Math.random() * copy.length); picked.push(copy.splice(j, 1)[0]); }
          rout.textContent = picked.join("、");
        } else {
          var min = parseInt($("#r-min").value, 10) || 1, max = parseInt($("#r-max").value, 10) || 6;
          var cnt = Math.min(parseInt(rn.value, 10) || 1, 20), nums = [];
          for (var k = 0; k < cnt; k++) nums.push(Math.floor(Math.random() * (max - min + 1)) + min);
          rout.textContent = nums.join("、");
        }
      }
      rmode.addEventListener("change", function () {
        var isList = rmode.value === "list";
        $("#r-list-wrap").style.display = isList ? "" : "none";
        $("#r-range-wrap").style.display = isList ? "none" : "";
      });
      $("#r-run").addEventListener("click", run);
      $("#r-copy").addEventListener("click", function () { copyText(rout.textContent); });
    }
  }

  /* ---------- My Favorite Page ---------- */
  function renderFavList() {
    var host = $("#fav-list");
    if (!host) return;
    var list = getFavs();
    if (!list.length) {
      host.innerHTML = '<div class="fav-empty">has not been collected yet. Go to the ♡ on the dot symbol on the category page and it will be collected here. </div>';
      return;
    }
    var byUrl = { symbol: "symbols/index.html", emoji: "emoji/index.html", kaomoji: "kaomoji/index.html", blank: "blank/index.html", font: "font/index.html" };
    var html = '<div class="sym-grid">';
    list.forEach(function (it, idx) {
      html += '<div class="sym-item" role="button" tabindex="0" data-copy="' + escapeHtml(it.char) + '">' +
        '<span class="sym-char">' + escapeHtml(it.char) + "</span>" +
        (it.name ? '<span class="sym-name">' + escapeHtml(it.name) + "</span>" : "") +
        (byUrl[it.type] ? '<a class="sym-name" href="' + BASE + byUrl[it.type] + '" style="color:var(--brand)">' + escapeHtml(it.type) + " →</a>" : "") +
        '<span class="fav-heart on" data-rm-fav="' + idx + '" title="Cancel favorite">♥</span></div>';
    });
    html += "</div>";
    host.innerHTML = html;
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    bindHeader();
    bindFilter();
    if ($("#search-results")) renderHomeSearch();
    if ($("#tool")) bindTool();
    if ($("#font-input") && $("#font-output")) {
      $("#font-input").addEventListener("input", function () { renderFonts(this.value); });
      var fb = $("#font-run");
      if (fb) fb.addEventListener("click", function () { renderFonts($("#font-input").value); });
    }
    if ($("#nick-output")) {
      var ng = $("#nick-game");
      if (ng) ng.addEventListener("change", renderNickname);
      var ns = $("#nick-style");
      if (ns) ns.addEventListener("change", renderNickname);
      var nb = $("#nick-base");
      if (nb) nb.addEventListener("input", renderNickname);
      var nrun = $("#nick-run");
      if (nrun) nrun.addEventListener("click", renderNickname);
      renderNickname();
    }
    if ($("#fav-list")) renderFavList();
  });
    if ($("#homeq")) {
      var hq = $("#homeq");
      var hb = $("#homeSearchBtn");
      function homeGo() { var v = hq.value.trim(); if (v) window.location.href = BASE + "index.html?q=" + encodeURIComponent(v); }
      if (hb) hb.addEventListener("click", homeGo);
      hq.addEventListener("keydown", function (e) { if (e.key === "Enter") homeGo(); });
    }
})();
