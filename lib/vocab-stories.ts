export interface VocabStory {
  block: number
  title: string
  titleEnglish: string
  text: string
  reading: string
  romaji: string
  translation: string
}

export const vocabStories: VocabStory[] = [
  {
    block: 1,
    title: '田中さんと私',
    titleEnglish: 'Tanaka-san and Me',
    text: '私は田中さんが好きです。彼女はいい人です。今日、彼女は私の家に来ました。私たちは大きなテーブルで話しました。彼女は「これはとてもいいですね」と言いました。私たちはとても楽しかったです。',
    reading: 'わたしはたなかさんがすきです。かのじょはいいひとです。きょう、かのじょはわたしのいえにきました。わたしたちはおおきなテーブルではなしました。かのじょは「これはとてもいいですね」といいました。わたしたちはとてもたのしかったです。',
    romaji: 'Watashi wa Tanaka-san ga suki desu. Kanojo wa ii hito desu. Kyou, kanojo wa watashi no ie ni kimashita. Watashitachi wa ookina teeburu de hanashimashita.',
    translation: "I like Tanaka-san. She's a good person. Today she came to my house. We talked at a big table. She said 'This is really nice.' We had a great time."
  },
  {
    block: 2,
    title: '買い物で数を使う',
    titleEnglish: 'Using Numbers While Shopping',
    text: '「それはいくらですか？」と聞きました。「三百円です」と店員さんが言いました。「何個ありますか？」「十個あります。」私は二つ買いました。合計で六百円でした。「ありがとうございます！」',
    reading: '「それはいくらですか？」とききました。「さんびゃくえんです」とてんいんさんがいいました。「なんこありますか？」「じっこあります。」わたしはふたつかいました。ごうけいでろっぴゃくえんでした。',
    romaji: '"Sore wa ikura desu ka?" to kikimashita. "Sanbyaku en desu" to ten-in-san ga iimashita.',
    translation: '"How much is that?" I asked. "300 yen," said the staff. "How many do you have?" "Ten." I bought two. The total was 600 yen. "Thank you!"'
  },
  {
    block: 3,
    title: '忙しい一日',
    titleEnglish: 'A Busy Day',
    text: '今日は朝早く起きました。午前七時から勉強しました。昼に友達と食べました。午後三時、授業がありました。夜、疲れて早く寝ました。「明日も頑張ろう！」と思いながら眠りました。',
    reading: 'きょうはあさはやくおきました。ごぜんしちじからべんきょうしました。ひるにともだちとたべました。ごごさんじ、じゅぎょうがありました。よる、つかれてはやくねました。',
    romaji: 'Kyou wa asa hayaku okimashita. Gozen shichi-ji kara benkyou shimashita.',
    translation: 'Today I woke up early in the morning. I studied from 7am. I ate with friends at noon. At 3pm there was class. In the evening, tired, I went to sleep early. "I\'ll work hard again tomorrow!" I thought as I fell asleep.'
  },
  {
    block: 4,
    title: 'ラーメン屋で',
    titleEnglish: 'At the Ramen Shop',
    text: '友達と有名なラーメン屋に行きました。メニューを見て、醤油ラーメンを注文しました。「とてもおいしそうですね！」と私は言いました。「辛いの大丈夫ですか？」と店員さんが聞きました。「はい、大丈夫です！」食べ終わって「ごちそうさまでした！」と言いました。',
    reading: 'ともだちとゆうめいなラーメンやにいきました。メニューをみて、しょうゆラーメンをちゅうもんしました。',
    romaji: 'Tomodachi to yuumei na raamen-ya ni ikimashita. Menyuu wo mite, shouyu raamen wo chuumon shimashita.',
    translation: 'I went to a famous ramen shop with a friend. I looked at the menu and ordered soy sauce ramen. "It looks so delicious!" I said. "Is spicy OK?" the staff asked. "Yes, it\'s fine!" After eating I said "Gochisousama deshita!"'
  },
  {
    block: 5,
    title: '新しい部屋',
    titleEnglish: 'New Room',
    text: '私の新しい部屋は小さいですが、好きです。窓の右にテーブルがあります。テーブルの上に本があります。ベッドはドアの左にあります。外を見ると公園が近くにあります。この部屋はとても住みやすいです。',
    reading: 'わたしのあたらしいへやはちいさいですが、すきです。まどのみぎにテーブルがあります。テーブルのうえにほんがあります。ベッドはドアのひだりにあります。',
    romaji: 'Watashi no atarashii heya wa chiisai desu ga, suki desu. Mado no migi ni teeburu ga arimasu.',
    translation: "My new room is small but I like it. There's a table to the right of the window. There are books on top of the table. The bed is to the left of the door. Looking outside, there's a park nearby. This room is very comfortable to live in."
  },
  {
    block: 6,
    title: '頑張る学生',
    titleEnglish: 'The Hardworking Student',
    text: '田村くんはとても真面目な学生です。毎日授業に出て、先生の話をよく聞きます。宿題もすぐにやります。わからないことがあると、先生に質問します。試験の前は復習を必ずします。「覚えたことは忘れないようにしよう」といつも言っています。',
    reading: 'たむらくんはとてもまじめながくせいです。まいにちじゅぎょうにでて、せんせいのはなしをよくききます。',
    romaji: 'Tamura-kun wa totemo majime na gakusei desu. Mainichi jugyou ni dete, sensei no hanashi wo yoku kikimasu.',
    translation: 'Tamura-kun is a very serious student. He attends class every day and listens carefully to the teacher. He does homework right away. When there\'s something he doesn\'t understand, he asks the teacher. Before exams, he always reviews. He always says "Let me not forget what I\'ve memorized."'
  },
  {
    block: 7,
    title: '家族の集まり',
    titleEnglish: 'Family Gathering',
    text: '今日は家族が全員集まりました。お父さん、お母さん、弟、妹が来ました。お兄さんは彼女を連れてきました。「はじめまして！」と彼女は言いました。私たちは彼女がとても好きになりました。みんなで夕食を食べて、楽しく話しました。',
    reading: 'きょうはかぞくがぜんいんあつまりました。おとうさん、おかあさん、おとうと、いもうとがきました。',
    romaji: 'Kyou wa kazoku ga zen-in atsumarimashita. Otousan, okaasan, otouto, imouto ga kimashita.',
    translation: 'Today the whole family gathered. Dad, mom, younger brother, and younger sister came. My older brother brought his girlfriend. "Nice to meet you!" she said. We all really liked her. We all ate dinner together and had a fun conversation.'
  },
  {
    block: 8,
    title: '公園で',
    titleEnglish: 'At the Park',
    text: '今日は公園を散歩しました。まっすぐ歩いて、橋を渡りました。橋の手前で右に曲がりました。木の下に座って休みました。子供たちが走り回っていました。「ここは気持ちいいな」と思いながら、ゆっくり帰りました。',
    reading: 'きょうはこうえんをさんぽしました。まっすぐあるいて、はしをわたりました。はしのてまえでみぎにまがりました。',
    romaji: 'Kyou wa kouen wo sanpo shimashita. Massugu aruite, hashi wo watarimashita.',
    translation: 'Today I took a walk in the park. I walked straight and crossed the bridge. Just before the bridge, I turned right. I sat under a tree and rested. Children were running around. "It feels so nice here," I thought as I slowly headed home.'
  },
  {
    block: 9,
    title: '電車で迷子',
    titleEnglish: 'Lost on the Train',
    text: '初めて新宿駅を使いました。地図を見ても、どこか分かりませんでした。「渋谷に行くには何番ホームですか？」と駅員さんに聞きました。「山手線で6番ホームです。乗り換えは要りません」と教えてくれました。無事に切符を買って電車に乗れました。',
    reading: 'はじめてしんじゅくえきをつかいました。ちずをみても、どこかわかりませんでした。',
    romaji: 'Hajimete Shinjuku eki wo tsukaimashita. Chizu wo mite mo, doko ka wakarimasen deshita.',
    translation: "I used Shinjuku Station for the first time. Even looking at the map, I didn't know where I was. I asked the station staff \"Which platform for Shibuya?\" \"It's Platform 6 on the Yamanote Line, no transfer needed,\" they told me. I safely bought a ticket and got on the train."
  },
  {
    block: 10,
    title: '風邪をひいた',
    titleEnglish: 'Catching a Cold',
    text: '昨日から体が変だと思っていました。今朝、熱を測ったら38度でした。頭も痛くて、咳も出ます。お母さんに「病院に行きなさい」と言われました。医者に診てもらったら「風邪ですね、薬を飲んで休んでください」と言われました。今日はゆっくり休みます。',
    reading: 'きのうからからだがへんだとおもっていました。けさ、ねつをはかったら38どでした。あたまもいたくて、せきもでます。',
    romaji: 'Kinou kara karada ga hen da to omotte imashita. Kesa, netsu wo hakattara sanju-hachi do deshita.',
    translation: "Since yesterday I thought my body felt strange. This morning I took my temperature and it was 38°C. My head hurts and I have a cough. Mom told me to go to the hospital. The doctor examined me and said 'It's a cold, take medicine and rest.' I'll rest today."
  },
  {
    block: 11,
    title: 'スマホなしの一日',
    titleEnglish: 'A Day Without a Smartphone',
    text: '今日、うっかりスマホを忘れてしまいました。電話もメールも使えません。LINEの返信もできません。でも、意外と平気でした。Wi-Fiがなくても、友達と直接話せばいいと気づきました。「スマホに頼りすぎかな」と少し思いました。',
    reading: 'きょう、うっかりスマホをわすれてしまいました。でんわもメールもつかえません。LINEのへんしんもできません。',
    romaji: 'Kyou, ukkari sumaho wo wasurete shimaimashita. Denwa mo meeru mo tskaemasen.',
    translation: "Today I accidentally forgot my smartphone. I can't use phone calls or email. I can't reply on LINE either. But surprisingly I was fine. I realized that even without WiFi, I can just talk directly with friends. I thought 'Maybe I rely on my smartphone too much.'"
  },
  {
    block: 12,
    title: '天気予報がはずれた',
    titleEnglish: 'Wrong Weather Forecast',
    text: '今日は晴れると思って傘を持たずに出かけました。でも昼ごろから急に曇って、夕方には雨が降り始めました。「やばい！傘がない」と思いました。コンビニで傘を買いました。帰り道、風も強くて寒かったです。明日は必ず天気を確認します。',
    reading: 'きょうははれるとおもってかさをもたずにでかけました。でもひるごろからきゅうにくもって、ゆうがたにはあめがふりはじめました。',
    romaji: 'Kyou wa hareru to omotte kasa wo motazu ni dekakemashita. Demo hirugoro kara kyuu ni kumotte, yuugata ni wa ame ga furihajimemashita.',
    translation: "I went out without an umbrella thinking it would be sunny. But around noon it suddenly got cloudy, and by evening it started raining. 'Oh no, I don't have an umbrella!' I thought. I bought an umbrella at the convenience store. On the way home it was also windy and cold. Tomorrow I'll definitely check the weather."
  },
  {
    block: 13,
    title: 'セールで買いすぎた',
    titleEnglish: 'Bought Too Much at the Sale',
    text: '今日、デパートでセールがありました。値段が安かったので、たくさん買いました。試着室で服を試着して、四着も買ってしまいました。レシートを見て驚きました。「高い！」でも服はどれもきれいで、満足しています。次は予算を決めてから行きます。',
    reading: 'きょう、デパートでセールがありました。ねだんがやすかったので、たくさんかいました。しちゃくしつでふくをしちゃくして、よんちゃくもかってしまいました。',
    romaji: 'Kyou, depaato de seeru ga arimashita. Nedan ga yasukatta node, takusan kaimashita.',
    translation: "Today there was a sale at the department store. Because the prices were cheap, I bought a lot. I tried on clothes in the fitting room and ended up buying four items. I was surprised when I looked at the receipt. 'That's expensive!' But all the clothes are beautiful so I'm satisfied. Next time I'll decide on a budget first."
  },
  {
    block: 14,
    title: '新しい隣人',
    titleEnglish: 'The New Neighbor',
    text: '昨日、隣に新しい人が引っ越してきました。ドアをノックして「はじめまして！山田と申します。よろしくお願いします」と言いました。彼は「田中です。こちらこそよろしくお願いします！困ったことがあれば何でも言ってください」と笑顔で言いました。とても良い人そうです。',
    reading: 'きのう、となりにあたらしいひとがひっこしてきました。ドアをノックして「はじめまして！やまだともうします。よろしくおねがいします」といいました。',
    romaji: 'Kinou, tonari ni atarashii hito ga hikkoshite kimashita.',
    translation: "Yesterday a new person moved in next door. I knocked on the door and said 'Nice to meet you! My name is Yamada. Pleased to meet you.' He said with a smile 'I'm Tanaka. Likewise! If there's anything you need, please let me know.' He seems like a very nice person."
  },
  {
    block: 15,
    title: '試験の前日',
    titleEnglish: 'The Night Before the Exam',
    text: '明日は大切な試験です。とても心配で、なかなか眠れません。「失敗したらどうしよう」と思うと怖くなります。でも友達から「大丈夫だよ、頑張ってきたんだから」とメッセージが来ました。そのメッセージを読んで、少し元気が出ました。きっとうまくいくと信じます。',
    reading: 'あしたはたいせつなしけんです。とてもしんぱいで、なかなかねむれません。',
    romaji: 'Ashita wa taisetsu na shiken desu. Totemo shinpai de, nakanaka nemuremase n.',
    translation: "Tomorrow is an important exam. I'm very worried and can't sleep easily. Thinking 'What if I fail?' makes me scared. But my friend sent a message: 'You'll be fine, you've been working hard.' Reading that message, I felt a bit more energized. I believe it will go well."
  },
  {
    block: 16,
    title: '東京を探索する',
    titleEnglish: 'Exploring Tokyo',
    text: '今日は東京を観光しました。まず銀行でお金を換えて、渋谷に行きました。有名な交差点を渡ったとき、「本物だ！」と思いました。図書館に寄って、公園でお昼を食べました。夜は映画館で映画を見ました。東京は本当に世界的な都市ですね。',
    reading: 'きょうはとうきょうをかんこうしました。まずぎんこうでおかねをかえて、しぶやにいきました。',
    romaji: 'Kyou wa Toukyou wo kankou shimashita. Mazu ginkou de okane wo kaete, Shibuya ni ikimashita.',
    translation: "Today I toured Tokyo. First I exchanged money at the bank and went to Shibuya. When I crossed the famous intersection, I thought 'It's the real thing!' I stopped by the library and ate lunch in the park. In the evening I watched a movie at the cinema. Tokyo is truly a world-class city."
  },
  {
    block: 17,
    title: '週末の楽しみ',
    titleEnglish: 'Weekend Fun',
    text: '週末は好きなことをします。朝、散歩してから、カラオケに行きました。友達と一緒に歌うのが大好きです。その後、温泉に行って疲れを取りました。温泉は日本の最高の文化だと思います。夕方は映画を見て、早めに休みました。最高の週末でした！',
    reading: 'しゅうまつはすきなことをします。あさ、さんぽしてから、カラオケにいきました。',
    romaji: 'Shuumatsu wa suki na koto wo shimasu. Asa, sanpo shite kara, karaoke ni ikimashita.',
    translation: "On weekends I do what I like. In the morning I went for a walk, then went to karaoke. I love singing with friends. After that I went to an onsen and relieved my tiredness. I think onsen is Japan's best cultural tradition. In the evening I watched a movie and went to bed early. It was the best weekend!"
  },
  {
    block: 18,
    title: '日本語を勉強する理由',
    titleEnglish: 'Why I Study Japanese',
    text: '日本語は難しいですが、面白いです。ひらがな、カタカナ、漢字があって、大変です。でも少しずつ上手になるのが嬉しいです。日本語ができると、便利なことがたくさんあります。旅行が楽しくなります。アニメや映画がわかります。友達も増えます。もっと頑張りたいです。',
    reading: 'にほんごはむずかしいですが、おもしろいです。ひらがな、カタカナ、かんじがあって、たいへんです。',
    romaji: 'Nihongo wa muzukashii desu ga, omoshiroi desu.',
    translation: "Japanese is difficult but interesting. There's hiragana, katakana, and kanji — it's tough. But it's joyful to gradually improve. Being able to speak Japanese has many conveniences. Travel becomes more fun. You can understand anime and movies. You make more friends. I want to work even harder."
  },
  {
    block: 19,
    title: 'なぜ日本が好きか',
    titleEnglish: 'Why I Like Japan',
    text: '日本が好きな理由はたくさんあります。食べ物がおいしいからです。でも、それだけじゃありません。人が親切だということもあります。もし困っていると、すぐに助けてくれます。また、景色もきれいです。ずっと住みたいくらい好きです。できれば、もっと長く日本にいたいです。',
    reading: 'にほんがすきなりゆうはたくさんあります。たべものがおいしいからです。でも、それだけじゃありません。',
    romaji: 'Nihon ga suki na riyuu wa takusan arimasu. Tabemono ga oishii kara desu.',
    translation: "There are many reasons I like Japan. It's because the food is delicious. But that's not all. It's also that people are kind. If you're in trouble, they help you right away. Also, the scenery is beautiful. I like it so much I could live there forever. If possible, I want to stay in Japan longer."
  },
  {
    block: 20,
    title: 'やっと春休み',
    titleEnglish: 'Spring Break At Last',
    text: 'やっと春休みになりました！本当に大変な学期でした。毎日たくさん勉強して、とても疲れました。でも、もちろんその分、たくさん覚えました。まず、ゆっくり休みます。それから少し旅行したいです。友達とも遊びたいです。ぜひ充実した春休みにしたいと思います！',
    reading: 'やっとはるやすみになりました！ほんとうにたいへんながっきでした。',
    romaji: 'Yatto haruyasumi ni narimashita! Hontou ni taihen na gakki deshita.',
    translation: "Spring break has finally come! It was really a tough semester. I studied a lot every day and got very tired. But of course I memorized a lot because of that. First, I'll rest slowly. Then I want to travel a little. I also want to hang out with friends. I definitely want to have a fulfilling spring break!"
  },
  {
    block: 21,
    title: '引越しの日',
    titleEnglish: 'Moving Day',
    text: '今日は新しいアパートに引越ししました。まず荷物を運んで、家具を部屋に置きました。本棚を作ろうとしましたが、難しくて友達に手伝ってもらいました。全部終わった後、友達に感謝して「ありがとう、本当に助かった！」と言いました。新生活が楽しみです。',
    reading: 'きょうはあたらしいアパートにひっこししました。まずにもつをはこんで、かぐをへやにおきました。',
    romaji: 'Kyou wa atarashii apaato ni hikkoshi shimashita.',
    translation: "Today I moved into my new apartment. First I moved the luggage and placed the furniture in the rooms. I tried to assemble the bookshelf but it was difficult, so I had my friend help me. After it was all done, I thanked my friend and said 'Thank you, you really saved me!' I'm looking forward to my new life."
  },
  {
    block: 22,
    title: '初めての面接',
    titleEnglish: 'First Job Interview',
    text: '今日は就職活動で初めての面接でした。とても緊張しました。「弊社を志望した理由は何ですか？」という質問が難しかったです。でも準備していた答えを言えました。終わって「お疲れ様でした」と言われて、ほっとしました。結果が楽しみでもあり、心配でもあります。',
    reading: 'きょうはしゅうしょくかつどうではじめてのめんせつでした。とてもきんちょうしました。',
    romaji: 'Kyou wa shuushoku katsudou de hajimete no mensetsu deshita.',
    translation: "Today was my first interview for job hunting. I was very nervous. The question 'What is your reason for wanting to join our company?' was difficult. But I was able to give the answer I had prepared. After it ended, I felt relieved when they said 'Good work today.' I'm both looking forward to the result and worried about it."
  },
  {
    block: 23,
    title: '居酒屋での夜',
    titleEnglish: 'A Night at the Izakaya',
    text: '同僚と居酒屋に行きました。まずビールで乾杯！唐揚げ、たこ焼き、お刺身を注文しました。「これ、マジでうまい！」とみんなが言いました。醤油をつけて食べると最高です。食べ放題だったので、お腹いっぱい食べました。楽しい夜でした。ごちそうさまでした！',
    reading: 'どうりょうといざかやにいきました。まずビールでかんぱい！からあげ、たこやき、おさしみをちゅうもんしました。',
    romaji: 'Douryou to izakaya ni ikimashita. Mazu biiru de kanpai!',
    translation: "I went to an izakaya with colleagues. First, cheers with beer! We ordered fried chicken, takoyaki, and sashimi. 'This is seriously delicious!' everyone said. It tastes best when you dip it in soy sauce. It was all-you-can-eat so we ate until we were full. It was a fun night. Thank you for the meal!"
  },
  {
    block: 24,
    title: '初めての京都',
    titleEnglish: 'First Time in Kyoto',
    text: '先週、初めて京都に旅行しました。ホテルにチェックインしてから、観光に出かけました。有名なお寺や神社をたくさん参拝しました。写真もたくさん撮りました。迷子になりそうになりましたが、観光案内所で助けてもらいました。お土産もたくさん買いました。また来たいです！',
    reading: 'せんしゅう、はじめてきょうとにりょこうしました。ホテルにチェックインしてから、かんこうにでかけました。',
    romaji: 'Senshu, hajimete Kyoto ni ryokou shimashita.',
    translation: "Last week, I traveled to Kyoto for the first time. After checking into the hotel, I went sightseeing. I visited many famous temples and shrines. I also took lots of photos. I almost got lost but was helped at the tourist information center. I bought lots of souvenirs too. I want to come again!"
  },
  {
    block: 25,
    title: '友達の紹介',
    titleEnglish: 'Introducing My Friend',
    text: '私の友達、ケンくんを紹介します。彼は背が高くて、かっこいいです。髪が短くて、顔がきれいです。とても優しくて、いつも笑顔です。明るくて、賢くて、面白い人です。でも時々、恥ずかしがり屋です。私たちは五年間の友達です。彼は最高の友達です。',
    reading: 'わたしのともだち、ケンくんをしょうかいします。かれはせがたかくて、かっこいいです。',
    romaji: 'Watashi no tomodachi, Ken-kun wo shoukai shimasu.',
    translation: "Let me introduce my friend Ken. He is tall and cool. He has short hair and a nice face. He is very kind and always smiling. He's cheerful, smart, and funny. But sometimes he's shy. We've been friends for five years. He is the best friend."
  },
  {
    block: 26,
    title: 'アニメの話',
    titleEnglish: 'Talking About Anime',
    text: '友達とアニメについて話しました。「最近、何を見ている？」「新しいドラマが面白いよ！主人公がかっこいい俳優だし」「ニュースでも有名人になってたね。ライブも行くの？」「もちろん！チケットを予約した」「すごい！私もそのアイドル大好き！一緒に行こう！」',
    reading: 'ともだちとアニメについてはなしました。「さいきん、なにをみている？」',
    romaji: 'Tomodachi to anime ni tsuite hanashimashita.',
    translation: "I talked with friends about anime. 'What are you watching recently?' 'The new drama is interesting! The main character is a cool actor.' 'He was famous in the news too. Are you going to the live concert?' 'Of course! I reserved tickets.' 'Wow! I love that idol too! Let's go together!'"
  },
  {
    block: 27,
    title: 'お正月の思い出',
    titleEnglish: 'New Year Memories',
    text: '日本のお正月は大好きです。家族みんなで神社にお参りに行きます。着物を着て歩くのが好きです。子供の頃、おじいさんからお年玉をもらいました。みんなで「あけましておめでとう！よろしくお願いします！」と言いました。おせち料理もおいしかったです。日本の伝統はすばらしいです。',
    reading: 'にほんのおしょうがつはだいすきです。かぞくみんなでじんじゃにおまいりにいきます。',
    romaji: "Nihon no Oshougatsu wa daisuki desu. Kazoku minna de jinja ni omairi ni ikimasu.",
    translation: "I love Japanese New Year. The whole family goes to visit the shrine. I love walking while wearing a kimono. When I was a child, my grandfather gave me New Year's money. Everyone said 'Happy New Year! Please treat us well again!' The osechi New Year's food was also delicious. Japanese traditions are wonderful."
  },
  {
    block: 28,
    title: '就職活動が終わった',
    titleEnglish: 'Job Hunting is Over',
    text: 'ついに就職活動が終わりました！たくさんの会社に応募して、面接を受けました。失敗もありましたが、最終的に大好きな会社に採用されました。「努力すれば夢は叶う」と実感しました。これからのキャリアのために、スキルをもっと身につけたいです。将来が楽しみです！',
    reading: 'ついにしゅうしょくかつどうがおわりました！たくさんのかいしゃにおうぼして、めんせつをうけました。',
    romaji: 'Tsui ni shuushoku katsudou ga owarimashita!',
    translation: "Job hunting has finally ended! I applied to many companies and had many interviews. There were failures too, but in the end I was hired by a company I really love. I realized 'If you work hard, your dreams come true.' I want to develop more skills for my future career. I'm looking forward to the future!"
  },
  {
    block: 29,
    title: '環境を守ろう',
    titleEnglish: "Let's Protect the Environment",
    text: '最近、地球温暖化が心配です。空気の汚染も深刻です。私は毎日ゴミを分別してリサイクルしています。エネルギーを節約するために電気をこまめに消します。先週末、山で植樹ボランティアをしました。美しい川や海を守りたいです。猫や犬、鳥も幸せに生きてほしいです。',
    reading: 'さいきん、ちきゅうおんだんかがしんぱいです。くうきのおせんもしんこくです。',
    romaji: 'Saikin, chikyu ondanka ga shinpai desu.',
    translation: "Recently I'm worried about global warming. Air pollution is serious too. I separate and recycle garbage every day. To save energy, I turn off lights regularly. Last weekend I volunteered tree-planting in the mountains. I want to protect the beautiful rivers and oceans. I also want cats, dogs, and birds to live happily."
  },
  {
    block: 30,
    title: '私の夢',
    titleEnglish: 'My Dream',
    text: '私の夢は翻訳者になることです。これは簡単ではありませんが、決めました。目標に向かって毎日努力します。困難な挑戦もたくさんあります。でも変化を恐れずに進みます。人生は大切な選択の連続です。未来への計画を持ち、今を一生懸命生きます。幸せで自由な人生を送りたいです。感謝して生きます。',
    reading: 'わたしのゆめはほんやくしゃになることです。これはかんたんではありませんが、きめました。',
    romaji: 'Watashi no yume wa hon-yakusha ni naru koto desu.',
    translation: "My dream is to become a translator. This is not easy, but I've decided. I work hard every day toward my goal. There are many difficult challenges. But I'll move forward without fearing change. Life is a series of important choices. I hold plans for the future and live today with all my effort. I want to lead a happy and free life. I'll live with gratitude."
  },
]
