/* ============================================================================
   Taiwan Trivia King — Original Bilingual Question Bank (120 Questions)
   Coverage: 20 regions × 6 categories = 120 questions exactly
   Difficulties: 40 easy, 40 medium, 40 hard
   Answer index balance: 30 each of 0, 1, 2, 3
   ============================================================================ */

window.TAIWAN_QUESTIONS = [
  // -------------------- 1. TAIPEI (台北) --------------------
  {
    id: "tw-001", region: "taipei", category: "landmark", difficulty: "easy", ans: 0,
    zh: { q: "台北 101 大樓設計成一節一節的外型，主要靈感來自哪種植物？", opts: ["竹子", "松樹", "榕樹", "甘蔗"], exp: "台北 101 每八層為一個結構單元，外觀取材自竹子「節節高升」的意象，也呼應台灣傳統文化中的堅韌與成長。" },
    en: { q: "Taipei 101's stacked, segmented exterior was primarily inspired by which plant?", opts: ["Bamboo", "Pine tree", "Banyan tree", "Sugarcane"], exp: "Built in eight-floor modules, Taipei 101 resembles rising bamboo stalks—symbolizing growth, resilience, and upward progress in traditional culture." }
  },
  {
    id: "tw-002", region: "taipei", category: "geo", difficulty: "medium", ans: 1,
    zh: { q: "陽明山國家公園以豐富的火山地熱景觀聞名，其最高峰是哪一座山？", opts: ["大屯山", "七星山", "紗帽山", "面天山"], exp: "七星山海拔約 1,120 公尺，是陽明山國家公園也是台北市的最高峰，山頂附近可見硫氣孔與箭竹草原。" },
    en: { q: "Known for its volcanic and geothermal scenery, which peak is the highest in Yangmingshan National Park?", opts: ["Mt. Datun", "Mt. Qixing", "Mt. Shamao", "Mt. Miantian"], exp: "Standing at about 1,120 meters, Mt. Qixing (Seven Star Mountain) is the tallest peak in both Yangmingshan National Park and Taipei City." }
  },
  {
    id: "tw-003", region: "taipei", category: "history", difficulty: "medium", ans: 2,
    zh: { q: "台北市著名的古蹟「北門」在清代台北府城的正式名稱是什麼？", opts: ["麗正門", "景福門", "承恩門", "重熙門"], exp: "北門正式名稱為「承恩門」，意指「承接皇恩」，是目前台北府城五座城門中唯一完整保留清代閩南式建築原貌的城門。" },
    en: { q: "What is the formal Qing-dynasty name of Taipei's historic North Gate (Beimen)?", opts: ["Lizheng Gate", "Jingfu Gate", "Cheng'en Gate", "Chongxi Gate"], exp: "Officially named Cheng'en Gate ('Receiving Imperial Grace'), North Gate is the only remaining Taipei city gate preserved in its original Qing-era style." }
  },
  {
    id: "tw-004", region: "taipei", category: "food", difficulty: "easy", ans: 3,
    zh: { q: "台北「饒河街觀光夜市」入口處緊鄰哪一座知名廟宇，旁邊的胡椒餅總是排滿人潮？", opts: ["龍山寺", "行天宮", "保安宮", "松山慈祐宮"], exp: "饒河街觀光夜市東側緊鄰松山慈祐宮，入口的炭烤胡椒餅是許多本地人與觀光客的必吃小吃。" },
    en: { q: "Which famous temple stands right next to the main entrance of Taipei's Raohe Street Night Market, near its iconic pepper bun stall?", opts: ["Longshan Temple", "Xingtian Temple", "Bao'an Temple", "Songshan Ciyou Temple"], exp: "Songshan Ciyou Temple anchors the eastern entrance of Raohe Night Market, where long queues form nightly for charcoal-baked pepper buns (hujiaobing)." }
  },
  {
    id: "tw-005", region: "taipei", category: "culture", difficulty: "hard", ans: 0,
    zh: { q: "大稻埕「台北霞海城隍廟」除了祈求平安，最聞名海內外的是供奉哪位神明以保佑姻緣？", opts: ["月下老人", "註生娘娘", "魁星爺", "文昌帝君"], exp: "霞海城隍廟以月下老人靈驗著稱，每年吸引大量國內外旅客前來祈求良緣。" },
    en: { q: "Beyond the City God, which deity draws visitors from around the world to Dadaocheng's Taipei Xia-Hai City God Temple for love and marriage?", opts: ["Yue Lao (Matchmaker God)", "Zhusheng Niangniang", "Kui Xing", "Wenchang Dijun"], exp: "Xia-Hai City God Temple is famous nationwide and abroad for Yue Lao, the Taoist god of marriage and romance." }
  },
  {
    id: "tw-006", region: "taipei", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "台北捷運哪一條路線在早期曾是台灣鐵路局的「淡水線」改建而成，並沿著舊鐵道走廊興建？", opts: ["板南線", "淡水信義線", "松山新店線", "中和新蘆線"], exp: "台鐵淡水線於 1988 年停駛，原路基改建為今天的捷運淡水信義線北段，於 1997 年正式通車。" },
    en: { q: "Which Taipei MRT line was converted from the former Taiwan Railways Tamsui branch line along its historic corridor?", opts: ["Bannan (Blue) Line", "Tamsui-Xinyi (Red) Line", "Songshan-Xindian (Green) Line", "Zhonghe-Xinlu (Orange) Line"], exp: "The old railway Tamsui line closed in 1988 and its right-of-way was rebuilt into the northern section of today's Red Line, opening in 1997." }
  },

  // -------------------- 2. NEW TAIPEI (新北) --------------------
  {
    id: "tw-007", region: "newtaipei", category: "geo", difficulty: "easy", ans: 2,
    zh: { q: "新北市萬里區的野柳地質公園裡，最著名的海蝕蕈狀岩地標叫什麼名字？", opts: ["龍頭岩", "燭台石", "女王頭", "豆腐岩"], exp: "女王頭因差異侵蝕形成宛如側臉仰望的女王輪廓，是野柳地質公園最具代表性的自然景觀。" },
    en: { q: "What is the name of the iconic mushroom-shaped coastal rock formation in New Taipei's Yehliu Geopark?", opts: ["Dragon Head Rock", "Candlestick Rock", "Queen's Head", "Tofu Rock"], exp: "Sculpted by wind and sea erosion, the Queen's Head resembles the profile of a regal woman and is Yehliu Geopark's most recognizable landmark." }
  },
  {
    id: "tw-008", region: "newtaipei", category: "history", difficulty: "easy", ans: 3,
    zh: { q: "新北市瑞芳區的九份與金瓜石，在十九世紀末至二十世紀初曾因開採什麼礦產而繁榮一時？", opts: ["硫磺", "大理石", "翡翠", "金礦"], exp: "九份與金瓜石曾是東亞著名的產金聚落，留下悲情城市電影取景地與黃金博物館等歷史資產。" },
    en: { q: "Jiufen and Jinguashi in New Taipei's Ruifang District boomed in the late 19th and early 20th centuries thanks to mining what resource?", opts: ["Sulfur", "Marble", "Jade", "Gold"], exp: "Once thriving gold-mining towns, Jiufen and Jinguashi preserve rich mining heritage alongside misty mountain alleyways and the Gold Museum." }
  },
  {
    id: "tw-009", region: "newtaipei", category: "food", difficulty: "medium", ans: 0,
    zh: { q: "新北市淡水區著名的傳統點心「阿給」，名稱其實源自日語中哪一種食材的簡稱？", opts: ["油炸豆腐皮", "魚漿", "冬粉", "甜麵醬"], exp: "「阿給」源自日語「油揚げ（abura-age）」，做法是將油豆腐挖空填入冬粉後再以魚漿封口蒸熟。" },
    en: { q: "The name of Tamsui's signature street dish 'A-gei' comes from the Japanese word for which ingredient?", opts: ["Fried tofu pouch", "Fish paste", "Glass noodles", "Sweet bean sauce"], exp: "'A-gei' is short for the Japanese 'abura-age' (fried tofu). The pouch is stuffed with glass noodles, sealed with fish paste, and steamed." }
  },
  {
    id: "tw-010", region: "newtaipei", category: "culture", difficulty: "easy", ans: 1,
    zh: { q: "新北市平溪區每年元宵節最著名的傳統民俗活動，是大家一起寫下心願後施放什麼？", opts: ["水燈", "天燈", "風箏", "竹筏"], exp: "平溪天燈節名列全球知名的節慶體驗，早期天燈是用來報平安的信號，如今演變成祈福活動。" },
    en: { q: "What glowing paper object do visitors write wishes on and release into the sky during New Taipei's annual Pingxi Lantern Festival?", opts: ["Water lanterns", "Sky lanterns", "Kites", "Bamboo floats"], exp: "Originally used as safety signals by local villagers, Pingxi's sky lanterns have evolved into one of Taiwan's most iconic Lantern Festival traditions." }
  },
  {
    id: "tw-011", region: "newtaipei", category: "landmark", difficulty: "medium", ans: 2,
    zh: { q: "新北市鶯歌區以什麼傳統工藝產業聞名全台，並設有知名的博物館？", opts: ["玻璃工藝", "木雕工藝", "陶瓷工藝", "竹編工藝"], exp: "鶯歌老街與新北市立鶯歌陶瓷博物館是台灣重要的陶瓷重鎮，早期以燒製日用陶器與磁磚著稱。" },
    en: { q: "New Taipei's Yingge District is famous across Taiwan for which craft industry and its dedicated museum?", opts: ["Glassblowing", "Woodcarving", "Ceramics & pottery", "Bamboo weaving"], exp: "Yingge Old Street and the New Taipei City Yingge Ceramics Museum celebrate the town's long history of pottery, kilns, and tile-making." }
  },
  {
    id: "tw-012", region: "newtaipei", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "新北市坪林區以哪一種半球形輕發酵茶聞名，常被視為台灣代表性的清香茶款之一？", opts: ["東方美人茶", "日月潭紅茶", "木柵鐵觀音", "文山包種茶"], exp: "文山包種茶主產於坪林等地，茶湯金黃蜜綠、花香清雅，與凍頂烏龍並稱「北包種、南烏龍」。" },
    en: { q: "Pinglin District in New Taipei is celebrated for which lightly oxidized, floral-scented Taiwanese tea?", opts: ["Oriental Beauty", "Sun Moon Lake Black Tea", "Muzha Tieguanyin", "Wenshan Baozhong"], exp: "Wenshan Baozhong tea from Pinglin is prized for its bright golden-green liquor and delicate floral aroma—often paired in proverb with southern Oolong." }
  },

  // -------------------- 3. KEELUNG (基隆) --------------------
  {
    id: "tw-013", region: "keelung", category: "food", difficulty: "medium", ans: 0,
    zh: { q: "基隆廟口夜市常見的招牌小吃「鼎邊趖」，名稱中的「鼎」指的是哪一種廚具？", opts: ["大鐵鍋", "蒸籠", "陶甕", "研缽"], exp: "台語「鼎」就是鍋子；製作鼎邊趖時會把米漿沿著滾燙大鍋邊緣淋下，蒸煮滑落形成Q彈米皮。" },
    en: { q: "In Keelung's famous night market dish 'Dingbian Cuo' (rice sheet soup), what cooking vessel does 'ding' refer to in Taiwanese?", opts: ["Large wok / pot", "Bamboo steamer", "Clay jar", "Mortar"], exp: "'Ding' means wok in Taiwanese Hokkien. Rice batter is poured around the hot rim of a giant wok so thin ribbons steam and slide into the broth." }
  },
  {
    id: "tw-014", region: "keelung", category: "geo", difficulty: "medium", ans: 1,
    zh: { q: "基隆市外海有一座外型像巨大烏龜或鯨魚背的火山島嶼，常成為攝影愛好者的地標，它是？", opts: ["龜山島", "基隆嶼", "和平島", "棉花嶼"], exp: "基隆嶼是一座拔海而起的安山岩火山島，距基隆港約 3.3 公里，是基隆最鮮明的海上地標（龜山島則位於宜蘭外海）。" },
    en: { q: "Which steep volcanic islet rises offshore from Keelung Harbor as one of northern Taiwan's signature coastal landmarks?", opts: ["Guishan Island", "Keelung Islet", "Heping Island", "Mianhua Islet"], exp: "Keelung Islet sits about 3.3 km off Keelung Harbor and is famous for its sheer cliffs and lighthouse trail (Turtle Island lies off Yilan instead)." }
  },
  {
    id: "tw-015", region: "keelung", category: "history", difficulty: "hard", ans: 2,
    zh: { q: "基隆市哪一座砲台建於清法戰爭之後，入口處仍留有台灣首任巡撫劉銘傳題寫的「北門鎖鑰」？", opts: ["白米甕砲台", "大武崙砲台", "二沙灣砲台", "槓子寮砲台"], exp: "二沙灣砲台又稱「海門天險」，是國定古蹟，見證了清代北台灣海防與清法戰爭歷史。" },
    en: { q: "Which historic Keelung fortress bears the stone inscription 'Lock and Key of the North Gate' after the Sino-French War?", opts: ["Baimiweng Fort", "Dawulun Fort", "Ershawan Fort", "Gangziliao Fort"], exp: "Also known as Haimen Tianxian ('Natural Barrier of the Sea Gate'), Ershawan Fort was strengthened under Governor Liu Ming-chuan in the late 1800s." }
  },
  {
    id: "tw-016", region: "keelung", category: "culture", difficulty: "medium", ans: 3,
    zh: { q: "「雞籠中元祭」是台灣歷史最悠久的民俗祭典之一，活動最後會在望海巷海邊施放什麼？", opts: ["蜂炮", "炸寒單", "天燈", "水燈頭"], exp: "雞籠中元祭起源於清代漳泉械鬥後的族群和解，由各姓氏宗親會輪值主普，並在農曆七月十四晚間放水燈祈福。" },
    en: { q: "During Taiwan's historic Keelung Ghost Festival (Zhongyuan Festival), what ceremonial items are released into the sea at Wanghaixiang?", opts: ["Beehive fireworks", "Firecracker chairs", "Sky lanterns", "Water lanterns"], exp: "Founded to foster harmony among rival clan groups in the 19th century, the festival features clan parades and floating water lanterns at sea." }
  },
  {
    id: "tw-017", region: "keelung", category: "landmark", difficulty: "hard", ans: 0,
    zh: { q: "近年在社群媒體爆紅、整排建築塗上繽紛馬卡龍色調的基隆打卡景點位於哪裡？", opts: ["正濱漁港彩色屋", "八斗子車站", "情人湖公園", "外木山海灘"], exp: "正濱漁港是日治時期台灣第一大港，岸邊一排彩繪漁屋讓港灣搖身成為熱門觀光與攝影地標。" },
    en: { q: "Which revitalized Keelung waterfront became famous for its row of brightly painted pastel-colored harbor houses?", opts: ["Zhengbin Fishing Port", "Badouzi Station", "Lovers' Lake Park", "Waimushan Beach"], exp: "Once Taiwan's largest fishing port in the Japanese era, Zhengbin Fishing Port's rainbow-painted facades are now a beloved photo spot." }
  },
  {
    id: "tw-018", region: "keelung", category: "misc", difficulty: "easy", ans: 1,
    zh: { q: "因為東北季風帶來豐沛地形雨，基隆長期以來擁有哪一個著名的氣候綽號？", opts: ["風城", "雨港", "火燒島", "霧都"], exp: "基隆秋冬常迎向潮濕東北季風，一年降雨日數相當高，因此被稱為「雨港」或「雨都」。" },
    en: { q: "Due to abundant year-round rain from the northeast monsoon, what weather nickname has Keelung long carried?", opts: ["Windy City", "Rainy Harbor", "Fire Island", "Fog Capital"], exp: "Keelung sits right where moist northeast winds hit coastal hills, earning it the enduring moniker 'Rainy Harbor' (or 'Rain City')." }
  },

  // -------------------- 4. TAOYUAN (桃園) --------------------
  {
    id: "tw-019", region: "taoyuan", category: "food", difficulty: "easy", ans: 2,
    zh: { q: "桃園市大溪區最聞名全台、且發展出老街伴手禮文化的傳統食品是什麼？", opts: ["牛舌餅", "太陽餅", "豆干", "麻糬"], exp: "大溪水質甘甜適合製豆，黑豆干與滷豆干聞名全台，也帶動當地木藝與老街觀光。" },
    en: { q: "Which traditional soy-based snack made Taoyuan's Daxi District famous nationwide as a souvenir stop?", opts: ["Ox-tongue pastry", "Sun cake", "Dried tofu (Dougan)", "Mochi"], exp: "Thanks to clean local water for soybean processing, Daxi's braised and smoked dried tofu (dougan) became a signature Taiwanese delicacy." }
  },
  {
    id: "tw-020", region: "taoyuan", category: "geo", difficulty: "medium", ans: 3,
    zh: { q: "桃園台地早期為了農業灌溉，在台地上開鑿了成千上萬口什麼特殊的水利景觀？", opts: ["堰塞湖", "地下水庫", "梯田水車", "埤塘"], exp: "桃園台地缺乏大河且多礫石層，先民築堤蓄水形成密布的「埤塘」，讓桃園贏得「千塘之鄉」的美稱。" },
    en: { q: "What traditional water-retention ponds once numbered in the thousands across the Taoyuan Tableland for irrigation?", opts: ["Barrier lakes", "Underground cisterns", "Waterwheels", "Farm ponds (Pitang)"], exp: "Because the plateau lacks major year-round rivers, early settlers built networks of irrigation ponds (pitang), earning Taoyuan the nickname 'Land of a Thousand Ponds'." }
  },
  {
    id: "tw-021", region: "taoyuan", category: "landmark", difficulty: "hard", ans: 0,
    zh: { q: "台灣規模最大的國際機場「台灣桃園國際機場」，位於桃園市哪一個行政區？", opts: ["大園區", "龜山區", "龍潭區", "楊梅區"], exp: "台灣桃園國際機場位於大園區，原稱中正國際機場，是台灣連結全球最重要的空中門戶。" },
    en: { q: "In which district of Taoyuan City is Taiwan's largest international gateway, Taoyuan International Airport, located?", opts: ["Dayuan District", "Guishan District", "Longtan District", "Yangmei District"], exp: "Located in coastal Dayuan District, Taiwan Taoyuan International Airport serves as the island's primary hub for international flights." }
  },
  {
    id: "tw-022", region: "taoyuan", category: "history", difficulty: "hard", ans: 1,
    zh: { q: "桃園大溪老街之所以擁有華麗的巴洛克式牌樓街屋，主要是日治時期哪一項政策推動所致？", opts: ["農業水利改革", "市區改正計畫", "皇民化運動", "鐵路電氣化"], exp: "大正年間實施市區改正，當地仕紳與商號競相打造融入中西吉祥圖案的巴洛克山牆牌樓。" },
    en: { q: "Which Japanese-era policy prompted Daxi's merchants to rebuild their shophouses with ornate Baroque-style facades?", opts: ["Irrigation reform", "Urban renewal plan (Shiku Kaisei)", "Cultural assimilation campaign", "Rail electrification"], exp: "During the 1910s–20s urban renewal plan, wealthy Daxi merchants blended Western Baroque gables with traditional auspicious Taiwanese motifs." }
  },
  {
    id: "tw-023", region: "taoyuan", category: "culture", difficulty: "medium", ans: 2,
    zh: { q: "桃園市復興區拉拉山除了盛產水蜜桃與巨木群，當地主要居住的是台灣哪一個原住民族？", opts: ["阿美族", "布農族", "泰雅族", "排灣族"], exp: "復興區是桃園唯一的原住民族行政區，居民以泰雅族為主，保留豐富的編織、狩獵與歲時文化。" },
    en: { q: "Which Taiwanese Indigenous people make up the primary community in Taoyuan's mountainous Fuxing District near Lalashan?", opts: ["Amis", "Bunun", "Atayal", "Paiwan"], exp: "Fuxing is Taoyuan's sole Indigenous district and a heartland of the Atayal people, known for weaving traditions, mountain ecology, and summer peaches." }
  },
  {
    id: "tw-024", region: "taoyuan", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "桃園市平鎮區與中壢區交界的「龍岡忠貞市場」，以哪一個地區移民帶來的米干與香料美食聞名？", opts: ["福建泉州", "廣東潮州", "越南胡志明", "雲南與緬甸"], exp: "1950 年代隨異域孤軍來台定居的滇緬軍眷，將米干、豌豆粉與大薄片等特色料理帶入龍岡地區。" },
    en: { q: "Zhongzhen Market in Taoyuan's Longgang area is famous for 'migan' rice noodles brought by immigrant communities from which region?", opts: ["Quanzhou, Fujian", "Chaozhou, Guangdong", "Southern Vietnam", "Yunnan and Myanmar"], exp: "Veterans and families resettled from the Yunnan–Myanmar border in the 1950s established Longgang's vibrant tradition of migan noodles and pea-flour dishes." }
  },

  // -------------------- 5. HSINCHU (新竹) --------------------
  {
    id: "tw-025", region: "hsinchu", category: "geo", difficulty: "easy", ans: 0,
    zh: { q: "新竹之所以被稱為「風城」，特別在每年秋冬常刮起強勁的哪一種風，也是米粉與柿餅的天然助力？", opts: ["九降風", "焚風", "龍捲風", "海陸風"], exp: "農曆九月過後南下的東北季風受地形狹管效應增強，被稱為「九降風」，乾燥強風正好適合日曬米粉與柿餅。" },
    en: { q: "Hsinchu is nicknamed 'Windy City' for the strong autumn winds known locally as what—ideal for drying rice noodles and persimmons?", opts: ["Ninth-Month Wind (Jiujiangfeng)", "Foehn wind", "Tornado", "Land breeze"], exp: "Arriving after the ninth lunar month, these dry, brisk northeast winds are channeled across Hsinchu's coast, naturally curing rice noodles and dried persimmons." }
  },
  {
    id: "tw-026", region: "hsinchu", category: "food", difficulty: "easy", ans: 1,
    zh: { q: "提到新竹最具代表性的兩樣傳統名產，常被合稱哪一對組合？", opts: ["臭豆腐與麵線", "貢丸與米粉", "肉圓與碗粿", "雞絲飯與蛋餅"], exp: "新竹貢丸口感彈牙、新竹米粉細滑Q韌，兩者搭配清甜大骨湯是新竹最有名的在地組合。" },
    en: { q: "Which classic pair of local specialties is most famously associated with Hsinchu?", opts: ["Stinky tofu & vermicelli", "Pork meatballs (Gongwan) & rice noodles", "Ba-wan & rice cake", "Shredded chicken rice & crepe"], exp: "Springy Hsinchu pork meatballs (gongwan) and silky sun-dried rice noodles (mifen) form the city's quintessential culinary duo." }
  },
  {
    id: "tw-027", region: "hsinchu", category: "history", difficulty: "medium", ans: 2,
    zh: { q: "新竹市中心圓環上的古蹟「迎曦門」，是清代哪一座古城目前唯一留存的城門？", opts: ["淡水城", "諸羅城", "竹塹城", "打狗城"], exp: "迎曦門是竹塹城東門，建於道光年間，現已成為新竹市民日常聚會與城市記憶的象徵。" },
    en: { q: "Yingxi Gate (East Gate), standing in the roundabout at central Hsinchu, is the sole surviving gate of which Qing-era walled town?", opts: ["Tamsui City", "Zhuluo City", "Zhuqian City", "Takao City"], exp: "Built in the 1820s, Yingxi Gate ('Welcoming the Dawn') is the last standing gate of historic Zhuqian, Hsinchu's earlier name." }
  },
  {
    id: "tw-028", region: "hsinchu", category: "culture", difficulty: "medium", ans: 3,
    zh: { q: "新竹縣北埔鄉與峨眉鄉最具代表性的發酵烏龍茶，因茶芽經小綠葉蟬吸食產生蜜香而享譽國際，它叫什麼？", opts: ["鐵觀音", "高山金萱", "碧螺春", "東方美人茶"], exp: "東方美人茶（又名白毫烏龍、膨風茶）需不噴灑農藥讓小綠葉蟬叮咬，沖泡後帶有熟果與蜂蜜香氣。" },
    en: { q: "Which renowned Hsinchu County oolong tea develops its honeyed, fruity aroma after tea leaves are nibbled by tiny green leafhoppers?", opts: ["Tieguanyin", "Jin Xuan High-Mountain Tea", "Biluochun", "Oriental Beauty (Dongfang Meiren)"], exp: "Grown without pesticides in Beipu and Emei, Oriental Beauty tea derives its signature muscatel and honey notes from leafhopper bites." }
  },
  {
    id: "tw-029", region: "hsinchu", category: "landmark", difficulty: "hard", ans: 0,
    zh: { q: "1980 年成立、帶動台灣半導體與資訊科技產業起飛的重要基地是哪一座園區？", opts: ["新竹科學園區", "軟體科技園區", "中科后里園區", "亞灣新創園"], exp: "新竹科學園區鄰近清華大學與陽明交通大學，是台灣高科技產業發展的關鍵搖籃。" },
    en: { q: "Which industrial park founded in 1980 catalyzed Taiwan's rise as a global semiconductor powerhouse?", opts: ["Hsinchu Science Park", "Nangang Software Park", "Central Taiwan Science Park", "Asia New Bay Innovation Park"], exp: "Adjacent to National Tsing Hua and National Yang Ming Chiao Tung universities, Hsinchu Science Park became the heart of Taiwan's chip industry." }
  },
  {
    id: "tw-030", region: "hsinchu", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "新竹市「新竹城隍廟」是台灣層級頗高的城隍信仰中心，其廟宇前聚集的傳統小吃攤與廟宇共同構成什麼特色？", opts: ["港邊漁市", "廟埕小吃聚落", "高山茶市", "火車站地下街"], exp: "新竹都城隍廟位階為「都城隍」，廟前廣場與周邊市場匯聚潤餅、炒米粉、肉圓與貢丸湯等老字號。" },
    en: { q: "Hsinchu's historic City God Temple is uniquely famous for its bustling courtyard filled with what?", opts: ["Fresh seafood auctions", "Classic street-food stalls", "High-mountain tea auctions", "Underground bookshops"], exp: "Surrounding the centuries-old Du Chenghuang Temple, the lively temple courtyard gathers iconic vendors serving spring rolls, ba-wan, and meatball soup." }
  },

  // -------------------- 6. MIAOLI (苗栗) --------------------
  {
    id: "tw-031", region: "miaoli", category: "landmark", difficulty: "hard", ans: 2,
    zh: { q: "苗栗三義鄉著名的「龍騰斷橋」（魚藤坪斷橋），是因 1935 年哪一場重大天然災害而斷裂成紅磚遺址？", opts: ["九二一大地震", "八七水災", "新竹—台中大地震", "賀伯颱風"], exp: "1935 年關刀山地震震斷舊山線龍騰橋，僅存的紅磚拱柱成為見證台灣鐵道與地震史的著名地標。" },
    en: { q: "Miaoli's iconic red-brick ruins of the Longteng Broken Bridge were shattered by which natural disaster in 1935?", opts: ["1999 Jiji Earthquake", "1959 August 7 Flood", "1935 Hsinchu–Taichung Earthquake", "Typhoon Herb"], exp: "Severed during the massive 1935 earthquake, the surviving brick arches now stand as a dramatic heritage monument along the Old Mountain Line." }
  },
  {
    id: "tw-032", region: "miaoli", category: "food", difficulty: "easy", ans: 3,
    zh: { q: "每年冬季到早春，許多台灣家庭會特地前往苗栗大湖鄉體驗哪一種水果的採果樂趣？", opts: ["水梨", "哈密瓜", "火龍果", "草莓"], exp: "大湖鄉氣候與砂質土壤適合草莓生長，擁有「草莓王國」稱號，也推出各式草莓加工產品。" },
    en: { q: "Which fruit draws crowds of families to Miaoli's Dahu Township every winter and early spring for pick-your-own farms?", opts: ["Asian pears", "Cantaloupes", "Dragon fruit", "Strawberries"], exp: "Dahu's cool winter valleys earn it the title 'Strawberry Kingdom,' making it Taiwan's premier destination for strawberry picking." }
  },
  {
    id: "tw-033", region: "miaoli", category: "culture", difficulty: "medium", ans: 0,
    zh: { q: "苗栗三義鄉以哪一項精緻傳統工藝聞名，並設有全台少見的專業博物館？", opts: ["木雕", "剪紙", "皮影戲", "漆器"], exp: "三義鄉早期盛產樟木，發展出極具盛名的木雕產業，三義木雕博物館展示豐富傳統與現代作品。" },
    en: { q: "Miaoli's Sanyi Township is renowned across Taiwan for which traditional craft, celebrated by its own specialized museum?", opts: ["Woodcarving", "Paper-cutting", "Shadow puppetry", "Lacquerware"], exp: "Building on abundant camphor wood historically harvested in the surrounding hills, Sanyi grew into Taiwan's premier woodcarving center." }
  },
  {
    id: "tw-034", region: "miaoli", category: "geo", difficulty: "hard", ans: 1,
    zh: { q: "苗栗泰安鄉與南庄鄉交界的山地地形多雲霧，而南庄地區除了客家聚落，也是台灣哪兩個原住民族共居的重要區域之一？", opts: ["排灣與魯凱", "賽夏與泰雅", "阿美與太魯閣", "鄒族與布農"], exp: "南庄向天湖每兩年舉辦的「賽夏族巴斯達隘（矮靈祭）」舉世聞名，周邊也有泰雅族部落分布。" },
    en: { q: "Alongside its Hakka heritage, Miaoli's Nanzhuang area is home to which two Indigenous peoples?", opts: ["Paiwan and Rukai", "Saisiyat and Atayal", "Amis and Truku", "Tsou and Bunun"], exp: "Nanzhuang's Xiangtian Lake hosts the Saisiyat people's sacred Pas-ta'ai festival, and Atayal communities also reside in the nearby mountains." }
  },
  {
    id: "tw-035", region: "miaoli", category: "history", difficulty: "medium", ans: 2,
    zh: { q: "苗栗三義鄉台鐵舊山線最高點、曾是台灣縱貫鐵路海拔最高的木造火車站是哪一站？", opts: ["泰安舊站", "崎頂車站", "勝興車站", "談文車站"], exp: "勝興車站海拔 402.326 公尺，站內設有紀念碑標示舊山線最高點，如今轉型為熱門鐵道自行車起點。" },
    en: { q: "Which wooden station on Miaoli's Old Mountain Line once stood as the highest point on Taiwan's Western Trunk railway?", opts: ["Old Tai'an Station", "Qiding Station", "Shengxing Station", "Tanwen Station"], exp: "Sitting at 402.326 meters above sea level, Shengxing Station now serves as a beloved heritage site and rail-bike starting point." }
  },
  {
    id: "tw-036", region: "miaoli", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "苗栗縣市常被稱為「客家大縣」，以下哪一項是最經典、常搭配豆干、魷魚與豬肉大火爆香的客家家常菜？", opts: ["三杯雞", "宮保雞丁", "滷肉飯", "客家小炒"], exp: "客家小炒運用祭祀後保存的魷魚、五花肉與芹菜蒜苗快炒，充分展現客家飲食鹹香耐放、下飯的智慧。" },
    en: { q: "Which classic Hakka stir-fry dish combines dried squid, pork belly, dried tofu, and celery in savory fragrant oil?", opts: ["Three-cup chicken", "Kung Pao chicken", "Braised pork rice", "Hakka stir-fry (Kejia Xiaochao)"], exp: "Born from preserving festive offerings, Hakka stir-fry balances chewy squid, savory pork, and crisp aromatics." }
  },

  // -------------------- 7. TAICHUNG (台中) --------------------
  {
    id: "tw-037", region: "taichung", category: "food", difficulty: "easy", ans: 0,
    zh: { q: "風靡全球的「珍珠奶茶」普遍認為發源於 1980 年代的哪一座城市？", opts: ["台中", "台北", "台南", "高雄"], exp: "台中多家茶館在 1980 年代將粉圓加入調味泡沫紅茶中，開創了風靡全世界的珍珠奶茶文化。" },
    en: { q: "Which Taiwanese city is widely credited as the birthplace of bubble tea (boba milk tea) in the 1980s?", opts: ["Taichung", "Taipei", "Tainan", "Kaohsiung"], exp: "Teahouses in Taichung pioneered adding chewy tapioca pearls to shaken iced milk tea in the 1980s, sparking a global phenomenon." }
  },
  {
    id: "tw-038", region: "taichung", category: "geo", difficulty: "easy", ans: 1,
    zh: { q: "位於台中清水區大甲溪出海口南側、夕陽時分能拍出「天空之鏡」倒影與整排白色風車的生態保護區是？", opts: ["七股潟湖", "高美濕地", "四草綠色隧道", "好美寮濕地"], exp: "高美濕地擁有豐富的泥質與沙質潮間帶生態，以及標誌性的木棧道與白色風力發電機群。" },
    en: { q: "Located south of the Dajia River mouth in Taichung, which coastal wetland is famous for mirror-like sunset reflections and white wind turbines?", opts: ["Qigu Lagoon", "Gaomei Wetlands", "Sicao Green Tunnel", "Haomeiliao Wetlands"], exp: "Gaomei Wetlands blends rich intertidal biodiversity with a winding wooden boardwalk framed by towering wind turbines." }
  },
  {
    id: "tw-039", region: "taichung", category: "landmark", difficulty: "medium", ans: 2,
    zh: { q: "台中七期重劃區內以流線曲牆「美聲涵洞」設計聞名、由建築師伊東豊雄操刀的文化地標是？", opts: ["衛武營藝術文化中心", "國立台灣美術館", "臺中國家歌劇院", "台北流行音樂中心"], exp: "臺中國家歌劇院採無樑柱曲牆結構，被國際媒體譽為極具挑戰性的現代建築作品。" },
    en: { q: "Designed by Pritzker laureate Toyo Ito with curving 'sound cave' walls, which landmark opened in Taichung's 7th Redevelopment Zone?", opts: ["Weiwuying Arts Center", "National Taiwan Museum of Fine Arts", "National Taichung Theater", "Taipei Music Center"], exp: "Built with seamless curved concrete walls and no conventional pillars, the National Taichung Theater is an icon of contemporary architecture." }
  },
  {
    id: "tw-040", region: "taichung", category: "history", difficulty: "hard", ans: 3,
    zh: { q: "位於台中霧峰區、清代台灣五大家族之一林家興建並擁有全台唯一福州式木構戲台「大花廳」的古蹟是？", opts: ["林本源園邸", "摘星山莊", "筱雲山莊", "霧峰林家宮保第園區"], exp: "霧峰林家宮保第園區見證清代至近代台灣史，其中「大花廳」精雕細琢的戲台是極珍貴的建築文化資產。" },
    en: { q: "Which historic Taichung estate built by the prominent Wufeng Lin family features a rare Fuzhou-style wooden theater hall?", opts: ["Lin Family Mansion (Banqiao)", "Zhaixing Villa", "Xiaoyun Villa", "Wufeng Lin Family Mansion (Gongbaodi)"], exp: "The Wufeng Lin Family Mansion's Grand Flower Hall features an ornate, elevated stage with an intricate octagonal caisson ceiling." }
  },
  {
    id: "tw-041", region: "taichung", category: "culture", difficulty: "medium", ans: 0,
    zh: { q: "每年農曆三月從台中大甲出發、長達九天八夜來回超過三百公里的全台最知名進香活動是？", opts: ["大甲鎮瀾宮媽祖遶境", "白沙屯媽祖進香", "北港迎媽祖", "鹿耳門聖母廟迎春"], exp: "大甲媽祖遶境橫跨台中、彰化、雲林與嘉義四縣市，是世界知名的宗教文化盛事。" },
    en: { q: "Which famous nine-day, 300+ km religious pilgrimage sets out every lunar March from Dajia in Taichung?", opts: ["Dajia Jenn Lann Temple Mazu Pilgrimage", "Baishatun Mazu Pilgrimage", "Beigang Mazu Procession", "Lu'ermen Spring Festival"], exp: "Spanning Taichung, Changhua, Yunlin, and Chiayi, the Dajia Mazu Pilgrimage is one of the largest annual folk processions in the world." }
  },
  {
    id: "tw-042", region: "taichung", category: "misc", difficulty: "easy", ans: 1,
    zh: { q: "台中最經典、外皮酥鬆且內餡由麥芽糖製成的傳統伴手禮是什麼？", opts: ["鳳梨酥", "太陽餅", "方塊酥", "綠豆椪"], exp: "太陽餅源於早年台中糕餅鋪改良的麥芽酥餅，至今仍是台中自由路最具代表性的名產。" },
    en: { q: "Which flaky, round pastry filled with sweet maltose syrup is Taichung's most iconic souvenir box?", opts: ["Pineapple cake", "Sun cake (Taiyangbing)", "Square cookie", "Mung bean pastry"], exp: "Crafted by Taichung bakeries along Ziyou Road, golden sun cakes have become synonymous with visiting the city." }
  },

  // -------------------- 8. CHANGHUA (彰化) --------------------
  {
    id: "tw-043", region: "changhua", category: "landmark", difficulty: "easy", ans: 2,
    zh: { q: "俯瞰彰化市區、落成於 1961 年且高達約 22 公尺的著名地標是哪一座？", opts: ["佛光山大佛", "指南宮大佛", "八卦山大佛", "中台禪寺大佛"], exp: "八卦山大佛為釋迦牟尼佛坐像，多年來一直是彰化人共同的童年記憶與城市地標。" },
    en: { q: "Completed in 1961, which towering seated Buddha statue overlooks downtown Changhua City?", opts: ["Fo Guang Shan Buddha", "Zhinan Temple Buddha", "Baguashan Great Buddha", "Chung Tai Chan Buddha"], exp: "Rising about 22 meters high on Mount Bagua, the Baguashan Great Buddha has been Changhua's signature skyline landmark for decades." }
  },
  {
    id: "tw-044", region: "changhua", category: "history", difficulty: "medium", ans: 3,
    zh: { q: "清代台灣曾有「一府、二鹿、三艋舺」的說法，其中排名第二繁榮的「二鹿」是指今天的哪裡？", opts: ["鹿野", "鹿谷", "蘆洲", "鹿港"], exp: "鹿港在清代憑藉對渡福建泉州的港口優勢成為中部商業文化重鎮，至今保有龍山寺、天后宮與老街古宅。" },
    en: { q: "In the Qing-era saying 'First Fu, Second Lu, Third Mengjia,' which historic Changhua port town is 'Lu'?", opts: ["Luye", "Lugu", "Luzhou", "Lukang"], exp: "Facing Quanzhou across the Taiwan Strait, Lukang thrived as a major port and cultural hub, preserving historic temples and brick lanes today." }
  },
  {
    id: "tw-045", region: "changhua", category: "food", difficulty: "easy", ans: 0,
    zh: { q: "彰化市民從早吃到晚的國民庶民小吃，是哪一種把豬肉滷得軟嫩入味、蓋在白飯上的料理？", opts: ["爌肉飯", "火雞肉飯", "羊肉燴飯", "旗魚鬆飯"], exp: "彰化爌肉飯以帶皮五花肉或腿庫滷至入口即化，從早餐、午餐到宵夜都能在彰化街頭吃到。" },
    en: { q: "Which beloved braised pork belly rice dish is eaten in Changhua from breakfast all the way to late-night snacks?", opts: ["Braised pork belly rice (Kongroufan)", "Turkey rice", "Lamb gravy rice", "Swordfish floss rice"], exp: "Changhua is famed for tender, soy-braised pork belly (or hock) served over hot rice around the clock." }
  },
  {
    id: "tw-046", region: "changhua", category: "geo", difficulty: "hard", ans: 1,
    zh: { q: "台灣本島中西部農業心臟「彰化平原」，主要是靠哪一條全台最長河流沖積而成？", opts: ["大甲溪", "濁水溪", "高屏溪", "曾文溪"], exp: "濁水溪全長約 186 公里，是台灣最長河流，挾帶的肥沃泥沙滋養了彰化與雲林的廣大農田。" },
    en: { q: "The fertile Changhua Plain in central Taiwan was primarily formed by sediment from which longest river in Taiwan?", opts: ["Dajia River", "Zhuoshui River", "Gaoping River", "Zengwen River"], exp: "At roughly 186 km, the Zhuoshui ('Turbid Water') River is Taiwan's longest river and nourishes both Changhua and Yunlin agriculture." }
  },
  {
    id: "tw-047", region: "changhua", category: "culture", difficulty: "medium", ans: 2,
    zh: { q: "鹿港老街許多傳統民宅因為面寬窄、進深長，常形成採光與通風獨特的狹長格局，俗稱什麼屋？", opts: ["石板屋", "干欄屋", "竹竿厝（長條街屋）", "土角厝"], exp: "鹿港街屋為方便商業沿街開店，演變成門面窄、進深長的「竹竿厝」，中庭設有天井引進光線與空氣。" },
    en: { q: "Historic shophouses in Lukang with narrow street fronts and very deep interiors divided by small courtyards are known as what?", opts: ["Slate houses", "Stilt houses", "Tube houses (Zhugancuo)", "Mud-brick cottages"], exp: "Built narrow to maximize valuable street frontage for merchants, Lukang's deep shophouses rely on inner courtyards for light and airflow." }
  },
  {
    id: "tw-048", region: "changhua", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "位於彰化市、台灣目前唯一仍完整保留並持續運作的國定古蹟鐵路調車設施是什麼？", opts: ["高鐵維修廠", "阿里山車庫", "基隆機務段", "彰化扇形車庫"], exp: "建於 1922 年的彰化扇形車庫擁有圓弧轉車台與十二股道，被譽為「火車頭旅館」。" },
    en: { q: "Built in 1922, what rare functioning railway heritage facility in Changhua City is affectionately called the 'Locomotive Hotel'?", opts: ["HSR Depot", "Alishan Shed", "Keelung Workshop", "Changhua Roundhouse"], exp: "Changhua Roundhouse is Taiwan's sole surviving operational semicircular engine shed, complete with a working central turntable." }
  },

  // -------------------- 9. NANTOU (南投) --------------------
  {
    id: "tw-049", region: "nantou", category: "geo", difficulty: "easy", ans: 0,
    zh: { q: "南投縣在台灣的行政區劃中，擁有哪一項全台灣各縣市裡獨一無二的特徵？", opts: ["唯一不靠海的縣市", "面積最小的縣市", "人口最多的縣市", "緯度最北的縣市"], exp: "南投縣位於台灣本島中央，四周皆被群山與其他縣市環繞，是台灣唯一不臨海的內陸縣。" },
    en: { q: "What geographic distinction makes Nantou County unique among all cities and counties in Taiwan?", opts: ["Only landlocked county", "Smallest area", "Largest population", "Northernmost latitude"], exp: "Surrounded entirely by mountains and neighboring counties at the heart of the island, Nantou is Taiwan's sole landlocked county." }
  },
  {
    id: "tw-050", region: "nantou", category: "landmark", difficulty: "easy", ans: 1,
    zh: { q: "位於南投魚池鄉、北側形似日輪而南側狀如彎月的台灣最大天然湖泊是什麼？", opts: ["七彩湖", "日月潭", "嘉明湖", "翠峰湖"], exp: "日月潭四周群山環繞並擁有環湖自行車道，是台灣極具代表性的自然勝景。" },
    en: { q: "Located in Yuchi Township, Nantou, which is Taiwan's largest natural freshwater lake, divided in shape like a sun and a crescent moon?", opts: ["Qicai Lake", "Sun Moon Lake", "Jiaming Lake", "Cuifeng Lake"], exp: "Ringed by forested mountains and scenic cycling paths, Sun Moon Lake is one of Taiwan's most iconic natural destinations." }
  },
  {
    id: "tw-051", region: "nantou", category: "culture", difficulty: "medium", ans: 2,
    zh: { q: "日月潭地區最具代表性、傳統服飾與漆黑牙齒習俗或逐白鹿傳說聞名的台灣原住民族是？", opts: ["雅美族", "噶瑪蘭族", "邵族", "卑南族"], exp: "邵族世代居於日月潭畔，傳說祖先追逐一頭白鹿翻山越嶺而發現這片豐饒的湖泊。" },
    en: { q: "Which Indigenous group has lived along the shores of Sun Moon Lake for generations, famously guided there in legend by a white deer?", opts: ["Tao (Yami)", "Kavalan", "Thao", "Puyuma"], exp: "According to Thao oral history, ancestors chasing a white deer over the mountains discovered the sparkling waters of Sun Moon Lake." }
  },
  {
    id: "tw-052", region: "nantou", category: "food", difficulty: "medium", ans: 3,
    zh: { q: "南投魚池鄉除了日月潭風光，最著名的特色紅茶品種「台茶 18 號」被暱稱為什麼？", opts: ["白毫烏龍", "碧螺春", "金萱", "紅玉紅茶"], exp: "台茶 18 號是台灣本土野生山茶與緬甸大葉種配育而成，帶有淡淡肉桂與薄荷清香，被譽為「紅玉」。" },
    en: { q: "What jewel-inspired name is given to Nantou Yuchi's prized Taiwan Tea No. 18 black tea, known for notes of cinnamon and mint?", opts: ["Baihao Oolong", "Biluochun", "Jin Xuan", "Ruby Black Tea (Hongyu)"], exp: "Bred from native wild Taiwanese tea and Burmese Assam leaves, TTES #18 is celebrated worldwide as Ruby Black Tea." }
  },
  {
    id: "tw-053", region: "nantou", category: "history", difficulty: "hard", ans: 0,
    zh: { q: "南投竹山鎮的紫南宮香火鼎盛，信眾最常排隊向土地公辦理哪一項知名的祈福活動？", opts: ["借發財金", "放水燈", "搶孤", "燒王船"], exp: "紫南宮以「借發財金」聞名全台，許多信眾會在一年內還金並多添香油錢答謝土地公庇佑。" },
    en: { q: "At Nantou's famed Zinan Temple, what unique financial blessing tradition draws massive lines of devotees to the Earth God?", opts: ["Borrowing 'fortune money' (Seed cash)", "Floating lanterns", "Climbing greased poles", "Boat burning"], exp: "Worshippers borrow NT$600 in blessed 'fortune money' as symbolic startup capital and return to repay it with gratitude a year later." }
  },
  {
    id: "tw-054", region: "nantou", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "位於南投仁愛鄉合歡山上的公路制高點「武嶺」，海拔高達 3,275 公尺，它擁有什麼稱號？", opts: ["亞洲最高鐵路車站", "台灣公路最高點", "東亞最深峽谷點", "台灣最東極點"], exp: "武嶺位於台 14 甲線，是台灣乃至東南亞著名的公路制高點，冬季偶有降雪吸引民眾賞雪。" },
    en: { q: "Standing at 3,275 meters on Hehuanshan in Nantou, what landmark record does Wuling hold in Taiwan?", opts: ["Highest train station", "Highest paved road pass", "Deepest gorge", "Easternmost point"], exp: "Wuling Pass along Provincial Highway 14A is the highest point accessible by public paved road in Taiwan." }
  },

  // -------------------- 10. YUNLIN (雲林) --------------------
  {
    id: "tw-055", region: "yunlin", category: "culture", difficulty: "easy", ans: 2,
    zh: { q: "雲林虎尾鎮被譽為哪一項台灣傳統表演藝術的故鄉，還孕育出聞名國際的霹靂與金光家族？", opts: ["歌仔戲", "皮影戲", "布袋戲", "客家山歌"], exp: "雲林虎尾是台灣布袋戲重鎮，並設有「雲林布袋戲館」，黃海岱、黃俊雄家族推動了台灣布袋戲電視化。" },
    en: { q: "Huwei Township in Yunlin is celebrated as the hometown of which iconic Taiwanese performing art?", opts: ["Taiwanese opera", "Shadow puppetry", "Glove puppetry (Budaixi)", "Hakka mountain songs"], exp: "Yunlin is the heartland of Taiwanese glove puppetry (budaixi), home to legendary puppet troupes and the Yunlin Hand Puppet Museum." }
  },
  {
    id: "tw-056", region: "yunlin", category: "food", difficulty: "easy", ans: 3,
    zh: { q: "雲林古坑鄉因氣候與山坡條件適宜，在日治時期即有種植紀錄，至今以哪一種香醇飲品聞名全台？", opts: ["高粱酒", "冬瓜茶", "青草茶", "台灣咖啡"], exp: "古坑鄉被稱為「台灣咖啡原鄉」，華山地區遍布景觀咖啡廳與在地莊園烘焙咖啡。" },
    en: { q: "Yunlin's mountainous Gukeng Township is famously known across Taiwan for growing which aromatic roasted beverage?", opts: ["Sorghum liquor", "Winter melon tea", "Herbal tea", "Taiwanese coffee"], exp: "First cultivated there during the Japanese era, Gukeng is affectionately called the 'hometown of Taiwanese coffee.'" }
  },
  {
    id: "tw-057", region: "yunlin", category: "history", difficulty: "medium", ans: 0,
    zh: { q: "橫跨濁水溪連接彰化溪州與雲林西螺、曾是遠東第一大橋並以鮮紅鋼架著稱的經典橋梁是？", opts: ["西螺大橋", "鵬灣跨海大橋", "關渡大橋", "情人橋"], exp: "西螺大橋於 1953 年通車，全長近兩公里，紅色的桁架鋼骨長年是台灣中南部交通與歷史象徵。" },
    en: { q: "Completed in 1953 across the Zhuoshui River, which bright red steel-truss bridge links Changhua and Yunlin?", opts: ["Xiluo Bridge", "Pengwan Bridge", "Guandu Bridge", "Lover's Bridge"], exp: "Once the longest highway bridge in the Far East at nearly 2 km, the iconic red Xiluo Bridge remains a beloved symbol of central Taiwan." }
  },
  {
    id: "tw-058", region: "yunlin", category: "landmark", difficulty: "medium", ans: 1,
    zh: { q: "雲林北港朝天宮香火鼎盛，它主要供奉哪一位被譽為海上守護神與台灣民間信仰核心的神明？", opts: ["關聖帝君", "天上聖母（媽祖）", "保生大帝", "玄天上帝"], exp: "北港朝天宮俗稱「北港媽祖廟」，是台灣歷史悠久且極具影響力的媽祖信仰中心之一。" },
    en: { q: "Yunlin's historic Beigang Chaotian Temple is one of Taiwan's most influential shrines dedicated to which sea goddess?", opts: ["Guan Yu", "Mazu", "Baosheng Dadi", "Xuantian Shangdi"], exp: "Founded in the 17th century, Beigang Chaotian Temple is a vital pilgrimage center honoring Mazu, Goddess of the Sea." }
  },
  {
    id: "tw-059", region: "yunlin", category: "geo", difficulty: "hard", ans: 2,
    zh: { q: "雲林西螺鎮除了醬油與大橋，還因位於濁水溪下游平原擁有肥沃土壤與優良灌溉而盛產哪一種高品質主食？", opts: ["蕎麥", "燕麥", "濁水米（稻米）", "馬鈴薯"], exp: "濁水溪沖積扇帶來的豐富礦物質與黏土質土壤，孕育出香甜Q彈、享譽全台的「西螺米」。" },
    en: { q: "Enriched by mineral-laden sediment from the Zhuoshui River, Xiluo in Yunlin is prized nationwide for producing what staple crop?", opts: ["Buckwheat", "Oats", "Rice (Xiluo / Zhuoshui rice)", "Potatoes"], exp: "Xiluo's fertile alluvial soil and river irrigation yield plump, fragrant rice alongside its famous traditionally brewed soy sauce." }
  },
  {
    id: "tw-060", region: "yunlin", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "雲林虎尾鎮仍保存全台少數在冬季製糖期間會載運甘蔗的小火車鐵道，它隸屬於哪一座百年糖廠？", opts: ["橋頭糖廠", "善化糖廠", "蒜頭糖廠", "虎尾糖廠"], exp: "虎尾糖廠是目前台灣極少數仍維持「五分車」載運原料甘蔗的糖廠，製糖季街道常瀰漫甜香。" },
    en: { q: "Which century-old sugar mill in Yunlin is one of the very few in Taiwan where narrow-gauge cane trains still run seasonally?", opts: ["Qiaotou Sugar Factory", "Shanhua Sugar Factory", "Suantou Sugar Factory", "Huwei Sugar Factory"], exp: "Each winter during the crushing season, Huwei Sugar Factory's vintage trains haul fresh sugarcane through the town amid a sweet caramel aroma." }
  },

  // -------------------- 11. CHIAYI (嘉義) --------------------
  {
    id: "tw-061", region: "chiayi", category: "food", difficulty: "easy", ans: 0,
    zh: { q: "走到嘉義市街道幾乎轉角就能看到一間老店，當地最具代表性的國民美食是什麼？", opts: ["火雞肉飯", "生煎包", "牛肉湯", "米粉湯"], exp: "嘉義火雞肉飯淋上香氣撲鼻的雞油、醬汁與油蔥酥，搭配爽脆黃蘿蔔，是當地最著名的代表料理。" },
    en: { q: "Found on nearly every corner in Chiayi City, which savory bowl topped with shallots and glossy drippings is the city's signature dish?", opts: ["Turkey rice (Huojiroufan)", "Pan-fried buns", "Beef soup", "Thick rice noodle soup"], exp: "Tender shredded turkey served over steamed rice with fragrant poultry oil, soy glaze, and crispy shallots defines Chiayi comfort food." }
  },
  {
    id: "tw-062", region: "chiayi", category: "landmark", difficulty: "easy", ans: 1,
    zh: { q: "嘉義縣阿里山以「五奇」聞名，一般是指日出、雲海、晚霞、神木以及哪一項經典體驗？", opts: ["溫泉", "森林鐵路（小火車）", "瀑布", "珊瑚礁"], exp: "阿里山林業鐵路為世界知名的登山鐵道之一，以之字形折返路線與螺旋路段攀升穿梭雲霧林。" },
    en: { q: "Alishan's 'Five Wonders' include sunrise, sea of clouds, sunset, giant cypress trees, and which historic transport icon?", opts: ["Hot springs", "Forest Railway", "Waterfalls", "Coral reefs"], exp: "Using switchbacks and spiral loops to climb from tropical plains to misty peaks, the Alishan Forest Railway is a celebrated engineering feat." }
  },
  {
    id: "tw-063", region: "chiayi", category: "geo", difficulty: "medium", ans: 2,
    zh: { q: "一條橫跨地球北半球的重要緯線正好穿過嘉義水上鄉，當地還建有太陽館作為紀念，這條線是？", opts: ["赤道", "本初子午線", "北回歸線", "南回歸線"], exp: "北緯 23.5 度的北回歸線標誌著熱帶與副熱帶交界，嘉義水上鄉設有知名的北回歸線太陽館。" },
    en: { q: "Which major latitude line passes right through Shuishang Township in Chiayi County, marked by a landmark solar museum?", opts: ["Equator", "Prime Meridian", "Tropic of Cancer", "Tropic of Capricorn"], exp: "At 23.5°N, the Tropic of Cancer divides Taiwan's tropical and subtropical zones, celebrated by Chiayi's Tropic of Cancer Solar Exploration Center." }
  },
  {
    id: "tw-064", region: "chiayi", category: "history", difficulty: "hard", ans: 3,
    zh: { q: "1931 年代表台灣闖進日本甲子園總決賽、締造熱血傳奇的「嘉農（KANO）」棒球隊，出自今天的哪一所學校前身？", opts: ["台南一中", "嘉義高中", "高雄中學", "國立嘉義大學"], exp: "日治時期的嘉義農林學校（嘉農）由漢人、日本與原住民球員組成，勇奪甲子園亞軍，故事更被拍成知名電影《KANO》。" },
    en: { q: "The legendary 1931 KANO baseball team that amazed Japan's Koshien tournament grew out of the predecessor to which Chiayi institution?", opts: ["Tainan First Senior High", "Chiayi Senior High", "Kaohsiung Senior High", "National Chiayi University"], exp: "Chiayi Agriculture and Forestry School's multi-ethnic team won runner-up at Koshien in 1931—immortalized in Taiwan's beloved film 'KANO.'" }
  },
  {
    id: "tw-065", region: "chiayi", category: "culture", difficulty: "medium", ans: 0,
    zh: { q: "嘉義地區世代居住在阿里山周邊、傳統以紅黑服飾與庫巴（男子會所）文化聞名的原住民族是？", opts: ["鄒族", "卑南族", "泰雅族", "賽夏族"], exp: "鄒族主要分布於嘉義阿里山鄉，其傳統男子會所「庫巴（Kuba）」與祭典「戰祭（Mayasvi）」是極珍貴的文化資產。" },
    en: { q: "Which Indigenous people of Chiayi's Alishan region maintain the sacred 'Kuba' men's meeting hall and the Mayasvi festival?", opts: ["Tsou", "Puyuma", "Atayal", "Saisiyat"], exp: "The Tsou people have long stewarded the forests of Alishan, centering village governance and rites in the thatched Kuba hall." }
  },
  {
    id: "tw-066", region: "chiayi", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "嘉義市因早年是阿里山檜木伐採與集散中心，城市裡保存大量日式木構建築與檜木群落，因此擁有什麼美稱？", opts: ["糖都", "木都", "風城", "港都"], exp: "嘉義市在日治時期因林業興盛被稱為「木都」，如檜意森活村便是全台最大日式官舍木建築群。" },
    en: { q: "Because timber from Alishan flowed through the city for decades, leaving behind Hinoki Village and wooden heritage homes, Chiayi is nicknamed what?", opts: ["Sugar Capital", "City of Wood", "Windy City", "Harbor Capital"], exp: "As the historic hub for Alishan cypress lumber, Chiayi earned the title 'City of Wood' (Mudu), preserved today at Hinoki Village." }
  },

  // -------------------- 12. TAINAN (台南) --------------------
  {
    id: "tw-067", region: "tainan", category: "history", difficulty: "easy", ans: 2,
    zh: { q: "台南安平古堡的前身「熱蘭遮城」，是十七世紀哪一個歐洲國家在台灣建立的貿易據點？", opts: ["西班牙", "葡萄牙", "荷蘭", "英國"], exp: "荷蘭東印度公司於 1624 年在安平築起熱蘭遮城，成為當時台灣最早的行政與對外貿易中心。" },
    en: { q: "Anping Old Fort in Tainan stands on the site of Fort Zeelandia, built in the 17th century by which European power?", opts: ["Spain", "Portugal", "The Netherlands", "England"], exp: "Constructed by the Dutch East India Company starting in 1624, Fort Zeelandia served as Taiwan's earliest major trade fortress." }
  },
  {
    id: "tw-068", region: "tainan", category: "food", difficulty: "easy", ans: 3,
    zh: { q: "許多人到台南旅遊時會特地早起排隊、把溫體切片牛肉放入熱高湯瞬間燙熟的知名早餐是？", opts: ["魚丸湯", "四神湯", "酸辣湯", "牛肉湯"], exp: "台南因鄰近善化牛隻屠宰場，能迅速取得新鮮溫體牛，簡單沖燙高湯即可展現鮮甜肉質。" },
    en: { q: "Which iconic Tainan breakfast pours piping-hot broth directly over paper-thin slices of fresh local beef?", opts: ["Fish ball soup", "Four-herb soup", "Hot and sour soup", "Tainan beef soup"], exp: "Proximity to local ranches allows Tainan shops to serve unfrozen fresh beef that cooks right inside the steaming bowl." }
  },
  {
    id: "tw-069", region: "tainan", category: "landmark", difficulty: "medium", ans: 0,
    zh: { q: "台南哪一座創建於 1665 年、由鄭氏時期興建的廟學建築，被譽為「全台首學」？", opts: ["台南孔子廟", "赤崁樓", "大天后宮", "億載金城"], exp: "台南孔廟設立於明鄭時期（1665 年），是台灣最早的官立儒學學宮，大門上方懸掛「全臺首學」匾額。" },
    en: { q: "Founded in 1665 during the Kingdom of Tungning, which Tainan landmark bears the plaque 'First Academy of Taiwan'?", opts: ["Tainan Confucius Temple", "Chihkan Tower", "Grand Mazu Temple", "Eternal Golden Castle"], exp: "Built in 1665, the Tainan Confucius Temple was Taiwan's earliest official school and remains a serene red-walled cultural gem." }
  },
  {
    id: "tw-070", region: "tainan", category: "geo", difficulty: "medium", ans: 1,
    zh: { q: "每年秋冬，台南七股曾文溪口濕地迎來大量全球瀕危的珍稀候鳥過冬，它是哪一種鳥類？", opts: ["台灣藍鵲", "黑面琵鷺", "藍腹鷴", "帝雉"], exp: "台南七股濕地擁有豐富的魚蝦資源，是全球黑面琵鷺最主要的渡冬棲地之一。" },
    en: { q: "Every winter, which globally threatened migratory bird gathers in large flocks at Tainan's Qigu and Zengwen River estuary?", opts: ["Taiwan blue magpie", "Black-faced spoonbill", "Swinhoe's pheasant", "Mikado pheasant"], exp: "Qigu's coastal mudflats provide one of the world's most critical wintering habitats for the endangered black-faced spoonbill." }
  },
  {
    id: "tw-071", region: "tainan", category: "culture", difficulty: "hard", ans: 2,
    zh: { q: "台南鹽水區每年元宵節舉辦、名列世界三大民俗慶典之一且參與者須全副武裝的震撼活動是什麼？", opts: ["炸寒單", "放天燈", "鹽水蜂炮", "燒王船"], exp: "鹽水蜂炮源於早期祈求消除瘟疫的遶境儀式，數十萬支衝天炮齊發，成為台南最具震撼力的節慶。" },
    en: { q: "Participants wear full helmets and thick jackets during which exhilarating Lantern Festival tradition in Tainan's Yanshui District?", opts: ["Bombing Master Handan", "Sky lanterns", "Yanshui Beehive Fireworks", "King Boat burning"], exp: "Originally started to drive away an epidemic, Yanshui's beehive fireworks unleash cascades of crackling rockets into crowded streets." }
  },
  {
    id: "tw-072", region: "tainan", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "台南安平老街古宅屋頂或牆頭常能見到口咬雙劍、表情威猛的守護裝飾，當地人稱它為什麼？", opts: ["石敢當", "風獅爺", "蟾蜍公", "劍獅"], exp: "劍獅源於明鄭與清代水師盾牌上的獅面裝飾，居民掛於門額用以避邪鎮宅，成為安平獨特文化標誌。" },
    en: { q: "Above doors and walls in Tainan's historic Anping lanes, what fierce guardian mascot holding swords in its mouth protects homes?", opts: ["Shigandang stone", "Wind Lion God", "Lucky toad", "Sword Lion (Jianshi)"], exp: "Inspired by lions carved on Qing-era naval shields, Sword Lions became Anping's beloved talisman for warding off misfortune." }
  },

  // -------------------- 13. KAOHSIUNG (高雄) --------------------
  {
    id: "tw-073", region: "kaohsiung", category: "history", difficulty: "medium", ans: 0,
    zh: { q: "高雄在 1920 年代改名以前，舊稱源自當地原住民族語的哪一個地名？", opts: ["打狗", "諸羅", "雞籠", "洄瀾"], exp: "「打狗（Takau）」源自馬卡道族語中形容竹林的詞彙，1920 年日治行政區劃改制時取日語同音漢字「高雄」。" },
    en: { q: "Before being renamed in 1920, what was Kaohsiung's historic name—derived from an Indigenous Makatao word for bamboo groves?", opts: ["Takao (Dagou)", "Zhuluo", "Keelung", "Huilan"], exp: "Derived from 'Takau' ('bamboo forest'), the name was adapted in 1920 into the similarly pronounced Japanese/Chinese characters for Kaohsiung." }
  },
  {
    id: "tw-074", region: "kaohsiung", category: "landmark", difficulty: "easy", ans: 1,
    zh: { q: "位於高雄左營蓮池潭畔，傳統上講究「龍口入、虎口出」以祈求消災轉運的著名景點是？", opts: ["高雄流行音樂中心", "龍虎塔", "衛武營", "駁二藝術特區"], exp: "龍虎塔建於 1976 年，色彩鮮明且充滿民俗趣味，是許多國際旅客造訪高雄必拍的代表地標。" },
    en: { q: "At Kaohsiung's Lotus Pond, visitors traditionally enter through the dragon's mouth and exit the tiger's mouth at which landmark?", opts: ["Kaohsiung Music Center", "Dragon and Tiger Pagodas", "Weiwuying Center", "Pier-2 Art Center"], exp: "Built in 1976, the vivid twin Dragon and Tiger Pagodas symbolize turning bad fortune into good luck." }
  },
  {
    id: "tw-075", region: "kaohsiung", category: "geo", difficulty: "easy", ans: 2,
    zh: { q: "高雄是台灣著名的「港都」，其舊港倉儲區經過藝術再生後，變身為極受年輕人歡迎的文創景點是什麼？", opts: ["華山 1914", "松菸文創", "駁二藝術特區", "審計新村"], exp: "駁二藝術特區鄰近高雄港第二號接駁碼頭，結合舊倉庫、裝置藝術與輕軌景觀，成為南台灣文化亮點。" },
    en: { q: "Transformed from historic port warehouses beside the light rail, which vibrant waterfront hub anchors Kaohsiung's art scene?", opts: ["Huashan 1914", "Songshan Cultural Park", "Pier-2 Art Center", "Shenji New Village"], exp: "Named after the harbor's No. 2 pier, Pier-2 Art Center turned abandoned dockside depots into galleries, cafes, and outdoor sculptures." }
  },
  {
    id: "tw-076", region: "kaohsiung", category: "food", difficulty: "medium", ans: 3,
    zh: { q: "高雄美濃區是台灣南部重要的客家聚落，哪一種手工麵食以滑順扁平口感與油蔥香氣最具代表性？", opts: ["刀削麵", "陽春麵", "鍋燒意麵", "美濃粄條"], exp: "美濃粄條以在來米磨漿蒸製而成，無論乾拌油蔥或煮成湯麵都香氣十足。" },
    en: { q: "Which flat, slippery rice noodle dish topped with fried shallots is the signature Hakka specialty of Kaohsiung's Meinong District?", opts: ["Knife-cut noodles", "Plain wheat noodles", "Pot-boiled noodles", "Meinong Bantiao"], exp: "Steamed fresh from local rice batter, Meinong bantiao are prized for their chewy bite whether served in broth or tossed dry." }
  },
  {
    id: "tw-077", region: "kaohsiung", category: "culture", difficulty: "hard", ans: 0,
    zh: { q: "高雄美濃地區至今保存的哪一項傳統工藝，不僅實用遮陽擋雨，在客家文化中也象徵「圓滿」與「多子多孫」？", opts: ["油紙傘", "天燈", "交趾陶", "藺草帽"], exp: "「紙」與「子」諧音、傘形圓滿，美濃油紙傘長年是當地極具文化內涵的工藝與嫁妝象徵。" },
    en: { q: "In Kaohsiung's Meinong District, which handcrafted traditional craft symbolizes wholeness and family blessings in Hakka culture?", opts: ["Oil-paper umbrella", "Sky lantern", "Koji pottery", "Rush grass hat"], exp: "The word for paper sounds like 'children' and the round canopy symbolizes harmony, making Meinong oil-paper umbrellas treasured heirlooms." }
  },
  {
    id: "tw-078", region: "kaohsiung", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "高雄捷運美麗島站內，由義大利藝術家水仙大師創作、成為全球知名打卡景點的巨大彩繪玻璃穹頂叫什麼？", opts: ["星光大道", "光之穹頂", "彩虹天幕", "海洋之心"], exp: "「光之穹頂」由 4,500 片彩繪玻璃組成，以水、土、光、火演繹生命的誕生與輪迴。" },
    en: { q: "What is the name of the monumental stained-glass ceiling inside Kaohsiung's Formosa Boulevard MRT station?", opts: ["Starlight Avenue", "Dome of Light", "Rainbow Canopy", "Heart of the Ocean"], exp: "Created from 4,500 glass panels by Italian artist Narcissus Quagliata, the Dome of Light depicts human life through water, earth, light, and fire." }
  },

  // -------------------- 14. PINGTUNG (屏東) --------------------
  {
    id: "tw-079", region: "pingtung", category: "landmark", difficulty: "easy", ans: 2,
    zh: { q: "矗立在台灣本島最南端墾丁公園內、潔白塔身曾被譽為「東亞之光」的百年海防地標是？", opts: ["富貴角燈塔", "三貂角燈塔", "鵝鑾鼻燈塔", "漁翁島燈塔"], exp: "鵝鑾鼻燈塔建於 1883 年，早期甚至築有圍牆與槍眼以防禦，是台灣光力最強的燈塔之一。" },
    en: { q: "Standing at the southern tip of Taiwan's main island in Kenting, which white lighthouse was once hailed as the 'Light of East Asia'?", opts: ["Fuguijiao Lighthouse", "Sandiaojiao Lighthouse", "Eluanbi Lighthouse", "Yuwengdao Lighthouse"], exp: "Built in 1883, Eluanbi Lighthouse is uniquely fortified and guides ships passing between the South China Sea and the Pacific." }
  },
  {
    id: "tw-080", region: "pingtung", category: "food", difficulty: "easy", ans: 3,
    zh: { q: "每年春夏交界，屏東東港鎮以哪一種頂級深海漁獲聞名，總吸引大批饕客南下朝聖？", opts: ["烏魚子", "飛魚", "吻仔魚", "黑鮪魚"], exp: "東港黑鮪魚文化觀光季是南台灣重要盛事，與櫻花蝦、油魚子並稱「東港三寶」。" },
    en: { q: "Every late spring and early summer, which prized deep-sea catch puts Pingtung's Donggang fishing port in the culinary spotlight?", opts: ["Mullet roe", "Flying fish", "Whitebait", "Bluefin tuna"], exp: "Donggang's Bluefin Tuna Cultural Festival celebrates one of Taiwan's 'Three Treasures of Donggang,' alongside sakura shrimp and oilfish roe." }
  },
  {
    id: "tw-081", region: "pingtung", category: "geo", difficulty: "medium", ans: 0,
    zh: { q: "台灣唯一一座完全位於熱帶海洋環境、距離東港搭船約 25 分鐘即可抵達的珊瑚礁離島是？", opts: ["小琉球（琉球嶼）", "綠島", "蘭嶼", "望安島"], exp: "小琉球幾乎不受東北季風阻隔，四季皆適合浮潛，且是全球知名的綠蠵龜高密度棲息地。" },
    en: { q: "Which coral reef island off Pingtung's Donggang coast—about 25 minutes by ferry—is famous for green sea turtles year-round?", opts: ["Xiaoliuqiu (Liuqiu Island)", "Green Island", "Orchid Island", "Wang'an Island"], exp: "Sheltered from the chilly northeast monsoon, Xiaoliuqiu offers warm clear waters and thriving resident green sea turtle populations." }
  },
  {
    id: "tw-082", region: "pingtung", category: "culture", difficulty: "hard", ans: 1,
    zh: { q: "屏東東港東隆宮每隔三年舉行一次、在台灣沿海民俗信仰中最隆重莊嚴的祭典儀式是什麼？", opts: ["炸寒單", "迎王平安祭典（燒王船）", "放天燈", "搶孤"], exp: "東港迎王平安祭典的核心儀式為恭送千歲爺代天巡狩並火化華麗王船，寓意送走瘟疫、庇佑合境平安。" },
    en: { q: "Held once every three years at Pingtung's Donglong Temple, what grand festival culminates in setting a lavish wooden boat ablaze?", opts: ["Bombing Master Handan", "King Boat Festival (Yingwang)", "Sky lanterns", "Pole climbing"], exp: "The Donggang King Boat Festival honors royal deities and ritually burns an ornate wooden vessel to carry away misfortune." }
  },
  {
    id: "tw-083", region: "pingtung", category: "history", difficulty: "medium", ans: 2,
    zh: { q: "屏東恆春鎮至今完整保留東、南、西、北四座清代城門，是因 1874 年哪一項歷史事件後清廷強化海防所建？", opts: ["中法戰爭", "甲午戰爭", "牡丹社事件", "霧社事件"], exp: "牡丹社事件後，沈葆楨奏請於恆春設縣建城，成為目前台灣保存最完整的清代四門古城。" },
    en: { q: "After which 1874 historical incident did the Qing court build Hengchun's walled town, leaving all four gates standing today?", opts: ["Sino-French War", "First Sino-Japanese War", "Mudan Incident", "Wushe Incident"], exp: "Following the 1874 Mudan Incident, Qing official Shen Baozhen fortified southern Taiwan by founding Hengchun with four intact city gates." }
  },
  {
    id: "tw-084", region: "pingtung", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "屏東萬巒鄉最具代表性的傳統滷肉料理，是以醬油與中藥材滷製得皮Q肉嫩、常搭配蒜蓉醬享用的哪一道？", opts: ["薑母鴨", "羊肉爐", "脆皮烤鴨", "萬巒豬腳"], exp: "萬巒豬腳主打不油不膩、筋皮彈性十足的口感，是許多旅客往返墾丁時必帶的伴手禮。" },
    en: { q: "Which glossy, soy-and-herb braised specialty served with garlic dipping sauce is synonymous with Pingtung's Wanluan Township?", opts: ["Ginger duck", "Lamb hot pot", "Peking roast duck", "Wanluan pork knuckle"], exp: "Praised for its springy skin and savory, non-greasy braise, Wanluan pork knuckle is a classic road-trip stop on the way to Kenting." }
  },

  // -------------------- 15. TAITUNG (台東) --------------------
  {
    id: "tw-085", region: "taitung", category: "landmark", difficulty: "easy", ans: 0,
    zh: { q: "每年夏季，台東鹿野高台最吸引海內外旅客抬頭驚嘆、成為花東縱谷年度盛事的活動是？", opts: ["台灣國際熱氣球嘉年華", "國際風箏節", "煙火瀑布節", "海上冰雕節"], exp: "鹿野高台擁有遼闊草坡與穩定氣流，自 2011 年起每年舉辦熱氣球嘉年華，帶來壯麗縱谷景緻。" },
    en: { q: "Every summer, which colorful aerial festival fills the sky over Taitung's Luye Highland?", opts: ["Taiwan International Balloon Festival", "International Kite Festival", "Waterfall Fireworks Festival", "Ice Sculpture Festival"], exp: "Since 2011, steady morning breezes and broad green slopes have made Luye Highland the home of Taiwan's signature hot-air balloon festival." }
  },
  {
    id: "tw-086", region: "taitung", category: "food", difficulty: "easy", ans: 1,
    zh: { q: "台東池上鄉坐落在花東縱谷間，以純淨水源與日夜溫差大聞名，當地最著名的特產是什麼？", opts: ["烏龍茶", "池上米（便當）", "愛文芒果", "花生糖"], exp: "池上米粒飽滿香甜，早期隨鐵路發展出的木盒「池上飯包」至今仍是台灣鐵道美食代表。" },
    en: { q: "Grown in the fertile East Rift Valley with pure mountain water, which staple crop made Taitung's Chishang famous—especially in wooden lunchboxes?", opts: ["Oolong tea", "Chishang rice (bento)", "Irwin mangoes", "Peanut brittle"], exp: "Chishang's plump, glossy rice powers Taiwan's beloved wooden-box railway bento tradition." }
  },
  {
    id: "tw-087", region: "taitung", category: "geo", difficulty: "medium", ans: 2,
    zh: { q: "位於台東外海、又被稱為「人之島（Ponso no Tao）」並以獨特飛魚文化與拼板舟聞名的離島是？", opts: ["綠島", "小琉球", "蘭嶼", "龜山島"], exp: "蘭嶼是達悟族（雅美族）的故鄉，島上保存傳統地下屋、拼板舟與順應季節的飛魚祭規範。" },
    en: { q: "Called 'Ponso no Tao' (Island of People), which Pacific island off Taitung is home to the Tao people's plank boats and flying fish culture?", opts: ["Green Island", "Xiaoliuqiu", "Orchid Island (Lanyu)", "Guishan Island"], exp: "Orchid Island preserves extraordinary Tao traditions, including intricately painted tatala plank canoes and sustainable flying-fish fishing seasons." }
  },
  {
    id: "tw-088", region: "taitung", category: "culture", difficulty: "medium", ans: 3,
    zh: { q: "台東元宵節最具代表性、被譽為「南蜂炮、北天燈、東寒單」的傳統民俗活動是？", opts: ["燒王船", "放水燈", "搶孤", "炮炸寒單爺"], exp: "炸寒單由肉身寒單爺赤膊站上竹轎接受鞭炮洗禮，祈求新的一年財源廣進與平安順利。" },
    en: { q: "Completing Taiwan's Lantern Festival trio alongside Pingxi sky lanterns and Yanshui fireworks, what bold Taitung tradition honors a god of wealth?", opts: ["King Boat burning", "Water lanterns", "Pole climbing", "Bombing Master Handan"], exp: "In 'Bombing Master Handan,' a volunteer dressed as the deity stands bare-chested atop a sedan chair amidst barrages of firecrackers." }
  },
  {
    id: "tw-089", region: "taitung", category: "history", difficulty: "hard", ans: 0,
    zh: { q: "台東池上鄉著名的「伯朗大道」為何被稱為「翠綠的天堂路」，吸引無數旅人騎單車？", opts: ["整條道路無電線桿遮蔽視野", "全線鋪滿大理石", "兩旁全是百年老榕樹", "橫跨太平洋海岸"], exp: "伯朗大道因全線沒有電線桿與過度開發建築，能一望無際欣賞隨季節變換金黃或翠綠的稻海與山景。" },
    en: { q: "Why is Chishang's scenic Brown Boulevard (Mr. Brown Avenue) in Taitung prized by cyclists and photographers?", opts: ["Completely free of utility poles", "Paved in white marble", "Lined with century-old banyans", "Runs directly over the Pacific"], exp: "With zero overhead utility poles obstructing the horizon, the road cuts smoothly through uninterrupted golden and emerald rice paddies." }
  },
  {
    id: "tw-090", region: "taitung", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "台東成功鎮的三仙台風景區，連接本島與離岸礁岩的紅色八拱橋，「三仙台」一名傳說源自幾位仙人曾在此歇腳？", opts: ["兩位", "三位", "五位", "八位"], exp: "傳說八仙中的呂洞賓、李鐵拐與何仙姑三位仙人曾登島休憩，因而得名「三仙台」。" },
    en: { q: "At Taitung's Sanxiantai scenic area, the iconic eight-arch red footbridge connects the shore to an offshore islet named after how many legendary immortals?", opts: ["Two", "Three", "Five", "Eight"], exp: "Sanxiantai translates to 'Terrace of the Three Immortals,' referring to Taoist legends of Lu Dongbin, Li Tieguai, and He Xiangu visiting the rock." }
  },

  // -------------------- 16. HUALIEN (花蓮) --------------------
  {
    id: "tw-091", region: "hualien", category: "geo", difficulty: "easy", ans: 2,
    zh: { q: "花蓮太魯閣國家公園最舉世聞名的地形奇觀，是由立霧溪長期下切哪一種岩石所形成？", opts: ["花崗岩", "玄武岩", "大理岩", "珊瑚礁岩"], exp: "立霧溪數百萬年來持續切割堅硬的大理岩層，造就了高聳險峻、壯麗非凡的太魯閣峽谷。" },
    en: { q: "Taroko Gorge in Hualien was carved over millions of years by the Liwu River cutting straight through what type of rock?", opts: ["Granite", "Basalt", "Marble", "Coral limestone"], exp: "As tectonic uplift pushed the island upward, the Liwu River sliced deep into solid marble cliffs to form Taroko's dramatic canyon walls." }
  },
  {
    id: "tw-092", region: "hualien", category: "landmark", difficulty: "easy", ans: 3,
    zh: { q: "花蓮新城鄉緊鄰太平洋、以弧形礫石海灣和湛藍漸層海水聞名的知名海岸景點是？", opts: ["白沙灣", "墾丁南灣", "黃金海岸", "七星潭"], exp: "七星潭其實是新月形的太平洋海灣而非湖泊，岸邊圓潤鵝卵石與層層白浪極具魅力。" },
    en: { q: "Despite having 'lake' (tan) in its Chinese name, what scenic crescent-shaped Pacific pebble bay sits just north of Hualien City?", opts: ["Baishawan", "Nanwan", "Golden Coast", "Qixingtan Beach"], exp: "Qixingtan is a sweeping ocean bay famous for smooth coastal pebbles, brilliant turquoise waves, and views toward the Central Mountain Range." }
  },
  {
    id: "tw-093", region: "hualien", category: "food", difficulty: "easy", ans: 0,
    zh: { q: "提到花蓮火車站前最受歡迎、口感軟糯且口味豐富（紅豆、花生、芋頭、芝麻）的經典伴手禮是什麼？", opts: ["麻糬", "鳳梨酥", "太陽餅", "牛肉乾"], exp: "花蓮麻糬起源於早年阿美族糯米「杜侖」文化，如今演變成極具代表性的花蓮伴手禮。" },
    en: { q: "Inspired in part by Indigenous glutinous-rice treats, what soft, chewy filled snack is Hualien's most famous souvenir?", opts: ["Mochi", "Pineapple cake", "Sun cake", "Beef jerky"], exp: "Filled with red bean, peanut, taro, or sesame, Hualien mochi reflects local rice traditions and Amis 'toron' heritage." }
  },
  {
    id: "tw-094", region: "hualien", category: "culture", difficulty: "medium", ans: 1,
    zh: { q: "花蓮縣是台灣人口最多的哪一個原住民族重要原鄉，每年暑假各地部落都會舉行盛大的豐年祭？", opts: ["泰雅族", "阿美族", "賽德克族", "魯凱族"], exp: "阿美族（Amis / Pangcah）是台灣人數最多的原住民族，主要分布於花蓮與台東的縱谷與海岸地帶。" },
    en: { q: "Hualien is a major heartland of which largest Indigenous group in Taiwan, celebrated for vibrant summer Harvest Festivals?", opts: ["Atayal", "Amis", "Seediq", "Rukai"], exp: "The Amis (Pangcah) are Taiwan's most populous Indigenous people, renowned for polyphonic singing, coastal foraging, and lively Ilisin harvest gatherings." }
  },
  {
    id: "tw-095", region: "hualien", category: "history", difficulty: "hard", ans: 2,
    zh: { q: "早年開鑿橫貫中央山脈、讓東西部交通直接相通的「中橫公路」，東端起點就在花蓮哪一個區域？", opts: ["瑞穗", "玉里", "太魯閣", "壽豐"], exp: "中部橫貫公路於 1960 年通車，東起花蓮太魯閣口、西至台中東勢，見證了艱辛的開山歷史。" },
    en: { q: "Completed in 1960, the dramatic eastern portal of Taiwan's Central Cross-Island Highway begins at which Hualien gateway?", opts: ["Ruisui", "Yuli", "Taroko", "Shoufeng"], exp: "Carved by hand through rugged mountain cliffs, the Central Cross-Island Highway enters the gorge at Taroko." }
  },
  {
    id: "tw-096", region: "hualien", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "花蓮市區外海因黑潮經過、海洋生態豐富，每年春夏最受歡迎的生態旅遊活動是？", opts: ["冰河健行", "沙漠飆沙", "極光觀測", "賞鯨豚"], exp: "花蓮港與石梯坪外海常可見到飛旋海豚、瓶鼻海豚甚至抹香鯨，是台灣重要的賞鯨熱點。" },
    en: { q: "Because the warm Kuroshio Current sweeps close to Hualien's deep coastal waters, which marine wildlife tour is hugely popular there?", opts: ["Glacier hiking", "Dune bashing", "Aurora viewing", "Whale and dolphin watching"], exp: "Boats departing Hualien Harbor regularly spot spinner dolphins, Risso's dolphins, and occasionally sperm whales offshore." }
  },

  // -------------------- 17. YILAN (宜蘭) --------------------
  {
    id: "tw-097", region: "yilan", category: "geo", difficulty: "easy", ans: 0,
    zh: { q: "幾乎每一位宜蘭人返鄉看到它就知道「到家了」，矗立在宜蘭頭城外海的著名活火山島是？", opts: ["龜山島", "基隆嶼", "彭佳嶼", "小琉球"], exp: "龜山島位於宜蘭外海約 10 公里，外型酷似浮海巨龜，海域中還擁有罕見的海底溫泉現象。" },
    en: { q: "Seen by travelers as the beloved homecoming symbol off Yilan's coast, which active volcanic island resembles a giant sea turtle?", opts: ["Guishan (Turtle) Island", "Keelung Islet", "Pengjia Islet", "Xiaoliuqiu"], exp: "Lying about 10 km offshore from Toucheng, Turtle Island features sulfur vents and vibrant underwater hot springs." }
  },
  {
    id: "tw-098", region: "yilan", category: "food", difficulty: "easy", ans: 1,
    zh: { q: "宜蘭縣哪一個鄉鎮以水質甘美、盛產蔥白修長且甜脆的「三星蔥」聞名全台？", opts: ["礁溪鄉", "三星鄉", "蘇澳鎮", "頭城鎮"], exp: "三星鄉位於蘭陽溪上游，排水良好且溫差適中，培育出香氣濃郁、適合做蔥油餅的三星蔥。" },
    en: { q: "Which township in Yilan is nationally famous for its sweet, aromatic scallions used in flaky scallion pancakes?", opts: ["Jiaoxi", "Sanxing", "Su'ao", "Toucheng"], exp: "Sanxing scallions thrive in the clean river soil and misty valley climate of upper Yilan, prized for their long, crisp white stalks." }
  },
  {
    id: "tw-099", region: "yilan", category: "landmark", difficulty: "medium", ans: 2,
    zh: { q: "宜蘭蘇澳鎮擁有一項全台灣極罕見、冒出氣泡卻常年保持攝氏 22 度左右低溫的天然水體是什麼？", opts: ["泥火山", "硫磺噴泉", "蘇澳冷泉", "湧泉瀑布"], exp: "蘇澳冷泉富含碳酸氫鈉，水質清澈且帶有氣泡，夏季泡起來格外沁涼消暑。" },
    en: { q: "Yilan's Su'ao Township boasts a rare natural mineral spring that fizzes with carbonation at a cool year-round temperature near 22°C. What is it?", opts: ["Mud volcano", "Sulfur geyser", "Su'ao Cold Spring", "Artesian waterfall"], exp: "One of the few natural cold carbonate springs in the world, Su'ao Cold Spring offers a sparkling, refreshing soak on hot summer days." }
  },
  {
    id: "tw-100", region: "yilan", category: "culture", difficulty: "hard", ans: 3,
    zh: { q: "普遍認為發源於宜蘭員山一帶的「落地掃」說唱藝術，後來演變成為哪一項台灣最重要的本土戲曲？", opts: ["京劇", "崑曲", "皮影戲", "歌仔戲"], exp: "宜蘭員山結頭份被視為歌仔戲原鄉，由早期農閒時在地演出演變為今天台灣具代表性的戲曲藝術。" },
    en: { q: "Which beloved Taiwanese opera tradition is widely traced back to folk singing in Yilan's Yuanshan area?", opts: ["Beijing opera", "Kunqu opera", "Shadow play", "Taiwanese Opera (Gezaixi)"], exp: "Born among rural communities in Yilan over a century ago, Gezaixi grew into Taiwan's most iconic homegrown theatrical art form." }
  },
  {
    id: "tw-101", region: "yilan", category: "history", difficulty: "medium", ans: 0,
    zh: { q: "2006 年正式全線通車後、大幅縮短台北與宜蘭行車時間至約一小時內的關鍵建設是？", opts: ["國道五號雪山隧道", "南迴鐵路", "高鐵彰化站", "蘇花改"], exp: "雪山隧道全長 12.9 公里，突破雪山山脈屏障，徹底改變了台北與蘭陽平原之間的交通往來。" },
    en: { q: "Opened in 2006, which 12.9-km engineering marvel slashed travel time between Taipei and Yilan to under an hour?", opts: ["Hsuehshan (Snow Mountain) Tunnel", "South-Link Line", "HSR Changhua", "Su'ao–Hualien Highway"], exp: "Cutting straight through the Snow Mountain Range on Freeway 5, the Hsuehshan Tunnel transformed weekend travel to the Yilan Plain." }
  },
  {
    id: "tw-102", region: "yilan", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "宜蘭「蘭陽博物館」的特殊單面山斜頂外牆設計靈感，是取材自宜蘭沿海常見的哪一種地質構造？", opts: ["火山錐", "單面山（北關海岸）", "海蝕洞", "珊瑚環礁"], exp: "建築師姚仁喜將北關海岸一帶常見的「單面山」傾斜輪廓化為建築主體，遠看彷彿從濕地生長出來。" },
    en: { q: "The dramatic tilted geometric facade of Yilan's Lanyang Museum was inspired by which coastal geological landform found along Beiguan?", opts: ["Volcanic cone", "Cuesta (single-faced mountain)", "Sea cave", "Coral atoll"], exp: "Architect Kris Yao modeled the museum's slanted silhouette directly after the tilted sedimentary rock formations (cuestas) of Yilan's coast." }
  },

  // -------------------- 18. PENGHU (澎湖) --------------------
  {
    id: "tw-103", region: "penghu", category: "landmark", difficulty: "easy", ans: 2,
    zh: { q: "位於澎湖七美鄉、原為先民利用潮汐捕魚的玄武岩陷阱，如今因外型浪漫成為知名地標的是？", opts: ["跨海大橋", "摩西分海", "雙心石滬", "二崁聚落"], exp: "雙心石滬以玄武岩與珊瑚礁石堆砌而成，漲潮時魚群游入、退潮時留於滬內，是澎湖智慧與浪漫的象徵。" },
    en: { q: "Located on Qimei Island in Penghu, what heart-shaped basalt stone structure was originally built as a clever tidal fish trap?", opts: ["Great Bridge", "Moses Parting the Sea", "Twin Hearts Stone Weir", "Erkan Village"], exp: "Stacked without mortar from basalt and coral stone, the Twin Hearts Stone Weir traps fish that swim in at high tide and remain behind as water recedes." }
  },
  {
    id: "tw-104", region: "penghu", category: "geo", difficulty: "medium", ans: 3,
    zh: { q: "澎湖群島擁有台灣少見、整片如管風琴般垂直矗立的黑色岩壁奇景，它是哪一種火山岩柱？", opts: ["大理岩", "石灰岩", "花崗岩", "柱狀玄武岩"], exp: "熔岩冷卻收縮後形成六角或五角柱狀節理的玄武岩，在西嶼大菓葉與桶盤嶼皆相當壯觀。" },
    en: { q: "What striking volcanic rock formations line Penghu's cliffs in tall, pipe-organ-like dark vertical columns?", opts: ["Marble", "Limestone", "Granite", "Columnar basalt"], exp: "As ancient lava flows cooled and contracted, they cracked into dramatic hexagonal basalt columns across islands like Xiyu and Tongpan." }
  },
  {
    id: "tw-105", region: "penghu", category: "food", difficulty: "easy", ans: 0,
    zh: { q: "夏天來到澎湖，幾乎人人必嚐一支呈現豔麗紫紅色、帶點微酸清爽口感的在地冰品是由什麼植物製成？", opts: ["仙人掌果實", "火龍果", "洛神花", "桑椹"], exp: "澎湖野生仙人掌果實色澤鮮紅、酸甜解暑，被廣泛製成仙人掌冰沙與冰淇淋。" },
    en: { q: "What vivid magenta local fruit turns into Penghu's most refreshing sweet-tart summer sorbet and ice cream?", opts: ["Prickly pear cactus fruit", "Dragon fruit", "Roselle", "Mulberry"], exp: "Harvested from hardy coastal cacti thriving on Penghu's windswept soil, prickly pear gives the island's signature ice cream its bright ruby hue." }
  },
  {
    id: "tw-106", region: "penghu", category: "history", difficulty: "hard", ans: 1,
    zh: { q: "澎湖馬公市區保存的「澎湖天后宮」創建於 1604 年，被視為全台灣歷史最悠久的哪一座廟宇？", opts: ["孔廟", "媽祖廟", "城隍廟", "土地公廟"], exp: "澎湖天后宮是台灣現存歷史最悠久的媽祖廟，廟內還珍藏著名的「沈有容諭退紅毛番韋麻郎等」古碑。" },
    en: { q: "Dating back to 1604 in Magong, Penghu Tianhou Temple holds the distinction of being Taiwan's oldest surviving temple dedicated to whom?", opts: ["Confucius", "Mazu", "City God", "Earth God"], exp: "Penghu Tianhou Temple houses a remarkable 1604 stone stele documenting early Ming-era interactions with Dutch ships in the strait." }
  },
  {
    id: "tw-107", region: "penghu", category: "culture", difficulty: "medium", ans: 2,
    zh: { q: "澎湖傳統聚落為了抵禦秋冬狂猛海風，常以白色孔洞岩石砌成防風菜宅與老屋牆面，這種當地取材的建材是？", opts: ["紅土磚", "台灣檜木", "硓𥑮石（珊瑚礁岩）", "花崗岩"], exp: "澎湖先民就地取材海邊的硓𥑮石（珊瑚礁岩），質地堅固透氣且能抵禦鹽分海風侵蝕。" },
    en: { q: "To shield crops and courtyards from fierce winter sea winds, Penghu villagers traditionally built pale, porous stone walls out of what?", opts: ["Red clay brick", "Cypress timber", "Coral stone (Laogu stone)", "Imported granite"], exp: "Harvested locally from fossilized coral reefs, coral stone resists salt spray and anchors Penghu's iconic 'vegetable enclosure' walls." }
  },
  {
    id: "tw-108", region: "penghu", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "橫跨白沙與西嶼兩座本島、曾長期擁有「東亞第一跨海長橋」美名且是澎湖必拍地標的建築是？", opts: ["西螺大橋", "鵬灣跨海大橋", "關渡大橋", "澎湖跨海大橋"], exp: "澎湖跨海大橋於 1970 年初通車、1996 年改建拓寬為雙車道，連接澎湖主要島嶼交通動脈。" },
    en: { q: "Which iconic white-arched bridge links Baisha and Xiyu islands as Penghu's most photographed road landmark?", opts: ["Xiluo Bridge", "Pengwan Bridge", "Guandu Bridge", "Penghu Great Bridge"], exp: "First completed in 1970 and widened in 1996, the Penghu Great Bridge spans roaring tidal currents across the archipelago." }
  },

  // -------------------- 19. KINMEN (金門) --------------------
  {
    id: "tw-109", region: "kinmen", category: "culture", difficulty: "easy", ans: 0,
    zh: { q: "在金門各聚落村口或屋頂上隨處可見、用來鎮風煞並祈求闔家平安的可愛守護神偶是什麼？", opts: ["風獅爺", "劍獅", "石敢當", "土地公"], exp: "金門冬季風沙強勁，居民在聚落迎風處立起造型各異的「風獅爺」，成為金門最受歡迎的文化符號。" },
    en: { q: "Standing at village entrances across Kinmen to calm fierce winds and protect residents, what colorful guardian figure is the island's mascot?", opts: ["Wind Lion God (Fengshiye)", "Sword Lion", "Shigandang", "Earth God"], exp: "Hundreds of uniquely sculpted Wind Lion Gods stand guard across Kinmen, born from centuries of shielding coastal settlements from gales." }
  },
  {
    id: "tw-110", region: "kinmen", category: "food", difficulty: "easy", ans: 1,
    zh: { q: "金門以純淨水質與旱地農產釀造出享譽國際、口感冽而不嗆的招牌烈酒是什麼？", opts: ["小米酒", "金門高粱酒", "紹興酒", "梅酒"], exp: "金門高粱酒採用花崗岩層過濾水質與當地高粱固態發酵，已成為台灣最具代表性的名酒伴手禮。" },
    en: { q: "Distilled using water filtered through ancient granite bedrock, which world-renowned grain spirit is Kinmen's signature export?", opts: ["Millet wine", "Kinmen Kaoliang liquor", "Shaoxing wine", "Plum wine"], exp: "Made via solid-state sorghum fermentation, Kinmen Kaoliang liquor is celebrated for its crisp, aromatic clarity." }
  },
  {
    id: "tw-111", region: "kinmen", category: "history", difficulty: "medium", ans: 2,
    zh: { q: "金門著名戰地景點「翟山坑道」主要鑿穿哪一種極為堅硬的岩層，以供運補小艇安全進出？", opts: ["頁岩", "砂岩", "花崗岩", "泥岩"], exp: "翟山坑道在八二三砲戰後由國軍開鑿花崗岩而成，水道呈 A 字型，如今是令人震撼的戰地音樂節場地。" },
    en: { q: "Kinmen's dramatic Zhaishan Tunnel was carved directly through what ultra-hard bedrock to shelter supply boats?", opts: ["Shale", "Sandstone", "Granite", "Mudstone"], exp: "Hewn through solid granite following the 1958 artillery crisis, the A-shaped sea tunnel now hosts atmospheric chamber music concerts." }
  },
  {
    id: "tw-112", region: "kinmen", category: "landmark", difficulty: "medium", ans: 3,
    zh: { q: "金門水頭聚落擁有許多南洋僑匯回鄉興建的華麗洋樓，其中最具代表性、融合中西風格的地標是？", opts: ["安平古堡", "紅毛城", "打狗領事館", "得月樓"], exp: "得月樓建於 1931 年，由印尼華僑黃輝煌斥資打造，外型優雅且設有槍眼防禦海盜。" },
    en: { q: "Built by an overseas merchant returning from Indonesia in 1931, which ornate fortified tower anchors Kinmen's Shuitou Village?", opts: ["Anping Fort", "Fort San Domingo", "Takao Consulate", "Deyue Tower"], exp: "Translating to 'Moon-Catching Tower,' Deyue Tower blends Southeast Asian ornamentation with gun loops built to deter coastal pirates." }
  },
  {
    id: "tw-113", region: "kinmen", category: "geo", difficulty: "hard", ans: 0,
    zh: { q: "2022 年底正式通車、連接大金門與小金門（烈嶼）的重要跨海橋梁是什麼？", opts: ["金門大橋", "澎湖跨海大橋", "關渡大橋", "馬祖大橋"], exp: "金門大橋全長約 5.4 公里，結束了大小金門長年僅能仰賴船班往返的歷史。" },
    en: { q: "Opened in late 2022, which 5.4-km sea-crossing bridge finally linked Greater Kinmen with Lesser Kinmen (Lieyu)?", opts: ["Kinmen Bridge", "Penghu Great Bridge", "Guandu Bridge", "Matsu Bridge"], exp: "Replacing decades of ferry-only crossings, the Kinmen Bridge dramatically streamlined daily life between the two islands." }
  },
  {
    id: "tw-114", region: "kinmen", category: "misc", difficulty: "hard", ans: 1,
    zh: { q: "除了高粱酒，金門早年因為戰地砲戰遺留的哪一項特殊廢棄金屬，被匠人鍛造成鋒利耐用的知名伴手禮刀具？", opts: ["廢棄鐵軌", "砲彈鋼片", "漁船銅釘", "舊鋁窗"], exp: "金門菜刀採用早期留下的砲彈鋼材鍛造，將戰爭歷史轉化為實用的民間工藝象徵。" },
    en: { q: "In an inventive turn of postwar recycling, Kinmen's famous handmade kitchen knives are forged from steel salvaged from what?", opts: ["Scrap rail tracks", "Artillery shells", "Boat brass nails", "Aluminum frames"], exp: "Master bladesmiths turned discarded artillery shell casings into razor-sharp cleavers—a poignant symbol of swords into plowshares." }
  },

  // -------------------- 20. MATSU (馬祖) --------------------
  {
    id: "tw-115", region: "matsu", category: "geo", difficulty: "easy", ans: 2,
    zh: { q: "每年春夏交界，馬祖海域夜晚在海浪拍打時會泛起夢幻的螢光藍色微光，這個著名奇景叫什麼？", opts: ["極光", "火彩虹", "藍眼淚", "紅潮"], exp: "「藍眼淚」主要是夜光蟲（渦鞭毛藻）受海浪擾動時發出的生物冷光，吸引無數旅人夜訪馬祖。" },
    en: { q: "Every spring and early summer, what dazzling bioluminescent phenomenon makes Matsu's nighttime waves glow electric blue?", opts: ["Aurora", "Fire rainbow", "Blue Tears", "Red tide"], exp: "Caused by microscopic dinoflagellates flashing blue when disturbed by waves, Matsu's 'Blue Tears' are a bucket-list night spectacle." }
  },
  {
    id: "tw-116", region: "matsu", category: "landmark", difficulty: "easy", ans: 3,
    zh: { q: "馬祖北竿保存最完整的傳統閩東花崗岩聚落，常因宛如地中海石屋景緻被攝影師熱愛，它叫什麼名字？", opts: ["二崁聚落", "九份山城", "望高寮", "芹壁聚落"], exp: "芹壁村依山面海，一棟棟以當地花崗岩疊砌的傳統閩東石屋伴著藍海與龜島，景色迷人。" },
    en: { q: "Overlooking the sea on Beigan Island, which remarkably preserved granite stone village is Matsu's iconic Mediterranean-like view?", opts: ["Erkan Village", "Jiufen", "Wanggaoliao", "Qinbi Village"], exp: "Terraced along a steep hillside, Qinbi's Eastern Fujian-style granite houses retain historic walls and sweeping views toward Turtle Islet." }
  },
  {
    id: "tw-117", region: "matsu", category: "food", difficulty: "medium", ans: 0,
    zh: { q: "加入馬祖當地老酒、薑絲與荷包蛋的冬季暖身麵食，是哪一道最具代表性的馬祖料理？", opts: ["老酒麵線", "牛肉麵", "大腸麵線", "炸醬麵"], exp: "老酒麵線是馬祖人家常暖身佳餚，充分展現當地悠久的釀酒與紅糟飲食文化。" },
    en: { q: "Simmered with aged local rice wine, ginger, and a fried egg, what warming noodle soup is Matsu's quintessential dish?", opts: ["Aged wine vermicelli (Laojiu Mianxian)", "Beef noodle soup", "Intestine vermicelli", "Bean-paste noodles"], exp: "Traditionally enjoyed on chilly island days, Laojiu Mianxian showcases Matsu's deeply rooted wine-brewing and red yeast rice heritage." }
  },
  {
    id: "tw-118", region: "matsu", category: "culture", difficulty: "medium", ans: 1,
    zh: { q: "馬祖傳統閩東石屋最大的建築特色之一，是屋頂瓦片上會壓著一塊塊重石頭，原因為何？", opts: ["收集雨水", "抵禦強烈海風掀翻屋瓦", "曬乾魚乾", "裝飾美觀"], exp: "這種設計又稱「壓瓦石」，能防止冬季東北季風與颱風吹走屋瓦，同時便於單片維修更換。" },
    en: { q: "Why do Matsu's traditional Eastern Fujian houses place rows of heavy stones directly on top of their curved roof tiles?", opts: ["To collect rainwater", "To keep fierce sea winds from lifting tiles", "To dry flying fish", "Purely decorative"], exp: "Known as 'tile-pressing stones,' they anchor roofs against winter gales and typhoons while making individual tile repairs simple." }
  },
  {
    id: "tw-119", region: "matsu", category: "history", difficulty: "hard", ans: 2,
    zh: { q: "馬祖南竿著名、由花崗岩鑿空而成並用來儲存陳年老酒與高粱酒的戰地坑道叫什麼？", opts: ["翟山坑道", "擎天廳", "八八坑道", "北海坑道"], exp: "八八坑道因落成適逢當時蔣介石八十八歲壽辰而得名，洞內終年恆溫濕潤，是絕佳天然酒窖。" },
    en: { q: "Which cool, humid granite tunnel on Matsu's Nangan Island was repurposed into a celebrated aging cellar for kaoliang and aged rice wine?", opts: ["Zhaishan Tunnel", "Qingtian Hall", "Tunnel 88", "Beihai Tunnel"], exp: "Named in 1974 for a milestone birthday, Tunnel 88 maintains steady natural temperature and humidity—perfect for maturing spirits." }
  },
  {
    id: "tw-120", region: "matsu", category: "misc", difficulty: "hard", ans: 3,
    zh: { q: "2000 年在馬祖列島無人島礁重新發現、被譽為「神話之鳥」且全球數量極度稀少的是哪一種海鳥？", opts: ["黑面琵鷺", "藍腹鷴", "台灣藍鵲", "黑嘴端鳳頭燕鷗"], exp: "黑嘴端鳳頭燕鷗曾消失逾六十年，2000 年於馬祖列島燕鷗保護區重新現蹤，震撼國際鳥類學界。" },
    en: { q: "Rediscovered in Matsu's islets in 2000 after decades thought extinct, which critically endangered seabird is called the 'Mythical Bird'?", opts: ["Black-faced spoonbill", "Swinhoe's pheasant", "Taiwan blue magpie", "Chinese crested tern"], exp: "With fewer than a few dozen known pairs at rediscovery, Matsu's breeding islands became vital to saving the Chinese crested tern." }
  }
];
