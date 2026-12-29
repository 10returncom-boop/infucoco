/* infucoco site-wide interaction: golden sayings, spiritual healing, game library, independent games, card flipping and shortcut components */
(function(){
  "use strict";

/* Site root directory: No matter which layer the page is at, or it is opened with file://, the link can be correctly assembled */
const ROOT = (function(){
  const s = document.currentScript || document.querySelector('script[src$=\"infucoco-app.js\"]');
  return s ? s.src.replace(/[^/]*$/, "").replace(/js\/$/, "") : "";
})();


  function toast(msg){
    let el = document.getElementById("toast");
    if(!el){
      el = document.createElement("div");
      el.id = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 1600);
  }


  function initHeaderActions(){
    const inner = document.querySelector(".header-inner");
    const nav = document.querySelector(".nav-links");
    if(!inner || !nav || inner.querySelector(".nav-actions")) return;

    const actions = document.createElement("div");
    actions.className = "nav-actions";
    actions.innerHTML = `
      <div class="popover-wrap">
        <button class="icon-btn" id="tools-btn" type="button" title="Menu menu" aria-label="Menu menu">menu</button>
        <div class="popover-dropdown" id="tools-pop">
          <div class="popover-dropdown__head"><span class="popover-dropdown__title">Quick jump</span><button class="icon-btn" id="pop-close" type="button" style="width:32px;height:32px" aria-label="Close">×</button></div>
          <div class="popover-dropdown__grid">
            <a class="popover-dropdown__link" href="${ROOT}ai-prompt-atlas/index.html" style="grid-column:1/-1">infucoco AI command library</a>
            <a class="popover-dropdown__link" href="${ROOT}quotes.html">Quotes</a>
            <a class="popover-dropdown__link" href="${ROOT}stories.html">Stories</a>
            <a class="popover-dropdown__link" href="${ROOT}game-hub/index.html">Game</a>
            <a class="popover-dropdown__link" href="${ROOT}quiz.html">Healing the Spirit</a>
            <a class="popover-dropdown__link" href="${ROOT}gallery.html">infu world</a>
            <a class="popover-dropdown__link" href="${ROOT}stickers.html">Digital items</a>
            <a class="popover-dropdown__link" href="${ROOT}member.html">Member</a>
            <a class="popover-dropdown__link" href="${ROOT}about.html">About</a>
            <div class="popover-dropdown__title" style="grid-column:1/-1;margin:10px 0 2px">Tool treasure chest</div>
            <a class="popover-dropdown__link" href="${ROOT}infucoco-iconlib/index.html">Special symbols</a>
            <a class="popover-dropdown__link" href="${ROOT}infucoco-iconlib/emoji/index.html">Emoji</a>
            <a class="popover-dropdown__link" href="${ROOT}infucoco-iconlib/kaomoji/index.html">Kaomoji</a>
            <a class="popover-dropdown__link" href="${ROOT}infucoco-iconlib/blank/index.html">Blank separated</a>
            <a class="popover-dropdown__link" href="${ROOT}infucoco-iconlib/font/index.html">Fancy font</a>
            <a class="popover-dropdown__link" href="${ROOT}infucoco-iconlib/text-tools/index.html">Text Tools</a>
            <div class="popover-dropdown__title" style="grid-column:1/-1;margin:10px 0 2px">Sister site</div>
            <a class="popover-dropdown__link sis" href="${ROOT}game-hub/index.html">Game Chase</a>
            <a class="popover-dropdown__link sis" href="${ROOT}ai-prompt-atlas/index.html">AI command library</a>
            <a class="popover-dropdown__link sis" href="${ROOT}index.html#sisters">Sister site</a>
          </div>
        </div>
      </div>`;
    nav.insertAdjacentElement("afterend", actions);

    const toolsBtn = actions.querySelector("#tools-btn");
    const pop = actions.querySelector("#tools-pop");
    const close = actions.querySelector("#pop-close");

    toolsBtn.addEventListener("click", e => { e.stopPropagation(); pop.classList.toggle("open"); });
    close.addEventListener("click", () => pop.classList.remove("open"));
    document.addEventListener("click", e => { if(!pop.contains(e.target) && e.target !== toolsBtn) pop.classList.remove("open"); });
  }

  function copyText(text){
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(() => toast("The golden sentence has been copied")).catch(() => fallbackCopy(text));
    }else{
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text){
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); toast("The golden sentence has been copied"); }
    catch(e){ toast("The golden sentence has been copied"); }
    ta.remove();
  }
  function shareQuote(text){
    const payload = { title: document.title, text: text, url: location.href };
    if(navigator.share){ navigator.share(payload).catch(() => {}); return; }
    copyText(text); toast("Copied, can be pasted and shared");
  }

  /* ===== Golden sentence: change one sentence, copy ===== */
  function initQuotes(){
    const today = document.getElementById("q-today");
    const list = document.getElementById("q-list");
    if(!today || !list) return;

    const cards = [...list.querySelectorAll(".card-b")];
    const texts = cards.map(card => {
      const p = card.querySelector("p");
      return p ? p.textContent.trim().replace(/^「|」$/g, "") : "";
    }).filter(Boolean);

    const main = document.getElementById("q-main");
    const row = document.createElement("div");
    row.className = "btn-row center";
    row.style.marginTop = "18px";
    row.innerHTML = `<button class="btn o" id="quote-share">Share</button>
      <button class="btn o" id="quote-next">Change a golden sentence</button>
      <button class="btn dark" id="quote-copy">Copy the quote</button>`;
    main.insertAdjacentElement("afterend", row);

    let current = today.textContent.trim().replace(/^「|」$/g, "");
    if(!texts.includes(current)) texts.unshift(current);

    document.getElementById("quote-next").addEventListener("click", () => {
      let next = current;
      while(next === current && texts.length > 1){
        next = texts[Math.floor(Math.random() * texts.length)];
      }
      current = next;
      today.textContent = current;
      today.parentElement.classList.remove("quiz-fade");
      void today.parentElement.offsetWidth;
      today.parentElement.classList.add("quiz-fade");
      toast("Change to a new sentence");
    });
    document.getElementById("quote-copy").addEventListener("click", () => copyText("「" + current + "」"));
    document.getElementById("quote-share").addEventListener("click", () => shareQuote("「" + current + "」"));

    /* The golden sentence card only retains the golden sentence text, without numbers, copy and share buttons */

    /* ===== Golden sentence pagination: one page for every 10 sentences ===== */
    const PER_PAGE = 15;
    const totalPages = Math.max(1, Math.ceil(cards.length / PER_PAGE));
    let page = 1;
    let pager = document.getElementById("q-pager");
    if(!pager){
      pager = document.createElement("nav");
      pager.className = "quote-pager";
      pager.setAttribute("aria-label", "Golden Sentence Pagination");
      list.insertAdjacentElement("afterend", pager);
    }

    function renderCards(){
      const start = (page - 1) * PER_PAGE;
      const end = start + PER_PAGE;
      cards.forEach((card, i) => {
        card.style.display = (i >= start && i < end) ? "" : "none";
      });
    }
    function renderPager(){
      pager.innerHTML = "";
      const prev = document.createElement("button");
      prev.className = "btn dark qp-btn";
      prev.textContent = "Previous page";
      prev.disabled = page === 1;
      prev.addEventListener("click", () => goPage(page - 1));
      pager.appendChild(prev);

      for(let n = 1; n <= totalPages; n++){
        const b = document.createElement("button");
        b.className = "qp-num" + (n === page ? " active" : "");
        b.textContent = n;
        b.setAttribute("aria-label", `Page ${n}`);
        b.addEventListener("click", () => goPage(n));
        pager.appendChild(b);
      }

      const next = document.createElement("button");
      next.className = "btn dark qp-btn";
      next.textContent = "Next page";
      next.disabled = page === totalPages;
      next.addEventListener("click", () => goPage(page + 1));
      pager.appendChild(next);
    }
    function goPage(n){
      page = Math.min(totalPages, Math.max(1, n));
      renderCards();
      renderPager();
      list.scrollIntoView({behavior: "smooth", block: "start"});
    }
    renderCards();
    renderPager();
  }

  /* ===== Spiritual Healing: Single question process, scoring, results and retest ===== */
  const QUIZ = {
    questions: [
      {q:"Where do you most want to be at this moment?", options:[
        {label:"A small meadow under the moonlight", cat:"star"}, {label:"A warm cafe", cat:"tea"},
        {label:"In an open book", cat:"book"}, {label:"On soft clouds", cat:"season"}]},
      {q:"What are you secretly looking forward to?", options:[
        {label:"Be hugged well", cat:"tea"}, {label:"Be quiet alone", cat:"book"},
        {label:"Have a little adventure", cat:"star"}, {label:"Start again", cat:"season"}]},
      {q:"What if you could make a wish today?", options:[
        {label:"Have a good sleep", cat:"tea"}, {label:"Read a good book", cat:"book"},
        {label:"Look at the stars", cat:"star"}, {label:"Go to the beach for a walk", cat:"season"}]},
      {q:"Which feeling do you miss the most?", options:[
        {label:"Surrounded by warmth", cat:"tea"}, {label:"Concentrated satisfaction", cat:"book"},
        {label:"romantic throbbing", cat:"star"}, {label:"fresh start", cat:"season"}]},
      {q:"How do you most want to spend your weekend?", options:[
        {label:"Drinking coffee at home", cat:"tea"}, {label:"Going to the library for half a day", cat:"book"},
        {label:"Go up the mountain to see the night view", cat:"star"}, {label:"Go for an outing in the suburbs", cat:"season"}]}
    ],
    results: {
      star:{title:"Starlight Healing", name:"You need a starry sky", text:"Your heart needs romance and tranquility. Go watch a sunset, count the stars for a night, or write a letter to the future, and let yourself sink into tenderness.", url:"quiz-star.html"},
      tea:{title:"Warm Tea Healing", name:"You need a warm hug", text:"You long for warmth and being held. Make a cup of hot drink, wrap a blanket, or lie next to the person you like, and let the heat dilute the fatigue.", url:"quiz-tea.html"},
      book:{title:"Book Therapy", name:"You need some time alone", text:"Your heart needs quietness and dialogue. Reading a book, writing a paragraph, or just being in a daze are the best gifts for yourself.", url:"quiz-book.html"},
      season:{title:"Four Seasons Healing", name:"You need a new start", text:"You are preparing to transform. Go for a walk, plant a pot of flowers, or tidy up the room, and let the sense of ritual help you welcome your new self.", url:"quiz-season.html"}
    }
  };

  function initQuiz(){
    const wrap = document.querySelector(".quiz-wrap");
    if(!wrap || document.body.dataset.page !== "quiz") return;
    const existing = wrap.querySelector(".quiz-card");
    existing.style.display = "none";
    const staticGrid = document.querySelector(".quiz-wrap + .grid.g2");
    if(staticGrid) staticGrid.style.display = "none";

    const mount = document.createElement("div");
    mount.id = "quiz-mount";
    mount.className = "quiz-wrap";
    wrap.insertAdjacentElement("afterend", mount);

    let qn = 0, scores = {star:0, tea:0, book:0, season:0};

    function startScreen(){
      mount.innerHTML = `<div class="quiz-card quiz-result">
        <img class="quiz-start-img" src="assets/webp/infucoco_quiz_start_healing.webp" alt="infucoco is sitting among the starlight grassland, hot tea cups, books and spring flowers, waiting for you to choose the healing at this moment" loading="lazy" width="1024" height="768">
        <h3>What kind of healing do you need today? </h3>
        <p>Follow your intuition and read the five scenes, and find the option closest to you at the moment.<br>After that, you can ask <a href="https://10return.com" target="_blank" rel="noopener" class="quiz-nian">Read it ten times</a> and how to interpret it....</p>
        <button class="btn o" id="quiz-start">Start spiritual healing</button></div>`;
      document.getElementById("quiz-start").addEventListener("click", startQuiz);
    }

    function startQuiz(){
      qn = 0; scores = {star:0, tea:0, book:0, season:0};
      renderQuestion();
    }

    function renderQuestion(){
      const q = QUIZ.questions[qn];
      const pct = Math.round((qn / QUIZ.questions.length) * 100);
      mount.innerHTML = `<div class="quiz-progress"><div style="width:${pct}%"></div></div>
        <div class="quiz-card quiz-fade">
          <div class="quiz-q">Q${qn + 1}．${q.q}</div>
          ${q.options.map((o, i) => `<button class="quiz-opt" data-cat="${o.cat}">${o.label}</button>`).join("")}
        </div>`;
      mount.querySelectorAll(".quiz-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          btn.classList.add("picked");
          mount.querySelectorAll(".quiz-opt").forEach(x => x.disabled = true);
          scores[btn.dataset.cat]++;
          setTimeout(() => { qn++; qn < QUIZ.questions.length ? renderQuestion() : renderResult(); }, 420);
        });
      });
    }

    function renderResult(){
      const order = ["star", "tea", "book", "season"];
      let winner = order[0];
      order.forEach(k => { if(scores[k] > scores[winner]) winner = k; });
      const r = QUIZ.results[winner];
      mount.innerHTML = `<div class="quiz-progress"><div style="width:100%"></div></div>
        <div class="quiz-card quiz-result quiz-fade">
          <span class="quiz-tag">${r.title}</span>
          <h3>${r.name}</h3><p>${r.text}</p>
          <div class="btn-row center">
            <a class="btn o" href="${r.url}">View full results</a>
            <button class="btn dark" id="quiz-retry">Test again</button>
          </div>
        </div>`;
      document.getElementById("quiz-retry").addEventListener("click", startScreen);
    }

    startScreen();
  }

  /* ===== Game library: 7 cards and classification filters ===== */
  function initGamesList(){
    const grid = document.getElementById("game-grid");
    if(!grid || !window.INFU_GAMES) return;
    const title = document.querySelector(".section-title h2");
    if(title) title.innerHTML = "Seven <span class=\"rl\">healing games</span>";
    const lead = document.querySelector(".section-title .lead");
    if(lead) lead.textContent = "Seven game themed poems, click on the card to enter the exclusive scene.";

    const cats = [
      ["all", "all"], ["react", "reaction"], ["fable", "story"],
      ["pet", "healing"], ["arcade", "play"]
    ];
    const toolbar = document.createElement("div");
    toolbar.className = "game-filter-row";
    toolbar.innerHTML = cats.map(([key, label], i) => `<button class="btn filter-chip ${i === 0 ? "on" : ""}" data-cat="${key}">${label}</button>`).join("");
    grid.insertAdjacentElement("beforebegin", toolbar);

    grid.innerHTML = window.INFU_GAMES.map(g => `
      <a class="game-card" data-cat="${g.cat}" href="play.html@g=${g.id}.html">
        <div class="game-thumb" style="background-image:url('${g.img}')"><span class="gcat">${g.catLabel}</span></div>
        <div class="game-info"><h4>${g.title}</h4><p><span>${g.poem[0]}</span><br><span>${g.poem[1]}</span></p></div>
      </a>`).join("");

    toolbar.addEventListener("click", e => {
      const btn = e.target.closest(".filter-chip"); if(!btn) return;
      toolbar.querySelectorAll(".filter-chip").forEach(x => x.classList.remove("on"));
      btn.classList.add("on");
      const cat = btn.dataset.cat;
      grid.querySelectorAll(".game-card").forEach(card => {
        card.style.display = (cat === "all" || card.dataset.cat === cat) ? "" : "none";
      });
    });
  }

  /* ===== Independent game page: load the corresponding interactive engine ===== */
  function initStandaloneGame(){
    const path = location.pathname;
    const match = path.match(/g=(g\d+)/i);
    if(!match) return;
    const game = (window.INFU_GAMES || []).find(g => g.id.toLowerCase() === match[1].toLowerCase());
    if(!game || !window.INFU_ENGINES) return;

    const stage = document.querySelector(".game-stage");
    if(!stage) return;
    const backRow = stage.querySelector(".btn-row.center");
    const cta = document.createElement("div");
    cta.className = "game-play-cta";
    cta.innerHTML = `<button class="btn o" id="game-start">Start game</button>
      <button class="btn dark" id="game-about">View poem</button>`;
    const mount = document.createElement("div");
    mount.className = "game-arena-mount";
    const status = document.createElement("div");
    status.className = "game-status";
    if(backRow){ backRow.insertAdjacentElement("beforebegin", cta); backRow.insertAdjacentElement("beforebegin", mount); backRow.insertAdjacentElement("beforebegin", status); }
    else{ stage.append(cta, mount, status); }

    const poem = stage.querySelector(".game-scene-poem, .game-poem, .game-note");
    const stageImg = stage.querySelector(":scope > img");
    const oldToolbar = stage.querySelector(":scope > .g-toolbar");
    const aboutBtn = document.getElementById("game-about");
    aboutBtn.addEventListener("click", () => {
      if(poem) poem.scrollIntoView({behavior:"smooth", block:"center"});
    });

    let engine = null;
    document.getElementById("game-start").addEventListener("click", () => {
      if(engine && engine.stop) engine.stop();
      const factory = window.INFU_ENGINES[game.engine];
      if(!factory){ status.textContent = "This game engine has not been loaded yet."; return; }
      if(stageImg) stageImg.style.display = "none";
      if(oldToolbar) oldToolbar.style.display = "none";
      engine = factory(game);
      status.textContent = "Game in progress...";
      engine.start(mount, score => { status.textContent = `Current score: ${score}`; }, score => { status.textContent = `This round is over, score ${score}.`; });
    });
  }

  /* ===== Story Card: Touch Click to Flip ===== */
  function initStoriesFlip(){
    document.querySelectorAll(".flip-wrap").forEach(wrap => {
      wrap.addEventListener("click", () => wrap.classList.toggle("turn"));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderActions();
    initQuotes();
    initQuiz();
    initGamesList();
    initStandaloneGame();
    initStoriesFlip();
  });
})();
(function(){var b=document.getElementById("nav-tool-btn"),f=document.getElementById("nav-tool-frame");if(!b||!f)return;b.addEventListener("click",function(e){e.stopPropagation();var o=f.classList.toggle("open");b.classList.toggle("open",o);b.setAttribute("aria-expanded",o?"true":"false");});document.addEventListener("click",function(e){if(!f.contains(e.target)&&e.target!==b){f.classList.remove("open");b.classList.remove("open");b.setAttribute("aria-expanded","false");}});document.addEventListener("keydown",function(e){if(e.key==="Escape"){f.classList.remove("open");b.classList.remove("open");b.setAttribute("aria-expanded","false");}});})();
/* Tool drop-down: If there is an embedded box, the box will be loaded and scrolled; if there is no frame, it will be routed to the homepage embedded box (the entire site will enter the box uniformly) */
(function(){
  var links = document.querySelectorAll('.nav-tool-frame a');
  for (var i = 0; i < links.length; i++) {
    (function(a){
      a.addEventListener('click', function(e){
        var href = a.getAttribute('href');
        var ifr = document.getElementById('tool-embed-iframe');
        if (ifr) {
          e.preventDefault();
          ifr.setAttribute('src', href);
          var s = document.getElementById('tool-embed');
          if (s) { s.scrollIntoView({behavior:'smooth', block:'start'}); }
        } else {
          e.preventDefault();
          location.href = 'index.html?tool=' + encodeURIComponent(href) + '#tool-embed';
        }
      });
    })(links[i]);
  }
})();
/* Home page: read ?tool=, load the corresponding tool into the embedded box and scroll */
(function(){
  var ifr = document.getElementById('tool-embed-iframe');
  if (!ifr) { return; }
  var m = location.search.match(/[?&]tool=([^&]+)/);
  if (m) {
    ifr.setAttribute('src', decodeURIComponent(m[1]));
    var s = document.getElementById('tool-embed');
    if (s) { setTimeout(function(){ s.scrollIntoView({behavior:'auto', block:'start'}); }, 80); }
  }
})();
/* Healing / Digital Peripheral Pull-down Closure (2026-10-29) */
(function () {
  function closeAll(except) {
    document.querySelectorAll('.nav-dd-panel.open').forEach(function (p) {
      var w = p.closest('.nav-dd');
      if (w !== except) {
        p.classList.remove('open');
        var b = w.querySelector('.nav-dd-btn');
        if (b) { b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
      }
    });
    var tf = document.getElementById('nav-tool-frame'), tb = document.getElementById('nav-tool-btn');
    if (tf) tf.classList.remove('open');
    if (tb) { tb.classList.remove('open'); tb.setAttribute('aria-expanded', 'false'); }
    if (!document.querySelector('.nav-dd-panel.open')) {
      document.querySelectorAll('.nav-links').forEach(function (n) { n.classList.remove('dd-open'); });
    }
  }
  document.querySelectorAll('.nav-dd').forEach(function (w) {
    var b = w.querySelector('.nav-dd-btn'), p = w.querySelector('.nav-dd-panel');
    if (!b || !p) return;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      closeAll(w);
      var open = !p.classList.contains('open');
      p.classList.toggle('open', open);
      b.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var n = w.closest('.nav-links');
        if (n) n.classList.add('dd-open');
      }
    });
  });
  document.addEventListener('click', function () { closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();
/* ===== Sister station: orange and purple three keys (panel + lower right floating menu) 2026-12-22 ===== */
(function () {
  var R = (function () {
    var s = document.querySelector('script[src$=\"infucoco-app.js\"]');
    return s ? s.src.replace(/[^/]*$/, '').replace(/js\/$/, '') : '';
  })();
  var ITEMS = [
    { n: 'Game Chase Chase', h: R + 'game-hub/index.html' },
    { n: 'AI command library', h: R + 'ai-prompt-atlas/index.html' },
    { n: 'Sisters', h: R + 'index.html#sisters' }
  ];
  function injectCss() {
    if (document.getElementById('sis-style')) return;
    var st = document.createElement('style');
    st.id = 'sis-style';
    st.textContent = [
      '.popover-dropdown__link.sis{background:linear-gradient(135deg,#E36B00 0%,#C2539A 55%,#5B3E9E 100%)!important;border:1px solid rgba(255,255,255,.38)!important;box-shadow:0 4px 10px rgba(120,40,90,.45),0 1px 3px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.35),inset 0 -2px 4px rgba(0,0,0,.22)!important;color:#fff!important;font-weight:900;text-shadow:0 1px 2px rgba(0,0,0,.35)!important}',
      '.popover-dropdown__link.sis:hover{background:linear-gradient(135deg,#F07F1A 0%,#D2639F 55%,#6B4BAE 100%)!important;filter:brightness(1.06);transform:translateY(-1px) scale(1.03)}',
      '.float-actions .nav-list a.sis-float{background:linear-gradient(135deg,#E36B00 0%,#C2539A 55%,#5B3E9E 100%);color:#fff;box-shadow:0 6px 18px rgba(120,40,90,.45),inset 0 1px 0 rgba(255,255,255,.32);border:1px solid rgba(255,255,255,.28);text-shadow:0 1px 2px rgba(0,0,0,.35)}',
      '.float-actions .nav-list a.sis-float:hover{background:linear-gradient(135deg,#F07F1A 0%,#D2639F 55%,#6B4BAE 100%)}',
      '.float-actions .nav-list a.sis-sep{margin-top:8px}'
    ].join('');
    document.head.appendChild(st);
  }
  function initFloat() {
    var list = document.querySelector('#float-nav .nav-list');
    if (!list || list.querySelector('.sis-float')) return;
    ITEMS.forEach(function (it, i) {
      var a = document.createElement('a');
      a.className = 'sis-float' + (i === 0 ? ' sis-sep' : '');
      a.href = it.h;
      a.textContent = it.n;
      if (it.h.indexOf('index.html#sisters') === -1) { a.target = '_blank'; a.rel = 'noopener'; }
      list.appendChild(a);
    });
  }
  function boot() { injectCss(); initFloat(); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
})();