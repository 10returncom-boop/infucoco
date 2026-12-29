/* ============================================================
 * Video game digital industry business logic ecological chain - eight levels of classification × two levels of subcategories
 * Structure: L1 (8 major categories) → L2 (subcategories) → L3 (sub-subcategories)
 * Expansion method: Add objects directly to the children array of the corresponding node
 * ============================================================ */

const ECO_TAXONOMY = [
  {
    id: "content",
    name: "Content Production Chain",
    en: "Content Production",
    icon: "🎨",
    color: "#22d3ee",
    desc: "Complete production process from IP concept to playable finished product",
    children: [
      {
        id: "dev-studio",
        name: "Game Development",
        en: "Game Development",
        children: [
          { id: "studio-aaa", name: "3A Studio" },
          { id: "studio-indie", name: "Independent Team／AA" },
          { id: "studio-outsource", name: "outsourcing production" },
          { id: "engine-tool", name: "Engine and middleware" },
          { id: "ai-dev", name: "AI-assisted development" }
        ]
      },
      {
        id: "ip-assets",
        name: "IP and Materials",
        en: "IP & Assets",
        children: [
          { id: "ip-original", name: "Original IP" },
          { id: "ip-license", name: "Authorized adaptation" },
          { id: "ip-crossmedia", name: "crossmedia IP" },
          { id: "art-asset", name: "Art Material Library" },
          { id: "audio-asset", name: "Sound effects soundtrack" }
        ]
      },
      {
        id: "design-process",
        name: "Design Process",
        en: "Design Process",
        children: [
          { id: "game-design", name: "Game Planning／GDD" },
          { id: "level-design", name: "level design" },
          { id: "system-design", name: "System/Numerical Design" },
          { id: "ux-design", name: "UX／Interface Design" },
          { id: "playtest", name: "Playtest iteration" }
        ]
      }
    ]
  },
  {
    id: "publishing",
    name: "Issuance Operation Chain",
    en: "Publishing & LiveOps",
    icon: "📢",
    color: "#22c55e",
    desc: "The process of delivering the game to players and continuing to operate it",
    children: [
      {
        id: "pub-model",
        name: "Release Mode",
        en: "Publishing Models",
        children: [
          { id: "pub-self", name: "self-operated and spontaneous" },
          { id: "pub-third", name: "Third-party distribution" },
          { id: "pub-agent", name: "Agent distribution (region)" },
          { id: "pub-co", name: "Co-distribution" },
          { id: "pub-white", name: "White label/OEM" }
        ]
      },
      {
        id: "liveops",
        name: "Operation and Maintenance",
        en: "Live Operations",
        children: [
          { id: "event-planning", name: "version/event planning" },
          { id: "community-mgmt", name: "Community Management" },
          { id: "customer-service", name: "Customer Service System" },
          { id: "data-ops", name: "Data monitoring and optimization" },
          { id: "bugfix", name: "Debug and Update" }
        ]
      },
      {
        id: "localization",
        name: "localization",
        en: "Localization",
        children: [
          { id: "lang-translate", name: "lang-translate" },
          { id: "cultural-adapt", name: "cultural adaptation" },
          { id: "voiceover", name: "voiceover" },
          { id: "reg-adapt", name: "Localization of regulations" },
          { id: "market-adapt", name: "Localization of marketing materials" }
        ]
      }
    ]
  },
  {
    id: "platform",
    name: "Platform access chain",
    en: "Platform & Distribution",
    icon: "💿",
    color: "#facc15",
    desc: "Carriers and channels for game sales, downloads and access",
    children: [
      {
        id: "digital-store",
        name: "Digital Store",
        en: "Digital Storefronts",
        children: [
          { id: "store-pc", name: "PC（Steam／Epic）" },
          { id: "store-mobile", name: "Mobile (App Store/Google Play)" },
          { id: "store-console", name: "Console (PS/Xbox/Switch)" },
          { id: "store-pc-launcher", name: "Third-party launcher" },
          { id: "store-web", name: "Browser/Web Game" }
        ]
      },
      {
        id: "cloud-stream",
        name: "Cloud Streaming",
        en: "Cloud Gaming",
        children: [
          { id: "cloud-xbox", name: "Xbox Cloud" },
          { id: "cloud-geforce", name: "GeForce Now" },
          { id: "cloud-ps", name: "PS Plus Premium" },
          { id: "cloud-stadia-like", name: "Other streaming services" },
          { id: "cloud-tech", name: "Streaming technology provider" }
        ]
      },
      {
        id: "retail-physical",
        name: "Entity Path",
        en: "Physical Retail",
        children: [
          { id: "retail-chain", name: "chain store" },
          { id: "retail-ecom", name: "e-commerce platform" },
          { id: "retail-used", name: "second-hand market" },
          { id: "retail-collector", name: "Limited Edition/Collector’s Edition" },
          { id: "retail-import", name: "Parallel import/parallel import" }
        ]
      }
    ]
  },
  {
    id: "infrastructure",
    name: "Hardware Infrastructure Chain",
    en: "Hardware & Infrastructure",
    icon: "🔧",
    color: "#f97316",
    desc: "Technical infrastructure supporting game development and operation",
    children: [
      {
        id: "hardware-device",
        name: "Game Hardware",
        en: "Gaming Hardware",
        children: [
          { id: "hw-console", name: "home host" },
          { id: "hw-pc", name: "E-Sports PC/Components" },
          { id: "hw-handheld", name: "handheld/mobile game device" },
          { id: "hw-accessory", name: "Peripheral accessories (rocker/headphones)" },
          { id: "hw-arcade", name: "Machine/Business Hardware" }
        ]
      },
      {
        id: "server-cloud",
        name: "Servers and Cloud",
        en: "Server & Cloud",
        children: [
          { id: "game-server", name: "Game-dedicated server" },
          { id: "cdn", name: "CDN／Bandwidth" },
          { id: "database", name: "Database and backend" },
          { id: "cloud-gpu", name: "GPU computing (AI training/translation)" },
          { id: "monitoring", name: "Monitoring and debugging tool" }
        ]
      },
      {
        id: "payment-infra",
        name: "Payment and Cash Flow",
        en: "Payment Infrastructure",
        children: [
          { id: "payment-gateway", name: "Jinliu Gateway" },
          { id: "payment-pointcard", name: "point card/prepaid card" },
          { id: "payment-wallet", name: "electronic wallet" },
          { id: "payment-crypto", name: "cryptocurrency blockchain" },
          { id: "payment-refund", name: "Refund/Dispute Handling" }
        ]
      }
    ]
  },
  {
    id: "monetization",
    name: "Business Realization Chain",
    en: "Monetization",
    icon: "💰",
    color: "#ef4444",
    desc: "Various business model combinations to generate revenue from players",
    children: [
      {
        id: "business-model",
        name: "Paid model",
        en: "Business Models",
        children: [
          { id: "model-buyout", name: "buyout system" },
          { id: "model-f2p", name: "Free play + tuition fee" },
          { id: "model-subscription", name: "Subscription (Game Pass)" },
          { id: "model-ad", name: "Advertising Monetization" },
          { id: "model-bundle", name: "combination package/binding" }
        ]
      },
      {
        id: "in-game-economy",
        name: "In-game economy",
        en: "In-Game Economy",
        children: [
          { id: "econ-skin", name: "Void Treasure/Styling Appearance" },
          { id: "econ-battlepass", name: "battle pass" },
          { id: "econ-gacha", name: "Gacha/Gacha" },
          { id: "econ-trade", name: "Inter-player trading market" },
          { id: "econ-cosmetic", name: "Paid DLC/Expansion Pack" }
        ]
      },
      {
        id: "merch-license",
        name: "Peripherals and Authorization",
        en: "Merchandise & Licensing",
        children: [
          { id: "merch-physical", name: "Physical peripherals (dolls/posters)" },
          { id: "merch-collab", name: "Brand co-branded cooperation" },
          { id: "merch-theme", name: "theme park/restaurant" },
          { id: "merch-publishing", name: "Physical publishing (picture album/novel)" },
          { id: "merch-ip-license", name: "IP authorization fee" }
        ]
      }
    ]
  },
  {
    id: "creator",
    name: "Creator Ecological Chain",
    en: "Creator Ecosystem",
    icon: "🎬",
    color: "#a78bfa",
    desc: "Secondary creation and content economy developed around games",
    children: [
      {
        id: "streamer",
        name: "Live broadcast and video",
        en: "Streaming & Video",
        children: [
          { id: "stream-live", name: "Live host (Twitch／YT)" },
          { id: "stream-short", name: "Short video (Douyin/TikTok)" },
          { id: "stream-editor", name: "Edit/essence secondary creation" },
          { id: "stream-vtuber", name: "VTuber／Virtual Anchor" },
          { id: "stream-network", name: "MCN／Broker Network" }
        ]
      },
      {
        id: "ugc-mod",
        name: "UGC and Mods",
        en: "UGC & Modding",
        children: [
          { id: "mod-community", name: "Mod Community (Steam Workshop)" },
          { id: "mod-map-editor", name: "Map/Level Editor" },
          { id: "mod-game-maker", name: "Game creation tool (Roblox/Unity)" },
          { id: "mod-doujin", name: "Fan creation/secondary creation" },
          { id: "mod-tournament", name: "Player-run event" }
        ]
      },
      {
        id: "knowledge",
        name: "Knowledge and Evaluation",
        en: "Knowledge & Review",
        children: [
          { id: "rev-reviewer", name: "Game Review Media" },
          { id: "rev-guide", name: "Guide/Wiki Editor" },
          { id: "rev-analyst", name: "Industry Analyst/Research Report" },
          { id: "rev-academia", name: "Academic Research/Game Studies" },
          { id: "rev-education", name: "Game Teaching/Course" }
        ]
      }
    ]
  },
  {
    id: "regulation",
    name: "Regulatory Compliance Chain",
    en: "Regulation & Compliance",
    icon: "⚖️",
    color: "#64748b",
    desc: "The legal, censorship and moral boundaries faced by the game industry",
    children: [
      {
        id: "rating",
        name: "Grading and Review",
        en: "Rating & Classification",
        children: [
          { id: "rating-tw", name: "Taiwan Rating (Game Rating Method)" },
          { id: "rating-esrb", name: "ESRB (North America)" },
          { id: "rating-peer", name: "PEGI (Europe)" },
          { id: "rating-cn", name: "China version number approval" },
          { id: "rating-cero", name: "CERO (Japan)" }
        ]
      },
      {
        id: "consumer-protect",
        name: "Consumer Protection",
        en: "Consumer Protection",
        children: [
          { id: "protect-minor", name: "Minor protection/anti-addiction" },
          { id: "protect-gacha", name: "Gacha probability disclosure specifications" },
          { id: "protect-refund", name: "Refund dispute handling" },
          { id: "protect-ad", name: "Untrue Advertising Standards" },
          { id: "protect-data", name: "Personal Data Protection (Personal Data Law/GDPR)" }
        ]
      },
      {
        id: "ip-law",
        name: "Intellectual Property and Law",
        en: "IP & Legal",
        children: [
          { id: "law-copyright", name: "Copyright Protection" },
          { id: "law-patent", name: "Game Patent" },
          { id: "law-contract", name: "Developer/Publisher Contract" },
          { id: "law-labor", name: "Labor Law/Overtime Dispute" },
          { id: "law-esports", name: "Esports player contract" }
        ]
      }
    ]
  },
  {
    id: "player",
    name: "Player demand chain",
    en: "Players & Demand",
    icon: "👥",
    color: "#06b6d4",
    desc: "The structure, behavior and feedback mechanism of end consumers",
    children: [
      {
        id: "segment",
        name: "player group",
        en: "Player Segments",
        children: [
          { id: "seg-core", name: "Hardcore" },
          { id: "seg-casual", name: "Casual player (Casual)" },
          { id: "seg-competitive", name: "competitive player" },
          { id: "seg-social", name: "social player" },
          { id: "seg-elderly", name: "elderly/emerging ethnic groups" }
        ]
      },
      {
        id: "community",
        name: "Community and Engagement",
        en: "Community & Engagement",
        children: [
          { id: "comm-official", name: "Official Community (Discord／FB)" },
          { id: "comm-forum", name: "Discussion Area/Forum (PTT/Reddit)" },
          { id: "comm-event", name: "Physical meet-and-greet/fan event" },
          { id: "comm-beta", name: "Closed beta/player test recruitment" },
          { id: "comm-feedback", name: "Feedback Mechanism" }
        ]
      },
      {
        id: "data-feedback",
        name: "Data and Feedback",
        en: "Data & Feedback Loop",
        children: [
          { id: "data-playtime", name: "Playtime and retention" },
          { id: "data-spend", name: "paid conversion rate" },
          { id: "data-sentiment", name: "Emotional Analysis/Voice Volume Monitoring" },
          { id: "data-ux", name: "UX usability testing" },
          { id: "data-retention", name: "Analysis of causes of churn" }
        ]
      }
    ]
  }
];

/* Expansion example: If you want to add the 9th category, push directly at the end of the array:
 * ECO_TAXONOMY.push({ id:"", name:"", en:"", icon:"", color:"", desc:"", children:[...] });
 */
