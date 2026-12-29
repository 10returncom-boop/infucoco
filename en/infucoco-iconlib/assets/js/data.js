/* ============================================================
   Icon符號 — 全站資料
   (1) 站點資訊
   (2) 全站選單 MENU（桌面 MegaMenu 與手機選單共用）
   (3) 熱門工具
   (4) 更新日誌
   資料一律內嵌於 JS，經 <script src> 載入，適用 file:// 直開。
   ============================================================ */
(function () {
  "use strict";

  // ---------- 站點資訊 ----------
  window.SITE = {
    name: "InfucocoSpecialSymbolCopyCollection",
    tagline: "Special symbols, Emoji, kaomoji, white space and fancy fonts can be copied when opened.",
    desc: "InfucocoSpecialSymbolCopyEncyclopedia is a multi-functional static toolbox with ",
    year: 2026,
    owner: "Susi",
  };

  // ---------- 全站選單（MegaMenu / 手機選單共用） ----------
  // 每層：{key, label, icon, url?, groups?}
  // group: {label, links:[{label,desc,icon,url}]}
  window.MENU = [
    {
      key: "home",
      label: "Home",
      icon: "⌂",
      url: "index.html",
    },
    {
      key: "symbols",
      label: "Special symbols",
      icon: "✦",
      url: "symbols/index.html",
      groups: [
        {
          label: "Commonly used categories",
          links: [
            { label: "arrow symbol", desc: "direction, pointing, movement", icon: "→", url: "symbols/arrows/index.html" },
            { label: "Love symbols", desc: "Various hearts and heart shapes", icon: "♥", url: "symbols/hearts/index.html" },
            { label: "star symbol", desc: "solid, hollow and decorative stars", icon: "★", url: "symbols/stars/index.html" },
            { label: "Check andCross", desc: "Check, Cross, Circle, Warning", icon: "✓", url: "symbols/check/index.html" },
          ],
        },
        {
          label: "Numbers and text",
          links: [
            { label: "Currency symbols", desc: "Currencies and symbols of various countries", icon: "€", url: "symbols/currency/index.html" },
            { label: "Mathematical symbols", desc: "Operations, comparisons, geometry", icon: "∑", url: "symbols/math/index.html" },
            { label: "Greek letters", desc: "uppercase and lowercase 24 letters", icon: "Ω", url: "symbols/greek/index.html" },
            { label: "Keyboard and punctuation", desc: "Quotation marks, sentence reading, decorative points", icon: "…", url: "symbols/keyboard/index.html" },
          ],
        },
        {
          label: "LifeSymbols",
          links: [
            { label: "zodiac symbols", desc: "zodiac symbols", icon: "♈", url: "symbols/zodiac/index.html" },
            { label: "Music symbols", desc: "Notes, time signatures, key signatures", icon: "♪", url: "symbols/music/index.html" },
            { label: "Weather symbols", desc: "Sunny, rain, thunder and lightning, snowflakes", icon: "☀", url: "symbols/weather/index.html" },
            { label: "BoxLineSymbol", desc: "square, circle, checkerboard", icon: "▣", url: "symbols/box/index.html" },
          ],
        },
        {
          label: "Games andCards",
          links: [
            { label: "Card symbols", desc: "Poker, dice, decks", icon: "♠", url: "symbols/cards/index.html" },
            { label: "GameSymbols", desc: "Weapons, props, status", icon: "⚔", url: "symbols/gamesym/index.html" },
            { label: "GameNickname", desc: "VariousGameNamer", icon: "🎮", url: "nickname/index.html" },
          ],
        },
      ],
    },
    {
      key: "emoji",
      label: "Emoji expression",
      icon: "😊",
      url: "emoji/index.html",
      groups: [
        { label: "expression emotion", links: [
          { label: "Smiley emotions", desc: "Emotions, sorrows and expressions", icon: "😀", url: "emoji/smiley/index.html" },
          { label: "PeopleGestures", desc: "Gestures, Actions, Characters", icon: "👍", url: "emoji/people/index.html" },
        ]},
        { label: "Nature andAnimals", links: [
          { label: "animal nature", desc: "pets, animals, nature", icon: "🐱", url: "emoji/animal/index.html" },
          { label: "Food andBeverages", desc: "Fruits and vegetables, catering, desserts", icon: "🍰", url: "emoji/food/index.html" },
        ]},
        { label: "Activities & Tours", links: [
          { label: "ActivityTravel", desc: "Sports, Transportation, Tourism", icon: "✈", url: "emoji/activity/index.html" },
          { label: "items and tools", desc: "technology, supplies, symbols", icon: "📱", url: "emoji/object/index.html" },
        ]},
        { label: "Flags andOthers", links: [
          { label: "Flag symbol", desc: "Flags of various countries", icon: "🇹🇼", url: "emoji/flag/index.html" },
          { label: "AllEmoji", desc: "See them all at once", icon: "😀", url: "emoji/index.html" },
        ]},
      ],
    },
    {
      key: "kaomoji",
      label: "Kaomoji",
      icon: "(^_^)",
      url: "kaomoji/index.html",
      groups: [
        { label: "MoodClassification", links: [
          { label: "happy kaomoji", desc: "smile, laugh, content", icon: "٩(◕‿◕)۶", url: "kaomoji/happy/index.html" },
          { label: "SadKaomoji", desc: "Crying, depressed, wronged", icon: "(T_T)", url: "kaomoji/sad/index.html" },
          { label: "angry kaomoji", desc: "angry, dissatisfied, eye roll", icon: "(#`Д´)", url: "kaomoji/angry/index.html" },
        ]},
        { label: "topic classification", links: [
          { label: "Shy kaomoji", desc: "Blush, shy, shy", icon: "(⁄ ⁄>⁄▽⁄<⁄ ⁄)", url: "kaomoji/shy/index.html" },
          { label: "love kaomoji", desc: "coquettish, love, love", icon: "(♥ω♥)", url: "kaomoji/love/index.html" },
          { label: "action kaomoji", desc: "action, mischief, daily life", icon: "(ノ°▽°)ノ", url: "kaomoji/action/index.html" },
          { label: "animal kaomoji", desc: "cat, bear, rabbit, seal", icon: "(ฅ^•ﻌ•^ฅ)", url: "kaomoji/animal/index.html" },
        ]},
      ],
    },
    {
      key: "blank",
      label: "White space and separation",
      icon: "—",
      url: "blank/index.html",
      groups: [
        { label: "blank", links: [
          { label: "blank symbol", desc: "IG blank, spacing blank", icon: "␣", url: "blank/blank/index.html" },
          { label: "Divider", desc: "Line, separation, decoration", icon: "──────", url: "blank/divider/index.html" },
        ]},
        { label: "Decoration", links: [
          { label: "fancy decoration", desc: "embellished, lace, snowflakes", icon: "✿", url: "blank/fancy/index.html" },
          { label: "divider tool", desc: "adjustable length divider", icon: "━", url: "blank/divider/index.html" },
        ]},
      ],
    },
    {
      key: "font",
      label: "Fancy font",
      icon: "𝓕",
      url: "font/index.html",
      groups: [
        { label: "FontTools", links: [
          { label: "IG fancy font", desc: "20 English fancy fonts", icon: "𝓐", url: "font/index.html" },
          { label: "GameNickname", desc: "VariousGameNamer", icon: "🎮", url: "nickname/index.html" },
        ]},
      ],
    },
    {
      key: "tools",
      label: "Text tool",
      icon: "🛠",
      url: "text-tools/index.html",
      groups: [
        { label: "Word processing", links: [
          { label: "Word count", desc: "Word, word, line, character", icon: "Aa", url: "text-tools/wordcount/index.html" },
          { label: "Case conversion", desc: "uppercase, lowercase, first word", icon: "Ab", url: "text-tools/case/index.html" },
          { label: "Remove whitespace", desc: "Clear spaces, newlines, and repetitions", icon: "␣", url: "text-tools/clean/index.html" },
        ]},
        { label: "Generation and conversion", links: [
          { label: "PasswordGenerator", desc: "RandomSecurePassword", icon: "🔒", url: "text-tools/password/index.html" },
          { label: "Random drawing", desc: "Drawing people, drawing numbers, drawing", icon: "🎲", url: "text-tools/random/index.html" },
          { label: "QRCode", desc: "Convert text toQR image", icon: "▚", url: "text-tools/qrcode/index.html" },
        ]},
        { label: "Personalization", links: [
          { label: "MyCollection", desc: "Collection symbols and text", icon: "♥", url: "collection/index.html" },
        ]},
      ],
    },
    {
      key: "about",
      label: "About this site",
      icon: "ℹ",
      url: "about/index.html",
      groups: [
        { label: "About", links: [
          { label: "About this site", desc: "Site description and philosophy", icon: "ℹ", url: "about/index.html" },]},
        { label: "Navigation", links: [
          { label: "sitemap", desc: "sitemap", icon: "🗺", url: "sitemap/index.html" },
          { label: "Home", desc: "Back toHome", icon: "⌂", url: "index.html" },
        ]},
      ],
    },
  ];

  // ---------- 熱門工具（首頁與 About 共用） ----------
  window.HOT = [
    { tag: "Life", title: "BlankCopy/BlankSymbol", desc: "Copy a blank that cannot be typed: it is useful to leave theIG name blank, keep line breaks in posts, and increase the spacing of nicknames.", url: "blank/blank/index.html" },
    { tag: "Life", title: "DividerSymbol", desc: "Choose a ready-made divider, copy it, and paste it into anIG post, Threads self-introduction orLINE announcement.", url: "blank/divider/index.html" },
    { tag: "Life", title: "EmojiExpressionCopy", desc: "Smiling faces, animals, food, flags, arranged according to theme, click to copy.", url: "emoji/index.html" },
    { tag: "Life", title: "KaomojiCopyCollection", desc: "Japanese kaomoji are divided according to your mood, click to copy, paste toLINE or leave a message.", url: "kaomoji/index.html" },
    { tag: "Life", title: "Special symbols copy collection", desc: "Love, stars, arrows, currency, mathematical symbols, arranged by category, click to copy.", url: "symbols/index.html" },
    { tag: "Font", title: "IGFancyFontGenerator", desc: "Type a paragraph of English, change it into a variety of fancy or circle characters, copy and paste it into theIG name and self-introduction.", url: "font/index.html" },
    { tag: "Game", title: "GameNicknameSymbolGenerator", desc: "Select the game and style, sort out theIDs that can be collected, then select the symbol frame, and click to copy.", url: "nickname/index.html" },
    { tag: "Tools", title: "Word count", desc: "Post a piece of text and immediately know a few words, a fewEnglish words, and a few paragraphs.", url: "text-tools/wordcount/index.html" },
    { tag: "Tools", title: "QRCodeGenerator", desc: "ConvertURLs and text intoQRCodes. You can download theSVG and it will not be blurry when you enlarge it.", url: "text-tools/qrcode/index.html" },
  ];

  // ---------- 更新日誌 ----------
  window.LOG = [
    { date: "2026.10.29", title: "Change the entire site to a purely static site (removeJS generated content)", desc: "Burn the menu, breadcrumbs, footer and all symbol content of 50 pages (49 inner pages + 404) directly into eachHTML, the page is no longer dynamically generated byJavaScript; in addition, the interactive layer site.js is streamlinedResponsible for one-click copying, collection, drop-down filtering, site-wide search, fancy fonts, game nicknames and text tool calculations. Completely solve the problem of broken subpage links (ERR_FILE_NOT_FOUND) and category page format caused by the disk slot under file:// being miscalculated as an internal layer. },     { date: " },
    { date: "Brand renamedInfucoco + SEO/AEO/GEO enhancement", title: "The entire site brand is unified into ", desc: "2026.10.29" },
    { date: "Expansion: Each subcategory is split into independent internal pages", title: "14 categories of special symbols, 7 themes of Emoji, 7 categories of emoticons, and 3 categories of blanks and separations each become independent pages (31 sub-pages). The menu and site-wide search directly point to the sub-pages, and a new sub-category quick link is added to the parent category page.", desc: "2026.10.29" },
    { date: "New: WebP site-wide icons", title: "Use generative images to create 17 squareWebP icons with a unified style (6 categories + 8 tools + 3 information), integrated into the homepage category card, tool card and top of each page.", desc: "2026.10.29" },
    { date: "Icon symbol officially launched", title: "Includes 6 major categories: special symbols, Emoji, emoticons, whitespace and separation, fancy fonts, text tools. The entire site adopts a multi-layered nestedMegaMenu and breadcrumb navigation, supporting one-click copying, drop-down filtering, site-wide search and my favorites.", desc: "2026.10.29" },
    { date: "New: MyCollectionFunction", title: "Symbols, emojis, and font results can be saved to the local storage (localStorage) and accumulated across pages.", desc: "2026.10.29" },
    { date: "New: Site-wide search", title: "Enter keywords on the homepage to filter out corresponding symbols and tools.", desc: "2026.10.29" },
    { date: "ContentSpecifications", title: "14 categories of special symbols, 6 major themes of Emoji, 7 categories of emoticons, 3 categories of blanks and separations, 14 types of fancy fonts, and 6 text tools.", desc: "arrow symbol" },
  ];

  // ============================================================
  // 特殊符號 SYMBOLS：key -> {label, items:[[char, 名稱], ...]}
  // ============================================================
  window.SYMBOLS = {
    arrows: {
      label: "Use arrows for direction, pointing, moving, and cycling. Click to copy.",
      desc: "→",
      items: [
        ["right arrow", "←"], ["left arrow", "↑"], ["up arrow", "↓"], ["down arrow", "↔"],
        ["Left and right arrows", "↕"], ["Up and down arrows", "⇄"], ["Swap left and right", "⇅"], ["Swap up and down", "⇒"],
        ["Double line to the right", "⇐"], ["Double line to the left", "⇔"], ["Double line left and right", "⇑"], ["Double line up", ">"],
        ["Double line down", "⟹"], ["Double line long to the right", "⟸"], ["Double line long to the left", "➔"], ["Solid to the right", "➡"],
        ["Solid bold right", "➤"], ["Play right", "➠"], ["Bold right", "►"], ["Black triangle right", "◄"],
        ["Black triangle left", "▲"], ["Black triangle up", "▼"], ["Black triangle down", "⌃"], ["Up arrow", "⌄"],
        ["DownArrow", "⤴"], ["Turn right up", "⤵"], ["Turn right down", "↺"], ["Counterclockwise loop", "↻"],
        ["Clockwise circulation", "➘"], ["Down right arrow", "➚"], ["Up right arrow", "➙"], ["Right thick arrow", "➩"],
        ["With diagonal right", "⇧"], ["Upward solid", "⇩"], ["Downward solid", "⌃"], ["Upward arrow", "love symbol"],
      ],
    },
    hearts: {
      label: "Various hearts and heart shapes: solid, hollow, double, broken.",
      desc: "♥",
      items: [
        ["BlackHeart", "♡"], ["HollowHeart", "❤"], ["RedHeart", "❥"], ["RotatingHeart", "❣"],
        ["heart exclamation", "❦"], ["flower heart symbol", "❧"], ["reverse flower heart", "ღ"], ["Georgia heart symbol", "💕"],
        ["DoubleHearts", "💞"], ["RotatingDoubleHearts", "💓"], ["BumpingHearts", "💗"], ["GrowingHearts", "💖"],
        ["ShiningHeart", "💘"], ["LoveArrow", "💝"], ["RibbonLoveBox", "💔"], ["BrokenHeart", "💟"],
        ["heart decoration", "🧡"], ["orange heart", "💛"], ["yellow heart", "💚"], ["green heart", "💙"],
        ["BlueHeart", "💜"], ["PurpleHeart", "🖤"], ["BlackHeart", "🤍"], ["WhiteHeart", "🤎"],
        ["BrownHeart", "💌"], ["LoveLetter", "💋"], ["Lipprint", "star symbol"],
      ],
    },
    stars: {
      label: "Solid, hollow and decorative stars.",
      desc: "★",
      items: [
        ["solid star", "☆"], ["hollow star", "✦"], ["four-pointed star", "✧"], ["hollow four-pointed star", "⋆"],
        ["ThinStar", "⭑"], ["BlackStar", "⭒"], ["WhiteStar", "✩"], ["CircularWhiteStar", "✪"],
        ["CircleBlackStar", "✫"], ["HollowBlackStar", "✬"], ["HollowBlackStar", "✭"], ["SolidWhiteStar", "✮"],
        ["thick white star", "✯"], ["decorative white star", "✰"], ["movie star", "⭐"], ["star emoji", "🌟"],
        ["ShiningStar", "✨"], ["Flashing", "💫"], ["Dizzy", "Check andCross"],
      ],
    },
    check: {
      label: "Hick, cross, circle, warning and status symbols.",
      desc: "✓",
      items: [
        ["check", "✔"], ["thick check", "☑"], ["checkbox", "✗"], ["cross", "✘"], ["thick cross", "☒"],
        ["cross check box", "✕"], ["multiplication sign cross", "❌"], ["red cross", "✅"], ["green check", "❎"],
        ["Green cross box", "⭕"], ["Red circle", "☐"], ["Empty check box", "⚠"], ["Warning", "☢"],
        ["radiation", "☣"], ["biohazard", "♻"], ["recycling", "⛔"], ["no entry", "🚫"], ["no", "currency symbol"],
      ],
    },
    currency: {
      label: "Country currency symbols and general currency symbols.",
      desc: "$",
      items: [
        ["USD/currency", "€"], ["Euro", "£"], ["GBP", "¥"], ["JPY/CNY", "￥"],
        ["RMB", "¢"], ["fen", "₠"], ["ECU", "₡"], ["CostaRica", "₢"],
        ["Cruseiro, Brazil", "₣"], ["franc", "₤"], ["lira", "₥"], ["mil", "₦"],
        ["naira", "₧"], ["peseta", "₨"], ["rupee", "₩"], ["won", "₪"],
        ["IsraeliShekel", "₫"], ["VietnameseDong", "₭"], ["Kip", "₮"], ["MongolianTugrik", "₯"],
        ["drachma", "₰"], ["German pfennig", "₱"], ["peso", "₲"], ["ParaguayanGuaraní", "₳"],
        ["Ostral", "₴"], ["Ukrainian hryvnia", "₵"], ["GhanaCedi", "₶"], ["OldFranc", "₷"],
        ["Spender", "₸"], ["KazakhTenge", "₹"], ["IndianRupee", "₺"], ["TurkishLira", "₻"],
        ["NordicMark", "₼"], ["AzerbaijaniManat", "₽"], ["RussianRuble", "₾"], ["GeorgiaLari", "₿"],
        ["Bitcoin", "¤"], ["UniversalCurrency", "mathematical symbols"],
      ],
    },
    math: {
      label: "Operations, comparisons, sets and geometric symbols.",
      desc: "+",
      items: [
        ["plus", "−"], ["minus", "×"], ["multiplication", "÷"], ["division", "="], ["equal to", "≠"], ["not equal to", "≈"],
        ["approximately equal to", "≡"], ["constantly equal to", "≤"], ["less than or equal to", "≥"], ["greater than or equal to", "<"],
        ["less than", ">"], ["greater than", "±"], ["positive and negative", "∓"], ["negative and positive", "∞"], ["infinite", "∑"],
        ["Sum", "∏"], ["ContinuousMultiplication", "∫"], ["Integral", "∂"], ["PartialDifferential", "∇"], ["Nabra", "∛"],
        ["cube root", "√"], ["square root", "∜"], ["fourth root", "∴"], ["therefore", "∵"], ["because", "∝"],
        ["proportional to", "%"], ["percent", "‰"], ["thousandths", "‱"], ["ten thousandths", "°"], ["degrees", "′"],
        ["minutes", "″"], ["seconds", "π"], ["pi", "φ"], ["golden ratio", "∅"], ["empty set", "∈"],
        ["belongs to", "∉"], ["does not belong to", "⊂"], ["subset", "⊃"], ["superset", "∩"], ["intersection", "∪"],
        ["Union", "∠"], ["Angle", "⊥"], ["Vertical", "∥"], ["Parallel", "△"], ["Triangle", "Greek letters"],
      ],
    },
    greek: {
      label: "24 Greek letters (uppercase and lowercase).",
      desc: "Α",
      items: [
        ["Alpha","α"],["alpha","Β"],["Beta","β"],["beta","Γ"],["Gamma","γ"],["gamma","Δ"],
        ["Delta","δ"],["delta","Ε"],["Epsilon","ε"],["epsilon","Ζ"],["Zeta","ζ"],["zeta","Η"],
        ["Eta","η"],["eta","Θ"],["Theta","θ"],["theta","Ι"],["Iota","ι"],["iota","Κ"],
        ["Kappa","κ"],["kappa","Λ"],["Lambda","λ"],["lambda","Μ"],["Mu","μ"],["mu","Ν"],
        ["Nu","ν"],["nu","Ξ"],["Xi","ξ"],["xi","Ο"],["Omicron","ο"],["omicron","Π"],
        ["Pi","π"],["pi","Ρ"],["Rho","ρ"],["rho","Σ"],["Sigma","σ"],["sigma","Τ"],
        ["Tau","τ"],["tau","Υ"],["Upsilon","υ"],["upsilon","Φ"],["Phi","φ"],["phi","Χ"],
        ["Chi","χ"],["chi","Ψ"],["Psi","ψ"],["psi","Ω"],["Omega","ω"],["omega","zodiac sign"],
      ],
    },
    zodiac: {
      label: "Twelve zodiac signs.",
      desc: "♈",
      items: [
        ["Aries","♉"],["Taurus","♊"],["Gemini","♋"],["Cancer","♌"],
        ["Leo","♍"],["Virgo","♎"],["Libra","♏"],["Scorpio","♐"],
        ["Sagittarius","♑"],["Capricorn","♒"],["Aquarius","♓"],["Pisces","MusicSymbol"],
      ],
    },
    music: {
      label: "Notes, time signatures, key signatures and musical symbols.",
      desc: "♩",
      items: [
        ["quarter note","♪"],["eighth note","♫"],["double eighth note","♬"],["double sixteenth note","♭"],
        ["flat","♮"],["reduction","♯"],["sharp","𝄞"],["treble clef","𝄢"],["bass clef","𝄫"],
        ["Double flat","𝄪"],["Double sharp","🎵"],["Note","🎶"],["Multiple notes","🎼"],["Music score","🎤"],
        ["microphone","🎧"],["headphones","🎹"],["piano keyboard","🥁"],["drums","🎷"],["saxophone","WeatherSymbol"],
      ],
    },
    weather: {
      label: "Sunny, rain, thunder, snow and moon phase symbols.",
      desc: "☀",
      items: [
        ["sun","☁"],["cloud","☂"],["umbrella","☃"],["snowman","⚡"],["lightning","❄"],["snowflake","☔"],
        ["Umbrella in the rain","☕"],["Hot drinks","🌈"],["Rainbow","🌤"],["Partly cloudy","🌥"],["Partly cloudy","🌦"],
        ["showers","🌧"],["rainy day","🌨"],["snowy day","🌩"],["thunderstorm","🌪"],["tornado","☄"],
        ["Comet","☾"],["CrescentMoon","☽"],["FirstQuarterMoon","☼"],["SunnySun","Keyboard andPunctuation"],
      ],
    },
    keyboard: {
      label: "Quotation marks, sentence readings, decorative points and various punctuation marks.",
      desc: "·",
      items: [
        ["spacing point","•"],["bullet mark","…"],["ellipses","."],["full-width dot",","],["full-width comma",":"],
        ["Full-width colon",";"],["Full-width semicolon","!"],["Full-width exclamation","?"],["Full-width question mark","¡"],
        ["reverse exclamation","¿"],["reverse question mark","‑"],["hyphen","–"],["dash","—"],["long dash","―"],
        ["Horizontal line","'\",\"Single quote\"],[\"'"],["Right single quote","\""],["Double quote\"],['",",\"Right double quote\"],,\"\"],[\"\",\"\"],         [\"«\",\"LeftFrench citation\"],[\"»\",\"RightFrench citation\"],[\"〈\",\"Left book title\"],[\"〉\",\"Right book title\"],         [\"\",\",\"],[\">\"],[\"Full title of right book\",\"[\"],[\"Left square bracket\",\"]\"],[\"Right square bracket\",\"\"],         [\"〔\",\"left angle bracket\"],[\"〕\",\"right angle bracket\"],[\"『\",\"left single quote\"],[\"』\",\"right single quote\"],         [\"~\",\"tilde\"],[\"~\",\"tilde\"],[\"&\",\"ampere\"],[\"@\",\"email symbol\"],[\"#\",\"pound sign\"],         [\"%\",\"percent\"],[\"°\",\"degree\"],[\"ª\",\"feminine ordinal\"],[\"º\",\"masculine ordinal\"],[\"^\",\"insert number\"],         [\"¯\",\"malong\"],[\"¨\",\"diaeresis\"],[\"´\",\"accent\"],[\"`\",\"gravure\"],[\"̈\",\"umlaut\"],       ],     },     box: {       label: \"frame line symbol\",       desc: \"Square, circle, checkerboard and graphic symbols.\",       items: [         [\"□\",\"Hollow square\"],[\"■\",\"Solid square\"],[\"▢\",\"Rounded square\"],[\"▣\",\"Fork inside the square\"],         [\"▤\",\"square horizontal line\"],[\"▥\",\"square straight line\"],[\"▦\",\"square cross\"],[\"▧\",\"square upper left\"],         [\"▨\",\"square upper right\"],[\"▩\",\"square plaid\"],[\"▪\",\"small square\"],[\"▫\",\"small white square\"],         [\"▬\",\"rectangle\"],[\"▭\",\"long rectangle\"],[\"▮\",\"upright rectangle\"],[\"▰\",\"solid rectangle\"],         [\"◇\",\"hollow rhombus\"],[\"◆\",\"solid rhombus\"],[\"◈\",\"rhombus interior point\"],[\"◉\",\"circle midpoint\"],         [\"◍\",\"slash inside circle\"],[\"◐\",\"semicircle left black\"],[\"◑\",\"semicircle right black\"],[\"◒\",\"semicircle bottom half black\"],         [\"◔\",\"Arc black\"],[\"◕\",\"Point inside the circle\"],[\"◖\",\"Left half black\"],[\"◗\",\"Right half black\"],[\"◘\",\"Hollow square point\"],       ],     },     cards: {       label: \"card symbol\",       desc: \"Playing card suits, dice and game card symbols.\",       items: [         [\"♠\",\"Spade\"],[\"♡\",\"Heart\"],[\"♢\",\"Diamond\"],[\"♣\",\"Club\"],[\"♤\",\"WhiteSpade\"],         [\"♥\",\"Heart\"],[\"♦\",\"RedDiamond\"],[\"♧\",\"WhitePlumBlossom\"],[\"🃏\",\"JokerCard\"],[\"🂠\",\"CardBack\"],         [\"🀄\",\"Mahjong\"],[\"🎲\",\"dice\"],[\"🎯\",\"bullseye\"],[\"🎰\",\"slot tiger\"],       ],     },     gamesym: {       label: \"GameSymbol\",       desc: \"Weapons, props, statuses and commonly used game symbols.\",       items: [         [\"⚔\",\"CrossedSwords\"],[\"🛡\",\"Shield\"],[\"🗡\",\"Dagger\"],[\"🏹\",\"Bow andArrow\"],[\"🧪\",\"TestTube\"],         [\"⚗\",\"Alembic\"],[\"⚒\",\"Hammer andChisel\"],[\"🎮\",\"GameController\"],[\"🕹\",\"Joystick\"],[\"👾\",\"AlienMonster\"],         [\"🧩\",\"Puzzle\"],[\"🎲\",\"dice\"],[\"🎯\",\"Bullseye\"],[\"🔥\",\"Flame\"],[\"⚡\",\"Lightning\"],[\"💥\",\"Explosion\"],         [\"🛸\",\"flying saucer\"],[\"👑\",\"crown\"],[\"💎\",\"gem\"],[\"🗝\",\"key\"],[\"🧬\",\"gene chain\"],       ],     },   };    // ============================================================   // Emoji EMOJI：key -> {label, desc, items:[[emoji, 名稱], ...]}   // ============================================================   window.EMOJI = {     smiley: {       label: \"SmileyEmotion\",       desc: \"Emotions, anger, sorrow, expressions and characters.\",       items: [         [\"😀\",\"smiley face\"],[\"😃\",\"open mouth smile\"],[\"😄\",\"grin\"],[\"😁\",\"toothed smile\"],[\"😆\",\"squinting eyes and laughing\"],         [\"😅\",\"ColdSweatLaughing\"],[\"😂\",\"Laughing andCrying\"],[\"🤣\",\"RollingLaughing\"],[\"😊\",\"ShySmiling\"],[\"😇\",\"AngelLaughing\"],         [\"🙂\",\"Small smile\"],[\"😉\",\"Blink\"],[\"😌\",\"Safety\"],[\"😍\",\"Love eyes\"],[\"🥰\",\"Three-hearted smile\"],         [\"😘\",\"blowing kiss\"],[\"😗\",\"kiss\"],[\"😙\",\"kiss and wink\"],[\"😚\",\"kiss with eyes closed\"],[\"😋\",\"lick lips\"],         [\"😛\",\"stick out tongue\"],[\"😜\",\"wink tongue\"],[\"🤪\",\"funny\"],[\"😝\",\"stick out tongue and squint eyes\"],[\"🤑\",\"money eyes\"],         [\"🤗\",\"hug\"],[\"🤭\",\"cover your mouth\"],[\"🤫\",\"quiet\"],[\"🤔\",\"think\"],[\"🤐\",\"shut up\"],         [\"🤨\",\"raised eyebrows\"],[\"😐\",\"expressionless\"],[\"😑\",\"speechless\"],[\"😶\",\"silent\"],[\"😏\",\"satisfied\"],         [\"🙄\",\"roll eyes\"],[\"😬\",\"tense\"],[\"😮\",\"surprised\"],[\"😯\",\"stunned\"],[\"😲\",\"shocked\"],         [\"🥺\",\"poor eyes\"],[\"😥\",\"relief\"],[\"😢\",\"tears\"],[\"😭\",\"crying\"],[\"😱\",\"scream\"],         [\"😖\",\"troubled\"],[\"😣\",\"suffering\"],[\"😞\",\"disappointed\"],[\"😓\",\"sweating\"],[\"😩\",\"exhausted\"],         [\"😤\",\"suffering\"],[\"😡\",\"sulking\"],[\"😠\",\"angry\"],[\"🤬\",\"cursing\"],[\"😈\",\"evil smile\"],         [\"👿\",\"devil\"],[\"💀\",\"skeleton\"],[\"☠\",\"bones\"],[\"💩\",\"poop\"],[\"🤡\",\"clown\"],         [\"👻\",\"Ghost\"],[\"👽\",\"Alien\"],[\"🤖\",\"Robot\"],[\"💫\",\"Dizzy\"],[\"😎\",\"Sunglasses\"],         [\"🤓\",\"nerd\"],[\"🥳\",\"Celebration\"],[\"🤠\",\"Cowboy\"],[\"🤯\",\"Afro\"],       ],     },     people: {       label: \"CharacterGesture\",       desc: \"Gestures, movements and character expressions.\",       items: [         [\"👍\",\"Like\"],[\"👎\",\"Thumbs down\"],[\"👌\",\"OK\"],[\"✌\",\"Victory\"],[\"🤞\",\"Lucky\"],[\"🤟\",\"I love you\"],         [\"🤘\",\"Rock\"],[\"🤙\",\"PhoneGesture\"],[\"👈\",\"Point to the left\"],[\"👉\",\"Point to the right\"],[\"👆\",\"Point to the top\"],         [\"👇\",\"Point down\"],[\"☝\",\"Point up\"],[\"✋\",\"Raise hand\"],[\"🖐\",\"Open hand\"],[\"🖖\",\"Vulcan gesture\"],         [\"👋\",\"Wave your hand\"],[\"🤚\",\"Raise the back of your hand\"],[\"🦾\",\"Mechanical arm\"],[\"🦿\",\"Mechanical leg\"],[\"💪\",\"Biceps\"],         [\"🖕\",\"middle finger\"],[\"✍\",\"writing\"],[\"👏\",\"clap\"],[\"🙌\",\"raise both arms\"],[\"👐\",\"open both hands\"],         [\"🤲\",\"Holding hands\"],[\"🙏\",\"Hold hands\"],[\"💅\",\"Manicure\"],[\"🤳\",\"Selfie\"],[\"👀\",\"Eyes\"],         [\"🧠\",\"brain\"],[\"🫀\",\"heart\"],[\"🫁\",\"lungs\"],[\"🦴\",\"bones\"],[\"👁\",\"eyes\"],         [\"🗣\",\"talking\"],[\"👤\",\"portrait\"],[\"👥\",\"double\"],[\"👶\",\"baby\"],[\"🧒\",\"child\"],         [\"👦\",\"boy\"],[\"👧\",\"girl\"],[\"🧑\",\"adult\"],[\"👨\",\"man\"],[\"👩\",\"woman\"],         [\"🧔\",\"beard\"],[\"👴\",\"elderly\"],[\"👵\",\"old woman\"],[\"🧓\",\"elderly\"],       ],     },     animal: {       label: \"animal nature\",       desc: \"Pets, animals and nature.\",       items: [         [\"🐶\",\"dog\"],[\"🐱\",\"cat\"],[\"🐭\",\"rat\"],[\"🐹\",\"hamster\"],[\"🐰\",\"rabbit\"],[\"🦊\",\"fox\"],         [\"🐻\",\"bear\"],[\"🐼\",\"panda\"],[\"🐨\",\"koala\"],[\"🐯\",\"tiger\"],[\"🦁\",\"lion\"],[\"🐮\",\"cow\"],         [\"🐷\",\"pig\"],[\"🐽\",\"pig nose\"],[\"🐸\",\"frog\"],[\"🐵\",\"monkey\"],[\"🙈\",\"blindfolded monkey\"],         [\"🙉\",\"ear-covering monkey\"],[\"🙊\",\"mouth-covering monkey\"],[\"🐒\",\"monkey\"],[\"🐔\",\"chicken\"],[\"🐧\",\"penguin\"],[\"🐦\",\"bird\"],         [\"🐤\",\"Chicken\"],[\"🐣\",\"CrackedChicken\"],[\"🐥\",\"YellowChicken\"],[\"🦆\",\"Duck\"],[\"🦅\",\"Eagle\"],         [\"🦉\",\"Owl\"],[\"🦇\",\"Bat\"],[\"🐺\",\"Wolf\"],[\"🐗\",\"WildBoar\"],[\"🐴\",\"Horse\"],[\"🦄\",\"Unicorn\"],         [\"🐝\",\"bee\"],[\"🐛\",\"caterpillar\"],[\"🦋\",\"butterfly\"],[\"🐌\",\"snail\"],[\"🐞\",\"ladybug\"],         [\"🐜\",\"ant\"],[\"🦗\",\"cricket\"],[\"🕷\",\"spider\"],[\"🦂\",\"scorpion\"],[\"🐢\",\"turtle\"],         [\"🐍\",\"snake\"],[\"🦎\",\"lizard\"],[\"🐙\",\"octopus\"],[\"🦑\",\"squid\"],[\"🦐\",\"shrimp\"],         [\"🦞\",\"lobster\"],[\"🦀\",\"crab\"],[\"🐡\",\"puffer fish\"],[\"🐠\",\"tropical fish\"],[\"🐟\",\"fish\"],         [\"🐬\",\"dolphin\"],[\"🐳\",\"whale\"],[\"🐋\",\"blue whale\"],[\"🦈\",\"shark\"],[\"🐊\",\"crocodile\"],         [\"🐅\",\"Tiger\"],[\"🐆\",\"Leopard\"],[\"🦓\",\"Zebra\"],[\"🦍\",\"gorilla\"],[\"🐘\",\"Elephant\"],         [\"🦏\",\"rhino\"],[\"🐪\",\"camel\"],[\"🐫\",\"Bactrian camel\"],[\"🦒\",\"giraffe\"],[\"🦘\",\"kangaroo\"],         [\"🐂\",\"Bull\"],[\"🐄\",\"DairyCow\"],[\"🐎\",\"HorseRacing\"],[\"🐖\",\"Pig\"],[\"🐏\",\"Ram\"],         [\"🐑\",\"Sheep\"],[\"🦙\",\"Alpaca\"],[\"🐐\",\"Goat\"],[\"🦌\",\"Deer\"],[\"🐕\",\"Dog\"],         [\"🐩\",\"Poodle\"],[\"🦮\",\"GuideDog\"],[\"🐈\",\"Cat\"],[\"🐓\",\"Rooster\"],[\"🦃\",\"Turkey\"],         [\"🦚\",\"Peacock\"],[\"🦜\",\"Parrot\"],[\"🦢\",\"Swan\"],[\"🕊\",\"PeaceDove\"],       ],     },     food: {       label: \"food and drink\",       desc: \"Fruits and vegetables, catering, desserts and beverages.\",       items: [         [\"🍏\",\"GreenApple\"],[\"🍎\",\"RedApple\"],[\"🍐\",\"Pear\"],[\"🍊\",\"Orange\"],[\"🍋\",\"Lemon\"],         [\"🍌\",\"banana\"],[\"🍉\",\"watermelon\"],[\"🍇\",\"grape\"],[\"🍓\",\"strawberry\"],[\"🍈\",\"cantaloupe\"],         [\"🍒\",\"cherry\"],[\"🍑\",\"peach\"],[\"🥭\",\"mango\"],[\"🍍\",\"pineapple\"],[\"🥥\",\"coconut\"],         [\"🥝\",\"kiwi\"],[\"🍅\",\"tomato\"],[\"🥑\",\"avocado\"],[\"🥦\",\"cauliflower\"],[\"🥬\",\"green vegetables\"],         [\"🥒\",\"small cucumber\"],[\"🌶\",\"pepper\"],[\"🌽\",\"corn\"],[\"🥕\",\"carrot\"],[\"🧄\",\"garlic\"],         [\"🧅\",\"onion\"],[\"🥔\",\"potato\"],[\"🍠\",\"sweet potato\"],[\"🥐\",\"croissant\"],[\"🥯\",\"bagel\"],         [\"🍞\",\"Toast\"],[\"🥖\",\"Baguette\"],[\"🥨\",\"ButterflyPancake\"],[\"🥞\",\"Waffle\"],[\"🧇\",\"LatticeWaffle\"],         [\"🧀\",\"cheese\"],[\"🍖\",\"bone-in\"],[\"🍗\",\"chicken legs\"],[\"🥩\",\"steak\"],[\"🥓\",\"bacon\"],         [\"🍔\",\"burger\"],[\"🍟\",\"french fries\"],[\"🍕\",\"pizza\"],[\"🌭\",\"hot dog\"],[\"🥪\",\"sandwich\"],         [\"🌮\",\"Taco\"],[\"🌯\",\"Burrito\"],[\"🥙\",\"PocketPancake\"],[\"🧆\",\"Falafel\"],[\"🥚\",\"Egg\"],         [\"🍳\",\"Omelette\"],[\"🥘\",\"StewPot\"],[\"🍲\",\"HotPot\"],[\"🥣\",\"SoupBowl\"],[\"🥗\",\"Salad\"],         [\"🍿\",\"popcorn\"],[\"🧂\",\"salt shaker\"],[\"🥫\",\"canned food\"],[\"🍱\",\"lunch box\"],[\"🍘\",\"rice crackers\"],         [\"🍙\",\"rice ball\"],[\"🍚\",\"white rice\"],[\"🍛\",\"curry rice\"],[\"🍜\",\"ramen\"],[\"🍝\",\"pasta\"],         [\"🍢\",\"Oden\"],[\"🍣\",\"sushi\"],[\"🍤\",\"fried shrimp\"],[\"🍥\",\"fish plate\"],[\"🥮\",\"mooncake\"],         [\"🍡\",\"Meatballs\"],[\"🥟\",\"Dumplings\"],[\"☕\",\"Coffee\"],[\"🍵\",\"GreenTea\"],[\"🍶\",\"Sake\"],         [\"🍺\",\"beer\"],[\"🍻\",\"Cheers\"],[\"🥂\",\"champagne glass\"],[\"🍷\",\"red wine glass\"],[\"🥃\",\"whiskey\"],         [\"🍸\",\"cocktail\"],[\"🍹\",\"mixing\"],[\"🧉\",\"mate tea\"],[\"🍾\",\"champagne bottle\"],[\"🧊\",\"ice cubes\"],         [\"🥛\",\"Milk\"],[\"🍼\",\"Bottle\"],[\"🍩\",\"Donuts\"],[\"🍪\",\"Cookies\"],[\"🎂\",\"BirthdayCake\"],         [\"🍰\",\"cake\"],[\"🧁\",\"cup cake\"],[\"🥧\",\"pie\"],[\"🍫\",\"chocolate\"],[\"🍬\",\"candy\"],         [\"🍭\",\"lollipop\"],[\"🍮\",\"pudding\"],[\"🍯\",\"honey\"],       ],     },     activity: {       label: \"ActivityTravel\",       desc: \"Sports, transportation, travel and activities.\",       items: [         [\"⚽\",\"football\"],[\"🏀\",\"basketball\"],[\"🏈\",\"American football\"],[\"⚾\",\"baseball\"],[\"🥎\",\"softball\"],         [\"🎾\",\"tennis\"],[\"🏐\",\"volleyball\"],[\"🏉\",\"football\"],[\"🥏\",\"frisbee\"],[\"🎱\",\"pool\"],         [\"🏓\",\"pool\"],[\"🏸\",\"badminton\"],[\"🥅\",\"goal\"],[\"🏒\",\"ice hockey\"],[\"🏑\",\"hockey\"],         [\"🥍\",\"hockey ball\"],[\"🏏\",\"cricket\"],[\"⛳\",\"golf\"],[\"🏌\",\"golf shot\"],[\"⛸\",\"skates\"],         [\"🎣\",\"fishing\"],[\"🎽\",\"vest\"],[\"🎿\",\"skiing\"],[\"⛷\",\"skier\"],[\"🏂\",\"snowboarding\"],         [\"🏋\",\"weightlifting\"],[\"🏃\",\"running\"],[\"🚴\",\"bicycle\"],[\"🚵\",\"mountain bike\"],[\"🏇\",\"horse racing\"],         [\"🧗\",\"rock climbing\"],[\"🏊\",\"swimming\"],[\"🏄\",\"surfing\"],[\"🚣\",\"rowing\"],[\"🧘\",\"yoga\"],         [\"⛹\",\"basketball player\"],[\"🏆\",\"trophy\"],[\"🥇\",\"gold medal\"],[\"🥈\",\"silver medal\"],[\"🥉\",\"bronze medal\"],         [\"🏅\",\"medal\"],[\"🎖\",\"medal\"],[\"🎗\",\"ribbon\"],[\"🎫\",\"ticket\"],[\"🎪\",\"circus\"],         [\"🎭\",\"mask\"],[\"🎨\",\"palette\"],[\"🎬\",\"clapper\"],[\"🎤\",\"microphone\"],[\"🎧\",\"headphones\"],         [\"🎼\",\"MusicScore\"],[\"🎹\",\"Piano\"],[\"🥁\",\"Drums\"],[\"🎷\",\"Saxophone\"],[\"🎺\",\"Trumpet\"],         [\"🎸\",\"guitar\"],[\"🎻\",\"violin\"],[\"🎲\",\"dice\"],[\"♟\",\"chess\"],[\"🎯\",\"bullseye\"],         [\"🎳\",\"Bowling\"],[\"🎰\",\"SlotTiger\"],[\"🎮\",\"GameController\"],[\"🕹\",\"Joystick\"],         [\"🚗\",\"Car\"],[\"🚕\",\"Taxi\"],[\"🚙\",\"VV\"],[\"🚌\",\"Bus\"],[\"🚎\",\"Tram\"],         [\"🏎\",\"racing car\"],[\"🚓\",\"police car\"],[\"🚑\",\"ambulance\"],[\"🚒\",\"fire truck\"],[\"🚐\",\"van\"],         [\"🛴\",\"Scooter\"],[\"🚲\",\"Bicycle\"],[\"🛵\",\"Motorcycle\"],[\"🏍\",\"HeavyMachine\"],[\"🛺\",\"Tricycle\"],         [\"🚨\",\"siren\"],[\"🚔\",\"patrol car\"],[\"🚍\",\"passenger transport\"],[\"🚘\",\"in front of the car\"],[\"🚖\",\"in front of the taxi\"],         [\"🚡\",\"cable car\"],[\"🚠\",\"aerial cable car\"],[\"🚟\",\"suspended railway\"],[\"🚃\",\"streetcar\"],[\"🚋\",\"tramcar\"],         [\"🚞\",\"MountainTrain\"],[\"🚝\",\"Monorail\"],[\"🚄\",\"HighSpeedRail\"],[\"🚅\",\"BulletTrain\"],         [\"🚈\",\"LightRail\"],[\"🚇\",\"Subway\"],[\"🚉\",\"Station\"],[\"🚊\",\"TramFront\"],[\"🚆\",\"Train\"],         [\"✈\",\"plane\"],[\"🛫\",\"take off\"],[\"🛬\",\"landing\"],[\"🛩\",\"small plane\"],[\"💺\",\"seat\"],         [\"🛰\",\"satellite\"],[\"🚀\",\"rocket\"],[\"🛸\",\"flying saucer\"],[\"🚁\",\"helicopter\"],[\"🛶\",\"canoe\"],         [\"⛵\",\"Sailboat\"],[\"🚤\",\"SpeedBoat\"],[\"🛥\",\"Yacht\"],[\"🛳\",\"Cruise\"],[\"⛴\",\"Ferry\"],         [\"🚢\",\"ship\"],[\"⚓\",\"anchor\"],       ],     },     object: {       label: \"item tool\",       desc: \"Technology, daily necessities, symbols and tools.\",       items: [         [\"⌚\",\"watch\"],[\"📱\",\"mobile phone\"],[\"📲\",\"mobile phone signal\"],[\"💻\",\"laptop\"],[\"⌨\",\"keyboard\"],         [\"🖥\",\"desktop\"],[\"🖨\",\"printer\"],[\"🖱\",\"mouse\"],[\"🖲\",\"trackball\"],[\"🕹\",\"joystick\"],         [\"🗜\",\"fixture\"],[\"💽\",\"disk\"],[\"💾\",\"soft disk\"],[\"💿\",\"CD\"],[\"📀\",\"DVD\"],         [\"📼\",\"VideoTape\"],[\"📷\",\"Camera\"],[\"📸\",\"FlashCamera\"],[\"📹\",\"Camera\"],[\"🎥\",\"MovieCamera\"],         [\"📽\",\"projector\"],[\"🎞\",\"film\"],[\"📞\",\"telephone\"],[\"☎\",\"telephone\"],[\"📟\",\"caller\"],         [\"📠\",\"FaxMachine\"],[\"📺\",\"TV\"],[\"📻\",\"Radio\"],[\"🎙\",\"Microphone\"],[\"🎚\",\"Putter\"],         [\"🎛\",\"console\"],[\"⏱\",\"clock\"],[\"⏲\",\"timer\"],[\"⏰\",\"alarm clock\"],[\"🕰\",\"desk clock\"],         [\"⌛\",\"hourglass\"],[\"⏳\",\"hourglass progress\"],[\"📡\",\"antenna\"],[\"🔋\",\"battery\"],[\"🔌\",\"plug\"],         [\"💡\",\"light bulb\"],[\"🔦\",\"flashlight\"],[\"🕯\",\"candle\"],[\"🗑\",\"trash can\"],[\"🛢\",\"oil drum\"],         [\"💸\",\"flying money\"],[\"💵\",\"US dollar bills\"],[\"💴\",\"Japanese banknotes\"],[\"💶\",\"European banknotes\"],[\"💷\",\"UK banknotes\"],         [\"💰\",\"money bag\"],[\"💳\",\"credit card\"],[\"💎\",\"gem\"],[\"⚖\",\"scale\"],[\"🔧\",\"wrench\"],         [\"🔨\",\"hammer\"],[\"⚒\",\"hammer and chisel\"],[\"🛠\",\"tool\"],[\"⛏\",\"pick\"],[\"🔩\",\"screw\"],         [\"⚙\",\"Gear\"],[\"🗜\",\"Clamp\"],[\"⚗\",\"DistillationBottle\"],[\"🧰\",\"Toolbox\"],[\"🔫\",\"WaterGun\"],         [\"🧲\",\"Magnet\"],[\"🔪\",\"Knife\"],[\"🛡\",\"Shield\"],[\"🚪\",\"Door\"],[\"🪑\",\"Chair\"],         [\"🛏\",\"bed\"],[\"🛋\",\"sofa\"],[\"🖼\",\"picture frame\"],[\"🛍\",\"shopping bag\"],[\"🧯\",\"fire extinguisher\"],         [\"🔭\",\"Telescope\"],[\"🔬\",\"Microscope\"],[\"🔮\",\"CrystalBall\"],[\"🧿\",\"Amulet\"],[\"💈\",\"BarberPost\"],         [\"🔒\",\"lock\"],[\"🔓\",\"unlock\"],[\"🔑\",\"key\"],[\"🔎\",\"magnifying glass\"],[\"📎\",\"paperclip\"],         [\"📌\",\"Pushpin\"],[\"✂\",\"Scissors\"],[\"📏\",\"Ruler\"],[\"📐\",\"TriangleRuler\"],[\"🖋\",\"Pen\"],         [\"✒\",\"pen tip\"],[\"🖊\",\"ball pen\"],[\"🖌\",\"paint brush\"],[\"🖍\",\"crayon\"],[\"📝\",\"note\"],         [\"📄\",\"File\"],[\"📃\",\"CurledFile\"],[\"📑\",\"Bookmark\"],[\"📊\",\"StatisticsChart\"],[\"📈\",\"RisingChart\"],         [\"📉\",\"drop chart\"],[\"🔔\",\"bell\"],[\"📫\",\"mailbox\"],[\"📮\",\"mailbox\"],[\"✉\",\"envelope\"],         [\"📩\",\"Send mail\"],[\"📨\",\"Receive mail\"],[\"📧\",\"Email\"],[\"📦\",\"Package\"],[\"📮\",\"Mailbox\"],       ],     },     flag: {       label: \"Flag symbol\",       desc: \"Flags of various countries and regions.\",       items: [         [\"🇹🇼\",\"Taiwan\"],[\"🇭🇰\",\"HongKong\"],[\"🇲🇴\",\"Macau\"],[\"🇨🇳\",\"China\"],[\"🇯🇵\",\"Japan\"],         [\"🇰🇷\",\"SouthKorea\"],[\"🇸🇬\",\"Singapore\"],[\"🇲🇾\",\"Malaysia\"],[\"🇹🇭\",\"Thailand\"],[\"🇻🇳\",\"Vietnam\"],         [\"🇵🇭\",\"Philippines\"],[\"🇮🇩\",\"Indonesia\"],[\"🇺🇸\",\"UnitedStates\"],[\"🇬🇧\",\"UK\"],[\"🇨🇦\",\"Canada\"],         [\"🇫🇷\",\"France\"],[\"🇩🇪\",\"Germany\"],[\"🇮🇹\",\"Italy\"],[\"🇪🇸\",\"Spain\"],[\"🇵🇹\",\"Portugal\"],         [\"🇳🇱\",\"Netherlands\"],[\"🇧🇪\",\"Belgium\"],[\"🇨🇭\",\"Switzerland\"],[\"🇦🇹\",\"Austria\"],[\"🇸🇪\",\"Sweden\"],         [\"🇳🇴\",\"Norway\"],[\"🇩🇰\",\"Denmark\"],[\"🇫🇮\",\"Finland\"],[\"🇵🇱\",\"Poland\"],[\"🇷🇺\",\"Russia\"],         [\"🇺🇦\",\"Ukraine\"],[\"🇮🇳\",\"India\"],[\"🇦🇺\",\"Australia\"],[\"🇳🇿\",\"NewZealand\"],[\"🇧🇷\",\"Brazil\"],         [\"🇲🇽\",\"Mexico\"],[\"🇦🇪\",\"UAE\"],[\"🇸🇦\",\"SaudiArabia\"],[\"🇹🇷\",\"Turkey\"],[\"🇬🇷\",\"Greece\"],         [\"🇪🇬\",\"Egypt\"],[\"🇿🇦\",\"SouthAfrica\"],[\"🇦🇷\",\"Argentina\"],[\"🇨🇱\",\"Chile\"],[\"🇮🇪\",\"Ireland\"],         [\"🇫🇮\",\"Finland\"],[\"🇦🇹\",\"Austria\"],       ],     },   };    // ============================================================   // 顏文字 KAO：key -> {label, desc, items:[顔文字, ...]}   // ============================================================   window.KAO = {     happy: {       label: \"HappyKaomoji\",       desc: \"Japanese emoticons of smile, laugh, and contentment.\",       items: [         \"(◕‿◕)\", \"(ᵔᴥᵔ)\", \"(≧◡≦)\", \"(◍•ᴗ•◍)\", \"٩(◕‿◕)۶\", \"(⌒‿⌒)\",         \"(๑˃ᴗ˂)ﻭ\", \"ヽ(＾▽＾)ノ\", \"ヽ(o＾▽＾o)ノ\", \"(๑>ᴗ<๑)\", \"ヾ(＾∇＾)\",         \"♪(^∇^)\", \"ヽ(^o^)丿\", \"(´｡• ᵕ •｡`)\", \"( ˘▽˘)っ♨\", \"(⌒ω⌒)\",         \"(^▽^)\", \"(＾▽＾)\", \"(•‿•)\", \"(｡◕‿◕｡)\", \"(◕ᴗ◕✿)\",       ],     },     sad: {       label: \"SadKaomoji\",       desc: \"Japanese emoticons of crying, depression, and grievance.\",       items: [         \"(T_T)\", \"(T﹏T)\", \"(◞‸◟)\", \"(；ω；)\", \"(｡•́︿•̀｡)\", \"(╥﹏╥)\",         \"(ಥ﹏ಥ)\", \"(´;ω;`)\", \"(ノ_<。)\", \"(っ˘̩╭╮˘̩)っ\", \"(ﾉ_ヽ)\",         \"。ﾟ(ﾟﾉᴗﾟ)ﾟ｡\", \"(︶︹︺)\", \"(｡•́︿•̀｡)｡\", \"(╯︵╰,)\",       ],     },     angry: {       label: \"angry kaomoji\",       desc: \"Japanese emoticons of anger, dissatisfaction, and eye-rolling.\",       items: [         \"(#`Д´)\", \"(ノಠprofitಠ)ノ\", \"(╬ Ò﹏Ó)\", \"(＞﹏＜)\", \"ヽ(｀⌒´)ノ\",         \"(convexಠYiಠ)convex\", \"(｀ε´)\", \"(`⌒´)\", \"(¬_¬)\", \"(￣ヘ￣)\", \"(¬‿¬)\", \"(◔_◔)\",       ],     },     shy: {       label: \"ShyKaomoji\",       desc: \"Blushing, shy, bashfulJapanese emoticons.\",       items: [         \"(⁄ ⁄•⁄ω⁄•⁄ ⁄)\", \"(,,•﹏•,,)\", \"(๑•́ ₃ •̀๑)\", \"(///ˬ///)\",         \"(⁄ ⁄>⁄ ▽⁄<⁄ ⁄)\", \"(*/ω＼*)\", \"( 〃▽〃)\", \"(≧∇≦)ﾉ\", \"(＠＾－＾)\",         \"(˶ᵔ ᵕ ᵔ˶)\", \"(⁄ ⁄•⁄ω⁄•⁄ ⁄)\",       ],     },     love: {       label: \"heart kaomoji\",       desc: \"Japanese kaomoji of coquettishness, love, and love.\",       items: [         \"(♥ω♥)\", \"(♡´▽`♡)\", \"(♥ω♥*)\", \"(￣3￣)\", \"(♡˘︶˘♡)\", \"(˘♡˘)\",         \"(づ｡◕‿‿◕｡)づ\", \"❤\", \"(´ε｀ )♡\", \"( ・´｀・)ﾉ♡\", \"ヽ(♡‿♡)ノ\",         \"(灁♥ω♥灁)\", \"(๑´ㅂ`๑)\", \"(ू•‧̫•ू⑅)\",       ],     },     action: {       label: \"action kaomoji\",       desc: \"Action, mischief, and everydayJapaneseJapanese emoticons.\",       items: [         \"(ノ°▽°)ノ\", \"(╯°□°）╯︵ ┻━┻\", \"(∩`-´)⊃━☆ﾟ.*･｡ﾟ\",         \"( ﾟ∀ﾟ)ｱﾊﾊ\", \"ヽ(￣д￣;)ノ=3=3=3\", \"( ﾟ∀ﾟ)ﾉ\", \"( ˘▽˘)っ♨\",         \"(┛◉Д◉)┛彡┻━┻\", \"(ᗒᗨᗕ)\", \"(｀・ω・´)ゞ\", \"♡( ˘▽˘)っ\",       ],     },     animal: {       label: \"animal kaomoji\",       desc: \"cat, bear, rabbit, seal and other animal emoticons.\",       items: [         \"(＾•ﻌ•＾)\", \"(=^･ｪ･^=)\", \"(ฅ^•ﻌ•^ฅ)\", \"( ͡° ͜ʖ ͡°)\",         \"(ᵔᴥᵔ)\", \"(￣(エ)￣)\", \"(^・ω・^)\", \"(„ᵕᴗᵕ„)\", \"ʕ•ᴥ•ʔ\",         \"ʕ·ᴥ·ʔ\", \"(◕ᴥ◕)\", \"ʕ￫ᴥ￩ʔ\", \"(・∀・)\", \"(´▽｀)\",       ],     },   };    // ============================================================   // 空白與分隔 BLANK：key -> {label, desc, items}   // 空白 items: [[符號, 名稱, 說明]]   // ============================================================   window.BLANK = {     blank: {       label: \"blank symbol\",       desc: \"For all kinds of blank spaces that cannot be typed, click to copy. It is useful to leave blank spaces for IG names and widen the spacing for nicknames.\",       items: [         [\" \", \"General spaces\", \"Standard half-space (English)\"],         [\"\u00A0\", \"No line breaks with spacesNBSP\", \"Text will not break here (U+00A0)\"],         [\"\u2000\", \"QuarterFullWidth\", \"EnHalfWidthWhitespace (U+2000)\"],         [\"\u2002\", \"Half-space\", \"En space (U+2002)\"],         [\"\u2003\", \"Full-width blank\", \"Em space, approximately equal to oneChinese character (U+2003)\"],         [\"\u2004\", \"One-third\", \"Three-Per-Em（U+2004）\"],         [\"\u2005\", \"quarter\", \"Four-Per-Em（U+2005）\"],         [\"\u2007\", \"Number blank\", \"Same width as number (U+2007)\"],         [\"\u2009\", \"ThinSpace\", \"ThinSpace（U+2009）\"],         [\"\u200A\", \"Extremely fine blank\", \"HairSpace（U+200A）\"],         [\"\u200B\", \"Zero-width space\", \"Invisible, used to prevent text from sticking together (U+200B)\"],         [\"\u3000\", \"Full-width blank\", \"Same width asChinese characters, commonly used for IG names (U+3000)\"],         [\"\u2800\", \"Braille blank\", \"Wide blank, commonly used in game nicknames (U+2800)\"],         [\"\u3164\", \"Korean filler characters\", \"Korean filler characters, commonly used when leaving blank for nicknames (U+3164)\"],         [\"\uFEFF\", \"Zero-width no line wrapping\", \"BOM character, invisible (U+FEFF)\"],       ],     },     divider: {       label: \"separator\",       desc: \"Lines, separations and decorations are copied directly.\",       items: [         \"────────────\", \"━━━━━━━━━━\", \"‾‾‾‾‾‾‾‾\", \"‗‗‗‗‗‗‗‗\",         \"┄┄┄┄┄┄┄┄\", \"┈┈┈┈┈┈┈┈\", \"············\", \"─────── ๑ ───────\",         \"─═══─═══─═══─\", \"═─────═\", \"━━◆━━━━◆━━\", \"┈┈┈ ─── ┈┈┈\",         \"─── ✦ ───\", \"•─────•─────•\", \"➤────────\", \"———————\",         \"🕊 ──── 🕊\", \"❀ ──── ❀\", \"⍟ ──── ⍟\", \"─── ◉ ───\",         \"────────❍────────\", \"───────✿───────\", \"────── ཻ ──────\",       ],     },     fancy: {       label: \"Fancy decoration\",       desc: \"Embellished, lace, snowflakes and decorative symbols.\",       items: [         \"✿\", \"❀\", \"❁\", \"✾\", \"✽\", \"✼\", \"❉\", \"❈\", \"❊\", \"❋\", \"❃\", \"✻\", \"❦\", \"❧\",         \"❄\", \"❅\", \"❆\", \"☃\", \"⛄\", \"☾\", \"☽\", \"♕\", \"♔\", \"♚\", \"♛\", \"♞\", \"♟\", \"⚜\",         \"☯\", \"☮\", \"✝\", \"✚\", \"☸\", \"☪\", \"✡\", \"☨\", \"☩\", \"✠\", \"⚘\", \"☘\", \"❣\", \"✳\",       ],     },   }; })(); "],['"',"雙引號"],['"',"右雙引"],
        ["«","左法語引"],["»","右法語引"],["〈","左書名號"],["〉","右書名號"],
        ["《","左書名號全"],["》","右書名號全"],["【","左方括號"],["】","右方括號"],
        ["〔","左角括號"],["〕","右角括號"],["『","左單引號"],["』","右單引號"],
        ["～","波浪號"],["~","波浪"],["&","和號"],["@","電子郵件符號"],["#","井號"],
        ["%","百分比"],["°","度數"],["ª","陰性序數"],["º","陽性序數"],["^","插入號"],
        ["¯","長音符"],["¨","分音符"],["´","重音符"],["`","抑音符"],["̈","變音符"],
      ],
    },
    box: {
      label: "框線符號",
      desc: "方塊、圓形、棋盤與圖形符號。",
      items: [
        ["□","空心方塊"],["■","實心方塊"],["▢","圓角方塊"],["▣","方塊內叉"],
        ["▤","方塊橫線"],["▥","方塊直線"],["▦","方塊交叉"],["▧","方塊左上"],
        ["▨","方塊右上"],["▩","方塊格紋"],["▪","小方塊"],["▫","小白方塊"],
        ["▬","矩形"],["▭","長矩形"],["▮","直立矩形"],["▰","實心矩形"],
        ["◇","空心菱形"],["◆","實心菱形"],["◈","菱形內點"],["◉","圓中點"],
        ["◍","圓內斜線"],["◐","半圓左黑"],["◑","半圓右黑"],["◒","半圓下半黑"],
        ["◔","圓弧黑"],["◕","圓內點"],["◖","左半黑"],["◗","右半黑"],["◘","空心方點"],
      ],
    },
    cards: {
      label: "牌卡符號",
      desc: "撲克牌花色、骰子與遊戲牌卡符號。",
      items: [
        ["♠","黑桃"],["♡","紅心"],["♢","方塊"],["♣","梅花"],["♤","白黑桃"],
        ["♥","紅心"],["♦","紅方塊"],["♧","白梅花"],["🃏","小丑牌"],["🂠","牌背"],
        ["🀄","麻將"],["🎲","骰子"],["🎯","靶心"],["🎰","吃角子老虎"],
      ],
    },
    gamesym: {
      label: "遊戲符號",
      desc: "武器、道具、狀態與遊戲常用符號。",
      items: [
        ["⚔","交叉劍"],["🛡","盾牌"],["🗡","匕首"],["🏹","弓與箭"],["🧪","試管"],
        ["⚗","蒸餾瓶"],["⚒","鎚與鑿"],["🎮","遊戲手把"],["🕹","搖桿"],["👾","外星怪獸"],
        ["🧩","拼圖"],["🎲","骰子"],["🎯","靶心"],["🔥","火焰"],["⚡","閃電"],["💥","爆炸"],
        ["🛸","飛碟"],["👑","皇冠"],["💎","寶石"],["🗝","鑰匙"],["🧬","基因鏈"],
      ],
    },
  };

  // ============================================================
  // Emoji EMOJI：key -> {label, desc, items:[[emoji, 名稱], ...]}
  // ============================================================
  window.EMOJI = {
    smiley: {
      label: "笑臉情緒",
      desc: "喜怒哀樂、表情與人物。",
      items: [
        ["😀","笑臉"],["😃","張嘴笑"],["😄","咧嘴笑"],["😁","露齒笑"],["😆","眯眼大笑"],
        ["😅","冷汗笑"],["😂","笑哭"],["🤣","滾地笑"],["😊","羞笑"],["😇","天使笑"],
        ["🙂","微微笑"],["😉","眨眼"],["😌","安心"],["😍","愛心眼"],["🥰","三心笑"],
        ["😘","飛吻"],["😗","親親"],["😙","親親眨眼"],["😚","閉眼親"],["😋","舔唇"],
        ["😛","吐舌"],["😜","眨舌"],["🤪","滑稽"],["😝","吐舌眯眼"],["🤑","金錢眼"],
        ["🤗","擁抱"],["🤭","捂嘴"],["🤫","安靜"],["🤔","思考"],["🤐","閉嘴"],
        ["🤨","挑眉"],["😐","面無表情"],["😑","無言"],["😶","沉默"],["😏","得意"],
        ["🙄","翻白眼"],["😬","繃緊"],["😮","吃驚"],["😯","愣住"],["😲","震驚"],
        ["🥺","可憐眼"],["😥","鬆口氣"],["😢","含淚"],["😭","大哭"],["😱","尖叫"],
        ["😖","困擾"],["😣","煎熬"],["😞","失望"],["😓","冒汗"],["😩","疲憊"],
        ["😤","氣鼓鼓"],["😡","生悶氣"],["😠","生氣"],["🤬","咒罵"],["😈","邪笑"],
        ["👿","惡魔"],["💀","骷髏"],["☠","白骨"],["💩","便便"],["🤡","小丑"],
        ["👻","幽靈"],["👽","外星人"],["🤖","機器人"],["💫","暈眩"],["😎","太陽眼鏡"],
        ["🤓","書呆子"],["🥳","慶祝"],["🤠","牛仔"],["🤯","爆炸頭"],
      ],
    },
    people: {
      label: "人物手勢",
      desc: "手勢、動作與角色表情。",
      items: [
        ["👍","讚"],["👎","倒讚"],["👌","OK"],["✌","勝利"],["🤞","幸運"],["🤟","我愛你"],
        ["🤘","搖滾"],["🤙","電話手勢"],["👈","指左"],["👉","指右"],["👆","指上"],
        ["👇","指下"],["☝","指上"],["✋","舉手"],["🖐","張手"],["🖖","瓦肯手勢"],
        ["👋","揮手"],["🤚","舉手背"],["🦾","機械手臂"],["🦿","機械腿"],["💪","二頭肌"],
        ["🖕","中指"],["✍","書寫"],["👏","拍手"],["🙌","舉雙臂"],["👐","張雙手"],
        ["🤲","捧手"],["🙏","合十"],["💅","美甲"],["🤳","自拍"],["👀","眼睛"],
        ["🧠","大腦"],["🫀","心臟"],["🫁","肺"],["🦴","骨頭"],["👁","眼睛"],
        ["🗣","說話"],["👤","人像"],["👥","雙人"],["👶","嬰兒"],["🧒","兒童"],
        ["👦","男孩"],["👧","女孩"],["🧑","成人"],["👨","男人"],["👩","女人"],
        ["🧔","鬍子"],["👴","老人"],["👵","老婦"],["🧓","年長者"],
      ],
    },
    animal: {
      label: "動物自然",
      desc: "寵物、動物與自然。",
      items: [
        ["🐶","狗"],["🐱","貓"],["🐭","老鼠"],["🐹","倉鼠"],["🐰","兔子"],["🦊","狐狸"],
        ["🐻","熊"],["🐼","熊貓"],["🐨","無尾熊"],["🐯","老虎"],["🦁","獅子"],["🐮","牛"],
        ["🐷","豬"],["🐽","豬鼻子"],["🐸","青蛙"],["🐵","猴子"],["🙈","蒙眼猴"],
        ["🙉","捂耳猴"],["🙊","捂嘴猴"],["🐒","猴"],["🐔","雞"],["🐧","企鵝"],["🐦","鳥"],
        ["🐤","小雞"],["🐣","破殼雞"],["🐥","黃小雞"],["🦆","鴨"],["🦅","老鷹"],
        ["🦉","貓頭鷹"],["🦇","蝙蝠"],["🐺","狼"],["🐗","野豬"],["🐴","馬"],["🦄","獨角獸"],
        ["🐝","蜜蜂"],["🐛","毛毛蟲"],["🦋","蝴蝶"],["🐌","蝸牛"],["🐞","瓢蟲"],
        ["🐜","螞蟻"],["🦗","蟋蟀"],["🕷","蜘蛛"],["🦂","蠍子"],["🐢","烏龜"],
        ["🐍","蛇"],["🦎","蜥蜴"],["🐙","章魚"],["🦑","魷魚"],["🦐","蝦"],
        ["🦞","龍蝦"],["🦀","螃蟹"],["🐡","河豚"],["🐠","熱帶魚"],["🐟","魚"],
        ["🐬","海豚"],["🐳","鯨魚"],["🐋","藍鯨"],["🦈","鯊魚"],["🐊","鱷魚"],
        ["🐅","老虎"],["🐆","豹"],["🦓","斑馬"],["🦍","大猩猩"],["🐘","大象"],
        ["🦏","犀牛"],["🐪","駱駝"],["🐫","雙峰駝"],["🦒","長頸鹿"],["🦘","袋鼠"],
        ["🐂","公牛"],["🐄","乳牛"],["🐎","賽馬"],["🐖","豬"],["🐏","公羊"],
        ["🐑","綿羊"],["🦙","羊駝"],["🐐","山羊"],["🦌","鹿"],["🐕","狗"],
        ["🐩","貴賓犬"],["🦮","導盲犬"],["🐈","貓"],["🐓","公雞"],["🦃","火雞"],
        ["🦚","孔雀"],["🦜","鸚鵡"],["🦢","天鵝"],["🕊","和平鴿"],
      ],
    },
    food: {
      label: "食物飲料",
      desc: "蔬果、餐飲、甜點與飲料。",
      items: [
        ["🍏","青蘋果"],["🍎","紅蘋果"],["🍐","梨"],["🍊","橘子"],["🍋","檸檬"],
        ["🍌","香蕉"],["🍉","西瓜"],["🍇","葡萄"],["🍓","草莓"],["🍈","哈密瓜"],
        ["🍒","櫻桃"],["🍑","桃子"],["🥭","芒果"],["🍍","鳳梨"],["🥥","椰子"],
        ["🥝","奇異果"],["🍅","番茄"],["🥑","酪梨"],["🥦","花椰菜"],["🥬","青菜"],
        ["🥒","小黃瓜"],["🌶","辣椒"],["🌽","玉米"],["🥕","紅蘿蔔"],["🧄","大蒜"],
        ["🧅","洋蔥"],["🥔","馬鈴薯"],["🍠","地瓜"],["🥐","可頌"],["🥯","貝果"],
        ["🍞","吐司"],["🥖","長棍麵包"],["🥨","蝴蝶餅"],["🥞","鬆餅"],["🧇","格子鬆餅"],
        ["🧀","起司"],["🍖","帶骨肉"],["🍗","雞腿"],["🥩","牛排"],["🥓","培根"],
        ["🍔","漢堡"],["🍟","薯條"],["🍕","披薩"],["🌭","熱狗"],["🥪","三明治"],
        ["🌮","塔可"],["🌯","捲餅"],["🥙","口袋餅"],["🧆","炸豆丸"],["🥚","雞蛋"],
        ["🍳","煎蛋"],["🥘","燉鍋"],["🍲","火鍋"],["🥣","湯碗"],["🥗","沙拉"],
        ["🍿","爆米花"],["🧂","鹽罐"],["🥫","罐頭"],["🍱","便當"],["🍘","米餅"],
        ["🍙","飯糰"],["🍚","白飯"],["🍛","咖哩飯"],["🍜","拉麵"],["🍝","義大利麵"],
        ["🍢","關東煮"],["🍣","壽司"],["🍤","炸蝦"],["🍥","魚板"],["🥮","月餅"],
        ["🍡","丸子"],["🥟","水餃"],["☕","咖啡"],["🍵","綠茶"],["🍶","清酒"],
        ["🍺","啤酒"],["🍻","乾杯"],["🥂","香檳杯"],["🍷","紅酒杯"],["🥃","威士忌"],
        ["🍸","雞尾酒"],["🍹","調酒"],["🧉","馬黛茶"],["🍾","香檳瓶"],["🧊","冰塊"],
        ["🥛","牛奶"],["🍼","奶瓶"],["🍩","甜甜圈"],["🍪","餅乾"],["🎂","生日蛋糕"],
        ["🍰","蛋糕"],["🧁","杯子蛋糕"],["🥧","派"],["🍫","巧克力"],["🍬","糖果"],
        ["🍭","棒棒糖"],["🍮","布丁"],["🍯","蜂蜜"],
      ],
    },
    activity: {
      label: "活動旅行",
      desc: "運動、交通、旅行與活動。",
      items: [
        ["⚽","足球"],["🏀","籃球"],["🏈","美式足球"],["⚾","棒球"],["🥎","壘球"],
        ["🎾","網球"],["🏐","排球"],["🏉","橄欖球"],["🥏","飛盤"],["🎱","撞球"],
        ["🏓","桌球"],["🏸","羽球"],["🥅","球門"],["🏒","冰上曲棍球"],["🏑","曲棍球"],
        ["🥍","袋棍球"],["🏏","板球"],["⛳","高爾夫"],["🏌","高爾夫擊球"],["⛸","溜冰鞋"],
        ["🎣","釣魚"],["🎽","背心"],["🎿","滑雪"],["⛷","滑雪者"],["🏂","單板滑雪"],
        ["🏋","舉重"],["🏃","跑步"],["🚴","自行車"],["🚵","登山車"],["🏇","賽馬"],
        ["🧗","攀岩"],["🏊","游泳"],["🏄","衝浪"],["🚣","划船"],["🧘","瑜珈"],
        ["⛹","籃球手"],["🏆","獎盃"],["🥇","金牌"],["🥈","銀牌"],["🥉","銅牌"],
        ["🏅","獎牌"],["🎖","勳章"],["🎗","緞帶"],["🎫","票券"],["🎪","馬戲團"],
        ["🎭","面具"],["🎨","調色盤"],["🎬","拍板"],["🎤","麥克風"],["🎧","耳機"],
        ["🎼","樂譜"],["🎹","鋼琴"],["🥁","鼓"],["🎷","薩克斯風"],["🎺","小號"],
        ["🎸","吉他"],["🎻","小提琴"],["🎲","骰子"],["♟","西洋棋"],["🎯","靶心"],
        ["🎳","保齡球"],["🎰","吃角子老虎"],["🎮","遊戲手把"],["🕹","搖桿"],
        ["🚗","汽車"],["🚕","計程車"],["🚙","休旅車"],["🚌","公車"],["🚎","電車"],
        ["🏎","賽車"],["🚓","警車"],["🚑","救護車"],["🚒","消防車"],["🚐","廂型車"],
        ["🛴","滑板車"],["🚲","腳踏車"],["🛵","機車"],["🏍","重機"],["🛺","三輪車"],
        ["🚨","警笛"],["🚔","巡邏車"],["🚍","客運"],["🚘","汽車前"],["🚖","計程車前"],
        ["🚡","纜車"],["🚠","空中纜車"],["🚟","懸掛鐵路"],["🚃","路面電車"],["🚋","電車廂"],
        ["🚞","登山火車"],["🚝","單軌電車"],["🚄","高鐵"],["🚅","子彈列車"],
        ["🚈","輕軌"],["🚇","地鐵"],["🚉","車站"],["🚊","電車前"],["🚆","火車"],
        ["✈","飛機"],["🛫","起飛"],["🛬","降落"],["🛩","小飛機"],["💺","座位"],
        ["🛰","衛星"],["🚀","火箭"],["🛸","飛碟"],["🚁","直升機"],["🛶","獨木舟"],
        ["⛵","帆船"],["🚤","快艇"],["🛥","遊艇"],["🛳","郵輪"],["⛴","渡輪"],
        ["🚢","船"],["⚓","錨"],
      ],
    },
    object: {
      label: "物品工具",
      desc: "科技、生活用品、符號與工具。",
      items: [
        ["⌚","手錶"],["📱","手機"],["📲","手機訊號"],["💻","筆電"],["⌨","鍵盤"],
        ["🖥","桌上電腦"],["🖨","印表機"],["🖱","滑鼠"],["🖲","軌跡球"],["🕹","搖桿"],
        ["🗜","夾具"],["💽","磁碟"],["💾","軟碟"],["💿","光碟"],["📀","DVD"],
        ["📼","錄影帶"],["📷","相機"],["📸","閃光相機"],["📹","攝影機"],["🎥","電影攝影機"],
        ["📽","放映機"],["🎞","底片"],["📞","電話"],["☎","電話"],["📟","呼叫器"],
        ["📠","傳真機"],["📺","電視"],["📻","收音機"],["🎙","麥克風"],["🎚","推桿"],
        ["🎛","控制台"],["⏱","碼表"],["⏲","計時器"],["⏰","鬧鐘"],["🕰","座鐘"],
        ["⌛","沙漏"],["⏳","沙漏進行"],["📡","天線"],["🔋","電池"],["🔌","插頭"],
        ["💡","燈泡"],["🔦","手電筒"],["🕯","蠟燭"],["🗑","垃圾桶"],["🛢","油桶"],
        ["💸","飛錢"],["💵","美鈔"],["💴","日鈔"],["💶","歐鈔"],["💷","英鈔"],
        ["💰","錢袋"],["💳","信用卡"],["💎","寶石"],["⚖","天平"],["🔧","扳手"],
        ["🔨","鎚子"],["⚒","鎚鑿"],["🛠","工具"],["⛏","十字鎬"],["🔩","螺絲"],
        ["⚙","齒輪"],["🗜","夾具"],["⚗","蒸餾瓶"],["🧰","工具箱"],["🔫","水槍"],
        ["🧲","磁鐵"],["🔪","刀"],["🛡","盾牌"],["🚪","門"],["🪑","椅子"],
        ["🛏","床"],["🛋","沙發"],["🖼","畫框"],["🛍","購物袋"],["🧯","滅火器"],
        ["🔭","望遠鏡"],["🔬","顯微鏡"],["🔮","水晶球"],["🧿","護身符"],["💈","理髮柱"],
        ["🔒","鎖"],["🔓","開鎖"],["🔑","鑰匙"],["🔎","放大鏡"],["📎","迴紋針"],
        ["📌","圖釘"],["✂","剪刀"],["📏","直尺"],["📐","三角尺"],["🖋","鋼筆"],
        ["✒","鋼筆尖"],["🖊","原子筆"],["🖌","畫筆"],["🖍","蠟筆"],["📝","便條"],
        ["📄","文件"],["📃","捲曲文件"],["📑","書籤"],["📊","統計圖"],["📈","上升圖"],
        ["📉","下降圖"],["🔔","鈴鐺"],["📫","郵筒"],["📮","郵筒"],["✉","信封"],
        ["📩","發信"],["📨","收信"],["📧","電子郵件"],["📦","包裹"],["📮","信箱"],
      ],
    },
    flag: {
      label: "旗幟符號",
      desc: "各國與地區旗幟。",
      items: [
        ["🇹🇼","台灣"],["🇭🇰","香港"],["🇲🇴","澳門"],["🇨🇳","中國"],["🇯🇵","日本"],
        ["🇰🇷","韓國"],["🇸🇬","新加坡"],["🇲🇾","馬來西亞"],["🇹🇭","泰國"],["🇻🇳","越南"],
        ["🇵🇭","菲律賓"],["🇮🇩","印尼"],["🇺🇸","美國"],["🇬🇧","英國"],["🇨🇦","加拿大"],
        ["🇫🇷","法國"],["🇩🇪","德國"],["🇮🇹","義大利"],["🇪🇸","西班牙"],["🇵🇹","葡萄牙"],
        ["🇳🇱","荷蘭"],["🇧🇪","比利時"],["🇨🇭","瑞士"],["🇦🇹","奧地利"],["🇸🇪","瑞典"],
        ["🇳🇴","挪威"],["🇩🇰","丹麥"],["🇫🇮","芬蘭"],["🇵🇱","波蘭"],["🇷🇺","俄羅斯"],
        ["🇺🇦","烏克蘭"],["🇮🇳","印度"],["🇦🇺","澳洲"],["🇳🇿","紐西蘭"],["🇧🇷","巴西"],
        ["🇲🇽","墨西哥"],["🇦🇪","阿聯酋"],["🇸🇦","沙烏地"],["🇹🇷","土耳其"],["🇬🇷","希臘"],
        ["🇪🇬","埃及"],["🇿🇦","南非"],["🇦🇷","阿根廷"],["🇨🇱","智利"],["🇮🇪","愛爾蘭"],
        ["🇫🇮","芬蘭"],["🇦🇹","奧地利"],
      ],
    },
  };

  // ============================================================
  // 顏文字 KAO：key -> {label, desc, items:[顔文字, ...]}
  // ============================================================
  window.KAO = {
    happy: {
      label: "開心顏文字",
      desc: "微笑、大笑、滿足的日系顏文字。",
      items: [
        "(◕‿◕)", "(ᵔᴥᵔ)", "(≧◡≦)", "(◍•ᴗ•◍)", "٩(◕‿◕)۶", "(⌒‿⌒)",
        "(๑˃ᴗ˂)ﻭ", "ヽ(＾▽＾)ノ", "ヽ(o＾▽＾o)ノ", "(๑>ᴗ<๑)", "ヾ(＾∇＾)",
        "♪(^∇^)", "ヽ(^o^)丿", "(´｡• ᵕ •｡`)", "( ˘▽˘)っ♨", "(⌒ω⌒)",
        "(^▽^)", "(＾▽＾)", "(•‿•)", "(｡◕‿◕｡)", "(◕ᴗ◕✿)",
      ],
    },
    sad: {
      label: "難過顏文字",
      desc: "哭泣、低落、委屈的日系顏文字。",
      items: [
        "(T_T)", "(T﹏T)", "(◞‸◟)", "(；ω；)", "(｡•́︿•̀｡)", "(╥﹏╥)",
        "(ಥ﹏ಥ)", "(´;ω;`)", "(ノ_<。)", "(っ˘̩╭╮˘̩)っ", "(ﾉ_ヽ)",
        "。ﾟ(ﾟﾉᴗﾟ)ﾟ｡", "(︶︹︺)", "(｡•́︿•̀｡)｡", "(╯︵╰,)",
      ],
    },
    angry: {
      label: "生氣顏文字",
      desc: "憤怒、不滿、白眼的日系顏文字。",
      items: [
        "(＃`Д´)", "(ノಠ益ಠ)ノ", "(╬ Ò﹏Ó)", "(＞﹏＜)", "ヽ(｀⌒´)ノ",
        "(凸ಠ益ಠ)凸", "(｀ε´)", "(`⌒´)", "(¬_¬)", "(￣ヘ￣)", "(¬‿¬)", "(◔_◔)",
      ],
    },
    shy: {
      label: "害羞顏文字",
      desc: "臉紅、靦腆、羞澀的日系顏文字。",
      items: [
        "(⁄ ⁄•⁄ω⁄•⁄ ⁄)", "(,,•﹏•,,)", "(๑•́ ₃ •̀๑)", "(///ˬ///)",
        "(⁄ ⁄>⁄ ▽⁄<⁄ ⁄)", "(*/ω＼*)", "( 〃▽〃)", "(≧∇≦)ﾉ", "(＠＾－＾)",
        "(˶ᵔ ᵕ ᵔ˶)", "(⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      ],
    },
    love: {
      label: "愛心顏文字",
      desc: "撒嬌、戀愛、愛心的日系顏文字。",
      items: [
        "(♥ω♥)", "(♡´▽`♡)", "(♥ω♥*)", "(￣3￣)", "(♡˘︶˘♡)", "(˘♡˘)",
        "(づ｡◕‿‿◕｡)づ", "❤", "(´ε｀ )♡", "(　・´｀・)ﾉ♡", "ヽ(♡‿♡)ノ",
        "(灬♥ω♥灬)", "(๑´ㅂ`๑)", "(ू•‧̫•ू⑅)",
      ],
    },
    action: {
      label: "動作顏文字",
      desc: "動作、搗蛋、日常的日系顏文字。",
      items: [
        "(ノ°▽°)ノ", "(╯°□°）╯︵ ┻━┻", "(∩`-´)⊃━☆ﾟ.*･｡ﾟ",
        "( ﾟ∀ﾟ)ｱﾊﾊ", "ヽ(￣д￣;)ノ=3=3=3", "(　ﾟ∀ﾟ)ﾉ", "( ˘▽˘)っ♨",
        "(┛◉Д◉)┛彡┻━┻", "(ᗒᗨᗕ)", "(｀・ω・´)ゞ", "♡( ˘▽˘)っ",
      ],
    },
    animal: {
      label: "動物顏文字",
      desc: "貓、熊、兔、海豹等動物顏文字。",
      items: [
        "(＾•ﻌ•＾)", "(=^･ｪ･^=)", "(ฅ^•ﻌ•^ฅ)", "( ͡° ͜ʖ ͡°)",
        "(ᵔᴥᵔ)", "(￣(エ)￣)", "(^・ω・^)", "(„ᵕᴗᵕ„)", "ʕ•ᴥ•ʔ",
        "ʕ·ᴥ·ʔ", "(◕ᴥ◕)", "ʕ￫ᴥ￩ʔ", "(・∀・)", "(´▽｀)",
      ],
    },
  };

  // ============================================================
  // 空白與分隔 BLANK：key -> {label, desc, items}
  // 空白 items: [[符號, 名稱, 說明]]
  // ============================================================
  window.BLANK = {
    blank: {
      label: "空白符號",
      desc: "各種打不出來的空白，點一下複製。IG 名稱留白、暱稱拉開間距都用得上。",
      items: [
        [" ", "一般空格", "標準半形空格（英文）"],
        ["\u00A0", "不換行空格 NBSP", "文字不會在此斷行（U+00A0）"],
        ["\u2000", "四分之一全形", "En 半寬度空白（U+2000）"],
        ["\u2002", "半形空白", "En 空格（U+2002）"],
        ["\u2003", "全形空白", "Em 空格，約等於一個中文字（U+2003）"],
        ["\u2004", "三分之一", "Three-Per-Em（U+2004）"],
        ["\u2005", "四分之一", "Four-Per-Em（U+2005）"],
        ["\u2007", "數字空白", "與數字同寬（U+2007）"],
        ["\u2009", "細空白", "Thin Space（U+2009）"],
        ["\u200A", "極細空白", "Hair Space（U+200A）"],
        ["\u200B", "零寬度空格", "不可見，用於讓文字不黏在一起（U+200B）"],
        ["\u3000", "全形空白", "與中文字同寬，IG 名稱留白常用（U+3000）"],
        ["\u2800", "點字空白", "寬空白，遊戲暱稱常用（U+2800）"],
        ["\u3164", "韓文填充字", "韓文填充字元，暱稱留白常用（U+3164）"],
        ["\uFEFF", "零寬度不換行", "BOM 字元，不可見（U+FEFF）"],
      ],
    },
    divider: {
      label: "分隔線",
      desc: "線條、分隔與裝飾，直接複製。",
      items: [
        "────────────", "━━━━━━━━━━", "‾‾‾‾‾‾‾‾", "‗‗‗‗‗‗‗‗",
        "┄┄┄┄┄┄┄┄", "┈┈┈┈┈┈┈┈", "············", "─────── ๑ ───────",
        "─═══─═══─═══─", "═─────═", "━━◆━━━━◆━━", "┈┈┈ ─── ┈┈┈",
        "─── ✦ ───", "•─────•─────•", "➤────────", "———————",
        "🕊 ──── 🕊", "❀ ──── ❀", "⍟ ──── ⍟", "─── ◉ ───",
        "────────❍────────", "───────✿───────", "────── ཻ ──────",
      ],
    },
    fancy: {
      label: "花式裝飾",
      desc: "點綴、花邊、雪花與裝飾符號。",
      items: [
        "✿", "❀", "❁", "✾", "✽", "✼", "❉", "❈", "❊", "❋", "❃", "✻", "❦", "❧",
        "❄", "❅", "❆", "☃", "⛄", "☾", "☽", "♕", "♔", "♚", "♛", "♞", "♟", "⚜",
        "☯", "☮", "✝", "✚", "☸", "☪", "✡", "☨", "☩", "✠", "⚘", "☘", "❣", "✳",
      ],
    },
  };
})();
