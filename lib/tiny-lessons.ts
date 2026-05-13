export interface LessonWord {
  japanese: string
  reading: string
  romaji: string
  english: string
}

export interface LessonPhrase {
  japanese: string
  reading: string
  romaji: string
  english: string
}

export interface TinyLesson {
  id: string
  situation: string
  emoji: string
  vocabulary: LessonWord[]
  phrases: LessonPhrase[]
  tip: string
}

export const tinyLessons: TinyLesson[] = [
  {
    id: 'ordering-food',
    situation: 'Ordering food at a restaurant',
    emoji: '🍜',
    vocabulary: [
      { japanese: 'メニュー', reading: 'メニュー', romaji: 'menyuu', english: 'menu' },
      { japanese: '注文する', reading: 'ちゅうもんする', romaji: 'chuumon suru', english: 'order' },
      { japanese: '店員', reading: 'てんいん', romaji: 'ten\'in', english: 'staff / server' },
      { japanese: 'おすすめ', reading: 'おすすめ', romaji: 'osusume', english: 'recommendation' },
      { japanese: 'おいしい', reading: 'おいしい', romaji: 'oishii', english: 'delicious' },
      { japanese: '辛い', reading: 'からい', romaji: 'karai', english: 'spicy' },
      { japanese: 'お会計', reading: 'おかいけい', romaji: 'okaikei', english: 'bill / check' },
      { japanese: '持ち帰り', reading: 'もちかえり', romaji: 'mochikaeri', english: 'takeout' },
      { japanese: '定食', reading: 'ていしょく', romaji: 'teishoku', english: 'set meal' },
      { japanese: 'お箸', reading: 'おはし', romaji: 'ohashi', english: 'chopsticks' },
    ],
    phrases: [
      { japanese: '注文してもいいですか？', reading: 'ちゅうもんしてもいいですか？', romaji: 'Chuumon shite mo ii desu ka?', english: 'May I order?' },
      { japanese: 'これをください。', reading: 'これをください。', romaji: 'Kore wo kudasai.', english: 'I\'ll have this please.' },
      { japanese: 'おすすめは何ですか？', reading: 'おすすめはなんですか？', romaji: 'Osusume wa nan desu ka?', english: 'What do you recommend?' },
      { japanese: 'お会計をお願いします。', reading: 'おかいけいをおねがいします。', romaji: 'Okaikei wo onegaishimasu.', english: 'Check please.' },
      { japanese: 'とてもおいしかったです！', reading: 'とてもおいしかったです！', romaji: 'Totemo oishikatta desu!', english: 'It was delicious!' },
      { japanese: '辛くないものをお願いします。', reading: 'からくないものをおねがいします。', romaji: 'Karakunai mono wo onegaishimasu.', english: 'Something not spicy please.' },
    ],
    tip: 'In Japan, you say いただきます (itadakimasu) before eating and ごちそうさまでした (gochisousama deshita) after finishing. It\'s considered rude to eat while walking.'
  },
  {
    id: 'asking-directions',
    situation: 'Asking for directions',
    emoji: '🗾',
    vocabulary: [
      { japanese: '左', reading: 'ひだり', romaji: 'hidari', english: 'left' },
      { japanese: '右', reading: 'みぎ', romaji: 'migi', english: 'right' },
      { japanese: 'まっすぐ', reading: 'まっすぐ', romaji: 'massugu', english: 'straight ahead' },
      { japanese: '曲がる', reading: 'まがる', romaji: 'magaru', english: 'turn' },
      { japanese: '交差点', reading: 'こうさてん', romaji: 'kousaten', english: 'intersection' },
      { japanese: '駅', reading: 'えき', romaji: 'eki', english: 'station' },
      { japanese: 'どのくらい', reading: 'どのくらい', romaji: 'dono kurai', english: 'how far / how long' },
      { japanese: '歩いて', reading: 'あるいて', romaji: 'aruite', english: 'on foot / walking' },
      { japanese: '近く', reading: 'ちかく', romaji: 'chikaku', english: 'nearby' },
      { japanese: '道に迷う', reading: 'みちにまよう', romaji: 'michi ni mayou', english: 'get lost' },
    ],
    phrases: [
      { japanese: 'すみません、〜はどこですか？', reading: 'すみません、〜はどこですか？', romaji: 'Sumimasen, ~ wa doko desu ka?', english: 'Excuse me, where is ~?' },
      { japanese: '左に曲がってください。', reading: 'ひだりにまがってください。', romaji: 'Hidari ni magatte kudasai.', english: 'Please turn left.' },
      { japanese: 'まっすぐ行ってください。', reading: 'まっすぐいってください。', romaji: 'Massugu itte kudasai.', english: 'Please go straight.' },
      { japanese: '歩いて何分ですか？', reading: 'あるいてなんぷんですか？', romaji: 'Aruite nanpun desu ka?', english: 'How many minutes on foot?' },
      { japanese: '道に迷いました。', reading: 'みちにまよいました。', romaji: 'Michi ni mayoimashita.', english: 'I got lost.' },
      { japanese: '地図を見せてもらえますか？', reading: 'ちずをみせてもらえますか？', romaji: 'Chizu wo misete moraemasu ka?', english: 'Can you show me on the map?' },
    ],
    tip: 'Japanese people are usually very helpful with directions. Google Maps works great in Japan and Google Translate\'s camera function is handy for reading signs.'
  },
  {
    id: 'shopping',
    situation: 'Shopping for clothes',
    emoji: '🛍️',
    vocabulary: [
      { japanese: 'いくらですか', reading: 'いくらですか', romaji: 'ikura desu ka', english: 'how much is it?' },
      { japanese: '試着する', reading: 'しちゃくする', romaji: 'shichaku suru', english: 'try on' },
      { japanese: 'サイズ', reading: 'サイズ', romaji: 'saizu', english: 'size' },
      { japanese: '色', reading: 'いろ', romaji: 'iro', english: 'color' },
      { japanese: 'セール', reading: 'セール', romaji: 'seeru', english: 'sale' },
      { japanese: '高い', reading: 'たかい', romaji: 'takai', english: 'expensive' },
      { japanese: '安い', reading: 'やすい', romaji: 'yasui', english: 'cheap' },
      { japanese: '合う', reading: 'あう', romaji: 'au', english: 'fit / match' },
      { japanese: '返品', reading: 'へんぴん', romaji: 'henpin', english: 'return' },
      { japanese: 'レシート', reading: 'レシート', romaji: 'reshiito', english: 'receipt' },
    ],
    phrases: [
      { japanese: 'これはいくらですか？', reading: 'これはいくらですか？', romaji: 'Kore wa ikura desu ka?', english: 'How much is this?' },
      { japanese: '試着してもいいですか？', reading: 'しちゃくしてもいいですか？', romaji: 'Shichaku shite mo ii desu ka?', english: 'May I try it on?' },
      { japanese: 'Mサイズはありますか？', reading: 'エムサイズはありますか？', romaji: 'M saizu wa arimasu ka?', english: 'Do you have a medium?' },
      { japanese: '別の色はありますか？', reading: 'べつのいろはありますか？', romaji: 'Betsu no iro wa arimasu ka?', english: 'Do you have another color?' },
      { japanese: 'これにします。', reading: 'これにします。', romaji: 'Kore ni shimasu.', english: 'I\'ll take this one.' },
      { japanese: 'カードで払えますか？', reading: 'カードではらえますか？', romaji: 'Kaado de haraemasu ka?', english: 'Can I pay by card?' },
    ],
    tip: 'Japan is a cash-heavy society, though major stores accept cards. Consumption tax (消費税) is 10% and is sometimes included in the price, sometimes not. Look for 税込 (zei-komi) meaning tax included.'
  },
  {
    id: 'at-the-doctor',
    situation: 'At the doctor or hospital',
    emoji: '🏥',
    vocabulary: [
      { japanese: '医者', reading: 'いしゃ', romaji: 'isha', english: 'doctor' },
      { japanese: '看護師', reading: 'かんごし', romaji: 'kangoshi', english: 'nurse' },
      { japanese: '受付', reading: 'うけつけ', romaji: 'uketsuke', english: 'reception / check-in' },
      { japanese: '症状', reading: 'しょうじょう', romaji: 'shoujou', english: 'symptom' },
      { japanese: '頭痛', reading: 'ずつう', romaji: 'zutsuu', english: 'headache' },
      { japanese: '熱', reading: 'ねつ', romaji: 'netsu', english: 'fever' },
      { japanese: '薬', reading: 'くすり', romaji: 'kusuri', english: 'medicine' },
      { japanese: '処方箋', reading: 'しょほうせん', romaji: 'shohousen', english: 'prescription' },
      { japanese: 'アレルギー', reading: 'アレルギー', romaji: 'arerugii', english: 'allergy' },
      { japanese: '入院', reading: 'にゅういん', romaji: 'nyuuin', english: 'hospitalization' },
    ],
    phrases: [
      { japanese: '頭が痛いです。', reading: 'あたまがいたいです。', romaji: 'Atama ga itai desu.', english: 'I have a headache.' },
      { japanese: '熱があります。', reading: 'ねつがあります。', romaji: 'Netsu ga arimasu.', english: 'I have a fever.' },
      { japanese: '〜にアレルギーがあります。', reading: '〜にアレルギーがあります。', romaji: '~ ni arerugii ga arimasu.', english: 'I\'m allergic to ~.' },
      { japanese: '入院が必要ですか？', reading: 'にゅういんがひつようですか？', romaji: 'Nyuuin ga hitsuyou desu ka?', english: 'Do I need to be hospitalized?' },
      { japanese: 'この薬はどう飲みますか？', reading: 'このくすりはどうのみますか？', romaji: 'Kono kusuri wa dou nomimasu ka?', english: 'How do I take this medicine?' },
      { japanese: '具合が悪いです。', reading: 'ぐあいがわるいです。', romaji: 'Guai ga warui desu.', english: 'I don\'t feel well.' },
    ],
    tip: 'In Japan, clinics and hospitals require you to register at reception (受付) first. Bring your health insurance card (保険証 hokenshou) if you have one. Emergency: 119 for ambulance.'
  },
  {
    id: 'hotel-checkin',
    situation: 'Checking into a hotel or ryokan',
    emoji: '🏨',
    vocabulary: [
      { japanese: '予約', reading: 'よやく', romaji: 'yoyaku', english: 'reservation' },
      { japanese: 'チェックイン', reading: 'チェックイン', romaji: 'chekku in', english: 'check in' },
      { japanese: 'チェックアウト', reading: 'チェックアウト', romaji: 'chekku auto', english: 'check out' },
      { japanese: '部屋', reading: 'へや', romaji: 'heya', english: 'room' },
      { japanese: '朝食', reading: 'ちょうしょく', romaji: 'choushoku', english: 'breakfast' },
      { japanese: '夕食', reading: 'ゆうしょく', romaji: 'yuushoku', english: 'dinner' },
      { japanese: '温泉', reading: 'おんせん', romaji: 'onsen', english: 'hot spring' },
      { japanese: '鍵', reading: 'かぎ', romaji: 'kagi', english: 'key' },
      { japanese: 'フロント', reading: 'フロント', romaji: 'furonto', english: 'front desk' },
      { japanese: 'WiFi', reading: 'ワイファイ', romaji: 'waifai', english: 'WiFi' },
    ],
    phrases: [
      { japanese: '予約しています。〜と申します。', reading: 'よやくしています。〜ともうします。', romaji: 'Yoyaku shite imasu. ~ to moushimasu.', english: 'I have a reservation. My name is ~.' },
      { japanese: '朝食は含まれていますか？', reading: 'ちょうしょくはふくまれていますか？', romaji: 'Choushoku wa fukumarete imasu ka?', english: 'Is breakfast included?' },
      { japanese: 'Wi-Fiのパスワードは？', reading: 'ワイファイのパスワードは？', romaji: 'Waifai no pasuwaado wa?', english: 'What\'s the WiFi password?' },
      { japanese: 'チェックアウトは何時ですか？', reading: 'チェックアウトはなんじですか？', romaji: 'Chekku auto wa nanji desu ka?', english: 'What time is checkout?' },
      { japanese: 'タクシーを呼んでもらえますか？', reading: 'タクシーをよんでもらえますか？', romaji: 'Takushii wo yonde moraemasu ka?', english: 'Could you call a taxi for me?' },
      { japanese: '部屋にお湯が出ません。', reading: 'へやにおゆがでません。', romaji: 'Heya ni oyu ga demasen.', english: 'There\'s no hot water in my room.' },
    ],
    tip: 'Ryokan (旅館) are traditional Japanese inns — a must-try experience! You\'ll wear a yukata robe, sleep on a futon, and often enjoy kaiseki multi-course meals included in the stay.'
  },
  {
    id: 'meeting-people',
    situation: 'Meeting someone new',
    emoji: '🤝',
    vocabulary: [
      { japanese: 'はじめまして', reading: 'はじめまして', romaji: 'hajimemashite', english: 'nice to meet you' },
      { japanese: '名前', reading: 'なまえ', romaji: 'namae', english: 'name' },
      { japanese: '出身', reading: 'しゅっしん', romaji: 'shusshin', english: 'from / hometown' },
      { japanese: '職業', reading: 'しょくぎょう', romaji: 'shokugyou', english: 'occupation' },
      { japanese: '年齢', reading: 'ねんれい', romaji: 'nenrei', english: 'age' },
      { japanese: '趣味', reading: 'しゅみ', romaji: 'shumi', english: 'hobby' },
      { japanese: '連絡先', reading: 'れんらくさき', romaji: 'renraku saki', english: 'contact info' },
      { japanese: 'LINE', reading: 'ライン', romaji: 'rain', english: 'LINE app' },
      { japanese: '名刺', reading: 'めいし', romaji: 'meishi', english: 'business card' },
      { japanese: 'よろしくお願いします', reading: 'よろしくおねがいします', romaji: 'yoroshiku onegaishimasu', english: 'pleased to meet you' },
    ],
    phrases: [
      { japanese: 'はじめまして。〜と申します。', reading: 'はじめまして。〜ともうします。', romaji: 'Hajimemashite. ~ to moushimasu.', english: 'Nice to meet you. My name is ~.' },
      { japanese: 'どちらのご出身ですか？', reading: 'どちらのごしゅっしんですか？', romaji: 'Dochira no goshusshin desu ka?', english: 'Where are you from?' },
      { japanese: 'お仕事は何をされていますか？', reading: 'おしごとはなにをされていますか？', romaji: 'Oshigoto wa nani wo sarete imasu ka?', english: 'What kind of work do you do?' },
      { japanese: '趣味は何ですか？', reading: 'しゅみはなんですか？', romaji: 'Shumi wa nan desu ka?', english: 'What are your hobbies?' },
      { japanese: 'LINEを交換しませんか？', reading: 'ラインをこうかんしませんか？', romaji: 'Rain wo koukan shimasen ka?', english: 'Shall we exchange LINE?' },
      { japanese: 'こちらこそよろしくお願いします。', reading: 'こちらこそよろしくおねがいします。', romaji: 'Kochira koso yoroshiku onegaishimasu.', english: 'Likewise, pleased to meet you.' },
    ],
    tip: 'Japanese business cards (名刺 meishi) are treated with great respect — receive them with both hands, look at them carefully, and never write on them or stuff them in your pocket.'
  },
  {
    id: 'at-work',
    situation: 'At work or in a meeting',
    emoji: '💼',
    vocabulary: [
      { japanese: '会議', reading: 'かいぎ', romaji: 'kaigi', english: 'meeting' },
      { japanese: '締め切り', reading: 'しめきり', romaji: 'shimekiri', english: 'deadline' },
      { japanese: '報告書', reading: 'ほうこくしょ', romaji: 'houkokusho', english: 'report' },
      { japanese: 'プロジェクト', reading: 'プロジェクト', romaji: 'purojekuto', english: 'project' },
      { japanese: 'お客様', reading: 'おきゃくさま', romaji: 'okyakusama', english: 'client (respectful)' },
      { japanese: '確認する', reading: 'かくにんする', romaji: 'kakunin suru', english: 'confirm / check' },
      { japanese: '相談する', reading: 'そうだんする', romaji: 'soudan suru', english: 'consult / discuss' },
      { japanese: '了解です', reading: 'りょうかいです', romaji: 'ryoukai desu', english: 'understood / roger' },
      { japanese: '残業', reading: 'ざんぎょう', romaji: 'zangyou', english: 'overtime' },
      { japanese: 'お疲れ様でした', reading: 'おつかれさまでした', romaji: 'otsukaresama deshita', english: 'good work (end of day)' },
    ],
    phrases: [
      { japanese: 'いつまでに必要ですか？', reading: 'いつまでにひつようですか？', romaji: 'Itsu made ni hitsuyou desu ka?', english: 'When do you need it by?' },
      { japanese: '了解しました。', reading: 'りょうかいしました。', romaji: 'Ryoukai shimashita.', english: 'Understood.' },
      { japanese: 'ご確認をお願いします。', reading: 'ごかくにんをおねがいします。', romaji: 'Go-kakunin wo onegaishimasu.', english: 'Please confirm this.' },
      { japanese: '少し相談があります。', reading: 'すこしそうだんがあります。', romaji: 'Sukoshi soudan ga arimasu.', english: 'I have something to discuss.' },
      { japanese: '手伝いましょうか？', reading: 'てつだいましょうか？', romaji: 'Tetsudaimashou ka?', english: 'Shall I help you?' },
      { japanese: 'お疲れ様でした！', reading: 'おつかれさまでした！', romaji: 'Otsukaresama deshita!', english: 'Good work today!' },
    ],
    tip: '報連相 (hou-ren-sou) — Report, Contact, Consult — is the golden rule of Japanese workplace communication. Always keep your team informed proactively.'
  },
  {
    id: 'public-transport',
    situation: 'Using public transportation',
    emoji: '🚄',
    vocabulary: [
      { japanese: '電車', reading: 'でんしゃ', romaji: 'densha', english: 'train' },
      { japanese: '乗り換え', reading: 'のりかえ', romaji: 'norikae', english: 'transfer' },
      { japanese: '終点', reading: 'しゅうてん', romaji: 'shuuten', english: 'last stop' },
      { japanese: '乗る', reading: 'のる', romaji: 'noru', english: 'get on' },
      { japanese: '降りる', reading: 'おりる', romaji: 'oriru', english: 'get off' },
      { japanese: 'Suica', reading: 'スイカ', romaji: 'suika', english: 'Suica card (IC card)' },
      { japanese: '遅延', reading: 'ちえん', romaji: 'chien', english: 'delay' },
      { japanese: '混んでいる', reading: 'こんでいる', romaji: 'konde iru', english: 'crowded' },
      { japanese: '優先席', reading: 'ゆうせんせき', romaji: 'yuusenseki', english: 'priority seat' },
      { japanese: '改札口', reading: 'かいさつぐち', romaji: 'kaisatsuguchi', english: 'ticket gate' },
    ],
    phrases: [
      { japanese: 'この電車は〜に行きますか？', reading: 'このでんしゃは〜にいきますか？', romaji: 'Kono densha wa ~ ni ikimasu ka?', english: 'Does this train go to ~?' },
      { japanese: '〜駅で降ります。', reading: '〜えきでおります。', romaji: '~ eki de orimasu.', english: 'I\'ll get off at ~ station.' },
      { japanese: '乗り換えは必要ですか？', reading: 'のりかえはひつようですか？', romaji: 'Norikae wa hitsuyou desu ka?', english: 'Do I need to transfer?' },
      { japanese: '次の駅はどこですか？', reading: 'つぎのえきはどこですか？', romaji: 'Tsugi no eki wa doko desu ka?', english: 'What\'s the next station?' },
      { japanese: 'あと何駅ですか？', reading: 'あとなんえきですか？', romaji: 'Ato nan-eki desu ka?', english: 'How many more stops?' },
      { japanese: 'ここに座ってもいいですか？', reading: 'ここにすわってもいいですか？', romaji: 'Koko ni suwatte mo ii desu ka?', english: 'May I sit here?' },
    ],
    tip: 'Japan\'s train system is incredibly punctual — delays are rare and apologized for extensively. Get a Suica or PASMO IC card for easy tapping on trains and buses across major cities.'
  },
  {
    id: 'emergency',
    situation: 'Emergency situations',
    emoji: '🚨',
    vocabulary: [
      { japanese: '助けて', reading: 'たすけて', romaji: 'tasukete', english: 'help me!' },
      { japanese: '警察', reading: 'けいさつ', romaji: 'keisatsu', english: 'police' },
      { japanese: '救急車', reading: 'きゅうきゅうしゃ', romaji: 'kyuukyuusha', english: 'ambulance' },
      { japanese: '消防車', reading: 'しょうぼうしゃ', romaji: 'shoubousha', english: 'fire truck' },
      { japanese: '盗難', reading: 'とうなん', romaji: 'tounan', english: 'theft' },
      { japanese: 'けが', reading: 'けが', romaji: 'kega', english: 'injury' },
      { japanese: 'パスポート', reading: 'パスポート', romaji: 'pasupooto', english: 'passport' },
      { japanese: '大使館', reading: 'たいしかん', romaji: 'taishikan', english: 'embassy' },
      { japanese: '火事', reading: 'かじ', romaji: 'kaji', english: 'fire' },
      { japanese: '地震', reading: 'じしん', romaji: 'jishin', english: 'earthquake' },
    ],
    phrases: [
      { japanese: '助けてください！', reading: 'たすけてください！', romaji: 'Tasukete kudasai!', english: 'Please help me!' },
      { japanese: '救急車を呼んでください！', reading: 'きゅうきゅうしゃをよんでください！', romaji: 'Kyuukyuusha wo yonde kudasai!', english: 'Please call an ambulance!' },
      { japanese: 'パスポートをなくしました。', reading: 'パスポートをなくしました。', romaji: 'Pasupooto wo nakushimashita.', english: 'I lost my passport.' },
      { japanese: '盗まれました。', reading: 'ぬすまれました。', romaji: 'Nusumaremashita.', english: 'I was robbed.' },
      { japanese: '病院に連れて行ってください。', reading: 'びょういんにつれていってください。', romaji: 'Byouin ni tsurete itte kudasai.', english: 'Please take me to a hospital.' },
      { japanese: '英語が話せる人はいますか？', reading: 'えいごがはなせるひとはいますか？', romaji: 'Eigo ga hanaseru hito wa imasu ka?', english: 'Is there anyone who speaks English?' },
    ],
    tip: 'Emergency numbers in Japan: Police 110, Fire/Ambulance 119. Japan Travel Safety Info: #8000 for medical advice. Most urban police boxes (交番 koban) can help tourists.'
  },
  {
    id: 'social-situations',
    situation: 'Social situations & making friends',
    emoji: '🎉',
    vocabulary: [
      { japanese: '飲み会', reading: 'のみかい', romaji: 'nomikai', english: 'drinking party / social gathering' },
      { japanese: '乾杯', reading: 'かんぱい', romaji: 'kanpai', english: 'cheers!' },
      { japanese: '話す', reading: 'はなす', romaji: 'hanasu', english: 'talk / chat' },
      { japanese: '冗談', reading: 'じょうだん', romaji: 'joudan', english: 'joke' },
      { japanese: '面白い', reading: 'おもしろい', romaji: 'omoshiroi', english: 'interesting / funny' },
      { japanese: '約束する', reading: 'やくそくする', romaji: 'yakusoku suru', english: 'make plans / promise' },
      { japanese: '久しぶり', reading: 'ひさしぶり', romaji: 'hisashiburi', english: 'long time no see' },
      { japanese: '最近', reading: 'さいきん', romaji: 'saikin', english: 'recently' },
      { japanese: '元気でしたか', reading: 'げんきでしたか', romaji: 'genki deshita ka', english: 'how have you been?' },
      { japanese: '奢る', reading: 'おごる', romaji: 'ogoru', english: 'treat someone (pay)' },
    ],
    phrases: [
      { japanese: '久しぶりですね！', reading: 'ひさしぶりですね！', romaji: 'Hisashiburi desu ne!', english: 'Long time no see!' },
      { japanese: '最近どうですか？', reading: 'さいきんどうですか？', romaji: 'Saikin dou desu ka?', english: 'How have you been lately?' },
      { japanese: '今度一緒に飲みに行きましょう！', reading: 'こんどいっしょにのみにいきましょう！', romaji: 'Kondo issho ni nomi ni ikimashou!', english: 'Let\'s go for drinks together sometime!' },
      { japanese: '暇ですか？', reading: 'ひまですか？', romaji: 'Hima desu ka?', english: 'Are you free?' },
      { japanese: '乾杯！', reading: 'かんぱい！', romaji: 'Kanpai!', english: 'Cheers!' },
      { japanese: '今日は私が奢ります！', reading: 'きょうはわたしがおごります！', romaji: 'Kyou wa watashi ga ogorimasu!', english: "Today it's my treat!" },
    ],
    tip: '飲み会 (nomikai) drinking parties are a huge part of Japanese workplace and social culture. Pouring drinks for others before yourself, and saying かんぱい before the first drink, are standard etiquette.'
  },
]

export function getLessonById(id: string): TinyLesson | undefined {
  return tinyLessons.find(l => l.id === id)
}
