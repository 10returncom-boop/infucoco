# -*- coding: utf-8 -*-
"""為 12 個空白頁補上正文（故事頁 10 ＋ 遊戲入口 1 ＋ 網站地圖 1），並補 Article JSON-LD"""
import io, os, re, json

ROOT = r'D:\_____325WWW______21站\infucoco.com'

# ---------------- 內容 ----------------
# 每則：檔名、標籤、主標、副標(dek)、主視覺、段落、金句、延伸閱讀[(文字, 檔名)]
STAR = {
 'star-blanket.html': dict(
   tag='午後・雲上', kicker='STORY 01', minutes='4 分鐘',
   title='星星毯',
   dek='那天的雲很低，低到只要把手舉高，就能摸到一點涼涼的白。',
   img='assets/webp/infucoco_rooftop_city_cloud_moon.webp',
   alt='女孩躺在草地上，指著天上飛過的白鯨',
   body=[
     '午後的草地把太陽晒得鬆鬆的，踩下去有一點軟，像剛鋪好的床。女孩把書包放下，整個人往後一躺，天空就把她收進去了。',
     '雲一片一片經過，她伸出手指，替每一朵雲取名字。最胖的那一朵叫「慢」，因為它走得最慢；最薄的那一片叫「借過」，因為它總是很快地從別人前面滑過去。',
     '後來有一朵雲停了下來，形狀像一條很大的魚。牠的肚子裡有窗、有燈、有小小的樓梯，還有人在裡面走來走去。女孩笑了，她想，原來雲也會住人。',
     '「你在看什麼？」旁邊的阿嬤問。她說：「看一尾會飛的鯨魚。」阿嬤抬頭看了很久，什麼也沒看到，卻還是點點頭：「那一定很漂亮。」',
     '女孩把外套攤開蓋在腿上，當成一條毯子。她想，如果有一天真的累了，就要爬上那條雲做的毯子，睡一覺，醒來再決定要往哪裡去。',
     '天開始變成橘色的時候，她拍拍褲子站起來。回頭再看一眼，那尾鯨魚已經游到很遠的地方，只剩一點點白。她知道，明天下午四點，天空還會再開一次門。'
   ],
   quote='有些下午不需要做什麼，只要躺著，天空就會自己送來一尾鯨魚。',
   next=[('小狗依偎','puppy-cuddle.html'), ('躲好了沒','hide-and-seek.html'), ('回家的第一句話','welcome-home.html')]),

 'puppy-cuddle.html': dict(
   tag='夜窗', kicker='STORY 02', minutes='4 分鐘',
   title='小狗依偎',
   dek='把今天，靠在牠身上。牠不會問你怎麼了，只會把體溫借給你。',
   img='assets/media/infucoco_window_dog_cuddle_moon.webp',
   alt='夜窗前女孩抱著小狗，窗外一輪明月',
   body=[
     '那天回家的路特別長。女孩把外套抱在懷裡，走到巷口的時候，發現家裡的燈已經亮了，窗台上有一個小小的影子在等。',
     '門一開，小狗就衝過來，尾巴像一支壞掉的時鐘，轉得亂七八糟。她蹲下來，把臉埋進牠的背，什麼話也沒有說。',
     '牠沒有問「怎麼了」，也沒有說「別難過」。牠只是把整個身體靠過來，把體溫分一半給她，像一條會呼吸的毯子。',
     '窗外的月亮很圓，亮到可以看見灰塵在光裡慢慢飄。女孩忽然覺得，今天那些壓在胸口的事，好像被誰悄悄搬走了一點點。',
     '「你今天有想我嗎？」她小聲問。小狗抬起頭，用鼻子碰了碰她的下巴，然後把頭靠回她的膝蓋。答案很明顯，牠連回答都懶得用叫的。',
     '睡前她把棉被拉到下巴，聽見客廳傳來爪子走動的聲音，一下、一下，很規律。她想，明天還是會很難，但至少，家裡有一個人（雖然是狗）在等她回來。'
   ],
   quote='被接住不一定要有人說很多話，有時候只是有人願意把身體靠過來。',
   next=[('星星毯','star-blanket.html'), ('回家的第一句話','welcome-home.html'), ('躲好了沒','hide-and-seek.html')]),

 'hide-and-seek.html': dict(
   tag='捉迷藏', kicker='STORY 03', minutes='4 分鐘',
   title='躲好了沒',
   dek='找到的，都是想被找到的。',
   img='assets/webp/infucoco_park_bench_mailbox_toy.webp',
   alt='扮裝的女孩在門口舉起雙手',
   body=[
     '「躲好了沒？」她摀著眼睛數到二十，聲音從指縫裡漏出來，自己都覺得不夠認真。',
     '其實她知道弟弟躲在哪裡，衣櫃的門沒有關好，露出一截藍色的袖子。她還是繞了一圈，先去廚房看看，再去陽台假裝找一找，最後才走到衣櫃前面。',
     '「找到了！」門一開，弟弟笑得像剛拆完禮物。他被找到的時候，比躲起來的時候還開心。',
     '後來換她躲。她鑽進窗簾後面，故意留了一隻腳在外面。數數的聲音停了，腳步聲走近，又走遠，她的心跳得很快，卻一直沒有被找到。',
     '等到她忍不住掀開窗簾，才發現弟弟坐在客廳地板上，正在組他的積木。「你怎麼不找我？」她問。弟弟頭也沒抬：「我知道你在那裡啊。」',
     '她愣了一下，忽然懂了：有些人不來找你，不是找不到，是知道你一直在。'
   ],
   quote='捉迷藏最好玩的部分，不是躲得很好，是確定有人會來找你。',
   next=[('小狗依偎','puppy-cuddle.html'), ('星星毯','star-blanket.html'), ('回家的第一句話','welcome-home.html')]),

 'welcome-home.html': dict(
   tag='月牙', kicker='STORY 04', minutes='4 分鐘',
   title='回家的第一句話',
   dek='順著月光，就找得到回家的路。',
   img='assets/media/infucoco_entrance_squat_pet_mat.webp',
   alt='女孩與貓坐在月牙上，飄過夜晚村莊',
   body=[
     '加班到很晚的那一天，她在公車上睡著了。醒來的時候，窗外是一片沒有路燈的田，月亮低低地掛著，像有人把一盞燈放在田埂上等她。',
     '她提早一站下車，沿著月光走。路邊的貓跟著她走了一小段，走到巷口就停下來，坐著看她，好像在說：到這裡就可以了。',
     '家門口的那塊踏墊還是歪的，跟早上出門前一模一樣。她忽然覺得很安心——原來世界在她不在的這十幾個小時裡，沒有偷偷改變什麼。',
     '門一開，屋裡的燈是暖的，電鍋還保溫著。她脫下鞋子，站在玄關多待了三秒，然後對著空蕩蕩的屋子說：「我回來了。」',
     '沒有人回應，但她自己聽見了。那句話像是說給今天的自己聽的：你走了那麼遠，還是走回來了。',
     '那天晚上她睡得很好。她想，回家不一定要有人開門，有時候只需要一句自己說給自己聽的話。'
   ],
   quote='回家的第一句話，不一定要有人聽見，你自己聽見就夠了。',
   next=[('小狗依偎','puppy-cuddle.html'), ('星塵咖啡館','fable-cosmic-cafe.html'), ('星星毯','star-blanket.html')]),

 'fable-star-seed.html': dict(
   tag='關於等待', kicker='FABLE 01', minutes='5 分鐘',
   title='種下星星的種子',
   dek='最珍貴的成長，都發生在耐心的等待裡。',
   img='assets/webp/infucoco_hourglass_sprout_crowd_sit.webp',
   alt='沙漏裡長出幼苗，人們坐著等待',
   body=[
     '村裡有一個傳說：把掉下來的星星埋進土裡，只要等得夠久，就會長出一棵會發光的樹。',
     '小女孩在秋天撿到一顆，只有拇指那麼大，握在手裡還有一點溫。她把它埋進院子最亮的那塊土裡，每天早上出門前都去看一眼。',
     '第一週，什麼都沒有。第三週，長出一根細細的綠。第七週，葉子被風吹歪了，她用竹筷子替它綁好。第十二週，鄰居說：「那個土裡根本沒有東西吧。」',
     '她也曾經懷疑。但每天傍晚，她還是蹲在那裡，把水慢慢地倒下去，看水在土上散開，像一件很小很小的事正在被完成。',
     '隔年春天，樹長到她的肩膀高。第一個晚上發光的時候，整條巷子的人都出來了，鄰居站在最前面，看了很久，說：「原來真的有。」',
     '她沒有說什麼。她只是想起那些沒有人看見的傍晚——原來看不見的日子，也算數。'
   ],
   quote='看不見的日子也算數，它們正在土裡替你準備一件會發光的事。',
   next=[('替別人的煙火鼓掌','fable-fireworks.html'), ('星塵咖啡館','fable-cosmic-cafe.html'), ('星星圖書館','fable-library-stars.html')]),

 'fable-fireworks.html': dict(
   tag='關於祝福', kicker='FABLE 02', minutes='5 分鐘',
   title='替別人的煙火鼓掌',
   dek='真心為別人喝采，就是為自己點燈。',
   img='assets/webp/infucoco_stage_spotlight_crowd_dusk.webp',
   alt='黃昏舞台上，聚光燈下的人群',
   body=[
     '鎮上每年放一次煙火。那年，站在台上接受表揚的，是她最好的朋友。',
     '她坐在台下第三排，手掌一開始拍得很慢。她想起自己練了整個夏天的東西，最後名字沒有被唸到。煙火第一發炸開的時候，她的眼睛有一點刺。',
     '散場後，朋友跑過來抱住她，說：「如果沒有你陪我練，我根本撐不到今天。」她愣了一下，才想起那些一起留下來的晚上，燈都是她開的。',
     '回家的路上，她抬頭看最後幾顆煙火。她忽然發現，替別人鼓掌的時候，手掌是熱的；那種熱，跟被鼓掌的時候很像。',
     '第二年，換她站上台。她在台上第一個想找的，是台下那雙正在用力拍的手。',
     '她後來常說：世界上的光不夠分的時候，先幫別人把燈點起來，自己的那一盞，會跟著亮。'
   ],
   quote='替別人鼓掌的時候，手掌是熱的；那種熱，跟被鼓掌的時候很像。',
   next=[('種下星星的種子','fable-star-seed.html'), ('星塵咖啡館','fable-cosmic-cafe.html'), ('銀河吊橋','fable-bridge-stars.html')]),

 'fable-cosmic-cafe.html': dict(
   tag='關於休息', kicker='FABLE 03', minutes='5 分鐘',
   title='星塵咖啡館',
   dek='允許自己休息，是給未來充電。',
   img='assets/webp/infucoco_afterwork_coffee_sidewalk.webp',
   alt='下班後人行道上一杯咖啡',
   body=[
     '城裡有一間只在深夜開的咖啡館，招牌很小，寫著「星塵」。據說老闆只賣一種咖啡，喝完會想起自己最累的那一天。',
     '女孩是加班後走進去的。店裡只有四個位子，三個坐著跟她一樣剛剛下班的人，桌上都放著一杯還在冒煙的咖啡。',
     '老闆把杯子推過來，說：「今天不用講話，喝完再走。」她低頭喝了一口，很苦，但吞下去之後，身體慢慢鬆了。',
     '她想起很多事：沒回完的訊息、做不完的報告、跟家人說「我很好」的那通電話。她也想起自己其實已經連續三個月沒有好好睡一覺。',
     '「休息不是偷懶。」老闆擦著杯子說，「你看星星，它們也不是一直亮著，只是我們剛好都在它們亮的時候抬頭。」',
     '她走出店門的時候，天快亮了。那杯咖啡沒有讓她更有力氣，卻讓她願意承認：累了，就該停一下。'
   ],
   quote='星星也不是一直亮著，只是我們剛好都在它們亮的時候抬頭。',
   next=[('種下星星的種子','fable-star-seed.html'), ('回家的第一句話','welcome-home.html'), ('雨天的傘','fable-rain-umbrella.html')]),

 'fable-bridge-stars.html': dict(
   tag='關於連結', kicker='FABLE 04', minutes='5 分鐘',
   title='銀河吊橋',
   dek='有些路不是為了到達，是為了讓兩邊的人看見彼此。',
   img='assets/webp/infucoco_bridge_night_city.webp',
   alt='夜晚城市上方的橋，燈光連成一條線',
   body=[
     '河的兩岸各有一個村子，中間沒有橋。東村的人說西村的燈太亮，西村的人說東村太安靜，就這樣互不相往來好多年。',
     '有一個男孩受不了了。他每天放學後搬一根木頭到河邊，大人笑他：「你要蓋到民國幾年？」他說：「反正我每天都會來。」',
     '第一年，他只蓋好一個橋墩。第二年，西村有個女孩也來幫忙，兩個人一句話都沒多說，只是輪流把木頭搬過去。',
     '第三年秋天，橋終於接上了。第一天走過去的，是兩邊的媽媽，她們在橋中央停下來，發現對方手裡提的，是同一家的菜。',
     '後來東村和西村並沒有變成同一個村，但每年中秋，大家會一起在橋上吃飯。橋不夠寬，坐得擠，笑聲卻很吵。',
     '男孩長大後說：他蓋的不是橋，是讓兩邊的人有機會走到對方面前，好好看一眼。'
   ],
   quote='有些路不是為了到達，是為了讓兩邊的人，終於看見彼此。',
   next=[('替別人的煙火鼓掌','fable-fireworks.html'), ('星星圖書館','fable-library-stars.html'), ('星星毯','star-blanket.html')]),

 'fable-library-stars.html': dict(
   tag='關於好奇', kicker='FABLE 05', minutes='5 分鐘',
   title='星星圖書館',
   dek='每一本被你翻開的書，都替你留了一盞燈。',
   img='assets/webp/infucoco_book_maze_road_people.webp',
   alt='書牆夾出一條發光的小路，女孩提著燈站在中間',
   body=[
     '山上有一間圖書館，沒有管理員，也沒有借書證。唯一的規矩是：離開前，要把書放回原來的位置。',
     '女孩第一次去的時候，走錯了三次路。書架高得像牆，走道窄得只能側身，她在裡面繞了很久，最後隨便抽了一本，坐在角落讀。',
     '那本書寫的是別人的一生，很普通的、沒有什麼大事的一生。她讀到一半就哭了，因為裡面有一句話，跟她昨天想的一模一樣。',
     '她把書放回去，發現書背亮了一點。原來這裡的書，被人讀過之後就會發光；讀得越用力，亮得越久。',
     '後來她每次來，都會先繞一圈，看哪一本書最暗。她說：「最暗的那本，一定是還沒有人讀懂它。」',
     '很多年後，她在自己的書架上，留下了一本發光的書。她想，總有一天，會有人走進來，剛好需要那一頁。'
   ],
   quote='每一本被你翻開的書，都替你留了一盞燈，等你在某個夜裡回來。',
   next=[('銀河吊橋','fable-bridge-stars.html'), ('種下星星的種子','fable-star-seed.html'), ('雨天的傘','fable-rain-umbrella.html')]),

 'fable-rain-umbrella.html': dict(
   tag='關於陪伴', kicker='FABLE 06', minutes='5 分鐘',
   title='雨天的傘',
   dek='我沒有傘，但我可以陪你一起淋。',
   img='assets/webp/infucoco_daisy_spring_walk.webp',
   alt='撐著傘的女孩走在春天的草原上，遠方有彩虹',
   body=[
     '放學的時候下起大雨。女孩站在校門口的屋簷下，看著別人的傘一把一把被撐開，像一朵一朵突然長出來的花。',
     '她今天忘記帶傘。她算了一下，跑到公車站大概要三分鐘，跑完頭髮會濕，書包也會濕。她決定等雨小一點。',
     '「一起走啊。」旁邊的同學把傘往她這邊移了一點。她們其實不熟，整個學期只講過兩次話。',
     '那把傘很小，兩個人的肩膀都濕了一半。同學一邊走一邊說：「我這把傘本來就歪，撐了也一樣濕。」女孩笑了，她知道那是騙人的。',
     '到了公車站，同學把傘收起來甩了甩，說：「明天見。」然後走進雨裡，往反方向去。',
     '女孩站在屋簷下看著那把小小的傘消失在轉角。她忽然明白，有些人幫你，不是因為順路，是因為看見你在等雨停。'
   ],
   quote='有些人幫你，不是因為順路，是因為看見你在等雨停。',
   next=[('星塵咖啡館','fable-cosmic-cafe.html'), ('銀河吊橋','fable-bridge-stars.html'), ('躲好了沒','hide-and-seek.html')]),

 'play.html': dict(
   tag='療癒小遊戲', kicker='PLAY', minutes='3 分鐘',
   title='先玩這幾款',
   dek='手指動一動，腦袋就可以休息一下。免安裝，點開就能玩。',
   img='assets/webp/infucoco_quiz_start_healing.webp',
   alt='infucoco 療癒小遊戲入口視覺',
   body=[
     '這裡是 infucoco 的遊戲館入口。我們把「休息」做成一種可以點擊的東西：翻牌、找不同、猜心測驗、記憶配對，還有幾款只需要呼吸的小遊戲。',
     '每一款都控制在五分鐘內結束。不是因為我們做不出更長的，而是因為你需要的不是消磨時間，是讓腦袋換一種轉速。',
     '如果你今天很累，建議從「心靈療癒測驗」開始，先看看自己現在是什麼狀態；如果只是想放空，直接開「翻牌」或「找不同」，手指動一動就好。',
     '所有遊戲都不需要註冊、不會跳出廣告、不會要你分享給三個朋友。玩完就關掉，回去過你的日子。'
   ],
   quote='休息不是把時間填滿，是把時間還給自己。',
   games=[('心靈療癒測驗','quiz.html','七款測驗，五分鐘認識今天的自己'),
          ('遊戲追追追','game-hub/index.html','20 款經典小遊戲 ＋ 325 遊樂場'),
          ('金句庫','quotes.html','每天一句剛剛好的話'),
          ('故事館','stories.html','睡前十分鐘，讀一篇剛剛好')],
   next=[('遊戲追追追','game-hub/index.html'), ('心靈療癒測驗','quiz.html'), ('療癒故事','stories.html')]),

 'sitemap.html': dict(
   tag='網站地圖', kicker='SITEMAP', minutes='2 分鐘',
   title='infucoco 全站地圖',
   dek='14 個入口，一次看完全部內容。找不到的東西，通常都在這裡。',
   img=None,
   body=[
     'infucoco 的內容分成五塊：故事、金句、測驗遊戲、數位商品，加上一座 5,320 條的 AI 指令庫。下面是全部入口，點一下就到。',
   ],
   sections=[('故事與寓言', [('療癒故事館','stories.html'), ('星星毯','star-blanket.html'), ('小狗依偎','puppy-cuddle.html'), ('躲好了沒','hide-and-seek.html'), ('回家的第一句話','welcome-home.html'), ('種下星星的種子','fable-star-seed.html'), ('替別人的煙火鼓掌','fable-fireworks.html'), ('星塵咖啡館','fable-cosmic-cafe.html'), ('銀河吊橋','fable-bridge-stars.html'), ('星星圖書館','fable-library-stars.html'), ('雨天的傘','fable-rain-umbrella.html')]),
             ('金句與療癒', [('每日金句','quotes.html'), ('心靈療癒測驗','quiz.html'), ('會員專區','member.html')]),
             ('遊戲', [('遊戲館入口','play.html'), ('遊戲追追追','game-hub/index.html')]),
             ('數位商品與圖庫', [('數位商品','stickers.html'), ('infu 百寶箱圖庫','gallery.html')]),
             ('AI 指令庫', [('指令庫首頁','ai-prompt-atlas/index.html'), ('主題指令庫 3,000','ai-prompt-atlas/ai-prompts.html'), ('指令大全 1,300','ai-prompt-atlas/ai-prompt-atlas.html'), ('創作指令包 100','ai-prompt-atlas/story-atlas.html'), ('商機商品包 110','ai-prompt-atlas/product-atlas.html'), ('管理五管包 250','ai-prompt-atlas/mgmt-atlas.html'), ('產業專業包 240','ai-prompt-atlas/ind-atlas.html'), ('全部指令總清單 5,320','ai-prompt-atlas/all-atlas.html'), ('AI 資源庫 320','ai-prompt-atlas/ai-resources.html')]),
             ('工具與關於', [('符號與文字工具','infucoco-iconlib/index.html'), ('關於 infucoco','about.html'), ('本站地圖','sitemap.html')])],
   next=[('回首頁','index.html'), ('療癒故事館','stories.html'), ('AI 指令庫','ai-prompt-atlas/index.html')]),
}

# ---------------- 產生 ----------------
CSS_ANCHOR = '</head>'

def build_html(fn, d):
    parts = ['<main class="story-page">']
    if d['kicker'].startswith(('STORY', 'FABLE')):
        parent = ('stories.html', '故事館')
    elif fn == 'play.html':
        parent = ('game-hub/index.html', '遊戲館')
    else:
        parent = None
    crumb = '<nav class="story-crumb" aria-label="麵包屑"><a href="./index.html">首頁</a>'
    if parent:
        crumb += '<span>›</span><a href="%s">%s</a>' % parent
    crumb += '<span>›</span><span class="cur">%s</span></nav>' % d['title']
    parts.append(crumb)
    parts.append('<header class="story-head">')
    parts.append('<p class="story-kicker">%s ・ %s ・ 約 %s</p>' % (d['kicker'], d['tag'], d['minutes']))
    parts.append('<h1 class="story-title">%s</h1>' % d['title'])
    parts.append('<p class="story-dek">%s</p>' % d['dek'])
    parts.append('</header>')
    if d.get('img'):
        parts.append('<figure class="story-hero"><img src="%s" alt="%s" width="1600" height="900" loading="eager" decoding="async"></figure>'
                     % (d['img'], d['alt']))
    parts.append('<article class="story-body">')
    for p in d['body']:
        parts.append('<p>%s</p>' % p)
    parts.append('</article>')
    if d.get('quote'):
        parts.append('<blockquote class="story-pull">%s</blockquote>' % d['quote'])
    if d.get('sections'):
        for ti, items in d['sections']:
            parts.append('<section class="story-sec"><h2>%s</h2><ul class="story-links">' % ti)
            for label, href in items:
                parts.append('<li><a href="%s">%s</a></li>' % (href, label))
            parts.append('</ul></section>')
    if d.get('games'):
        parts.append('<section class="story-sec"><h2>從這裡開始</h2><ul class="story-links">')
        for label, href, desc in d['games']:
            parts.append('<li><a href="%s"><b>%s</b><span>%s</span></a></li>' % (href, label, desc))
        parts.append('</ul></section>')
    parts.append('<section class="story-next"><h2>接著讀</h2><ul>')
    for label, href in d['next']:
        parts.append('<li><a href="%s">%s <span>→</span></a></li>' % (href, label))
    parts.append('</ul><p class="story-back"><a href="./stories.html">← 回到故事館</a></p></section>')
    parts.append('</main>')
    return '\n'.join(parts)

def jsonld(d, fn):
    url = 'https://infucoco.com/' + fn.replace('.html', '')
    art = {"@context": "https://schema.org", "@type": "Article",
           "headline": d['title'], "description": d['dek'], "inLanguage": "zh-Hant",
           "mainEntityOfPage": {"@type": "WebPage", "@id": url},
           "author": {"@type": "Organization", "name": "infucoco", "url": "https://infucoco.com/"},
           "publisher": {"@type": "Organization", "name": "infucoco", "url": "https://infucoco.com/"},
           "image": "https://infucoco.com/" + (d['img'] if d.get('img') else 'assets/og/bronze-stories.jpg'),
           "articleSection": d['tag'], "url": url}
    crumb = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "首頁", "item": "https://infucoco.com/"},
        {"@type": "ListItem", "position": 2, "name": "故事館", "item": "https://infucoco.com/stories.html"},
        {"@type": "ListItem", "position": 3, "name": d['title'], "item": url}]}
    return ('\n<script type="application/ld+json">' + json.dumps(art, ensure_ascii=False) + '</script>'
            + '\n<script type="application/ld+json">' + json.dumps(crumb, ensure_ascii=False) + '</script>\n')

for fn, d in STAR.items():
    p = os.path.join(ROOT, fn)
    s = io.open(p, encoding='utf-8').read()
    if 'class="story-page"' in s:
        print('%-26s 已有內文，略過' % fn); continue
    block = build_html(fn, d)
    # 插在 </header> 之後（第一個）
    i = s.find('</header>')
    s = s[:i + len('</header>')] + '\n' + block + '\n' + s[i + len('</header>'):]
    if 'story-page' not in s.split('</head>')[0]:
        s = s.replace(CSS_ANCHOR, jsonld(d, fn) + CSS_ANCHOR, 1)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print('%-26s 已補內文（%d 段）' % (fn, len(d['body'])))
