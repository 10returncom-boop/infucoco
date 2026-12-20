# -*- coding: utf-8 -*-
import io, os, re
ROOT = r'D:\_____325WWW______21站\infucoco.com'
D = {
 'star-blanket.html': '「星星毯」：午後草地上的一朵雲，形狀像一尾會飛的鯨魚。四分鐘短篇，寫給那些只想躺著、什麼都不做的下午。',
 'puppy-cuddle.html': '「小狗依偎」：加班回家，門一開就有一團溫度和一條亂轉的尾巴。四分鐘故事，關於被接住其實不必說話。',
 'hide-and-seek.html': '「躲好了沒」：捉迷藏最好玩的部分，不是躲得很好，是確定有人會來找你。四分鐘短篇，寫給每一段被找到的關係。',
 'welcome-home.html': '「回家的第一句話」：順著月光走回家，對著空屋子說一聲「我回來了」。四分鐘短篇，寫給每一個很晚才到家的人。',
 'fable-star-seed.html': '寓言〈種下星星的種子〉：星星埋進土裡，等三個月都不發芽，你還會每天澆水嗎？五分鐘，關於等待與看不見的日子也算數。',
 'fable-fireworks.html': '寓言〈替別人的煙火鼓掌〉：台上得獎的是好朋友，你在台下拍手，其實也在替自己點燈。五分鐘，關於祝福與心裡那一點刺。',
 'fable-cosmic-cafe.html': '寓言〈星塵咖啡館〉：只在深夜營業的小店，只賣一種咖啡，喝完會想起自己最累的那一天。五分鐘，關於允許自己休息。',
 'fable-bridge-stars.html': '寓言〈銀河吊橋〉：河兩岸互不來往的村子，一個男孩每天搬一根木頭。五分鐘，關於連結，與願意先走一步的人。',
 'fable-library-stars.html': '寓言〈星星圖書館〉：被讀過的書會發光，讀得越用力亮得越久。五分鐘，關於好奇、閱讀，與替未來的人留一盞燈。',
 'fable-rain-umbrella.html': '寓言〈雨天的傘〉：放學下起大雨，不熟的同學把傘移過來一半。五分鐘，關於那種「看見你在等雨停」的陪伴。',
 'play.html': 'infucoco 療癒小遊戲入口：翻牌、找不同、記憶配對與心靈測驗，全部五分鐘內結束、免註冊、沒有廣告，點開就能讓腦袋換一種轉速。',
 'sitemap.html': 'infucoco 全站地圖：故事、金句、療癒測驗、遊戲、數位商品與 5,320 條 AI 指令庫的完整入口，14 個連結一次看完。',
}
for fn, desc in D.items():
    p = os.path.join(ROOT, fn)
    s = io.open(p, encoding='utf-8').read()
    s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1)+desc+m.group(2), s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*(")', lambda m: m.group(1)+desc+m.group(2), s, count=1)
    s = re.sub(r'(<meta name="twitter:description" content=")[^"]*(")', lambda m: m.group(1)+desc+m.group(2), s, count=1)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print('%-26s desc %d 字' % (fn, len(desc)))
