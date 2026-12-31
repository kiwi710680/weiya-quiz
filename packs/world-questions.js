// World Trivia King — 20 destinations × 6 topics. Option order prepared once
// with seed 20261230, using the same permutation for both languages.
window.WORLD_QUESTIONS = [

  // france
  {
    id: "world-france-geo", region: "france", category: "geo", difficulty: "hard", ans: 2,
    zh: {"q":"搭國內線從巴黎飛到法國的留尼旺島，降落前會看到哪片海洋？","opts":["太平洋","大西洋","印度洋","北極海"],"exp":"留尼旺是法國的海外省，位於印度洋，馬達加斯加以東。"},
    en: {"q":"On a domestic flight from Paris to Réunion, which ocean will you see as you land?","opts":["Pacific Ocean","Atlantic Ocean","Indian Ocean","Arctic Ocean"],"exp":"Réunion is a French overseas department in the Indian Ocean, east of Madagascar."}
  },
  {
    id: "world-france-history", region: "france", category: "history", difficulty: "easy", ans: 0,
    zh: {"q":"1789 年 7 月 14 日，巴黎民眾攻下了哪座要塞？","opts":["巴士底獄","羅浮宮","凱旋門","凡爾賽宮"],"exp":"當時的巴士底獄是王室監獄，攻占這座要塞成了法國大革命的象徵。"},
    en: {"q":"Which fortress did Parisians storm on 14 July 1789?","opts":["The Bastille","The Louvre","The Arc de Triomphe","Versailles"],"exp":"The Bastille served as a royal prison. Its fall became a symbol of the French Revolution."}
  },
  {
    id: "world-france-food", region: "france", category: "food", difficulty: "medium", ans: 0,
    zh: {"q":"在法國西南部的麵包店點一個「chocolatine」，通常會拿到什麼？","opts":["巧克力酥皮麵包","巧克力慕斯","熱巧克力","巧克力閃電泡芙"],"exp":"法國西南部常叫它 chocolatine，在許多其他地區則叫 pain au chocolat。你們團隊怎麼叫它？"},
    en: {"q":"Order a chocolatine in a bakery in southwestern France. What will you usually get?","opts":["A chocolate-filled flaky pastry","Chocolate mousse","Hot chocolate","A chocolate éclair"],"exp":"In southwestern France it's often a chocolatine. In much of the country it's a pain au chocolat. What does your team call it?"}
  },
  {
    id: "world-france-culture", region: "france", category: "culture", difficulty: "medium", ans: 3,
    zh: {"q":"在坎城影展拿下最高榮譽，獎座上的金色圖案是什麼？","opts":["葡萄藤","百合花","橄欖枝","棕櫚葉"],"exp":"坎城影展的最高獎項叫做 Palme d’or，中文譯為「金棕櫚獎」。"},
    en: {"q":"What golden motif appears on the top prize at the Cannes Film Festival?","opts":["A grapevine","A lily","An olive branch","A palm frond"],"exp":"The festival's top prize is the Palme d’Or, French for Golden Palm."}
  },
  {
    id: "world-france-landmark", region: "france", category: "landmark", difficulty: "hard", ans: 1,
    zh: {"q":"在諾曼第，哪座修道院坐落在潮汐環繞的岩石小島上？","opts":["塞南克修道院","聖米歇爾山修道院","豐特夫羅修道院","克呂尼修道院"],"exp":"聖米歇爾山的海灣潮差很大，退潮時會露出大片沙灘。"},
    en: {"q":"Which abbey in Normandy crowns a rocky island surrounded by tidal flats?","opts":["Sénanque","Mont-Saint-Michel","Fontevraud","Cluny"],"exp":"At Mont-Saint-Michel, the tide recedes to reveal vast stretches of sand around the island."}
  },
  {
    id: "world-france-misc", region: "france", category: "misc", difficulty: "easy", ans: 1,
    zh: {"q":"環法自行車賽中，個人總成績領先的選手穿什麼顏色的車衣？","opts":["綠色","黃色","白底紅點","白色"],"exp":"黃衫屬於累計時間最短的選手。綠衫看個人積分，紅點衫則看登山積分。"},
    en: {"q":"Which jersey does the overall race leader wear in the Tour de France?","opts":["Green","Yellow","White with red polka dots","White"],"exp":"The yellow jersey goes to the rider with the lowest cumulative time. Green rewards points and polka dots reward climbing."}
  },

  // uk
  {
    id: "world-uk-geo", region: "uk", category: "geo", difficulty: "easy", ans: 3,
    zh: {"q":"從愛丁堡城堡遠眺市區，你站在英國的哪個構成國？","opts":["北愛爾蘭","威爾斯","英格蘭","蘇格蘭"],"exp":"愛丁堡是蘇格蘭的首府，城堡就坐落在市中心的火山岩上。"},
    en: {"q":"Looking out from Edinburgh Castle, which country of the UK are you in?","opts":["Northern Ireland","Wales","England","Scotland"],"exp":"Edinburgh is Scotland's capital. Its castle rises above the city on a mass of volcanic rock."}
  },
  {
    id: "world-uk-history", region: "uk", category: "history", difficulty: "hard", ans: 0,
    zh: {"q":"1066 年，征服者威廉在哪場戰役擊敗英格蘭國王哈羅德二世？","opts":["黑斯廷斯","亞金科特","特拉法加","滑鐵盧"],"exp":"黑斯廷斯戰役是諾曼人征服英格蘭的關鍵一戰，威廉在同年加冕。"},
    en: {"q":"In 1066, where did William the Conqueror defeat King Harold II of England?","opts":["Hastings","Agincourt","Trafalgar","Waterloo"],"exp":"The Battle of Hastings paved the way for the Norman conquest. William was crowned later that year."}
  },
  {
    id: "world-uk-food", region: "uk", category: "food", difficulty: "easy", ans: 3,
    zh: {"q":"在英國點一份 cream tea，果醬和凝脂奶油通常要抹在哪種點心上？","opts":["薑餅","約克夏布丁","奶油酥餅","司康"],"exp":"這份茶點的經典組合是茶、司康、果醬和凝脂奶油，先抹哪一樣還有地區之分。"},
    en: {"q":"At a British cream tea, what do you usually spread the jam and clotted cream on?","opts":["Gingerbread","Yorkshire puddings","Shortbread","Scones"],"exp":"Tea, scones, jam and clotted cream make up a cream tea. The preferred order of the toppings varies by region."}
  },
  {
    id: "world-uk-culture", region: "uk", category: "culture", difficulty: "medium", ans: 3,
    zh: {"q":"在倫敦環球劇場看《仲夏夜之夢》，你欣賞的是哪位劇作家的作品？","opts":["奧斯卡・王爾德","蕭伯納","克里斯多福・馬洛","威廉・莎士比亞"],"exp":"莎士比亞的這齣喜劇把戀人、精靈和業餘演員聚在同一片森林裡。"},
    en: {"q":"You're watching A Midsummer Night's Dream at the Globe Theatre in London. Who wrote the play?","opts":["Oscar Wilde","George Bernard Shaw","Christopher Marlowe","William Shakespeare"],"exp":"Shakespeare's comedy brings lovers, fairies and amateur actors together in a forest."}
  },
  {
    id: "world-uk-landmark", region: "uk", category: "landmark", difficulty: "hard", ans: 1,
    zh: {"q":"「Big Ben」嚴格來說是倫敦國會大廈哪個部分的暱稱？","opts":["分針","報時大鐘","鐘面","整座鐘塔"],"exp":"Big Ben 是報時大鐘的暱稱，容納它的塔樓名叫伊莉莎白塔。"},
    en: {"q":"Strictly speaking, which part of the UK's Houses of Parliament is nicknamed Big Ben?","opts":["The minute hand","The Great Bell","The clock face","The entire tower"],"exp":"Big Ben is the nickname of the Great Bell inside Elizabeth Tower."}
  },
  {
    id: "world-uk-misc", region: "uk", category: "misc", difficulty: "medium", ans: 2,
    zh: {"q":"去溫布頓看網球錦標賽，球員腳下是哪種場地？","opts":["室內地毯","紅土","草地","硬地"],"exp":"溫布頓是四大網球公開賽中唯一使用草地的賽事。"},
    en: {"q":"What surface do players compete on at Wimbledon?","opts":["Indoor carpet","Red clay","Grass","Hard court"],"exp":"Wimbledon is the only one of the four Grand Slam tennis tournaments played on grass."}
  },

  // italy
  {
    id: "world-italy-geo", region: "italy", category: "geo", difficulty: "medium", ans: 3,
    zh: {"q":"義大利在地圖上像一隻長靴，靴尖旁的大島是哪一座？","opts":["薩丁尼亞島","科西嘉島","厄爾巴島","西西里島"],"exp":"狹窄的墨西拿海峽將西西里島和義大利半島的靴尖隔開。"},
    en: {"q":"Italy looks like a boot on a map. Which large island sits just off its toe?","opts":["Sardinia","Corsica","Elba","Sicily"],"exp":"The narrow Strait of Messina separates Sicily from the toe of the Italian peninsula."}
  },
  {
    id: "world-italy-history", region: "italy", category: "history", difficulty: "hard", ans: 0,
    zh: {"q":"西元 79 年，哪座火山爆發掩埋了龐貝古城？","opts":["維蘇威火山","埃特納火山","斯特龍博利火山","富士山"],"exp":"維蘇威火山的噴發物覆蓋龐貝，保存了許多古羅馬時期的街道與壁畫。"},
    en: {"q":"Which volcano erupted in AD 79 and buried Pompeii?","opts":["Vesuvius","Etna","Stromboli","Mount Fuji"],"exp":"Debris from Vesuvius buried Pompeii, preserving streets and wall paintings from Roman times."}
  },
  {
    id: "world-italy-food", region: "italy", category: "food", difficulty: "medium", ans: 1,
    zh: {"q":"熱那亞傳統青醬 pesto alla genovese 的綠色主要來自哪種香草？","opts":["百里香","羅勒","迷迭香","鼠尾草"],"exp":"熱那亞青醬用新鮮羅勒搭配松子、蒜、起司與橄欖油。"},
    en: {"q":"Which herb gives traditional pesto alla genovese its green color?","opts":["Thyme","Basil","Rosemary","Sage"],"exp":"Genoese pesto combines fresh basil with pine nuts, garlic, cheese and olive oil."}
  },
  {
    id: "world-italy-culture", region: "italy", category: "culture", difficulty: "easy", ans: 1,
    zh: {"q":"搭貢多拉遊運河，再戴上華麗面具參加嘉年華，你最可能在哪座城市？","opts":["拿坡里","威尼斯","佛羅倫斯","米蘭"],"exp":"面具是威尼斯嘉年華的招牌，貢多拉則是穿梭當地運河的傳統船隻。"},
    en: {"q":"You're riding a gondola along a canal in an ornate Carnival mask. Which city are you most likely in?","opts":["Naples","Venice","Florence","Milan"],"exp":"Elaborate masks are a hallmark of the Venice Carnival, and gondolas are traditional Venetian boats."}
  },
  {
    id: "world-italy-landmark", region: "italy", category: "landmark", difficulty: "hard", ans: 3,
    zh: {"q":"相傳背對哪座噴泉拋一枚硬幣，就有機會重遊羅馬？","opts":["破船噴泉","海神噴泉","四河噴泉","特雷維噴泉"],"exp":"特雷維噴泉又叫許願池，許多遊客會背對水池，從肩膀上方往後拋硬幣。"},
    en: {"q":"According to tradition, tossing a coin over your shoulder into which fountain means you'll return to Rome?","opts":["Fountain of the Old Boat","Fountain of Neptune","Fountain of the Four Rivers","Trevi Fountain"],"exp":"At the Trevi Fountain, visitors turn their backs to the water and toss a coin over a shoulder."}
  },
  {
    id: "world-italy-misc", region: "italy", category: "misc", difficulty: "easy", ans: 1,
    zh: {"q":"羅馬古蹟的銘文上出現「XL」，換成阿拉伯數字是多少？","opts":["90","40","60","110"],"exp":"羅馬數字 X 是 10，L 是 50。X 寫在 L 前面表示用 50 減去 10。"},
    en: {"q":"An inscription in Rome reads XL. What number does that represent?","opts":["90","40","60","110"],"exp":"In Roman numerals, X means 10 and L means 50. Putting X before L subtracts 10 from 50."}
  },

  // iceland
  {
    id: "world-iceland-geo", region: "iceland", category: "geo", difficulty: "hard", ans: 2,
    zh: {"q":"在冰島辛格維利爾國家公園，哪兩大板塊正在彼此分離？","opts":["太平洋板塊與北美洲板塊","歐亞板塊與非洲板塊","北美洲板塊與歐亞板塊","南美洲板塊與非洲板塊"],"exp":"冰島橫跨中大西洋洋脊，辛格維利爾的裂谷讓人從陸地上就能觀察板塊分離。"},
    en: {"q":"Which two tectonic plates are pulling apart at Iceland's Þingvellir National Park?","opts":["Pacific and North American","Eurasian and African","North American and Eurasian","South American and African"],"exp":"Iceland straddles the Mid-Atlantic Ridge. At Þingvellir, the rift is visible on dry land."}
  },
  {
    id: "world-iceland-history", region: "iceland", category: "history", difficulty: "hard", ans: 3,
    zh: {"q":"西元 930 年左右，冰島人在辛格維利爾創立了哪種集會？","opts":["音樂節","田徑運動會","商業博覽會","議會"],"exp":"冰島議會 Alþingi 最早在戶外集會，人們在這裡制定法律、解決爭端。"},
    en: {"q":"What kind of assembly did Icelanders establish at Þingvellir around AD 930?","opts":["A music festival","An athletics meet","A trade exhibition","A parliament"],"exp":"Iceland's parliament, the Alþingi, began as an outdoor gathering where people made laws and settled disputes."}
  },
  {
    id: "world-iceland-food", region: "iceland", category: "food", difficulty: "easy", ans: 1,
    zh: {"q":"在冰島早餐桌上看到一碗濃稠的 skyr，主要原料是什麼？","opts":["燕麥","牛奶","大麥","馬鈴薯"],"exp":"Skyr 是冰島傳統發酵乳製品，濾去部分乳清後，口感濃稠，常搭配莓果食用。"},
    en: {"q":"A bowl of thick skyr appears at your Icelandic breakfast. What is its main ingredient?","opts":["Oats","Cow's milk","Barley","Potatoes"],"exp":"Skyr is a traditional cultured dairy product. Straining off whey gives it a thick texture that pairs well with berries."}
  },
  {
    id: "world-iceland-culture", region: "iceland", category: "culture", difficulty: "medium", ans: 3,
    zh: {"q":"冰島人名中常見的字尾「-dóttir」是什麼意思？","opts":["祖母","母親","姊妹","女兒"],"exp":"冰島常用父親或母親的名字搭配字尾來命名，-dóttir 表示「某人的女兒」。"},
    en: {"q":"What does the ending -dóttir mean in many Icelandic names?","opts":["Grandmother","Mother","Sister","Daughter"],"exp":"Many Icelandic names combine a parent's given name with an ending such as -dóttir, meaning daughter."}
  },
  {
    id: "world-iceland-landmark", region: "iceland", category: "landmark", difficulty: "medium", ans: 2,
    zh: {"q":"冰島黃金圈的史托克間歇泉噴發時，遊客會看到什麼？","opts":["海水和泡沫","熔岩和火山灰","熱水和蒸氣","冰塊和積雪"],"exp":"史托克是活躍的間歇泉，地下水受熱後會週期性噴出地表。"},
    en: {"q":"What shoots into the air when Strokkur erupts on Iceland's Golden Circle?","opts":["Seawater and foam","Lava and ash","Hot water and steam","Ice and snow"],"exp":"Strokkur is an active geyser. Heated groundwater periodically bursts through the surface."}
  },
  {
    id: "world-iceland-misc", region: "iceland", category: "misc", difficulty: "easy", ans: 1,
    zh: {"q":"想在雷克雅維克體驗接近午夜還有自然光的夜晚，最適合選哪個月？","opts":["九月","六月","三月","十二月"],"exp":"六月接近北半球夏至，雷克雅維克緯度高，日落後天空仍能長時間保持明亮。"},
    en: {"q":"When is your best chance of seeing natural daylight close to midnight in Reykjavík?","opts":["September","June","March","December"],"exp":"Around the June solstice, Reykjavík's high latitude keeps the sky bright long after sunset."}
  },

  // morocco
  {
    id: "world-morocco-geo", region: "morocco", category: "geo", difficulty: "medium", ans: 3,
    zh: {"q":"從馬拉喀什越過高山前往撒哈拉沙漠，途中會翻越哪條山脈？","opts":["安地斯山脈","阿爾卑斯山脈","庇里牛斯山脈","阿特拉斯山脈"],"exp":"高阿特拉斯山脈橫跨摩洛哥，是馬拉喀什通往東南方沙漠地區的天然屏障。"},
    en: {"q":"Traveling from Marrakesh over the high passes toward the Sahara, which mountain range do you cross?","opts":["Andes","Alps","Pyrenees","Atlas Mountains"],"exp":"The High Atlas stretches across Morocco between Marrakesh and the desert regions to the southeast."}
  },
  {
    id: "world-morocco-history", region: "morocco", category: "history", difficulty: "hard", ans: 0,
    zh: {"q":"哪位 14 世紀旅行家從摩洛哥丹吉爾出發，足跡遍及北非、中東和亞洲？","opts":["伊本・白圖泰","麥哲倫","馬可・波羅","鄭和"],"exp":"伊本・白圖泰從家鄉丹吉爾出發前往麥加朝聖，之後又旅行了數十年。"},
    en: {"q":"Which 14th-century traveler set out from Tangier in Morocco and journeyed across North Africa, the Middle East and Asia?","opts":["Ibn Battuta","Ferdinand Magellan","Marco Polo","Zheng He"],"exp":"Ibn Battuta left his hometown of Tangier on a pilgrimage to Mecca and continued traveling for decades."}
  },
  {
    id: "world-morocco-food", region: "morocco", category: "food", difficulty: "medium", ans: 2,
    zh: {"q":"摩洛哥的塔吉鍋料理端上桌時，傳統陶鍋最醒目的特徵是什麼？","opts":["平坦的圓盤形","方形的金字塔形","高聳的圓錐形","低矮的半球形"],"exp":"塔吉鍋的圓錐形鍋蓋能讓蒸氣凝結，水滴再流回慢燉的食材裡。"},
    en: {"q":"When a Moroccan tagine arrives at the table, what shape is the traditional pot's lid?","opts":["A flat disc","A square pyramid","A tall cone","A low hemisphere"],"exp":"Steam condenses inside the conical lid and drips back into the slow-cooking dish."}
  },
  {
    id: "world-morocco-culture", region: "morocco", category: "culture", difficulty: "easy", ans: 2,
    zh: {"q":"摩洛哥人招待客人時，常在加糖的綠茶裡放哪種新鮮香草？","opts":["香菜","蔥","薄荷","蒔蘿"],"exp":"摩洛哥薄荷茶常用綠茶、鮮薄荷和糖沖泡，再倒入小玻璃杯待客。"},
    en: {"q":"Which fresh herb often goes into the sweet green tea served to guests in Morocco?","opts":["Cilantro","Spring onion","Mint","Dill"],"exp":"Moroccan mint tea combines green tea, fresh mint and sugar and is often served in small glasses."}
  },
  {
    id: "world-morocco-landmark", region: "morocco", category: "landmark", difficulty: "easy", ans: 1,
    zh: {"q":"摩洛哥的舍夫沙萬以老城的巷弄聞名，牆面最常見哪種顏色？","opts":["黑色","藍色","橘色","紅色"],"exp":"舍夫沙萬位於摩洛哥北部，從淡藍到深藍的牆面讓它有了「藍城」的別名。"},
    en: {"q":"Which color is Chefchaouen famous for painting the walls of its old town?","opts":["Black","Blue","Orange","Red"],"exp":"Shades of blue throughout the old streets have earned Chefchaouen in northern Morocco the nickname Blue City."}
  },
  {
    id: "world-morocco-misc", region: "morocco", category: "misc", difficulty: "hard", ans: 2,
    zh: {"q":"在摩洛哥的市集看到標價「100 MAD」，MAD 代表哪種貨幣？","opts":["摩洛哥里亞爾","摩洛哥法郎","摩洛哥迪拉姆","摩洛哥第納爾"],"exp":"MAD 是摩洛哥迪拉姆的貨幣代碼，1 迪拉姆可以分成 100 分。"},
    en: {"q":"A market stall in Morocco lists a price of 100 MAD. Which currency is that?","opts":["Moroccan rial","Moroccan franc","Moroccan dirham","Moroccan dinar"],"exp":"MAD is the currency code for the Moroccan dirham. One dirham is divided into 100 centimes."}
  },

  // egypt
  {
    id: "world-egypt-geo", region: "egypt", category: "geo", difficulty: "easy", ans: 1,
    zh: {"q":"尼羅河流經開羅後一路向北，最後注入哪片海？","opts":["紅海","地中海","黑海","阿拉伯海"],"exp":"尼羅河在埃及北部分流，形成三角洲後注入地中海。"},
    en: {"q":"After flowing north past Cairo, which sea does the Nile reach?","opts":["Red Sea","Mediterranean Sea","Black Sea","Arabian Sea"],"exp":"The Nile splits into branches in northern Egypt, forming a delta on the Mediterranean coast."}
  },
  {
    id: "world-egypt-history", region: "egypt", category: "history", difficulty: "medium", ans: 1,
    zh: {"q":"哪件刻有三種文字的文物，成為解讀古埃及象形文字的關鍵？","opts":["死海古卷","羅塞塔石碑","圖坦卡門的黃金面具","漢摩拉比法典石碑"],"exp":"羅塞塔石碑以象形文字、世俗體和古希臘文記下同一道法令，讓學者得以比對。"},
    en: {"q":"Which artifact bears three scripts that helped scholars decipher Egyptian hieroglyphs?","opts":["Dead Sea Scrolls","Rosetta Stone","Tutankhamun's gold mask","Stele of Hammurabi"],"exp":"The Rosetta Stone records the same decree in hieroglyphs, Demotic and ancient Greek, allowing scholars to compare them."}
  },
  {
    id: "world-egypt-food", region: "egypt", category: "food", difficulty: "hard", ans: 3,
    zh: {"q":"埃及街頭小吃 koshari 把米飯、扁豆和義大利麵拌在一起，常撒上什麼增添酥脆口感？","opts":["烤椰子片","焦糖爆米花","炸香蕉片","炸洋蔥"],"exp":"Koshari 常淋上番茄醬汁，再鋪一層酥脆的炸洋蔥。"},
    en: {"q":"Egyptian koshari mixes rice, lentils and pasta. What adds the classic crunch on top?","opts":["Toasted coconut","Caramel popcorn","Plantain chips","Fried onions"],"exp":"Koshari is typically topped with a tangy tomato sauce and crisp fried onions."}
  },
  {
    id: "world-egypt-culture", region: "egypt", category: "culture", difficulty: "hard", ans: 0,
    zh: {"q":"古埃及人製作紙莎草紙時，用的是植物的哪個部分？","opts":["莖的內髓","花瓣","種子","根部"],"exp":"工匠把紙莎草莖的內髓切成薄條，交錯鋪排後壓成薄片。"},
    en: {"q":"Which part of the papyrus plant did ancient Egyptians use to make writing sheets?","opts":["The pith of the stem","Petals","Seeds","Roots"],"exp":"Craftspeople cut the stem's inner pith into strips, laid them in crossing layers and pressed them into sheets."}
  },
  {
    id: "world-egypt-landmark", region: "egypt", category: "landmark", difficulty: "easy", ans: 0,
    zh: {"q":"吉薩大獅身人面像有人的頭部，身體是哪種動物的造型？","opts":["獅子","胡狼","鱷魚","公牛"],"exp":"這尊人首獅身的巨像由石灰岩雕成，就在吉薩金字塔群附近。"},
    en: {"q":"The Great Sphinx of Giza has a human head. Which animal forms its body?","opts":["Lion","Jackal","Crocodile","Bull"],"exp":"The limestone sculpture near the pyramids at Giza combines a human head with a lion's body."}
  },
  {
    id: "world-egypt-misc", region: "egypt", category: "misc", difficulty: "medium", ans: 0,
    zh: {"q":"一艘貨輪從地中海駛入紅海，走哪條運河可以省去繞非洲南端的路程？","opts":["蘇伊士運河","巴拿馬運河","科林斯運河","基爾運河"],"exp":"蘇伊士運河穿越埃及東北部的地峽，連接地中海與紅海。"},
    en: {"q":"Which canal lets a cargo ship sail from the Mediterranean to the Red Sea without rounding southern Africa?","opts":["Suez Canal","Panama Canal","Corinth Canal","Kiel Canal"],"exp":"The Suez Canal cuts across the isthmus in northeastern Egypt, linking the Mediterranean and Red seas."}
  },

  // kenya
  {
    id: "world-kenya-geo", region: "kenya", category: "geo", difficulty: "easy", ans: 1,
    zh: {"q":"在肯亞的公路旁看到「緯度 0°」標誌，代表你正跨越哪條線？","opts":["本初子午線","赤道","北回歸線","南回歸線"],"exp":"赤道穿越肯亞，將國土分在南北兩個半球。"},
    en: {"q":"A roadside sign in Kenya reads 0° latitude. Which line are you crossing?","opts":["Prime Meridian","Equator","Tropic of Cancer","Tropic of Capricorn"],"exp":"The equator runs through Kenya, putting parts of the country in both the Northern and Southern Hemispheres."}
  },
  {
    id: "world-kenya-history", region: "kenya", category: "history", difficulty: "medium", ans: 2,
    zh: {"q":"肯亞在 1963 年宣布獨立，結束了哪個國家的殖民統治？","opts":["義大利","法國","英國","葡萄牙"],"exp":"肯亞在 1963 年脫離英國殖民統治，隔年成為共和國。"},
    en: {"q":"Kenya gained independence in 1963 from which colonial power?","opts":["Italy","France","United Kingdom","Portugal"],"exp":"Kenya became independent from Britain in 1963 and a republic the following year."}
  },
  {
    id: "world-kenya-food", region: "kenya", category: "food", difficulty: "hard", ans: 1,
    zh: {"q":"在肯亞點一份常搭配燉菜的 ugali，這種紮實的主食通常用什麼粉煮成？","opts":["糯米粉","玉米粉","杏仁粉","鷹嘴豆粉"],"exp":"玉米粉加熱水攪煮至紮實成團，就能掰成小塊搭配蔬菜或燉肉。"},
    en: {"q":"Ugali is a firm staple often served with stews in Kenya. Which flour usually goes into it?","opts":["Glutinous rice flour","Maize flour","Almond flour","Chickpea flour"],"exp":"Maize flour is stirred into hot water until firm. Diners break off pieces to eat with vegetables or stews."}
  },
  {
    id: "world-kenya-culture", region: "kenya", category: "culture", difficulty: "hard", ans: 1,
    zh: {"q":"在肯亞，有人幫你拍了合照。想用斯瓦希里語說「謝謝」，該說哪一句？","opts":["Kwaheri","Asante","Karibu","Habari?"],"exp":"Asante 是「謝謝」，想說「非常感謝」可以再加上 sana。"},
    en: {"q":"Someone in Kenya takes your group photo. How do you say thank you in Swahili?","opts":["Kwaheri","Asante","Karibu","Habari?"],"exp":"Asante means thank you. Add sana to say thank you very much."}
  },
  {
    id: "world-kenya-landmark", region: "kenya", category: "landmark", difficulty: "medium", ans: 0,
    zh: {"q":"在肯亞馬賽馬拉保護區，哪種動物是每年大遷徙中數量最龐大的主角？","opts":["角馬","非洲象","河馬","長頸鹿"],"exp":"角馬和斑馬等動物會在馬賽馬拉與坦尚尼亞的塞倫蓋提之間移動，追逐雨水帶來的新草。"},
    en: {"q":"Which animal makes up the largest herds in the annual Great Migration through Kenya's Maasai Mara?","opts":["Wildebeest","African elephants","Hippos","Giraffes"],"exp":"Wildebeest, zebras and other grazers move between the Maasai Mara and Tanzania's Serengeti in search of fresh grass."}
  },
  {
    id: "world-kenya-misc", region: "kenya", category: "misc", difficulty: "easy", ans: 2,
    zh: {"q":"肯亞跑將 Eliud Kipchoge 曾兩度贏得奧運金牌，他參加的是哪個項目？","opts":["男子 800 公尺","男子 110 公尺跨欄","馬拉松","男子 100 公尺"],"exp":"Kipchoge 在里約和東京兩屆奧運會拿下男子馬拉松金牌。"},
    en: {"q":"Kenyan runner Eliud Kipchoge won two Olympic gold medals in which event?","opts":["Men's 800 meters","Men's 110-meter hurdles","Marathon","Men's 100 meters"],"exp":"Kipchoge won the men's marathon at the Rio and Tokyo Olympic Games."}
  },

  // taiwan
  {
    id: "world-taiwan-geo", region: "taiwan", category: "geo", difficulty: "easy", ans: 2,
    zh: {"q":"從花蓮的七星潭望向外海，眼前是哪一片大洋？","opts":["大西洋","印度洋","太平洋","北極海"],"exp":"七星潭位於台灣東岸，面向太平洋，以礫石海灘聞名。"},
    en: {"q":"Which ocean can you see from Qixingtan Beach in Hualien?","opts":["Atlantic Ocean","Indian Ocean","Pacific Ocean","Arctic Ocean"],"exp":"Qixingtan is a pebble beach on Taiwan’s east coast, facing the Pacific."}
  },
  {
    id: "world-taiwan-history", region: "taiwan", category: "history", difficulty: "hard", ans: 1,
    zh: {"q":"17 世紀在台南安平興建熱蘭遮城的是哪一國的東印度公司？","opts":["丹麥","荷蘭","法國","英國"],"exp":"荷蘭東印度公司在安平建造熱蘭遮城，今日的安平古堡仍可見當年的城牆。"},
    en: {"q":"Which country’s East India Company built Fort Zeelandia in Anping, Tainan, in the 1600s?","opts":["Denmark","The Netherlands","France","England"],"exp":"The Dutch East India Company built Fort Zeelandia. Parts of its walls survive at Anping Old Fort."}
  },
  {
    id: "world-taiwan-food", region: "taiwan", category: "food", difficulty: "medium", ans: 0,
    zh: {"q":"珍珠奶茶裡常見的黑珍珠，主要是用哪種澱粉製成的？","opts":["木薯澱粉","小麥澱粉","玉米澱粉","綠豆澱粉"],"exp":"木薯澱粉加水揉成小球，煮熟後就有珍珠特有的彈性。"},
    en: {"q":"Which starch gives classic bubble tea pearls their chew?","opts":["Tapioca starch","Wheat starch","Cornstarch","Mung bean starch"],"exp":"Tapioca starch comes from cassava. Rolled into balls and boiled, it gives the pearls their springy texture."}
  },
  {
    id: "world-taiwan-culture", region: "taiwan", category: "culture", difficulty: "easy", ans: 3,
    zh: {"q":"台灣人常在農曆哪個節日提燈籠、猜燈謎？","opts":["清明節","重陽節","端午節","元宵節"],"exp":"元宵節是農曆正月十五日，也是農曆新年的第一個月圓之夜。"},
    en: {"q":"Which festival in Taiwan is known for carrying lanterns and solving lantern riddles?","opts":["Tomb Sweeping Day","Double Ninth Festival","Dragon Boat Festival","Lantern Festival"],"exp":"The Lantern Festival falls on the fifteenth day of the first lunar month, the first full moon of the lunar year."}
  },
  {
    id: "world-taiwan-landmark", region: "taiwan", category: "landmark", difficulty: "hard", ans: 0,
    zh: {"q":"在台北 101 高樓層看到的巨大金色球體，主要有什麼作用？","opts":["減少大樓搖晃","平衡高速電梯","儲存消防用水","收集太陽能"],"exp":"這顆風阻尼器能在大樓搖晃時擺動，減緩高樓層的晃動。"},
    en: {"q":"What is the main job of the giant golden sphere high inside Taipei 101?","opts":["Reduce building sway","Counterbalance the elevators","Store water for firefighting","Collect solar energy"],"exp":"The sphere is a tuned mass damper. Its motion helps reduce the sway felt on the upper floors."}
  },
  {
    id: "world-taiwan-misc", region: "taiwan", category: "misc", difficulty: "medium", ans: 2,
    zh: {"q":"在台灣的便利商店買完東西，為什麼有人會留著統一發票等開獎？","opts":["可以換護照戳章","能累積高鐵里程","發票號碼可以兌獎","可抵下期水費"],"exp":"台灣的統一發票每兩個月開獎一次，符合中獎號碼的發票可以兌獎。"},
    en: {"q":"Why might shoppers in Taiwan keep a convenience store receipt until a prize draw?","opts":["It earns a passport stamp","It earns high-speed rail miles","The receipt number can win a prize","It reduces the next water bill"],"exp":"Taiwan holds a uniform invoice lottery every two months. Eligible receipts with matching numbers can win prizes."}
  },

  // japan
  {
    id: "world-japan-geo", region: "japan", category: "geo", difficulty: "hard", ans: 3,
    zh: {"q":"從東京搭新幹線到京都，全程都在哪一座日本島嶼上？","opts":["九州","四國","北海道","本州"],"exp":"東京和京都都位於本州，兩地由東海道新幹線連接。"},
    en: {"q":"A bullet train from Tokyo to Kyoto stays on which Japanese island?","opts":["Kyushu","Shikoku","Hokkaido","Honshu"],"exp":"Tokyo and Kyoto are both on Honshu, connected by the Tokaido Shinkansen."}
  },
  {
    id: "world-japan-history", region: "japan", category: "history", difficulty: "medium", ans: 0,
    zh: {"q":"東京在 1868 年改名以前叫什麼？","opts":["江戶","平安京","鎌倉","奈良"],"exp":"德川幕府以江戶為政治中心。明治時期，江戶改名為東京，意為東方的首都。"},
    en: {"q":"What was Tokyo called before it was renamed in 1868?","opts":["Edo","Heian-kyo","Kamakura","Nara"],"exp":"Edo was the seat of the Tokugawa shogunate. Its new name, Tokyo, means “eastern capital.”"}
  },
  {
    id: "world-japan-food", region: "japan", category: "food", difficulty: "easy", ans: 2,
    zh: {"q":"壽司可以不放生魚片，但傳統壽司飯一定會用哪樣材料調味？","opts":["味噌","芝麻油","醋","芥末"],"exp":"壽司的基礎是醋飯，配料也可以是玉子燒、黃瓜或豆皮。"},
    en: {"q":"Sushi can come without raw fish. Which seasoning defines traditional sushi rice?","opts":["Miso","Sesame oil","Vinegar","Wasabi"],"exp":"Sushi starts with vinegared rice. Toppings or fillings can include omelet, cucumber or fried tofu."}
  },
  {
    id: "world-japan-culture", region: "japan", category: "culture", difficulty: "easy", ans: 0,
    zh: {"q":"日本人春天相約去「花見」，最常欣賞哪一種花？","opts":["櫻花","繡球花","向日葵","菊花"],"exp":"花見是賞花的意思。春天櫻花盛開時，人們常在樹下野餐。"},
    en: {"q":"Which blossoms do people in Japan most often gather to admire at spring hanami parties?","opts":["Cherry blossoms","Hydrangeas","Sunflowers","Chrysanthemums"],"exp":"Hanami means flower viewing. In spring, friends often picnic under blooming cherry trees."}
  },
  {
    id: "world-japan-landmark", region: "japan", category: "landmark", difficulty: "medium", ans: 1,
    zh: {"q":"想走過伏見稻荷大社成排的朱紅色鳥居，該在哪座城市下車？","opts":["札幌","京都","廣島","大阪"],"exp":"伏見稻荷大社位於京都南部，鳥居沿著通往稻荷山的步道排列。"},
    en: {"q":"Which city is home to the famous rows of vermilion gates at Fushimi Inari Taisha?","opts":["Sapporo","Kyoto","Hiroshima","Osaka"],"exp":"The shrine lies in southern Kyoto. Its torii gates line trails up Mount Inari."}
  },
  {
    id: "world-japan-misc", region: "japan", category: "misc", difficulty: "hard", ans: 2,
    zh: {"q":"日本職業相撲比賽中，力士常在上場前往土俵撒什麼？","opts":["糖","茶葉","鹽","米"],"exp":"在相撲的傳統儀式中，撒鹽象徵淨化土俵。"},
    en: {"q":"What do wrestlers traditionally scatter in the ring before a top-division sumo bout in Japan?","opts":["Sugar","Tea leaves","Salt","Rice"],"exp":"In sumo tradition, scattering salt is a ritual to purify the wrestling ring."}
  },

  // india
  {
    id: "world-india-geo", region: "india", category: "geo", difficulty: "medium", ans: 2,
    zh: {"q":"印度西岸的孟買面向哪一片海？","opts":["紅海","孟加拉灣","阿拉伯海","南海"],"exp":"阿拉伯海位於印度半島西側，孟加拉灣則在東側。"},
    en: {"q":"Which sea lies off Mumbai on India’s west coast?","opts":["Red Sea","Bay of Bengal","Arabian Sea","South China Sea"],"exp":"The Arabian Sea borders the western side of the Indian peninsula, while the Bay of Bengal lies to the east."}
  },
  {
    id: "world-india-history", region: "india", category: "history", difficulty: "hard", ans: 1,
    zh: {"q":"1930 年，甘地帶領群眾步行到海邊，抗議英國對哪種民生物資的管制？","opts":["茶葉","鹽","糖","棉花"],"exp":"甘地在丹迪海岸採鹽，以非暴力行動挑戰英國的鹽法。"},
    en: {"q":"In 1930, Gandhi led a march to the coast to protest British control of which everyday commodity?","opts":["Tea","Salt","Sugar","Cotton"],"exp":"At the coast in Dandi, Gandhi gathered salt in an act of nonviolent defiance of British salt laws."}
  },
  {
    id: "world-india-food", region: "india", category: "food", difficulty: "medium", ans: 3,
    zh: {"q":"在印度餐廳點一杯芒果拉西，除了芒果，通常還會喝到什麼？","opts":["紅茶","椰奶","豆漿","優格"],"exp":"拉西是以優格調製的飲品，除了水果甜味版，也有鹹味版本。"},
    en: {"q":"Besides mango, what usually forms the base of an Indian mango lassi?","opts":["Black tea","Coconut milk","Soy milk","Yogurt"],"exp":"Lassi is a yogurt drink. It can be sweet and fruity or seasoned with salt."}
  },
  {
    id: "world-india-culture", region: "india", category: "culture", difficulty: "easy", ans: 1,
    zh: {"q":"印度哪個節日以人們互灑彩色粉末慶祝春天而聞名？","opts":["排燈節","荷麗節（胡里節）","九夜節","豐收節（Pongal）"],"exp":"荷麗節又稱灑紅節。許多地方的人們會互灑彩粉和彩色的水。"},
    en: {"q":"Which Indian festival welcomes spring with showers of colored powder?","opts":["Diwali","Holi","Navratri","Pongal"],"exp":"Holi is also called the Festival of Colors. Many celebrations feature both colored powder and water."}
  },
  {
    id: "world-india-landmark", region: "india", category: "landmark", difficulty: "hard", ans: 1,
    zh: {"q":"泰姬瑪哈陵位於印度哪座城市？","opts":["新德里","阿格拉","孟買","齋浦爾"],"exp":"這座白色大理石陵墓坐落在阿格拉的亞穆納河畔。"},
    en: {"q":"Which Indian city is home to the Taj Mahal?","opts":["New Delhi","Agra","Mumbai","Jaipur"],"exp":"The white marble mausoleum stands on the bank of the Yamuna River in Agra."}
  },
  {
    id: "world-india-misc", region: "india", category: "misc", difficulty: "easy", ans: 2,
    zh: {"q":"印度國旗正中央的深藍色圖案是什麼？","opts":["一朵蓮花","一頭獅子","一個輪子","一顆星星"],"exp":"這個圖案稱為阿育王法輪，共有 24 根輪輻。"},
    en: {"q":"What is the navy blue symbol at the center of India’s national flag?","opts":["A lotus","A lion","A wheel","A star"],"exp":"The wheel is called the Ashoka Chakra and has 24 spokes."}
  },

  // thailand
  {
    id: "world-thailand-geo", region: "thailand", category: "geo", difficulty: "hard", ans: 3,
    zh: {"q":"搭船遊覽曼谷，經過大皇宮和鄭王廟，船正行駛在哪條河上？","opts":["伊洛瓦底江","湄公河","紅河","昭披耶河（湄南河）"],"exp":"昭披耶河流經曼谷，兩座地標分別位於河的兩岸。"},
    en: {"q":"On a Bangkok boat ride past the Grand Palace and Wat Arun, which river are you on?","opts":["Irrawaddy","Mekong","Red River","Chao Phraya"],"exp":"The Chao Phraya flows through Bangkok, with the Grand Palace and Wat Arun on opposite banks."}
  },
  {
    id: "world-thailand-history", region: "thailand", category: "history", difficulty: "medium", ans: 3,
    zh: {"q":"翻開 1900 年的世界地圖，今天的泰國當時通常標示為什麼？","opts":["波斯","緬甸","錫蘭","暹羅"],"exp":"泰國原名暹羅，在 1939 年首次改用泰國這個國名。"},
    en: {"q":"What name would you expect to see for modern Thailand on a world map from 1900?","opts":["Persia","Burma","Ceylon","Siam"],"exp":"The country was known as Siam before first adopting the name Thailand in 1939."}
  },
  {
    id: "world-thailand-food", region: "thailand", category: "food", difficulty: "easy", ans: 2,
    zh: {"q":"泰式芒果糯米飯的香甜白色醬汁，主要用什麼製作？","opts":["杏仁奶","豆漿","椰奶","鮮奶油"],"exp":"糯米蒸熟後拌入加糖、加鹽的椰奶，再配上新鮮芒果。"},
    en: {"q":"What gives the sweet white sauce on Thai mango sticky rice its creamy texture?","opts":["Almond milk","Soy milk","Coconut milk","Dairy cream"],"exp":"Steamed sticky rice absorbs coconut milk seasoned with sugar and salt before it is served with fresh mango."}
  },
  {
    id: "world-thailand-culture", region: "thailand", category: "culture", difficulty: "medium", ans: 0,
    zh: {"q":"泰國四月的宋干節，街頭最常見的慶祝活動是什麼？","opts":["互相潑水","划龍舟","放水燈","堆雪人"],"exp":"宋干節是泰國傳統新年。除了街頭水戰，也有向長輩行灑水禮的習俗。"},
    en: {"q":"What are the streets of Thailand famous for during Songkran in April?","opts":["Splashing water","Racing dragon boats","Floating candlelit baskets","Building snowmen"],"exp":"Songkran marks the traditional Thai New Year. Alongside street water fights, people pour water over elders’ hands as a sign of respect."}
  },
  {
    id: "world-thailand-landmark", region: "thailand", category: "landmark", difficulty: "easy", ans: 0,
    zh: {"q":"想在曼谷參觀供奉玉佛的玉佛寺，應該前往哪個建築群？","opts":["大皇宮","臥佛寺","鄭王廟","金山寺"],"exp":"玉佛寺位於大皇宮內，是供奉玉佛的皇家寺院。"},
    en: {"q":"Which Bangkok complex houses Wat Phra Kaew, the Temple of the Emerald Buddha?","opts":["The Grand Palace","Wat Pho","Wat Arun","Wat Saket"],"exp":"Wat Phra Kaew is the royal temple within the Grand Palace grounds."}
  },
  {
    id: "world-thailand-misc", region: "thailand", category: "misc", difficulty: "hard", ans: 2,
    zh: {"q":"在清邁夜市，攤位上的標價符號「฿」代表哪一種貨幣？","opts":["越南盾","馬來西亞令吉","泰銖","菲律賓披索"],"exp":"泰國使用泰銖，國際貨幣代碼是 THB。"},
    en: {"q":"At a Chiang Mai night market, which currency does the symbol ฿ represent?","opts":["Vietnamese dong","Malaysian ringgit","Thai baht","Philippine peso"],"exp":"Thailand uses the baht, with the international currency code THB."}
  },

  // indonesia
  {
    id: "world-indonesia-geo", region: "indonesia", category: "geo", difficulty: "medium", ans: 1,
    zh: {"q":"峇里海峽將峇里島和哪一座島分開？雅加達就在那座島上。","opts":["龍目島","爪哇島","蘇門答臘島","蘇拉威西島"],"exp":"峇里島緊鄰爪哇島東端，兩島之間有渡輪往返。"},
    en: {"q":"The Bali Strait separates Bali from which Indonesian island, home to Jakarta?","opts":["Lombok","Java","Sumatra","Sulawesi"],"exp":"Bali lies just east of Java, and ferries cross the strait between the two islands."}
  },
  {
    id: "world-indonesia-history", region: "indonesia", category: "history", difficulty: "hard", ans: 3,
    zh: {"q":"印尼在 1945 年 8 月 17 日宣布獨立，當天由誰宣讀獨立宣言？","opts":["蘇哈托","尼赫魯","胡志明","蘇卡諾"],"exp":"蘇卡諾與哈達共同簽署宣言，由蘇卡諾在雅加達宣讀。"},
    en: {"q":"Who read Indonesia’s proclamation of independence on August 17, 1945?","opts":["Suharto","Jawaharlal Nehru","Ho Chi Minh","Sukarno"],"exp":"Sukarno and Mohammad Hatta signed the proclamation, and Sukarno read it aloud in Jakarta."}
  },
  {
    id: "world-indonesia-food", region: "indonesia", category: "food", difficulty: "easy", ans: 2,
    zh: {"q":"在印尼小吃攤點一份 nasi goreng，最可能端上哪一道主食？","opts":["炒麵","牛肉湯","炒飯","烤雞肉串"],"exp":"印尼語的 nasi 是熟飯，goreng 是油煎或油炒，這道料理常搭配煎蛋。"},
    en: {"q":"What main dish will you get if you order nasi goreng at an Indonesian food stall?","opts":["Fried noodles","Beef soup","Fried rice","Grilled chicken skewers"],"exp":"In Indonesian, nasi means cooked rice and goreng means fried. A fried egg is a common topping."}
  },
  {
    id: "world-indonesia-culture", region: "indonesia", category: "culture", difficulty: "hard", ans: 3,
    zh: {"q":"製作印尼傳統花布 Batik 時，工匠在染色前會用什麼覆蓋不想上色的部分？","opts":["食鹽","米醋","木炭粉","融化的蠟"],"exp":"工匠用蠟畫出圖案，染色後再除蠟，就能留下不同顏色的花紋。"},
    en: {"q":"In traditional Indonesian batik, what is applied to cloth to keep dye off parts of the design?","opts":["Table salt","Rice vinegar","Charcoal powder","Melted wax"],"exp":"Artisans draw patterns in wax, dye the cloth and then remove the wax to reveal the design."}
  },
  {
    id: "world-indonesia-landmark", region: "indonesia", category: "landmark", difficulty: "medium", ans: 3,
    zh: {"q":"爪哇島上的婆羅浮屠以層層石造平台和鐘形佛塔聞名。它屬於哪個宗教傳統？","opts":["伊斯蘭教","印度教","基督宗教","佛教"],"exp":"婆羅浮屠是佛教寺院遺址，石雕浮雕描繪了許多佛教故事。"},
    en: {"q":"Borobudur on Java is famous for stone terraces and bell-shaped stupas. Which religious tradition does it belong to?","opts":["Islam","Hinduism","Christianity","Buddhism"],"exp":"Borobudur is a Buddhist temple complex. Many of its carved reliefs illustrate Buddhist stories."}
  },
  {
    id: "world-indonesia-misc", region: "indonesia", category: "misc", difficulty: "easy", ans: 3,
    zh: {"q":"印尼科莫多國家公園裡的「科莫多龍」其實是哪一類動物？","opts":["鱷魚","蛇","蠑螈","蜥蜴"],"exp":"科莫多龍又稱科莫多巨蜥，是現存體型最大的蜥蜴。"},
    en: {"q":"What kind of animal is the Komodo dragon found in Indonesia’s Komodo National Park?","opts":["A crocodile","A snake","A salamander","A lizard"],"exp":"The Komodo dragon is a monitor lizard and the largest living species of lizard."}
  },

  // australia
  {
    id: "world-australia-geo", region: "australia", category: "geo", difficulty: "medium", ans: 3,
    zh: {"q":"想從凱恩斯搭船去大堡礁浮潛，應該先飛到澳洲哪一州？","opts":["西澳州","塔斯馬尼亞州","維多利亞州","昆士蘭州"],"exp":"凱恩斯位於昆士蘭州東北部，是前往大堡礁的熱門出發點。"},
    en: {"q":"Which Australian state should you fly to for a Great Barrier Reef snorkeling trip from Cairns?","opts":["Western Australia","Tasmania","Victoria","Queensland"],"exp":"Cairns is in northeastern Queensland and is a popular gateway to the Great Barrier Reef."}
  },
  {
    id: "world-australia-history", region: "australia", category: "history", difficulty: "hard", ans: 3,
    zh: {"q":"1901 年，共有幾個英國殖民地聯合成立澳洲聯邦？","opts":["四個","八個","十個","六個"],"exp":"1901 年 1 月 1 日，六個殖民地組成澳洲聯邦，成為最初的六個州。"},
    en: {"q":"How many British colonies federated to form the Commonwealth of Australia in 1901?","opts":["Four","Eight","Ten","Six"],"exp":"On January 1, 1901, the six colonies became the six founding states of the Commonwealth of Australia."}
  },
  {
    id: "world-australia-food", region: "australia", category: "food", difficulty: "easy", ans: 1,
    zh: {"q":"澳洲甜點雷明頓蛋糕裹上巧克力糖霜後，外層通常還會沾什麼？","opts":["花生碎","椰子粉","玉米片","黑芝麻"],"exp":"經典雷明頓是方形海綿蛋糕，外層裹著巧克力糖霜和細碎的乾椰肉。"},
    en: {"q":"After a classic Australian lamington is dipped in chocolate icing, what is it usually rolled in?","opts":["Crushed peanuts","Desiccated coconut","Cornflakes","Black sesame seeds"],"exp":"A classic lamington is a square of sponge cake coated in chocolate icing and finely shredded dried coconut."}
  },
  {
    id: "world-australia-culture", region: "australia", category: "culture", difficulty: "hard", ans: 2,
    zh: {"q":"澳洲每年 12 月 26 日在墨爾本開打的 Boxing Day Test，是哪一種運動的比賽？","opts":["拳擊","網球","板球","橄欖球"],"exp":"這場板球測試賽在墨爾本板球場舉行，名稱來自聖誕節隔天的節禮日。"},
    en: {"q":"Which sport is played in Melbourne’s Boxing Day Test, starting on December 26?","opts":["Boxing","Tennis","Cricket","Rugby"],"exp":"The cricket match at the Melbourne Cricket Ground takes its name from Boxing Day, the day after Christmas."}
  },
  {
    id: "world-australia-landmark", region: "australia", category: "landmark", difficulty: "easy", ans: 1,
    zh: {"q":"雪梨港邊那座屋頂像一組白色風帆的表演藝術中心叫什麼？","opts":["維多利亞女王大廈","雪梨歌劇院","雪梨市政廳","澳洲國會大廈"],"exp":"雪梨歌劇院坐落在貝尼朗角，白色屋頂由一系列曲面結構組成。"},
    en: {"q":"Which performing arts center on Sydney Harbour has a roof resembling a cluster of white sails?","opts":["Queen Victoria Building","Sydney Opera House","Sydney Town Hall","Parliament House"],"exp":"The Sydney Opera House stands on Bennelong Point. A series of curved shells forms its distinctive roof."}
  },
  {
    id: "world-australia-misc", region: "australia", category: "misc", difficulty: "medium", ans: 0,
    zh: {"q":"澳洲國徽上，和袋鼠一起站在盾牌兩側的是哪一種鳥？","opts":["鴯鶓","笑翠鳥","奇異鳥","鴕鳥"],"exp":"袋鼠和鴯鶓都是澳洲原生動物，國徽中央的盾牌則代表六個州。"},
    en: {"q":"Which bird stands opposite a kangaroo on Australia’s coat of arms?","opts":["Emu","Kookaburra","Kiwi","Ostrich"],"exp":"The kangaroo and emu are native to Australia. The shield between them represents the six states."}
  },

  // newzealand
  {
    id: "world-newzealand-geo", region: "newzealand", category: "geo", difficulty: "hard", ans: 2,
    zh: {"q":"搭渡輪從威靈頓到皮克頓，會穿越紐西蘭南北兩島之間的哪一道海峽？","opts":["白令海峽","巴斯海峽","庫克海峽","托雷斯海峽"],"exp":"威靈頓位於北島南端，皮克頓則位於南島北部。"},
    en: {"q":"Which strait do ferries cross between Wellington and Picton, linking New Zealand’s North and South Islands?","opts":["Bering Strait","Bass Strait","Cook Strait","Torres Strait"],"exp":"Wellington sits at the southern end of the North Island, and Picton is in the north of the South Island."}
  },
  {
    id: "world-newzealand-history", region: "newzealand", category: "history", difficulty: "hard", ans: 2,
    zh: {"q":"1840 年，英國王室代表與毛利族首領在紐西蘭簽署了哪一份重要條約？","opts":["凡爾賽條約","羅馬條約","懷唐伊條約","烏特勒支條約"],"exp":"條約於 1840 年 2 月 6 日在懷唐伊首次簽署，這一天也是今日的懷唐伊日。"},
    en: {"q":"Which treaty did representatives of the British Crown and Māori chiefs first sign in New Zealand in 1840?","opts":["Treaty of Versailles","Treaty of Rome","Treaty of Waitangi","Treaty of Utrecht"],"exp":"The first signing took place at Waitangi on February 6, 1840. New Zealand marks that date as Waitangi Day."}
  },
  {
    id: "world-newzealand-food", region: "newzealand", category: "food", difficulty: "medium", ans: 1,
    zh: {"q":"參加毛利族傳統的 hāngī 餐會，食物是用什麼方式烹煮的？","opts":["用陶鍋在爐上慢燉","用地下土坑裡的熱石悶熟","用海鹽醃漬後風乾","用竹籤串起來直火烤"],"exp":"人們在土坑中放入燒熱的石頭和食物，覆蓋後利用熱氣慢慢悶熟。"},
    en: {"q":"At a traditional Māori hāngī, how is the food cooked?","opts":["In clay pots on a stove","In an earth oven with heated stones","By salting and air-drying","On bamboo skewers over a flame"],"exp":"Heated stones and food are placed in a pit, then covered so the trapped heat slowly cooks the meal."}
  },
  {
    id: "world-newzealand-culture", region: "newzealand", category: "culture", difficulty: "easy", ans: 0,
    zh: {"q":"紐西蘭全黑隊在國際橄欖球賽前常演出哪種毛利族傳統舞蹈？","opts":["哈卡（haka）","呼拉舞（hula）","佛朗明哥（flamenco）","探戈（tango）"],"exp":"哈卡結合吟誦、踏步和肢體動作，除了賽前迎戰，也可用於歡迎或致敬。"},
    en: {"q":"Which Māori performance do New Zealand’s All Blacks often give before international rugby matches?","opts":["Haka","Hula","Flamenco","Tango"],"exp":"Haka combines chanting with rhythmic movement. It can express a challenge, a welcome or respect."}
  },
  {
    id: "world-newzealand-landmark", region: "newzealand", category: "landmark", difficulty: "medium", ans: 0,
    zh: {"q":"想在天空塔的戶外高空平台體驗 SkyWalk，要去哪座紐西蘭城市？","opts":["奧克蘭","皇后鎮","威靈頓","基督城"],"exp":"天空塔位在奧克蘭市中心，參加 SkyWalk 可以沿著塔外高空平台行走。"},
    en: {"q":"Which New Zealand city offers a SkyWalk around the outside of its Sky Tower?","opts":["Auckland","Queenstown","Wellington","Christchurch"],"exp":"Auckland’s Sky Tower stands in the city center. SkyWalk takes visitors around an elevated platform outside the tower."}
  },
  {
    id: "world-newzealand-misc", region: "newzealand", category: "misc", difficulty: "easy", ans: 0,
    zh: {"q":"紐西蘭人常自稱 Kiwis，這個暱稱源自什麼？","opts":["一種不會飛的鳥","一種綠色果肉的水果","一種銀色蕨類","一種海洋哺乳動物"],"exp":"奇異鳥是紐西蘭特有的鳥類，紐西蘭人的暱稱比水果的英文商品名 kiwifruit 更早出現。"},
    en: {"q":"New Zealanders often call themselves Kiwis. What inspired the nickname?","opts":["A flightless bird","A green-fleshed fruit","A silver fern","A marine mammal"],"exp":"The kiwi is a bird native only to New Zealand. The nickname for New Zealanders predates the fruit’s marketing name, kiwifruit."}
  },

  // canada
  {
    id: "world-canada-geo", region: "canada", category: "geo", difficulty: "easy", ans: 0,
    zh: {"q":"從溫哥華港出海，往西駛過溫哥華島外海，會進入哪片大洋？","opts":["太平洋","北極海","大西洋","印度洋"],"exp":"溫哥華島位於加拿大西岸，面向太平洋。溫哥華市則在海峽另一側的北美大陸上。"},
    en: {"q":"Which ocean lies just west of Vancouver Island?","opts":["Pacific Ocean","Arctic Ocean","Atlantic Ocean","Indian Ocean"],"exp":"Vancouver Island faces the Pacific off Canada's west coast. The city of Vancouver sits across the strait on the mainland."}
  },
  {
    id: "world-canada-history", region: "canada", category: "history", difficulty: "hard", ans: 1,
    zh: {"q":"1867 年加拿大聯邦成立時，在位的英國君主是誰？","opts":["愛德華七世","維多利亞女王","伊莉莎白一世","喬治六世"],"exp":"維多利亞女王在位期間，安大略、魁北克、新斯科細亞和新布朗斯維克四省在 1867 年組成加拿大聯邦。"},
    en: {"q":"Who was the British monarch at the time of Canadian Confederation in 1867?","opts":["Edward VII","Queen Victoria","Elizabeth I","George VI"],"exp":"During Queen Victoria's reign, Ontario, Quebec, Nova Scotia and New Brunswick came together in 1867 to form Canada."}
  },
  {
    id: "world-canada-food", region: "canada", category: "food", difficulty: "medium", ans: 0,
    zh: {"q":"在魁北克點一份經典 poutine，薯條和肉汁上還少了哪一樣？","opts":["起司凝乳塊","培根碎","酸奶油","酥炸洋蔥"],"exp":"經典 poutine 在薯條上鋪起司凝乳塊，再淋熱肉汁。新鮮凝乳塊咬起來還會吱吱作響。"},
    en: {"q":"A classic Quebec poutine has fries and gravy. What's the third essential ingredient?","opts":["Cheese curds","Bacon bits","Sour cream","Fried onions"],"exp":"Classic poutine layers cheese curds over fries and tops them with hot gravy. Fresh curds can squeak as you bite into them."}
  },
  {
    id: "world-canada-culture", region: "canada", category: "culture", difficulty: "hard", ans: 1,
    zh: {"q":"小說《清秀佳人》裡，紅髮安妮住的綠屋位於加拿大哪座島？","opts":["溫哥華島","愛德華王子島","巴芬島","紐芬蘭島"],"exp":"作者露西・莫德・蒙哥馬利在愛德華王子島長大，島上的鄉間景色也走進了安妮的故事。"},
    en: {"q":"In Anne of Green Gables, which Canadian island is home to Green Gables?","opts":["Vancouver Island","Prince Edward Island","Baffin Island","Newfoundland"],"exp":"Author L. M. Montgomery grew up on Prince Edward Island and drew on its countryside for Anne's adventures."}
  },
  {
    id: "world-canada-landmark", region: "canada", category: "landmark", difficulty: "easy", ans: 1,
    zh: {"q":"想登上加拿大國家電視塔（CN Tower）俯瞰安大略湖，該去哪座城市？","opts":["卡加利","多倫多","蒙特婁","渥太華"],"exp":"CN Tower 矗立在多倫多市中心，從觀景台可以眺望安大略湖和多倫多群島。"},
    en: {"q":"Which city should you visit for a view of Lake Ontario from the CN Tower?","opts":["Calgary","Toronto","Montreal","Ottawa"],"exp":"The CN Tower rises over downtown Toronto. Its observation decks look out over Lake Ontario and the Toronto Islands."}
  },
  {
    id: "world-canada-misc", region: "canada", category: "misc", difficulty: "medium", ans: 3,
    zh: {"q":"加拿大冬季運動轉播中，選手拿刷子在滑行的花崗岩石塊前方猛刷冰面。這是哪項運動？","opts":["冰上曲棍球","競速滑冰","雪車","冰壺"],"exp":"冰壺選手刷冰可以改變冰壺滑行的距離和彎曲程度，讓它更接近靶心。"},
    en: {"q":"On Canadian winter sports TV, players sweep the ice ahead of a sliding granite stone. What are they playing?","opts":["Ice hockey","Speed skating","Bobsleigh","Curling"],"exp":"In curling, sweeping influences how far the stone travels and how much it curls on its way toward the target."}
  },

  // usa
  {
    id: "world-usa-geo", region: "usa", category: "geo", difficulty: "hard", ans: 0,
    zh: {"q":"美國亞利桑那州的大峽谷，主要是哪條河流長期切割形成的？","opts":["科羅拉多河","密蘇里河","密西西比河","哈德遜河"],"exp":"科羅拉多河經過漫長歲月向下切割岩層，形成了今天深邃的大峽谷。"},
    en: {"q":"Which river carved the Grand Canyon in Arizona?","opts":["Colorado River","Missouri River","Mississippi River","Hudson River"],"exp":"Over millions of years, the Colorado River cut down through layers of rock to form the Grand Canyon."}
  },
  {
    id: "world-usa-history", region: "usa", category: "history", difficulty: "hard", ans: 3,
    zh: {"q":"1773 年，北美殖民地的抗議者把大批茶葉扔進哪座城市的港口？","opts":["巴爾的摩","費城","紐約","波士頓"],"exp":"這就是波士頓茶葉事件。抗議者登上商船，把茶葉倒入海中，反對英國的茶葉政策。"},
    en: {"q":"In 1773, protesters in the American colonies dumped chests of tea into which city's harbor?","opts":["Baltimore","Philadelphia","New York","Boston"],"exp":"In the Boston Tea Party, protesters boarded ships and threw tea into the harbor to challenge British tea policy."}
  },
  {
    id: "world-usa-food", region: "usa", category: "food", difficulty: "medium", ans: 3,
    zh: {"q":"哪座美國城市以深盤披薩聞名，餅皮沿烤盤邊緣高高立起，能盛進厚厚的餡料？","opts":["西雅圖","邁阿密","丹佛","芝加哥"],"exp":"芝加哥深盤披薩用深烤盤製作，常把起司放在底層，再將番茄醬汁鋪在最上面。"},
    en: {"q":"Which US city is famous for deep-dish pizza with a tall crust that holds thick layers of filling?","opts":["Seattle","Miami","Denver","Chicago"],"exp":"Chicago deep-dish pizza bakes in a high-sided pan, often with cheese near the bottom and tomato sauce on top."}
  },
  {
    id: "world-usa-culture", region: "usa", category: "culture", difficulty: "medium", ans: 3,
    zh: {"q":"路易斯安那州的紐奧良常被稱為哪種音樂的搖籃？","opts":["雷鬼樂","嘻哈","龐克搖滾","爵士樂"],"exp":"紐奧良的非裔美國音樂家融合藍調、散拍樂和銅管樂隊等傳統，發展出早期爵士樂。"},
    en: {"q":"New Orleans, Louisiana, is often called the birthplace of which musical genre?","opts":["Reggae","Hip-hop","Punk rock","Jazz"],"exp":"Black musicians in New Orleans drew on blues, ragtime and brass band traditions to develop early jazz."}
  },
  {
    id: "world-usa-landmark", region: "usa", category: "landmark", difficulty: "easy", ans: 1,
    zh: {"q":"紐約港的自由女神像是哪個國家送給美國的禮物？","opts":["英國","法國","荷蘭","義大利"],"exp":"自由女神像是法國人民送給美國的禮物，由法國雕塑家巴托迪設計，1886 年在紐約揭幕。"},
    en: {"q":"Which country gave the Statue of Liberty in New York Harbor to the United States?","opts":["The United Kingdom","France","The Netherlands","Italy"],"exp":"A gift from the people of France, the statue was designed by French sculptor Frédéric Auguste Bartholdi and unveiled in New York in 1886."}
  },
  {
    id: "world-usa-misc", region: "usa", category: "misc", difficulty: "easy", ans: 0,
    zh: {"q":"1969 年阿波羅 11 號登月時，哪位美國太空人最先踏上月球表面？","opts":["尼爾・阿姆斯壯","約翰・葛倫","巴茲・艾德林","麥可・柯林斯"],"exp":"阿姆斯壯率先踏上月球，接著是艾德林。柯林斯則駕駛指令艙繞月飛行。"},
    en: {"q":"Which US astronaut was the first to step onto the Moon during Apollo 11 in 1969?","opts":["Neil Armstrong","John Glenn","Buzz Aldrin","Michael Collins"],"exp":"Armstrong stepped out first, followed by Aldrin. Collins stayed in lunar orbit aboard the command module."}
  },

  // mexico
  {
    id: "world-mexico-geo", region: "mexico", category: "geo", difficulty: "medium", ans: 3,
    zh: {"q":"墨西哥度假勝地坎昆位於猶加敦半島東北岸，面向哪片海？","opts":["白令海","地中海","珊瑚海","加勒比海"],"exp":"坎昆坐落在猶加敦半島東北端，沿著加勒比海岸往南還能到達圖盧姆。"},
    en: {"q":"Which sea laps the beaches of Cancún on Mexico's Yucatán Peninsula?","opts":["Bering Sea","Mediterranean Sea","Coral Sea","Caribbean Sea"],"exp":"Cancún sits on the northeastern tip of the Yucatán Peninsula. Follow the Caribbean coast south and you'll reach Tulum."}
  },
  {
    id: "world-mexico-history", region: "mexico", category: "history", difficulty: "hard", ans: 0,
    zh: {"q":"今日墨西哥城的中心，曾是阿茲特克帝國的哪座都城？","opts":["特諾奇提特蘭","提卡爾","庫斯科","蒙特阿爾班"],"exp":"特諾奇提特蘭建在特斯科科湖的島上，今天在墨西哥城市中心仍能看到大神廟遺址。"},
    en: {"q":"Which Aztec capital once stood at the heart of what is now Mexico City?","opts":["Tenochtitlan","Tikal","Cusco","Monte Albán"],"exp":"Tenochtitlan was built on an island in Lake Texcoco. The ruins of its main temple, the Templo Mayor, are still visible in central Mexico City."}
  },
  {
    id: "world-mexico-food", region: "mexico", category: "food", difficulty: "easy", ans: 2,
    zh: {"q":"要做一碗墨西哥沾醬 guacamole，先把哪種水果的果肉壓成泥？","opts":["芒果","木瓜","酪梨","芭樂"],"exp":"Guacamole 以熟酪梨為主角，常加入萊姆汁、辣椒、洋蔥或香菜調味。"},
    en: {"q":"Which fruit do you mash to make the base of Mexican guacamole?","opts":["Mango","Papaya","Avocado","Guava"],"exp":"Guacamole starts with ripe avocado, often seasoned with lime juice, chilies, onion or cilantro."}
  },
  {
    id: "world-mexico-culture", region: "mexico", category: "culture", difficulty: "hard", ans: 2,
    zh: {"q":"墨西哥亡靈節的祭壇上，常用哪種鮮橘色花朵的花瓣鋪出迎接親人的小徑？","opts":["薰衣草","茉莉花","萬壽菊","繡球花"],"exp":"墨西哥人稱這種萬壽菊為 cempasúchil。依照傳統，鮮豔的花色和香氣能引領逝去的親人回家。"},
    en: {"q":"On Mexico's Day of the Dead, the bright orange petals of which flower often form paths to family altars?","opts":["Lavender","Jasmine","Marigold","Hydrangea"],"exp":"These marigolds are known as cempasúchil. In this tradition, their vivid color and scent help guide departed loved ones home."}
  },
  {
    id: "world-mexico-landmark", region: "mexico", category: "landmark", difficulty: "easy", ans: 2,
    zh: {"q":"墨西哥奇琴伊察古城裡的羽蛇神金字塔，屬於哪個古文明的遺跡？","opts":["古羅馬文明","印加文明","馬雅文明","古埃及文明"],"exp":"奇琴伊察是馬雅古城，城中的階梯金字塔供奉羽蛇神庫庫爾坎，也被稱為 El Castillo。"},
    en: {"q":"The Pyramid of Kukulcán at Chichén Itzá in Mexico belongs to which ancient civilization?","opts":["Ancient Roman","Inca","Maya","Ancient Egyptian"],"exp":"Chichén Itzá was a Maya city. Its stepped pyramid, also called El Castillo, was dedicated to the feathered serpent deity Kukulcán."}
  },
  {
    id: "world-mexico-misc", region: "mexico", category: "misc", difficulty: "medium", ans: 2,
    zh: {"q":"墨西哥鈍口螈俗稱「六角恐龍」，牠頭部兩側像羽毛的構造是什麼？","opts":["耳朵","觸角","外鰓","胸鰭"],"exp":"墨西哥鈍口螈是兩棲類，通常成年後仍保留外鰓，能從水中吸收氧氣。"},
    en: {"q":"What are the feathery structures on either side of a Mexican axolotl's head?","opts":["Ears","Antennae","External gills","Pectoral fins"],"exp":"The axolotl is an amphibian that usually keeps its external gills into adulthood. The gills absorb oxygen from water."}
  },

  // peru
  {
    id: "world-peru-geo", region: "peru", category: "geo", difficulty: "easy", ans: 0,
    zh: {"q":"從秘魯首都利馬往東前進，翻越哪座山脈後就能一路下到亞馬遜低地？","opts":["安地斯山脈","洛磯山脈","阿帕拉契山脈","阿爾卑斯山脈"],"exp":"秘魯西側是太平洋沿岸，安地斯山脈縱貫中部，往東則是亞馬遜盆地。"},
    en: {"q":"Heading east from Lima, Peru, which mountain range do you cross before descending into the Amazon lowlands?","opts":["Andes","Rockies","Appalachians","Alps"],"exp":"Peru stretches from the Pacific coast in the west across the Andes to the Amazon Basin in the east."}
  },
  {
    id: "world-peru-history", region: "peru", category: "history", difficulty: "medium", ans: 0,
    zh: {"q":"西班牙人抵達南美洲之前，印加帝國的首都位於今天秘魯的哪座城市？","opts":["庫斯科","伊基托斯","阿雷基帕","利馬"],"exp":"庫斯科曾是印加帝國的政治與宗教中心，從這裡出發的道路連接了帝國各地。"},
    en: {"q":"Before the Spanish conquest, which city in present-day Peru was the capital of the Inca Empire?","opts":["Cusco","Iquitos","Arequipa","Lima"],"exp":"Cusco was the political and religious center of the Inca Empire. Roads linked the capital to distant regions of the empire."}
  },
  {
    id: "world-peru-food", region: "peru", category: "food", difficulty: "easy", ans: 1,
    zh: {"q":"秘魯料理 ceviche 的招牌酸味，主要來自哪一種醃汁？","opts":["鳳梨汁","萊姆汁","葡萄汁","蘋果汁"],"exp":"經典秘魯 ceviche 將魚肉拌入新鮮萊姆汁，常搭配紅洋蔥和辣椒。"},
    en: {"q":"Which juice gives classic Peruvian ceviche its signature tang?","opts":["Pineapple juice","Lime juice","Grape juice","Apple juice"],"exp":"Classic Peruvian ceviche combines fish with fresh lime juice, often adding red onion and chilies."}
  },
  {
    id: "world-peru-culture", region: "peru", category: "culture", difficulty: "hard", ans: 3,
    zh: {"q":"哪一種語言曾在印加帝國廣泛使用，今天仍能在秘魯安地斯山區聽到？","opts":["因紐特語","納瓦特爾語","毛利語","克丘亞語"],"exp":"印加帝國促進了克丘亞語的傳播。今天，秘魯許多安地斯山區社群仍在日常生活中使用它。"},
    en: {"q":"Which language was widely used in the Inca Empire and is still spoken in the Peruvian Andes?","opts":["Inuktitut","Nahuatl","Māori","Quechua"],"exp":"The Inca Empire helped spread Quechua. Today, many communities in the Peruvian Andes still use it in everyday life."}
  },
  {
    id: "world-peru-landmark", region: "peru", category: "landmark", difficulty: "hard", ans: 2,
    zh: {"q":"從空中俯瞰秘魯南部沙漠，可以看到蜂鳥、猴子和蜘蛛等巨大地畫。這處遺址叫什麼？","opts":["馬丘比丘","昌昌古城","納斯卡線","印加聖谷"],"exp":"納斯卡線的創作者移除地表深色石礫，露出下方較淺的土層，畫出巨大線條與圖案。"},
    en: {"q":"From the air over southern Peru, you can spot a giant hummingbird, monkey and spider etched into the desert. What is this site called?","opts":["Machu Picchu","Chan Chan","Nazca Lines","Sacred Valley"],"exp":"The makers of the Nazca Lines moved dark surface stones aside to reveal lighter ground, creating enormous lines and figures."}
  },
  {
    id: "world-peru-misc", region: "peru", category: "misc", difficulty: "medium", ans: 1,
    zh: {"q":"在秘魯山區常見的羊駝，和下列哪種動物同屬一科？","opts":["山羊","駱駝","綿羊","鹿"],"exp":"羊駝和駱駝都屬於駱駝科，南美洲的美洲駝也是這個家族的成員。"},
    en: {"q":"Which animal belongs to the same family as the alpacas of the Peruvian highlands?","opts":["Goat","Camel","Sheep","Deer"],"exp":"Alpacas and camels are both camelids. South America's llamas belong to the same family."}
  },

  // brazil
  {
    id: "world-brazil-geo", region: "brazil", category: "geo", difficulty: "easy", ans: 3,
    zh: {"q":"亞馬遜河向東流過巴西，最後注入哪片大洋？","opts":["太平洋","印度洋","北極海","大西洋"],"exp":"亞馬遜河發源於安地斯山區，橫越南美洲北部，在巴西北部的大西洋沿岸出海。"},
    en: {"q":"After flowing east across Brazil, which ocean does the Amazon River empty into?","opts":["Pacific Ocean","Indian Ocean","Arctic Ocean","Atlantic Ocean"],"exp":"The Amazon rises in the Andes, crosses northern South America and reaches the Atlantic on Brazil's northern coast."}
  },
  {
    id: "world-brazil-history", region: "brazil", category: "history", difficulty: "medium", ans: 0,
    zh: {"q":"1822 年，巴西宣布脫離哪個歐洲國家獨立？","opts":["葡萄牙","荷蘭","法國","西班牙"],"exp":"巴西在 1822 年脫離葡萄牙獨立，之後由佩德羅一世擔任巴西帝國的首位皇帝。"},
    en: {"q":"In 1822, Brazil declared independence from which European country?","opts":["Portugal","The Netherlands","France","Spain"],"exp":"Brazil declared independence from Portugal in 1822. Pedro I became the first emperor of Brazil."}
  },
  {
    id: "world-brazil-food", region: "brazil", category: "food", difficulty: "hard", ans: 0,
    zh: {"q":"巴西里約風格的 feijoada 燉肉，通常用哪種豆子熬出深色湯汁？","opts":["黑豆","鷹嘴豆","綠豆","白腰豆"],"exp":"里約風格的 feijoada 用黑豆和各式肉類慢燉，常搭配白飯、炒青菜和柳橙片。"},
    en: {"q":"Which beans give a Rio-style Brazilian feijoada its dark broth?","opts":["Black beans","Chickpeas","Mung beans","White kidney beans"],"exp":"Rio-style feijoada slowly simmers black beans with assorted meats. Common sides include rice, sautéed greens and orange slices."}
  },
  {
    id: "world-brazil-culture", region: "brazil", category: "culture", difficulty: "easy", ans: 1,
    zh: {"q":"里約熱內盧嘉年華的遊行隊伍以舞校為單位競演，主角是哪種巴西舞蹈和音樂？","opts":["佛朗明哥","森巴","探戈","華爾滋"],"exp":"里約的森巴學校會圍繞年度主題，結合鼓隊、舞蹈、華麗服裝和大型花車演出。"},
    en: {"q":"Which Brazilian dance and music style takes center stage when schools compete in Rio's Carnival parade?","opts":["Flamenco","Samba","Tango","Waltz"],"exp":"Rio's samba schools build their parades around a theme each year, bringing together drum sections, dancers, elaborate costumes and floats."}
  },
  {
    id: "world-brazil-landmark", region: "brazil", category: "landmark", difficulty: "medium", ans: 2,
    zh: {"q":"巴西著名的救世基督像張開雙臂，從科科瓦多山俯瞰哪座城市？","opts":["聖保羅","薩爾瓦多","里約熱內盧","巴西利亞"],"exp":"救世基督像矗立在里約熱內盧的科科瓦多山頂，從山上也能眺望瓜納巴拉灣。"},
    en: {"q":"From the summit of Mount Corcovado, the statue of Christ the Redeemer overlooks which Brazilian city?","opts":["São Paulo","Salvador","Rio de Janeiro","Brasília"],"exp":"Christ the Redeemer stands atop Corcovado in Rio de Janeiro, with views across the city and Guanabara Bay."}
  },
  {
    id: "world-brazil-misc", region: "brazil", category: "misc", difficulty: "hard", ans: 0,
    zh: {"q":"哪位巴西足球傳奇曾隨國家隊在 1958、1962 和 1970 年三度贏得世界盃？","opts":["比利","羅納迪尼奧","卡卡","羅納度"],"exp":"比利第一次捧起世界盃時才 17 歲。他在 1958 年決賽對瑞典的比賽中踢進兩球。"},
    en: {"q":"Which Brazilian football legend won the World Cup with Brazil in 1958, 1962 and 1970?","opts":["Pelé","Ronaldinho","Kaká","Ronaldo"],"exp":"Pelé was only 17 when he first lifted the World Cup. He scored twice against Sweden in the 1958 final."}
  },

  // southafrica
  {
    id: "world-southafrica-geo", region: "southafrica", category: "geo", difficulty: "medium", ans: 2,
    zh: {"q":"沿著南非海岸從西往東旅行，會先後看到哪兩片大洋？","opts":["大西洋、太平洋","太平洋、印度洋","大西洋、印度洋","印度洋、大西洋"],"exp":"南非西岸面向大西洋，東岸面向印度洋。兩洋的地理分界通常劃在厄加勒斯角。"},
    en: {"q":"Traveling along South Africa's coast from west to east, which two oceans will you see in order?","opts":["Atlantic, then Pacific","Pacific, then Indian","Atlantic, then Indian","Indian, then Atlantic"],"exp":"South Africa faces the Atlantic in the west and the Indian Ocean in the east. Cape Agulhas marks the conventional boundary between them."}
  },
  {
    id: "world-southafrica-history", region: "southafrica", category: "history", difficulty: "easy", ans: 0,
    zh: {"q":"1994 年南非舉行首次不分種族的全國民主選舉後，誰出任總統？","opts":["納爾遜・曼德拉","戴斯蒙・屠圖","F. W. 戴克拉克","塔博・姆貝基"],"exp":"曼德拉在 1994 年就任南非首位黑人總統，象徵南非結束種族隔離制度後邁向民主。"},
    en: {"q":"Who became president after South Africa's first multiracial democratic national election in 1994?","opts":["Nelson Mandela","Desmond Tutu","F. W. de Klerk","Thabo Mbeki"],"exp":"Mandela took office in 1994 as South Africa's first Black president, marking the country's transition from apartheid to democracy."}
  },
  {
    id: "world-southafrica-food", region: "southafrica", category: "food", difficulty: "medium", ans: 2,
    zh: {"q":"南非朋友週末邀你參加 braai，你最可能看到大家怎麼準備餐點？","opts":["放入滾油中酥炸","用鹽水長時間醃漬","在炭火或柴火上燒烤","用竹蒸籠蒸熟"],"exp":"在南非，braai 既指生火燒烤，也指大家聚在火爐旁聊天、分享食物的聚會。"},
    en: {"q":"A South African friend invites you to a weekend braai. How will the food most likely be cooked?","opts":["Deep-fried in oil","Cured in brine","Grilled over coals or wood","Steamed in bamboo baskets"],"exp":"In South Africa, a braai means both cooking over a fire and gathering with friends or family to share the meal."}
  },
  {
    id: "world-southafrica-culture", region: "southafrica", category: "culture", difficulty: "hard", ans: 3,
    zh: {"q":"南非的曼德拉和屠圖常談到 ubuntu。這個詞所代表的理念最接近哪一句話？","opts":["個人的成功高於一切","凡事都該獨自完成","財富決定一個人的價值","人與人彼此成就"],"exp":"Ubuntu 強調人與人之間的連結，以及關懷、尊重和相互扶持的重要。"},
    en: {"q":"Mandela and Tutu often spoke of ubuntu in South Africa. Which idea best captures its meaning?","opts":["Personal success comes first","Everyone should do everything alone","Wealth determines a person's worth","Our humanity comes through one another"],"exp":"Ubuntu emphasizes how people depend on one another and the importance of compassion, respect and mutual support."}
  },
  {
    id: "world-southafrica-landmark", region: "southafrica", category: "landmark", difficulty: "easy", ans: 3,
    zh: {"q":"南非開普敦哪座山以平坦寬闊的山頂聞名，雲霧覆蓋山頂時像鋪上了一張桌布？","opts":["獅頭山","吉力馬札羅山","肯亞山","桌山"],"exp":"桌山的平頂是開普敦的代表景觀。濕空氣沿山坡上升冷卻後，會在山頂形成一層雲。"},
    en: {"q":"Which Cape Town mountain has a broad, flat summit that sometimes wears a cloud ‘tablecloth’?","opts":["Lion's Head","Mount Kilimanjaro","Mount Kenya","Table Mountain"],"exp":"Table Mountain's flat top dominates the Cape Town skyline. Moist air rises up the slope and cools, forming a blanket of cloud."}
  },
  {
    id: "world-southafrica-misc", region: "southafrica", category: "misc", difficulty: "hard", ans: 2,
    zh: {"q":"南非球迷為暱稱「跳羚」（Springboks）的國家隊加油時，看的是哪種運動？","opts":["足球","板球","十五人制橄欖球","曲棍球"],"exp":"跳羚是南部非洲的一種羚羊，也是南非男子十五人制橄欖球國家隊的隊徽和暱稱。"},
    en: {"q":"When South African fans cheer for the national team nicknamed the Springboks, which sport are they watching?","opts":["Football (soccer)","Cricket","Rugby union","Field hockey"],"exp":"The springbok, an antelope native to southern Africa, gives South Africa's men's rugby union team its nickname and emblem."}
  }
];
