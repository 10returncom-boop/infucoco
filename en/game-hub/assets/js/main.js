/* ============================================================
   infucoco遊戲追追追追｜電玩無止境 — 全站 JS
   ============================================================ */

/* ===== MegaMenu Toggle ===== */
(function(){
  var mt = document.getElementById('megaToggle');
  var mp = document.getElementById('megaPanel');
  if(!mt || !mp) return;
  mt.addEventListener('click', function(){
    mp.classList.toggle('open');
    mt.classList.toggle('open');
  });
  // 手機：megamenu 內快速導覽點擊後自動關閉面板
  document.querySelectorAll('.mega-quick a').forEach(function(a){
    a.addEventListener('click', function(){
      mp.classList.remove('open');
      mt.classList.remove('open');
    });
  });
})();

/* ===== Industry Chain Data ===== */
var CHAIN = [
  {
    cls:'c-up', name:'UpstreamHardwareLayer', en:'UpstreamHardware',
    items:['Chip processor','Game console','Peripheral equipment','Display/Projection']
  },
  {
    cls:'c-mid', name:'MidstreamContentLayer', en:'MidstreamContent',
    items:['GameDevelopment','GamePublishing','DigitalPlatform','MobileGames']
  },
  {
    cls:'c-down', name:'DownstreamPathLayer', en:'DownstreamDistribution',
    items:['EsportsArena/InternetCafe','GameStore','ThemePark','Secondhand/AuctionPlatform']
  },
  {
    cls:'c-eco', name:'EcosystemSupportLayer', en:'EcosystemSupport',
    items:['esports','live streaming','payment/stored value','regulations/education']
  }
];

/* ===== 最新遊戲 ===== */
var WORKS = [
  {icon:'💥', cls:'ph1', title:'BrickBreaker (Advanced)', href:'games/esports-oriented-games/brick-breaker-advanced.html', tags:['Arcade','Classic'], desc:'ClassicBrickBreakerAdvancedEdition, home run combos to challenge high scores. '},
  {icon:'💣', cls:'ph2', title:'minesweeper (advanced)', href:'games/esports-oriented-games/minesweeper-advanced-arcade.html', tags:['puzzle','classic'], desc:'ClassicMinesweeperAdvancedEdition, a test of logical reasoning. '},
  {icon:'🏰', cls:'ph3', title:'TowerDefenseLine', href:'games/subscription-game-service/tower-defense-line.html', tags:['Strategy','TowerDefense'], desc:'TOWERLINES — Deploy defense lines to resist waves of attacks. '},
  {icon:'🐍', cls:'ph4', title:'Snake (Advanced)', href:'games/retail-boxed-games/snake-advanced-arena.html', tags:['Arcade','Advanced'], desc:'Advanced version of classicSnake, with faster pace and more changes. '},
  {icon:'🔢', cls:'ph5', title:'2048 (Advanced)', href:'games/free-to-play/2048-advanced-mode.html', tags:['Puzzle','Advanced'], desc:'Number merge classic, advanced mode tests your strategy. '},
  {icon:'🧱', cls:'ph6', title:'Tetris (Advanced)', href:'games/free-to-play/tetris-advanced-blocks.html', tags:['Puzzle','Advanced'], desc:'Advanced version of classic blocks, challenge higher elimination scores. '},
  {icon:'🚀', cls:'ph7', title:'SpaceShooter (Advanced)', href:'games/retail-boxed-games/space-shooter-advanced.html', tags:['Arcade','Advanced'], desc:'Advanced version of space fighter, full firepower to face enemy ships. '},
  {icon:'🏃', cls:'ph8', title:'ParkourJump (Advanced)', href:'games/retail-boxed-games/endless-runner-advanced.html', tags:['Arcade','Advanced'], desc:'Advanced version of Endless Parkour, testing your reaction and rhythm. '},
  {icon:'🃏', cls:'ph9', title:'MemoryMatch (Advanced)', href:'games/indie-developed-games/memory-match-advanced.html', tags:['Memory','Advanced'], desc:'Advanced version of flop memory, exercise your short-term memory. '},
  {icon:'🔢', cls:'ph10', title:'Sudoku (Advanced)', href:'games/free-to-play/sudoku-advanced-puzzle.html', tags:['Puzzle','Advanced'], desc:'SudokuAdvancedEdition, the ultimate test of logical thinking. '}
];

/* ===== Render Industry Chain ===== */
(function(){
  var el = document.getElementById('chainGrid');
  if(!el) return;
  el.innerHTML = CHAIN.map(function(c){
    return '<div class=\"chain-card reveal '+c.cls+'\">'+
      '<h4>'+c.name+'</h4>'+
      '<div class=\"en\">'+c.en+'</div>'+
      '<ul class=\"sub-list\">'+
        c.items.map(function(it){return '<li>'+it+'</li>'}).join('')+
      '</ul></div>';
  }).join('');
})();

/* ===== Render Works Wall ===== */
(function(){
  var el = document.getElementById('worksGrid');
  if(!el) return;
  el.innerHTML = WORKS.map(function(w){
    return '<a class=\"work-card reveal\" href=\"'+w.href+'\">'+
      '<div class=\"work-inner\">'+
        '<div class=\"work-face work-front\">'+
          '<div class=\"ph '+w.cls+'\"></div>'+
          '<div class=\"wc-label\">'+
            '<h4>'+w.title+'</h4>'+
            '<div class=\"tags\">'+w.tags.map(function(t,j){
              return '<span class=\"tag'+(j===1?' v':'')+'\">'+t+'</span>';
            }).join('')+'</div>'+
          '</div>'+
        '</div>'+
        '<div class=\"work-face work-back\">'+
          '<h4>'+w.title+'</h4>'+
          '<p>'+w.desc+'</p>'+
          '<div class=\"tags\">'+w.tags.map(function(t,j){
            return '<span class=\"tag'+(j===1?' v':'')+'\">'+t+'</span>';
          }).join('')+'</div>'+
        '</div>'+
      '</div>'+
    '</a>';
  }).join('');
})();

/* ===== CountUp Animation ===== */
function countUp(el){
  var target = +el.dataset.count;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches){
    el.textContent = target; return;
  }
  var t0=null, dur=1400;
  function step(ts){
    if(!t0) t0=ts;
    var p=Math.min((ts-t0)/dur,1);
    var e=1-Math.pow(1-p,3);
    el.textContent = Math.round(target*e);
    if(p<1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ===== Reveal on Scroll ===== */
(function(){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(countUp);
        if(e.target.hasAttribute('data-count')) countUp(e.target);
        io.unobserve(e.target);
      }
    });
  },{threshold:.15});
  // Observe after dynamic content rendered
  setTimeout(function(){
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  },50);
})();

/* Hero KPI immediate count */
window.addEventListener('load', function(){
  setTimeout(function(){
    document.querySelectorAll('.kpi-num[data-count]').forEach(countUp);
  },300);
});

/* ===== Treemap Playground ===== */
var GAME_CATS = [
  {t:"BuyoutProducts", c:"#e6354a", bg:"arcade-action-arena.webp", g:[
    ["retail-boxed-games/snake-classic-arcade.html","🐍","Snake"],["retail-boxed-games/snake-advanced-arcade.html","🐍","Snake (Enter)"],
    ["retail-boxed-games/space-war-arcade.html","🚀","SpaceWar"],["retail-boxed-games/space-shooter-classic.html","🚀","SpaceShooter"],["retail-boxed-games/space-shooter-advanced.html","🚀","SpaceShooter (Advanced)"],
    ["retail-boxed-games/interstellar-shooter-arcade.html","👾","InterstellarShooter"],["retail-boxed-games/dodge-meteor-arcade.html","☄️","DodgeMeteor"],
    ["retail-boxed-games/extreme-jump-arcade.html","🦘","ExtremeJump"],["retail-boxed-games/endless-runner-classic.html","🏃","EndlessParkour"],[" retail-boxed-games/parkour-jump-runner.html","🏃","ParkourJump"],["retail-boxed-games/endless-runner-advanced.html","🏃","ParkourJump (Enter)"],
    ["retail-boxed-games/rocket-racer-speed.html","🏎️","RocketRacer"],["retail-boxed-games/pinball-table-classic.html","🔮","PinballTable"],
    ["retail-boxed-games/flappy-flight-classic.html","🐤","FlappyFlight"],["retail-boxed-games/flappy-bird-advanced.html","🐤","The stupid bird flies first"],
    ["retail-boxed-games/stealth-master-arcade.html","🥷","StealthMaster"],["retail-boxed-games/bounce-ball-arcade.html","🟡","BounceBounce"],
    ["retail-boxed-games/catch-coin-arcade.html","🪙","Catch gold coins"],["retail-boxed-games/catch-water-drops.html","💧","Catch water drops"],["retail-boxed-games/catch-fruit-arcade.html","🍎","Catch fruit"],["retail-boxed-games/catch-ball-juggle.html","🤹","Catch fruit juggling"]
  ]},
  {t:"FreeF2P", c:"#f1c40f", bg:"puzzle-block-stack.webp", g:[
    ["free-to-play/2048-classic-puzzle.html","🔢","2048"],["free-to-play/2048-legacy-blocks.html","🔢","2048(old)"],["free-to-play/2048-advanced-mode.html","🔢","2048(advanced)"],
    ["free-to-play/number-slide-puzzle.html","🧩","NumberPuzzle"],["free-to-play/sliding-puzzle-classic.html","🧩","SlidingPuzzle"],["free-to-play/sliding-tile-puzzle.html","🧩","PuzzleSlider"],
    ["free-to-play/block-stack-classic.html","🧱","Jenga"],["free-to-play/tetris-classic-blocks.html","🧱","Tetris"],["free-to-play/tetris-advanced-blocks.html","🧱","Tetris (in)"],["free-to-play/block-stack-retro.html","🧱","Jenga"],
    ["free-to-play/sudoku-classic-puzzle.html","🔢","Sudoku"],["free-to-play/sudoku-advanced-puzzle.html","🔢","Sudoku (Advanced)"],
    ["free-to-play/sokoban-box-puzzle.html","📦","WarehouseFan"],["free-to-play/klotski-slide-puzzle.html","🚗","Huarongdao"]
  ]},
  {t:"SubscriptionService", c:"#3ddc84", bg:"chess-strategy-board.webp", g:[
    ["subscription-game-service/tic-tac-toe-ai.html","⭕","tic-tac-toeAI"],["subscription-game-service/tic-tac-toe-classic.html","⭕","tic-tac-toe"],
    ["subscription-game-service/gomoku-five-row.html","⚪","Gomoku"],["subscription-game-service/gomoku-vs-ai.html","🤖","GomokuAI"],["subscription-game-service/connect-four-game.html","⚪","FourBalls"],
    ["subscription-game-service/othello-reversi-board.html","⚫","Othello"],["subscription-game-service/tower-defense-line.html","🏰","TowerDefenseLine"]
  ]},
  {t:"NetworkOperation", c:"#ff8a5a", bg:"reaction-speed-limit.webp", g:[
    ["online-operated-games/reaction-test-classic.html","⚡","ReactionTest"],["online-operated-games/reaction-speed-challenge.html","⚡","Extremely fast reaction"],["online-operated-games/traffic-light-game.html","🚦","TrafficLight"],
    ["online-operated-games/whack-mole-classic.html","🐹","Whack-mole"],["online-operated-games/whack-mole-retro.html","🐹","Whack-mole (old)"],
    ["online-operated-games/swat-mosquito-game.html","🦟","SwattingMosquitoes"],["online-operated-games/target-practice-range.html","🎯","TargetPractice"],["online-operated-games/archery-target-challenge.html","🏹","Archery"]
  ]},
  {t:"Independent development", c:"#7c9bff", bg:"memory-match-cards.webp", g:[
    ["indie-developed-games/memory-match-classic.html","🃏","MemoryFlop"],["indie-developed-games/memory-match-advanced.html","🃏","MemoryMatch (Advanced)"],
    ["indie-developed-games/memory-sequence-challenge.html","🧠","MemorySequence"],
    ["indie-developed-games/simon-says-classic.html","🎹","SimonMemory"],["indie-developed-games/simon-rhythm-arcade.html","🎹","SimonRhythm"]
  ]},
  {t:"IP authorized adaptation", c:"#b07cff", bg:"eliminate-link-chain.webp", g:[
    ["ip-licensed-games/match-three-classic.html","🍬","XiaoXiaole"],["ip-licensed-games/jewel-match-quest.html","🍬","match-three-match-quest.html"],["ip-licensed-games/bubble-shooter-arcade.html","🫧","BubbleShooter"],
    ["ip-licensed-games/pair-link-arcade.html","🔗","Lianliankan"],["ip-licensed-games/mahjong-link-match.html","🀄","MahjongLianliankan"]
  ]},
  {t:"AdvertisingMonetization", c:"#ffd76a", bg:"table-luck-roll.webp", g:[
    ["ad-monetized-games/dice-high-low.html","🎲","dice ratio"],["ad-monetized-games/dice-combo-roll.html","🎲","dice combination"],
    ["ad-monetized-games/blackjack-card-game.html","🃏","Blackjack"],["ad-monetized-games/blackjack-alternate-play.html","🃏","Blackjack"],
    ["ad-monetized-games/lucky-wheel-spin.html","🎡","LuckyWheel"],["ad-monetized-games/rock-paper-scissors.html","✊","GuessingBattle"]
  ]},
  {t:"E-sports orientation", c:"#4fc3f7", bg:"classic-arcade-cabinet.webp", g:[
    ["esports-oriented-games/brick-breaker-classic.html","🧱","BrickBreaker"],["esports-oriented-games/brick-breaker-advanced.html","🧱","BrickBreaker (In)"],
    ["esports-oriented-games/minesweeper-classic-arcade.html","💣","Step onMines"],["esports-oriented-games/minesweepe r-advanced-arcade.html","💣","minesweeper (in)"],["esports-oriented-games/minesweeper-retro-classic.html","💣","minesweeper"],
    ["esports-oriented-games/fishing-catch-game.html","🎣","fishing"],["esports-oriented-games/miner-dig-dash.html","⛏️","DrillMiner"]
  ]},
  {t:"EntityPeriphery", c:"#3ddc84", bg:"puzzle-adventure-quest.webp", g:[
    ["physical-merch-games/maze-home-return.html","🏠","MazeHome"],["physical-merch-games/maze-escape-adventure.html","🏃","MazeEscape"],
    ["physical-merch-games/infucoco-open-wild.html","🏞️","InfucocoWild 3D"]
  ]},
  {t:"EnterpriseEducation", c:"#ff6b9a", bg:"typing-math-speed.webp", g:[
    ["corporate-education-games/math-speed-dash.html","➕","CalculationDash"],["corporate-education-games/mental-math-master.html","🧮","mental arithmetic master"],["corporate-education-games/mental-arithmetic-challenge.html","🧮","mental arithmetic challenge"],
    ["corporate-education-games/typing-speed-race.html","⌨️","typing sprint"],["corporate-education-games/typing-practice-train.html","⌨️","typing training"]
  ]}
];

(function(){
  var tm = document.getElementById('treemap');
  var menu = document.getElementById('gameMenu');
  var grid = document.getElementById('gameGrid');
  if(!tm || !menu) return;

  // Render game nav（自動版：Dropdown(桌面) + Tag列(手機)，由 GAME_CATS 單一來源生成）
  var links = GAME_CATS.map(function(c,i){
    return '<a onclick=\"showGameCat('+i+')\">'+c.t+'</a>';
  }).join('');
  menu.innerHTML =
    '<div class=\"game-dropdown\">'+
      '<button class=\"dropdown-trigger\" type=\"button\">GameCategory ▾</button>'+
      '<div class=\"dropdown-menu\">'+links+'</div>'+
    '</div>'+
    '<div class=\"game-tag-list\">'+links+'</div>';
  var gd = menu.querySelector('.game-dropdown');
  var trigger = menu.querySelector('.dropdown-trigger');
  trigger.addEventListener('click', function(e){
    e.stopPropagation();
    gd.classList.toggle('open');
  });
  document.addEventListener('click', function(e){
    if(!e.target.closest('.game-dropdown')) gd.classList.remove('open');
  });

  // Squarify algorithm
  function squarify(items,x,y,w,h,out){
    if(!items.length) return;
    if(items.length===1){ out.push({it:items[0],x:x,y:y,w:w,h:h}); return; }
    var total=0; for(var k=0;k<items.length;k++) total+=items[k].v;
    var acc=0, idx=1;
    for(var i=0;i<items.length;i++){ acc+=items[i].v; if(acc/total>0.45){ idx=i+1; break; } }
    if(idx>=items.length) idx=items.length-1;
    var left=items.slice(0,idx), right=items.slice(idx);
    var lv=0; for(var j=0;j<left.length;j++) lv+=left[j].v;
    if(w>=h){
      var cw=w*lv/total;
      squarify(left,x,y,cw,h,out);
      squarify(right,x+cw,y,w-cw,h,out);
    } else {
      var ch=h*lv/total;
      squarify(left,x,y,w,ch,out);
      squarify(right,x,y+ch,w,h-ch,out);
    }
  }

  // Render treemap
  function renderTreemap(){
    tm.innerHTML='';
    var W=tm.clientWidth||1000, H=tm.clientHeight||420;
    var items=GAME_CATS.map(function(c,i){ return {i:i, v:c.g.length}; });
    var out=[];
    squarify(items,0,0,W,H,out);
    out.forEach(function(r){
      var c=GAME_CATS[r.it.i];
      var d=document.createElement('div');
      d.className='tile';
      d.style.left=r.x+'px'; d.style.top=r.y+'px';
      d.style.width=r.w+'px'; d.style.height=r.h+'px';
      d.style.background='linear-gradient(135deg,'+c.c+'22,'+c.c+'44)';
      d.innerHTML='<div class=\"t\">'+c.t+'</div><div class=\"n\">'+c.g.length+' style</div>';
      if(c.bg){
        d.style.backgroundImage='url(\"assets/images/'+c.bg+'\")';
        d.style.backgroundSize='cover';
        d.style.backgroundPosition='center';
      }
      d.onclick=function(){
        var tiles=tm.querySelectorAll('.tile');
        for(var i2=0;i2<tiles.length;i2++) tiles[i2].classList.remove('is-active');
        d.classList.add('is-active');
        showGameCat(r.it.i);
      };
      tm.appendChild(d);
    });
  }

  window.showGameCat = function(i, noScroll){
    var c=GAME_CATS[i];
    var html=""+c.t+""+c.g.length+"";
    c.g.forEach(function(g){
      html+='<a class=\"card\" href=\"games/'+g[0]+'\"><div class=\"inner\">'+
        '<div class=\"face front\"><span class=\"em\">'+g[1]+'</span><span class=\"nm\">'+g[2]+'</span></div>'+
        '<div class=\"face back\"><span class=\"nm\">'+g[2]+'</span><span class=\"go\">▶ Let’s play</span></div>'+
      '</div></a>';
    });
    html+='</div>';
    grid.innerHTML=html;
    if(!noScroll) grid.scrollIntoView({behavior:'smooth',block:'nearest'});
    var tr=menu.querySelector('.dropdown-trigger');
    if(tr) tr.textContent=c.t+' ▾';
    if(gd) gd.classList.remove('open');
  };

  // 進入頁面即載入第一個分類的遊戲
  showGameCat(0, true);

  window.addEventListener('load', renderTreemap);
  window.addEventListener('resize', renderTreemap);
  renderTreemap();
})();

/* ===== 浮動式站內導覽（FAB 點擊展開，2026-10-24） ===== */
(function(){
  var nav=document.getElementById('floatNav'), fab=document.getElementById('fnFab');
  if(!nav||!fab) return;
  function close(){ nav.classList.remove('open'); fab.setAttribute('aria-expanded','false'); }
  fab.addEventListener('click', function(e){
    e.stopPropagation();
    var open=nav.classList.toggle('open');
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function(e){ if(!nav.contains(e.target)) close(); });
  nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', close); });
})();

/* ===== News Feed ===== */
var NEWS_CATS = [
  {k:"market",t:"MarketPulse",en:"MARKET",c:"#22d3ee"},
  {k:"dev",t:"Development andAI",en:"DEV & AI",c:"#2ee6a8"},
  {k:"platform",t:"PlatformRelease",en:"PLATFORM",c:"#ffdf4d"},
  {k:"hardware",t:"hardware device",en:"HARDWARE",c:"#ff7a2f"},
  {k:"cloud",t:"CloudStreaming",en:"CLOUD",c:"#a78bfa"},
  {k:"esports",t:"esports",en:"ESPORTS",c:"#ff4d6d"},
  {k:"taiwan",t:"TaiwanIndustry",en:"TAIWAN",c:"#4dd4c7"},
  {k:"finance",t:"CapitalFinancialReport",en:"FINANCE",c:"#8f9cb8"}
];
var catColor = function(k){ for(var i=0;i<NEWS_CATS.length;i++) if(NEWS_CATS[i].k===k) return NEWS_CATS[i].c; return '#22d3ee'; };
var catName = function(k){ for(var i=0;i<NEWS_CATS.length;i++) if(NEWS_CATS[i].k===k) return NEWS_CATS[i].t; return k; };

var NEWS_DATA = [
  {c:"market",f:1,t:"Newzoo: The global game market will reachUS$213.9 billion in 2026, an annual increase of 6.1%",s:"Newzoo predicts that global game revenue will reachUS$213.9 billion in 2026, an annual increase of 6.1%. 6.1%; player growth and cross-platform spending are the main driving forces. ",src:"Newzoo",u:"https://newzoo.com/",d:"2026/09"},
  {c:"market",t:"Global game revenue exceededUS$200 billion for the first time in 2025",s:"Newzoo statistics, the global game market crossed theUS$200 billion threshold in 2025; it will reachUS$234.4 billion in 2028.",src:"Newzoo",u:"https://newzoo.com/",d:"2026/06"},
  {c:"market",t:"GTAVI is postponed, and the market growth in 2025 is only about 1%",s:"PwC pointed out thatGTAVI is postponed from 2025 to 2026, dragging down the full-year growth rate in 2025 to only about 1%; it is expected to rebound to 2026 2.2%. ",src:"PwC",u:"https://www.pwc.com/",d:"2025/06"},
  {c:"market",t:"China issued 1,676 domestic game version numbers in 2025, an annual increase of 28.33%",s:"China issued a total of 1,676 domestic online game version numbers in 2025, an increase from 2024 28.33%. ",src:"EconomicDaily",u:"http://www.ce.cn/",d:"2025/12"},
  {c:"market",t:"China’s self-developed games go overseas, and overseas revenue in 2025 will reach 20 billionUS dollars",s:"China’s self-developed games' overseas revenue exceeded 20 billionUS dollars, and the overseas revenue has shifted from product export to ecological construction.",src:"Xinhuanet",u:"http://www.news.cn/",d:"2025/08"},
  {c:"dev",f:1,t:"Ubisoft showcases the generativeAI game prototype ",s:"",src:"Ubisoft showcases the first playable generativeAI research projectTeammates. TheCEO said it was equivalent to the revolution that turned to 3D. ",u:"GameSpot",d:"https://www.gamespot.com/"},
  {c:"dev",t:"TencentHunyuan game visual generation platform, art efficiency increased dozens of times",s:"Tencent releasedHunyuan game visual generation platform, a prompt word can generate high-quality materials and concept drafts.",src:"ChinaHigh-techIndustryHerald",u:"http://paper.chinahightech.com/",d:"2025/07"},
  {c:"dev",t:"AWS launchesAgenticArcade, creating playable game prototypes in minutes",s:"AWS re:Invent 2025 showcasesAgenticArcade, AI can assemble a complete playable browser game in minutes.",src:"AWS",u:"https://aws.amazon.com/",d:"2025/11"},
  {c:"dev",t:"Independent/AA games dominate the sales list in 2025, AAA is under pressure from high costs",s:"Independent andAA games perform well, andAAA major companies are generally under pressure under high costs and pricing pressure.",src:"Algoryte",u:"https://www.algoryte.com/",d:"2026/01"},
  {c:"platform",t:"Game version numbers are advancing in multiple directions, and manufacturers are applying across mobile, PC, and consoles",s:"More and moreChinese game manufacturers are applying for client/console versions at the same time when applying for version numbers, and cross-platform distribution is becoming more and more intense.",src:"EconomicDaily",u:"http://www.ce.cn/",d:"2025/12"},
  {c:"platform",t:"LegendaryNetwork: Kingdom of Wind GlobalEdition will be launched in 2025/7",s:"LegendaryNetwork 2025 H2 will reveal thePC/mobile game development andIP licensing layout.",src:"LegendaryNetwork",u:"https://www.x-legend.tw/",d:"2025/11"},
  {c:"hardware",f:1,t:"Switch 2 sold 3.5 million units within 4 days of launch",s:"NintendoSwitch 2 was launched onJune 5, 2025, and sold more than 3.5 million units worldwide in the first four days.",src:"SQMagazine",u:"https://sqmagazine.co.uk/",d:"2025/06"},
  {c:"hardware",t:"Switch 2 cumulative shipments reached 23.68 million units",s:"As of June 30, 2026, Switch 2 sell-in totaled 23.68 million units.",src:"coopboardgames",u:"https://coopboardgames.com/",d:"2026/09"},
  {c:"cloud",f:1,t:"PlayStationPortal cloud streaming officially launched",s:"Starting from 2025/11/5, PSPlusPremium users can directly stream digital versions of PS5 games in Portal.",src:"PlayStation.Blog",u:"https://blog.playstation.com/",d:"2025/11"},
  {c:"cloud",t:"XboxCloudGaming usage +45%, expanded to 29 countries",s:"XboxCloudGaming with Game Pass usage increased 45% year-on-year, and the service expanded to 29 countries includingIndia.",src:"XboxWire",u:"https://news.xbox.com/",d:"2025/11"},
  {c:"esports",f:1,t:"Riot opens ",s:" LCP esports arena in Datong District, Taipei",src:"RiotGames officially opensLCPPacificChampionsLeague esports arena in Datong District, Taipei.",u:"EsportsNews",d:"https://beritae-sports.com/"},
  {c:"esports",t:"Taiwanese esports legendKarsa announced his retirement, ending his 11-year career",s:"Taiwanese ",src:" esports legendKarsa announced his retirement. He was once a core member of theFlashWolves dynasty.",u:"TVBS",d:"https://t.media/"},
  {c:"taiwan",f:1,t:"TaipeiGameShow 2025 attracted nearly 370,000 visitors in four days, a new high",s:"TaipeiInternationalGameShow 2025 attracted nearly 370,000 visitors in four days, and theB2B exhibition area attracted 1,800 visitors from 43 countriesA business person. ",src:"TaipeiGameShow",u:"https://twg.tca.org.tw/",d:"2026/01"},
  {c:"taiwan",t:"ZhiguanTechnology’s 2025 annual report: revenue of 6.518 billion yuan, EPS of 7.93 yuan, a ten-year high",s:"ZhiguanTechnology’s full-year consolidated revenue of 6.518 billion yuan, net profit of 1.188 billion yuan, and net earnings per share of 7.93 Yuan hit a ten-year high. ",src:"Knews",u:"https://www.knews.com.tw/",d:"2026/03"},
  {c:"finance",f:1,t:"A-share games 2025: total revenue +22.12%, net profit +115.45%",s:"In 2025, the total revenue of A-share game listed companies increased by 22.12%, and net profits increased significantly. 115.45%, the best performance in recent years. ",src:"SouthernMetropolisDaily",u:"http://www.oeeee.com/",d:"2026/05"},
  {c:"finance",t:"CenturyHuatong’s 2025 revenue is 37.9 billion yuan, an annual increase of 67.55%",s:"CenturyHuatong’s annual revenue is 37.898 billion yuan, and net profit attributable to the parent company is 5.605 billion yuan, an annual increase 362%. ",src:"Xinhuanet",u:"http://www.xinhuanet.com/",d:"2026/04"},
  {c:"finance",t:"GiantNetwork’s 2025 revenue is 5.047 billion yuan, an annual increase of 72.69%",s:"GiantNetwork’s annual revenue is 5.047 billion yuan, making it theA with the most impressive growth in recent years ",src:"21st CenturyEconomicReport",u:"http://www.21jingji.com/",d:"2026/04"}
];

var activeNewsCat = 'all';
var newsPage = 1;
var PER_PAGE = 10;

/* Render news category pills */
(function(){
  var el = document.getElementById('newsCats');
  if(!el) return;
  var html = ""+NEWS_DATA.length+"";
  NEWS_CATS.forEach(function(c){
    var n = NEWS_DATA.filter(function(x){return x.c===c.k;}).length;
    html += '<button class=\"cat-btn\" data-c=\"'+c.k+'\">'+c.t+' ('+n+')</button>';
  });
  el.innerHTML = html;
  el.addEventListener('click', function(e){
    var b = e.target.closest('.cat-btn'); if(!b) return;
    activeNewsCat = b.getAttribute('data-c');
    newsPage = 1;
    el.querySelectorAll('.cat-btn').forEach(function(x){x.classList.remove('active')});
    b.classList.add('active');
    renderNews();
  });
})();

/* Render news feed with pagination */
function renderNews(){
  var feed = document.getElementById('newsFeed');
  var pag = document.getElementById('newsPagination');
  if(!feed) return;
  var q = (document.getElementById('newsSearch')||{}).value || '';
  q = q.trim().toLowerCase();
  var list = NEWS_DATA.filter(function(n){
    return (activeNewsCat==='all'||n.c===activeNewsCat) &&
      (!q || (n.t+' '+n.s+' '+n.src+' '+catName(n.c)).toLowerCase().indexOf(q)>-1);
  });
  var count = document.getElementById('newsCount');
  if(count) count.textContent = list.length+' then news';
  if(!list.length){
    feed.innerHTML = '<div style=\"padding:40px;text-align:center;color:var(--text-mute)\">No matching news</div>';
    if(pag) pag.innerHTML='';
    return;
  }
  var totalPages = Math.ceil(list.length / PER_PAGE);
  if(newsPage > totalPages) newsPage = totalPages;
  var start = (newsPage-1) * PER_PAGE;
  var pageList = list.slice(start, start+PER_PAGE);
  var html = '';
  pageList.forEach(function(n){
    var col = catColor(n.c);
    html += '<article class=\"news-card\" style=\"--kc:'+col+'\">'+
      '<div class=\"row1\"><span class=\"ncat\" style=\"background:'+col+'\">'+catName(n.c)+'</span>'+
      '<span class=\"nsrc\">'+n.src+'</span><span class=\"ndate\">'+n.d+'</span></div>'+
      '<h4>'+n.t+'</h4><p>'+n.s+'</p>'+
      '<a class=\"more\" target=\"_blank\" rel=\"noopener\" href=\"'+n.u+'\">Source link →</a>'+
      '</article>';
  });
  feed.innerHTML = html;
  // Pagination
  if(pag && totalPages > 1){
    var ph = ""+(newsPage<=1?"":"")+""+(newsPage-1)+"";
    ph += '<span class=\"info\">Page '+newsPage+' / '+totalPages+'</span>';
    ph += '<button '+(newsPage>=totalPages?'disabled':'')+' data-p=\"'+(newsPage+1)+'\">Next page ›</button>';
    pag.innerHTML = ph;
    pag.querySelectorAll('button[data-p]').forEach(function(b){
      b.addEventListener('click', function(){
        newsPage = +this.getAttribute('data-p');
        renderNews();
      });
    });
  } else if(pag){
    pag.innerHTML = '';
  }
}
document.addEventListener('DOMContentLoaded', function(){
  var s = document.getElementById('newsSearch');
  if(s) s.addEventListener('input', function(){ newsPage=1; renderNews(); });
  renderNews();
});

/* Render market dashboard */
(function(){
  var el = document.getElementById('dashGrid');
  if(!el) return;
  var kpis = [
    {t:"GlobalMarket 2026",v:"2,139",u:"100 millionUS dollars",s:"Newzoo forecast, annual growth of 6.1%",c:"#22d3ee"},
    {t:"2028 market forecast",v:"2,344",u:"100 millionUS dollars",s:"Compound growth rate 5.1%",c:"#2ee6a8"},
    {t:"A-share net profit in 2025",v:"+115",u:"%",s:"Annual increase, top three account for 50%",c:"#2ee6a8"},
    {t:"Switch 2 cumulative",v:"2,368",u:"10,000 units",s:"as of 2026/6/30",c:"#ff7a2f"},
    {t:"China version number 2025",v:"1,676",u:"Model",s:"Annual increase of 28.33%",c:"#ffdf4d"},
    {t:"ZhiguanEPS",v:"7.93",u:"Yuan",s:"A ten-year high",c:"#4dd4c7"},
    {t:"TaipeiGameShow",v:"37",u:"10,000 visitors",s:"Arrived in four days",c:"#a78bfa"},
    {t:"CloudGameMarket",v:"287",u:"100 millionUS dollars",s:"IDC, CAGR 31.4%",c:"#ff4d6d"}
  ];
  el.innerHTML = kpis.map(function(k){
    return '<div class=\"dash-kpi\" style=\"--kc:'+k.c+'\"><div class=\"t\">'+k.t+'</div>'+
      '<div class=\"v\">'+k.v+'<span class=\"u\"> '+k.u+'</span></div>'+
      '<div class=\"s\">'+k.s+'</div></div>';
  }).join('');
})();

/* Render ecosystem chain (accordion) */
(function(){
  var el = document.getElementById('ecoChain');
  if(!el) return;
  var stages = [
    {c:"#22d3ee",icon:"🔧",name:"Content & Development",en:"CONTENT & DEV",nodes:["GameDeveloper","IndependentTeam/AA","GameEngine","GenerativeAITools","Art andScript"]},
    {c:"#2ee6a8",icon:"📦",name:"Distribution andChannel",en:"PUBLISH & DIST",nodes:["Publisher/Agent","VersionCodeCompliance","CashPayment","LocalMarketing"]},
    {c:"#ffdf4d",icon:"🎮",name:"Platform & Hardware",en:"PLATFORM & HW",nodes:["DigitalStore","HostN/S/X","PC/MobileDevice","CloudStreaming"]},
    {c:"#ff7a2f",icon:"💰",name:"Monetization andEcology",en:"MONETIZE",nodes:["E-sports event","GameLiveBroadcast","VTuber/Creator","Advertising/IPAuthorization"]},
    {c:"#a78bfa",icon:"👥",name:"player demand",en:"PLAYERDEMAND",nodes:["player community","consumption and tuition fee","play data feedback","content re-creation"]}
  ];
  var html = '<div class=\"eco-accordion\">';
  stages.forEach(function(s,i){
    html += '<div class=\"eco-item'+(i===0?' open':'')+'\">'+
      '<div class=\"eco-head\" data-idx=\"'+i+'\">'+
        '<span class=\"ico\" style=\"background:'+s.c+'22;color:'+s.c+';border:1px solid '+s.c+'\">'+s.icon+'</span>'+
        '<div class=\"info\"><div class=\"name\">'+s.name+'</div><div class=\"en\">'+s.en+'</div></div>'+
        '<span class=\"arrow\">▾</span>'+
      '</div>'+
      '<div class=\"eco-body\"><div class=\"eco-body-inner\">'+
        '<div class=\"nodes\">'+s.nodes.map(function(n){return '<span class=\"nd\">'+n+'</span>';}).join('')+'</div>'+
      '</div></div>'+
    '</div>';
  });
  html += '</div>';
  el.innerHTML = html;
  // Accordion click
  el.querySelectorAll('.eco-head').forEach(function(h){
    h.addEventListener('click', function(){
      this.parentElement.classList.toggle('open');
    });
  });
})();

/* ===== Hero Ripple Text ===== */
(function(){
  var el = document.getElementById('rippleBrand');
  if(!el) return;
  var text = el.textContent;
  el.textContent = '';
  for(var i=0;i<text.length;i++){
    var ch = document.createElement('span');
    ch.textContent = text[i];
    ch.style.animationDelay = (i*0.12)+'s';
    el.appendChild(ch);
  }
})();

/* ===== Render Eco Tree（八大分類，由 ECO_TAXONOMY 驅動） ===== */
(function(){
  var el = document.getElementById('ecoTree');
  if(!el || typeof ECO_TAXONOMY === 'undefined') return;

  el.innerHTML = ECO_TAXONOMY.map(function(l1, i){
    // Count total L3 nodes under this L1
    var l3count = 0;
    l1.children.forEach(function(l2){ l3count += l2.children.length; });

    var t2html = l1.children.map(function(l2){
      var t3 = l2.children.map(function(l3){
        return '<span class=\"eco-t3\">'+l3.name+'</span>';
      }).join('');
      return '<div class=\"eco-t2\">'+
        '<div class=\"eco-t2-title\">'+
          l2.name + '<span class=\"en\">'+l2.en+'</span>'+
        '</div>'+
        '<div class=\"eco-t3-list\">'+t3+'</div>'+
      '</div>';
    }).join('');

    return '<div class=\"eco-t1\" data-id=\"'+l1.id+'\">'+
      '<div class=\"eco-t1-head\">'+
        '<div class=\"info\">'+
          '<div class=\"name\">'+l1.name+'</div>'+
          '<div class=\"en\">'+l1.en+'</div>'+
        '</div>'+
        '<span class=\"count\">'+l1.children.length+' subclass / '+l3count+' item</span>'+
        '<span class=\"arrow\">▾</span>'+
      '</div>'+
      '<div class=\"eco-t1-body\">'+
        '<div class=\"eco-t2-grid\">'+t2html+'</div>'+
      '</div>'+
    '</div>';
  }).join('');

  // Accordion toggle
  el.querySelectorAll('.eco-t1-head').forEach(function(h){
    h.addEventListener('click', function(){
      this.parentElement.classList.toggle('open');
    });
  });
})();

/* ===== Dynamic Linking: MegaMenu ↔ 生態地圖 Eco Tree ===== */
(function(){
  // Global: expand eco tree by L1 id and scroll to it
  window.expandEcoTree = function(ecoId){
    var ecoSection = document.getElementById('ecoTree');
    if(!ecoSection) return;
    var target = ecoSection.querySelector('.eco-t1[data-id=\"'+ecoId+'\"]');
    if(!target) return;
    // Close all, then open target
    ecoSection.querySelectorAll('.eco-t1').forEach(function(t){ t.classList.remove('open'); });
    target.classList.add('open');
    setTimeout(function(){
      target.scrollIntoView({behavior:'smooth', block:'center'});
      target.classList.add('flash');
      setTimeout(function(){ target.classList.remove('flash'); }, 1300);
    }, 100);
  };

  function closeMega(){
    var mp = document.getElementById('megaPanel');
    var mt = document.getElementById('megaToggle');
    if(mp) mp.classList.remove('open');
    if(mt) mt.classList.remove('open');
  }

  // 1. MegaMenu / 內嵌導覽：欄標題 → 展開對應鏈節；內頁無生態樹 → 導回首頁並展開
  function depthBase(){
    var a = document.querySelector('.mega-col a[data-eco]');
    var href = a ? a.getAttribute('href') : 'index.html#chain';
    return href.replace(/\?[^#]*#.*$/, '').replace(/#.*$/, '');
  }
  document.querySelectorAll('.mega-col h4[data-eco]').forEach(function(h4){
    h4.style.cursor = 'pointer';
    h4.addEventListener('click', function(){
      var ecoId = this.getAttribute('data-eco');
      closeMega();
      if(document.getElementById('ecoTree')){ expandEcoTree(ecoId); return; }
      location.href = depthBase() + '?eco=' + encodeURIComponent(ecoId) + '#chain';
    });
  });

  // 2. MegaMenu / 內嵌導覽：子類連結 → 本頁展開；內頁 → 導回首頁生態地圖並展開
  document.querySelectorAll('.mega-col li a[data-eco]').forEach(function(a){
    a.addEventListener('click', function(e){
      var ecoId = this.getAttribute('data-eco');
      if(document.getElementById('ecoTree')){
        e.preventDefault();
        closeMega();
        expandEcoTree(ecoId);
        return;
      }
      e.preventDefault();
      closeMega();
      location.href = depthBase() + '?eco=' + encodeURIComponent(ecoId) + '#chain';
    });
  });

  // 3. 內頁經由 ?eco= 參數導回首頁 #chain → 自動展開對應鏈節
  function applyEcoParam(){
    if(!document.getElementById('ecoTree')) return;
    var eco = null;
    try{ eco = new URLSearchParams(location.search).get('eco'); }catch(err){}
    if(!eco && location.hash){
      var m = location.hash.match(/[?&]eco=([^&]+)/);
      if(m) eco = decodeURIComponent(m[1]);
    }
    if(eco && location.hash === '#chain'){
      setTimeout(function(){ expandEcoTree(eco); }, 150);
    }
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', applyEcoParam);
  } else {
    applyEcoParam();
  }
  window.addEventListener('load', applyEcoParam);
})();

