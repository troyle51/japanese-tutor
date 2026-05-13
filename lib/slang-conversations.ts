export interface SlangTerm {
  term: string
  explanation: string
}

export interface ConversationMessage {
  speaker: string
  japanese: string
  reading: string
  romaji: string
  english: string
  slangTerms?: SlangTerm[]
}

export interface SlangConversation {
  id: string
  title: string
  emoji: string
  setting: string
  messages: ConversationMessage[]
}

export const slangConversations: SlangConversation[] = [
  {
    id: 'convenience-store',
    title: 'At the Convenience Store',
    emoji: '🏪',
    setting: 'A FamilyMart in Tokyo. A college student picks up snacks late at night.',
    messages: [
      {
        speaker: 'Staff',
        japanese: 'いらっしゃいませ！',
        reading: 'いらっしゃいませ！',
        romaji: 'Irasshaimase!',
        english: 'Welcome!',
        slangTerms: [{ term: 'いらっしゃいませ', explanation: 'The standard greeting every Japanese store staff says when you enter — you don\'t need to respond to it.' }]
      },
      {
        speaker: 'Yuki (Student)',
        japanese: 'このおにぎり、あっためてもらえますか？',
        reading: 'このおにぎり、あっためてもらえますか？',
        romaji: 'Kono onigiri, atatamete moraemasu ka?',
        english: 'Could you heat up this rice ball for me?',
      },
      {
        speaker: 'Staff',
        japanese: 'はい、少々お待ちください。お箸はご入用ですか？',
        reading: 'はい、しょうしょうおまちください。おはしはごいりようですか？',
        romaji: 'Hai, shoushou omachi kudasai. Ohashi wa go-iriyou desu ka?',
        english: 'Yes, just a moment please. Do you need chopsticks?',
        slangTerms: [{ term: 'ご入用', explanation: 'ご入用 (go-iriyou) is polite store language for "do you need/want?" — you\'ll hear this constantly in Japanese shops.' }]
      },
      {
        speaker: 'Yuki',
        japanese: 'あ、大丈夫です。あとポイントカードってやってます？',
        reading: 'あ、だいじょうぶです。あとポイントカードってやってます？',
        romaji: 'A, daijoubu desu. Ato pointo kaado tte yattemasu?',
        english: 'Ah no thanks. Oh, do you have a points card thing?',
        slangTerms: [{ term: '〜ってやってます？', explanation: '〜ってやってます？ is casual shorthand for "do you do/have ~?" — super common in casual Tokyo speech.' }]
      },
      {
        speaker: 'Staff',
        japanese: 'はい、ファミペイはいかがでしょうか？',
        reading: 'はい、ファミペイはいかがでしょうか？',
        romaji: 'Hai, Famipay wa ikaga deshou ka?',
        english: 'Yes, would you like FamiPay?',
        slangTerms: [{ term: 'いかがでしょうか', explanation: 'いかがでしょうか is the super-polite way to offer something — literally "how about ~?" Used constantly in Japanese service industry.' }]
      },
      {
        speaker: 'Yuki',
        japanese: 'いいや、今日は現金で。ありがとう！',
        reading: 'いいや、きょうはげんきんで。ありがとう！',
        romaji: 'Ii ya, kyou wa genkin de. Arigatou!',
        english: 'Nah, cash today. Thanks!',
        slangTerms: [{ term: 'いいや', explanation: 'いいや is a casual "nah / no thanks" — more informal than いいえ. Common in casual Tokyo speech.' }]
      },
    ]
  },
  {
    id: 'friends-izakaya',
    title: 'Friends at an Izakaya',
    emoji: '🍺',
    setting: 'An izakaya (Japanese pub) in Shibuya. Two coworkers unwind after a long day.',
    messages: [
      {
        speaker: 'Kenji',
        japanese: 'お疲れ！今日もやばかったね。',
        reading: 'おつかれ！きょうもやばかったね。',
        romaji: 'Otsukare! Kyou mo yabakatta ne.',
        english: 'Good work! Today was crazy too, huh.',
        slangTerms: [
          { term: 'お疲れ', explanation: 'お疲れ (otsukare) — casual version of "good work/thanks for your effort." Said constantly among coworkers after work.' },
          { term: 'やばい', explanation: 'やばい (yabai) — originally meant "bad/dangerous" but now means anything intense: "amazing," "terrible," "crazy," or "awesome" depending on context. The Swiss Army knife of Japanese slang.' }
        ]
      },
      {
        speaker: 'Mika',
        japanese: 'ほんとに！部長の話、長すぎでしょ。',
        reading: 'ほんとに！ぶちょうのはなし、ながすぎでしょ。',
        romaji: 'Honto ni! Buchou no hanashi, nagasugideSho.',
        english: "Seriously! The manager's speech was way too long.",
        slangTerms: [{ term: '〜でしょ', explanation: '〜でしょ at the end of a sentence is like "right?" or "don\'t you think?" — seeking agreement. Super casual version of でしょう.' }]
      },
      {
        speaker: 'Kenji',
        japanese: 'とりあえず、かんぱい！',
        reading: 'とりあえず、かんぱい！',
        romaji: 'Toriaezu, kanpai!',
        english: 'Anyway, cheers!',
        slangTerms: [{ term: 'とりあえず', explanation: 'とりあえず (toriaezu) = "for now / anyway / first things first" — used constantly in Japanese to mean "let\'s just start with this."' }]
      },
      {
        speaker: 'Mika',
        japanese: 'かんぱい！あ、このから揚げ、マジうまい！',
        reading: 'かんぱい！あ、このからあげ、マジうまい！',
        romaji: 'Kanpai! A, kono karaage, maji umai!',
        english: 'Cheers! Oh, this fried chicken, seriously delicious!',
        slangTerms: [
          { term: 'マジ', explanation: 'マジ (maji) = "seriously / really" — like English "legit" or "for real." Very common in casual speech among young people.' },
          { term: 'うまい', explanation: 'うまい (umai) = "delicious / good" — more casual/masculine than おいしい. Also means "skillful/good at something."' }
        ]
      },
      {
        speaker: 'Kenji',
        japanese: 'でしょ！次どこ行く？二軒目行こうよ。',
        reading: 'でしょ！つぎどこいく？にけんめいこうよ。',
        romaji: 'Desho! Tsugi doko iku? Nikenme ikou yo.',
        english: "Right! Where next? Let's go for round two.",
        slangTerms: [{ term: '二軒目', explanation: '二軒目 (nikenme) = "second bar/venue of the night." Japanese nightlife culture often involves 一軒目 → 二軒目 → 三軒目 (bar hopping).' }]
      },
      {
        speaker: 'Mika',
        japanese: 'いいね！でも終電だけ気をつけてね。',
        reading: 'いいね！でもしゅうでんだけきをつけてね。',
        romaji: 'Ii ne! Demo shuuden dake ki wo tsukete ne.',
        english: "Sounds good! But watch out for the last train.",
        slangTerms: [{ term: '終電', explanation: '終電 (shuuden) = "last train." Missing the last train in Japan is a MAJOR concern — trains stop around midnight and taxis are expensive.' }]
      },
    ]
  },
  {
    id: 'station-staff',
    title: 'Asking for Help at the Station',
    emoji: '🚉',
    setting: 'Shinjuku Station — one of the world\'s busiest stations. A tourist asks a station staff member for help.',
    messages: [
      {
        speaker: 'Tourist (Maria)',
        japanese: 'すみません！新宿駅、迷子になってしまって…',
        reading: 'すみません！しんじゅくえき、まいごになってしまって…',
        romaji: 'Sumimasen! Shinjuku eki, maigo ni natte shimatte...',
        english: "Excuse me! I've gotten lost in Shinjuku Station...",
        slangTerms: [{ term: '〜てしまって', explanation: '〜てしまって expresses something that happened unintentionally or regrettably — like "I ended up..." or "I\'m sorry but..." Here it softens the request.' }]
      },
      {
        speaker: 'Staff',
        japanese: 'ご安心ください。どちらに行かれますか？',
        reading: 'ごあんしんください。どちらにいかれますか？',
        romaji: 'Go-anshin kudasai. Dochira ni ikaremasu ka?',
        english: "Please don't worry. Where are you headed?",
        slangTerms: [{ term: '〜れます (respect form)', explanation: '行かれますか is the respectful form of 行きますか — the ～られる/～れる form adds politeness when staff speaks to customers.' }]
      },
      {
        speaker: 'Maria',
        japanese: '渋谷に行きたいんですけど、どのホームですか？',
        reading: 'しぶやにいきたいんですけど、どのホームですか？',
        romaji: 'Shibuya ni ikitain desu kedo, dono hoomu desu ka?',
        english: "I want to go to Shibuya, which platform is it?",
        slangTerms: [{ term: '〜たいんですけど', explanation: '〜たいんですけど softens a want/request — the んです adds nuance ("the thing is, I want to...") and けど makes it polite and non-pushy.' }]
      },
      {
        speaker: 'Staff',
        japanese: '山手線の6番ホームです。青いマークの方面に進んでください。',
        reading: 'やまのてせんの6ばんホームです。あおいマークのほうめんにすすんでください。',
        romaji: 'Yamanote-sen no roku-ban hoomu desu. Aoi maaku no houomen ni susunde kudasai.',
        english: "It's Platform 6, the Yamanote Line. Please head toward the blue signs.",
      },
      {
        speaker: 'Maria',
        japanese: 'ありがとうございます！助かります！',
        reading: 'ありがとうございます！たすかります！',
        romaji: 'Arigatou gozaimasu! Tasukarimasu!',
        english: "Thank you so much! You're a lifesaver!",
        slangTerms: [{ term: '助かります', explanation: '助かります (tasukarimasu) = "you saved me / that\'s a great help." Literally "I am helped/saved." A very natural expression of gratitude.' }]
      },
    ]
  },
  {
    id: 'omiyage',
    title: 'Giving Omiyage at Work',
    emoji: '🎁',
    setting: 'An office in Osaka. A coworker returns from a trip and brings back souvenirs (omiyage).',
    messages: [
      {
        speaker: 'Hiroshi',
        japanese: '皆さん、北海道のお土産です！どうぞ。',
        reading: 'みなさん、ほっかいどうのおみやげです！どうぞ。',
        romaji: 'Minasan, Hokkaido no omiyage desu! Douzo.',
        english: "Everyone, I brought souvenirs from Hokkaido! Please help yourselves.",
        slangTerms: [{ term: 'どうぞ', explanation: 'どうぞ = "please (go ahead / help yourself)" — used when offering something. One of the most useful Japanese phrases.' }]
      },
      {
        speaker: 'Akiko',
        japanese: 'わあ、ありがとう！白い恋人！大好き！',
        reading: 'わあ、ありがとう！しろいこいびと！だいすき！',
        romaji: 'Waa, arigatou! Shiroi Koibito! Daisuki!',
        english: "Oh wow, thank you! Shiroi Koibito cookies! I love them!",
        slangTerms: [{ term: '白い恋人', explanation: '白い恋人 (Shiroi Koibito) = famous Hokkaido souvenir cookies — literally "white lover." One of the most iconic Japanese regional souvenirs.' }]
      },
      {
        speaker: 'Tanaka-san',
        japanese: 'お気遣いありがとうございます。ご旅行はいかがでしたか？',
        reading: 'おきづかいありがとうございます。ごりょこうはいかがでしたか？',
        romaji: 'Okizukai arigatou gozaimasu. Go-ryokou wa ikaga deshita ka?',
        english: "Thank you for your thoughtfulness. How was your trip?",
        slangTerms: [{ term: 'お気遣い', explanation: 'お気遣い (okizukai) = "your thoughtfulness / consideration" — a formal and warm way to say thank you for a gift or gesture.' }]
      },
      {
        speaker: 'Hiroshi',
        japanese: 'おかげさまで、最高でした！また機会があればぜひ。',
        reading: 'おかげさまで、さいこうでした！またきかいがあればぜひ。',
        romaji: 'Okagesama de, saikou deshita! Mata kikai ga areba zehi.',
        english: "Thanks to everyone's support, it was wonderful! I'd love to go again if the chance comes.",
        slangTerms: [
          { term: 'おかげさまで', explanation: 'おかげさまで (okagesama de) = "thanks to you / fortunately" — a humble expression acknowledging others\' help or support. Very polite and warm.' },
          { term: 'ぜひ', explanation: 'ぜひ (zehi) = "by all means / definitely / I\'d love to" — used to express strong desire or enthusiasm for something.' }
        ]
      },
    ]
  },
  {
    id: 'hanami',
    title: 'Cherry Blossom Viewing (Hanami)',
    emoji: '🌸',
    setting: 'Ueno Park, Tokyo in spring. Friends gather under cherry blossom trees.',
    messages: [
      {
        speaker: 'Yuko',
        japanese: 'やばい、桜が満開だ！インスタ映えする！',
        reading: 'やばい、さくらがまんかいだ！インスタばえする！',
        romaji: 'Yabai, sakura ga mankai da! Insuta-bae suru!',
        english: "Wow, the cherry blossoms are in full bloom! So Insta-worthy!",
        slangTerms: [
          { term: '満開', explanation: '満開 (mankai) = "full bloom" — used specifically for flowers, especially sakura. Hearing this word means it\'s peak cherry blossom season.' },
          { term: 'インスタ映え', explanation: 'インスタ映え (insuta-bae) = "Instagram-worthy" — lit. "looks good on Instagram." 映え (bae) entered Japanese slang from English "bae" but evolved to mean "photogenic/visually stunning."' }
        ]
      },
      {
        speaker: 'Daisuke',
        japanese: 'ほんと！でも場所取り、超大変だったよ。朝6時から待ったもん。',
        reading: 'ほんと！でもばしょとり、ちょうたいへんだったよ。あさ6じからまったもん。',
        romaji: 'Honto! Demo bashitori, chou taihen datta yo. Asa roku-ji kara matta mon.',
        english: "Really! But getting a spot was super tough. I waited from 6am!",
        slangTerms: [
          { term: '場所取り', explanation: '場所取り (bashitori) = "spot/place saving" — a serious ritual during hanami where someone arrives very early (sometimes dawn) to claim a good spot under the trees.' },
          { term: '〜もん', explanation: '〜もん at the end is casual and slightly complaining — like "I did, you know" / "I mean, I had to." Emphasizes the speaker\'s effort or justification.' }
        ]
      },
      {
        speaker: 'Yuko',
        japanese: 'お疲れ様！とりあえず、かんぱいしよ！',
        reading: 'おつかれさま！とりあえず、かんぱいしよ！',
        romaji: 'Otsukaresama! Toriaezu, kanpai shiyo!',
        english: "Good work! Anyway, let's toast!",
      },
      {
        speaker: 'Riko',
        japanese: 'この時期だけだもんね。花見、やっぱり最高だよ。',
        reading: 'このじきだけだもんね。はなみ、やっぱりさいこうだよ。',
        romaji: 'Kono jiki dake da mon ne. Hanami, yappari saikou da yo.',
        english: "It's only this time of year after all. Hanami is still the best.",
        slangTerms: [
          { term: 'やっぱり', explanation: 'やっぱり (yappari) = "after all / as expected / still" — used when something confirms what you already felt or believed. One of the most used words in natural Japanese conversation.' },
          { term: '最高', explanation: '最高 (saikou) = "the best / amazing / top-notch" — literally "highest." Used for anything excellent.' }
        ]
      },
      {
        speaker: 'Daisuke',
        japanese: 'あ、花びらが弁当に落ちた。まあ、風流だね。',
        reading: 'あ、はなびらがべんとうにおちた。まあ、ふうりゅうだね。',
        romaji: 'A, hanabira ga bentou ni ochita. Maa, fuuryuu da ne.',
        english: "Oh, a petal fell in my bento box. Well, that's poetic.",
        slangTerms: [{ term: '風流', explanation: '風流 (fuuryuu) = "poetic / tasteful / refined elegance" — a uniquely Japanese concept appreciating the beauty and transience of nature. Finding a petal in your food is 風流, not a problem!' }]
      },
    ]
  },
]
