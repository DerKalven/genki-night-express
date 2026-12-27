// Episodes 8–10. Short example lines double as practice prompts.
const seasonDecks=[`
明後日 あさって day_after_tomorrow|明後日会おう。|Let’s meet the day after tomorrow.|明後日は休みだ。|I’m off the day after tomorrow.|明後日も来る？|Are you coming the day after tomorrow too?
雨 あめ rain|雨が降っている。|It’s raining.|明日は雨だと思う。|I think it’ll rain tomorrow.|雨が好き？|Do you like rain?
会社員 かいしゃいん office_worker|父は会社員だ。|Dad works for a company.|会社員じゃないよ。|I’m not an office worker.|姉も会社員です。|My sister works for a company too.
カメラ - camera|カメラを持っていく？|Will you take a camera?|そのカメラは高い？|Is that camera expensive?|カメラを忘れた。|I forgot my camera.
カラオケ - karaoke|カラオケに行く？|Going to karaoke?|カラオケは好きじゃない。|I don’t like karaoke.|カラオケは楽しかった。|Karaoke was fun.
空気 くうき air|空気がいいね。|The air is nice.|山の空気が好きだ。|I like the mountain air.|外の空気は冷たい。|The air outside is cold.
今朝 けさ this_morning|今朝、何を食べた？|What did you eat this morning?|今朝は寒かった。|It was cold this morning.|今朝も泳いだ。|I swam again this morning.
今月 こんげつ this_month|今月は忙しい。|I’m busy this month.|今月の予定は？|What are your plans this month?|今月はお金がない。|I’m broke this month.
仕事 しごと work|仕事はどう？|How’s work?|明日は仕事だ。|I work tomorrow.|仕事が終わった。|Work is over.
大学生 だいがくせい university_student|兄は大学生だ。|My brother is in college.|大学生だと思う。|I think she’s a college student.|大学生が三人いる。|There are three college students.
天気予報 てんきよほう weather_forecast|天気予報を見た？|Did you see the forecast?|天気予報を聞こう。|Let’s listen to the forecast.|天気予報では雨だ。|The forecast says rain.
所 ところ place|静かな所だ。|It’s a quiet place.|どんな所？|What’s it like there?|ここは涼しい所だ。|This spot is cool.
トマト - tomato|トマトを切って。|Cut the tomato.|トマトが二つある。|There are two tomatoes.|トマトは要る？|Do we need tomatoes?
夏 なつ summer|夏が好きだ。|I like summer.|夏は海で泳ぐ。|I swim in the sea in summer.|日本の夏は暑い。|Summer in Japan is hot.
何か なにか something|何か飲む？|Want something to drink?|何か買おう。|Let’s buy something.|何かある？|Is there anything?
パーティー - party|パーティーに来る？|Coming to the party?|パーティーは何時？|When’s the party?|パーティーをしよう。|Let’s throw a party.
バーベキュー - barbecue|バーベキューをする。|We’re having a barbecue.|バーベキューは明日だ。|The barbecue is tomorrow.|バーベキューに行こう。|Let’s go to the barbecue.
箸 はし chopsticks|箸を使う？|Do you use chopsticks?|箸をください。|Chopsticks, please.|箸を忘れないで。|Don’t forget the chopsticks.
冬 ふゆ winter|冬は寒い。|Winter is cold.|冬は好き？|Do you like winter?|冬に日本に行く。|I’m going to Japan in winter.
ホームステイ - homestay|ホームステイをしている。|I’m staying with a host family.|ホームステイはどう？|How’s the homestay?|ホームステイの家族は親切だ。|My host family is kind.
毎週 まいしゅう every_week|毎週会う。|We meet each week.|毎週ここに来る？|Do you come here every week?|毎週映画を見る。|I watch a movie every week.
来月 らいげつ next_month|来月帰る。|I’ll return next month.|来月の試験は難しい。|Next month’s exam is hard.|来月は暇？|Are you free next month?
上手 じょうず skillful|歌が上手だね。|You sing well.|料理が上手な人だ。|He’s a good cook.|日本語が上手ですね。|Your Japanese is good.
下手 へた unskillful|歌が下手だ。|I’m bad at singing.|運転が下手です。|I drive poorly.|料理は下手じゃない。|I’m not bad at cooking.
有名 ゆうめい famous|有名な店だ。|It’s a famous shop.|この人は有名？|Is this person famous?|京都は有名だと思う。|I think Kyoto is famous.
降る ふる fall_as_rain_or_snow|雨が降ると思う。|I think it’ll rain.|雪が降っている。|It’s snowing.|今日は雨が降らない。|It won’t rain today.
洗う あらう wash|手を洗って。|Wash your hands.|トマトを洗う。|I’ll wash the tomatoes.|車を洗った。|I washed the car.
言う いう say|何て言った？|What did you say?|母がそう言っていた。|Mom said so.|言わないでください。|Please don’t tell anyone.
要る いる need|袋は要る？|Need a bag?|お金は要らない。|I don’t need money.|箸が要ります。|We need chopsticks.
遅くなる おそくなる be_late|今日は遅くなる。|I’ll be late today.|遅くならないでね。|Don’t be late.|仕事で遅くなった。|Work made me late.
思う おもう think|どう思う？|What do you think?|いいと思います。|I think it’s good.|私もそう思う。|I think so too.
切る きる cut|肉を切る。|I’ll cut the meat.|まだ切らないで。|Don’t cut it yet.|野菜を切った。|I cut the vegetables.
作る つくる make|何を作る？|What will you make?|お弁当を作ります。|I make a boxed lunch.|父が作った。|Dad made it.
持っていく もっていく take_along|水を持っていく。|I’ll take water.|何を持っていこうか。|What should I bring along?|傘を持っていって。|Take an umbrella.
捨てる すてる throw_away|これを捨てないで。|Don’t throw this out.|ごみを捨てる。|I’ll take out the trash.|箱を捨てた。|I threw out the box.
じろじろ見る じろじろみる stare|じろじろ見ないで。|Don’t stare.|猫が私をじろじろ見る。|The cat stares at me.|どうしてじろじろ見るの？|Why are you staring?
始める はじめる start_something|今から始める。|I’ll start now.|料理を始めよう。|Let’s start cooking.|もう始めた？|Have you started yet?
運転する うんてんする drive|誰が運転する？|Who’s driving?|夜は運転しない。|I don’t drive at night.|父が運転した。|Dad drove.
洗濯する せんたくする do_laundry|朝、洗濯する。|I do laundry in the morning.|もう洗濯した？|Did you do the laundry yet?|今日は洗濯しない。|I won’t do laundry today.
掃除する そうじする clean|部屋を掃除しよう。|Let’s clean the room.|毎日掃除する。|I clean daily.|誰が掃除した？|Who cleaned up?
電話する でんわする call|後で電話する。|I’ll call later.|今は電話しないで。|Don’t call now.|母に電話した。|I called Mom.
料理する りょうりする cook|よく料理する？|Do you cook often?|一緒に料理しよう。|Let’s cook together.|今日は料理しない。|I won’t cook today.
いつも - always|いつもここで食べる。|I always eat here.|いつもありがとう。|Thanks for everything.|いつも何時に寝る？|When do you usually go to bed?
ううん - no_(casual)|ううん、行かない。|No, I’m not going.|ううん、まだ。|No, not yet.|ううん、違うよ。|No, that’s not it.
うん - yes_(casual)|うん、いいよ。|Yeah, sure.|うん、知っている。|Yeah, I know.|うん、行く。|Yeah, I’ll go.
乾杯 かんぱい cheers|じゃあ、乾杯！|Well, cheers!|みんなで乾杯した。|We all made a toast.|乾杯しよう。|Let’s make a toast.
残念 ざんねん too_bad|それは残念だね。|That’s too bad.|残念ですが、行けません。|Unfortunately, I can’t go.|本当に残念だ。|That’s a real shame.
について - about|日本について話す。|I talk about Japan.|映画について書く。|I write about movies.|旅行について考える。|I think about travel.
まだ - still_or_not_yet|まだ時間がある。|There’s still time.|まだ食べていない。|I haven’t eaten yet.|まだ雨だ。|It’s still raining.
みんな - everyone|みんな来た？|Is everyone here?|みんなで食べよう。|Let’s all eat together.|みんな元気だよ。|Everyone’s fine.
何も なにも nothing_with_negative|何も要らない。|I need nothing.|何も言わなかった。|I didn’t say anything.|何も作らない。|I’m not making anything.
`,`
いい子 いいこ good_child|いい子だね。|You’re a good kid.|弟はいい子だ。|My little brother is a good kid.|いい子だった？|Were you good?
色 いろ color|何色が好き？|What color do you like?|いい色だね。|Nice color.|同じ色だ。|It’s the same color.
お弁当 おべんとう packed_lunch|お弁当を作った。|I made a packed lunch.|お弁当はもう食べた？|Did you eat your lunch yet?|駅でお弁当を買った。|I bought a boxed lunch at the station.
歌舞伎 かぶき kabuki|歌舞伎を見た。|I saw kabuki.|歌舞伎はどうだった？|How was kabuki?|初めての歌舞伎だ。|It’s my first kabuki show.
ギター - guitar|ギターを弾いた。|I played guitar.|誰のギター？|Whose guitar is it?|ギターをもらった。|I got a guitar as a gift.
去年 きょねん last_year|去年は学生だった。|I was a student last year.|去年日本に来た。|I came to Japan last year.|去年も見た。|I saw it last year too.
薬 くすり medicine|薬を飲んだ。|I took medicine.|薬はどこ？|Where’s the medicine?|薬を買った。|I bought medicine.
薬を飲む くすりをのむ take_medicine|朝、薬を飲んだ。|I took medicine this morning.|もう薬を飲みましたか。|Have you taken your medicine?|薬を飲んで寝た。|I took medicine and went to bed.
コンサート - concert|コンサートに行った。|I went to a concert.|コンサートが始まった。|The concert started.|楽しいコンサートだった。|It was a fun concert.
今度 こんど next_time|今度はいつ？|When’s the next time?|今度一緒に行こう。|Let’s go together next time.|また今度ね。|Maybe next time.
作文 さくぶん essay|作文を書いた。|I wrote an essay.|作文は難しかった。|The essay was hard.|私の作文を読んだ？|Did you read my essay?
試験 しけん exam|試験が終わった。|The exam ended.|昨日の試験はどうだった？|How was yesterday’s exam?|試験は簡単だった。|The test was easy.
スキー - skiing|スキーに行った。|I went skiing.|スキーは初めてだった。|It was my first time skiing.|スキーが好きだ。|I like skiing.
先月 せんげつ last_month|先月の写真だ。|It’s a photo from last month.|先月会った。|We met last month.|先月は忙しかった。|Last month was busy.
単語 たんご vocabulary_word|単語を覚えた。|I learned a word.|新しい単語だ。|It’s a new word.|この単語は何？|What’s this word?
ピアノ - piano|ピアノを弾く人は誰？|Who plays piano?|ピアノを習った。|I took piano lessons.|ピアノがあった。|There was a piano.
ピザ - pizza|ピザを食べた。|I ate pizza.|誰がピザを作った？|Who made the pizza?|ピザはもうない。|The pizza is all gone.
病気 びょうき illness|昨日は病気だった。|I was sick yesterday.|病気じゃないよ。|I’m not sick.|病気で休んだ。|I was off sick.
青い あおい blue|青いシャツを買った。|I bought a blue shirt.|空が青い。|The sky is blue.|青いのが好きだ。|I like the blue one.
赤い あかい red|赤い花をもらった。|I got red flowers.|赤い服だった。|It was a red outfit.|赤いのをください。|The red one, please.
黒い くろい black|黒い靴を履いた。|I put on black shoes.|黒い猫がいた。|There was a black cat.|髪が黒かった。|Her hair was black.
寂しい さびしい lonely|一人で寂しかった。|I was lonely by myself.|寂しくない？|Aren’t you lonely?|少し寂しい。|I feel a bit lonely.
白い しろい white|白い車だった。|It was a white car.|白い紙がある？|Do you have white paper?|雪は白い。|Snow is white.
若い わかい young|若い先生だ。|It’s a young teacher.|父は若かった。|Dad was young.|若い人が多かった。|There were many young people.
意地悪 いじわる mean|意地悪な人だった。|He was mean.|意地悪じゃない。|She’s not mean.|意地悪しないで。|Don’t be mean.
踊る おどる dance|みんなで踊った。|We all danced.|踊るのが好きだ。|I like dancing.|昨日は踊らなかった。|I didn’t dance yesterday.
終わる おわる end|映画が終わった。|The movie ended.|何時に終わる？|When will it end?|まだ終わっていない。|It’s not over yet.
人気 にんき popularity|人気がある店だ。|It’s a popular shop.|人気がなかった。|It wasn’t popular.|今も人気がある。|It’s still popular.
人気がある にんきがある be_popular|この歌は人気がある。|This song is popular.|去年も人気があった。|It was popular last year too.|人気があると思う。|I think it’s popular.
始まる はじまる begin|もう始まった？|Has it started?|六時に始まる。|It starts at six.|授業が始まった。|Class started.
弾く ひく play_(guitar,_piano)|ギターを弾く。|I play guitar.|ピアノを弾いた。|I played piano.|何を弾くの？|What are you going to play?
もらう - receive|友達にもらった。|I got it from a friend.|何をもらった？|What did you get?|切符をもらった。|I got a ticket.
覚える おぼえる memorize|名前を覚えた。|I learned the name.|漢字を覚える。|I memorize kanji.|もう覚えた？|Have you learned it yet?
出る でる leave_or_appear|家を出た。|I left home.|次の映画に出る。|She’s in the next movie.|何時に出た？|When did you leave?
運動する うんどうする exercise|朝、運動した。|I exercised this morning.|よく運動する？|Do you exercise often?|昨日は運動しなかった。|I didn’t exercise yesterday.
散歩する さんぽする take_a_walk|公園を散歩した。|I walked in the park.|一緒に散歩しよう。|Let’s take a walk together.|毎朝散歩する。|I take a walk every morning.
から - because|雨だったから、帰った。|I went home because it was raining.|寒いから、行かない。|I won’t go because it’s cold.|安かったから、買った。|I bought it because it was cheap.
ぜひ - by_all_means|ぜひ来てください。|Please do come.|ぜひ見たい。|I really want to see it.|ぜひお願いします。|Yes, please do.
ところで - by_the_way|ところで、元気？|By the way, how are you?|ところで、今何時？|By the way, what time is it?|ところで、試験はどうだった？|By the way, how was the test?
みんな - everyone|みんなで見た。|We all watched it together.|みんな帰った？|Did everyone leave?|みんなが笑った。|Everyone laughed.
もう - already|もう食べた？|Have you eaten yet?|もう見ました。|I’ve already seen it.|もう九時だ。|It’s already nine.
`+Array.from('一二三四五六七八九十').map((k,i)=>{
 const w=k+(i===9?'':'つ'),r='ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ とお'.split(' ')[i],n=i+1
 return w+' '+r+' '+n+'_general_item'+(n===1?'':'s')+'|りんごを'+w+'買った。|I bought '+n+' apple'+(i?'s':'')+'.|箱が'+w+'ある。|There '+(i?'are ':'is ')+n+' box'+(i?'es':'')+'.|ケーキを'+w+'ください。|I’d like '+n+' cake'+(i?'s':'')+', please.'
}).join('\n'),`
秋 あき autumn|秋が一番好きだ。|I like autumn best.|秋は涼しい。|Autumn is cool.|秋に京都に行く。|I’ll go to Kyoto in autumn.
医者 いしゃ doctor|医者になるつもりだ。|I intend to become a doctor.|父は医者だ。|My dad is a doctor.|医者に会った。|I saw a doctor.
駅 えき station|駅で会おう。|Let’s meet at the station.|駅まで歩く。|I walk to the station.|駅は近い？|Is the station close?
お金持ち おかねもち wealthy_person|お金持ちになった。|He became rich.|お金持ちじゃない。|I’m not rich.|あの人はお金持ちだ。|That person is wealthy.
顔 かお face|顔を洗った。|I washed my face.|顔が赤くなった。|My face turned red.|顔を覚えている。|I remember the face.
季節 きせつ season|どの季節が好き？|Which season do you like?|いい季節だ。|It’s a lovely season.|秋は涼しい季節だ。|Autumn is a cool season.
牛乳 ぎゅうにゅう milk|牛乳を買う。|I’ll buy milk.|冷たい牛乳が好きだ。|I like cold milk.|牛乳を入れて。|Add milk.
クレジットカード - credit_card|クレジットカードで払う。|I pay by credit card.|クレジットカードは使えますか。|Can I use a credit card?|クレジットカードを忘れた。|I forgot my credit card.
ケーキ - cake|ケーキを作るつもりだ。|I plan to bake a cake.|どのケーキがいい？|Which cake would you like?|母のケーキが一番だ。|Mom’s cake is the best.
今年 ことし this_year|今年は寒い。|It’s cold this year.|今年も行く？|Going again this year?|今年は旅行しない。|I won’t travel this year.
サッカー - soccer|サッカーを練習する。|I practice soccer.|サッカーの方が好きだ。|I prefer soccer.|サッカーを見に行った。|I went to watch soccer.
シャツ - shirt|赤いシャツを買う。|I’ll buy a red shirt.|このシャツは安い。|This shirt is cheap.|そのシャツは誰の？|Whose shirt is that?
新幹線 しんかんせん bullet_train|新幹線で行く。|I’ll take the bullet train.|新幹線の方が速い。|The bullet train is faster.|新幹線に乗った。|I boarded the bullet train.
寿司 すし sushi|寿司を食べに行こう。|Let’s go eat sushi.|寿司と天ぷらとどっちが好き？|Do you prefer sushi or tempura?|寿司が一番好きだ。|Sushi is my favorite.
生活 せいかつ daily_life|日本の生活はどう？|How’s life in Japan?|生活が楽になった。|Life got easier.|学生生活は楽しい。|Student life is fun.
世界 せかい world|世界を旅行したい。|I want to travel the world.|世界で一番高い山は？|What’s the highest mountain in the world?|世界の料理が好きだ。|I like food from around the world.
地下鉄 ちかてつ subway|地下鉄で行こう。|Let’s take the subway.|地下鉄の方が安い。|The subway is cheaper.|地下鉄の駅はどこ？|Where’s the subway station?
手袋 てぶくろ gloves|手袋を買った。|I bought gloves.|手袋を忘れないで。|Don’t forget your gloves.|白い手袋が好きだ。|I like white gloves.
天ぷら てんぷら tempura|天ぷらにしよう。|Let’s go with tempura.|天ぷらを作った。|I made tempura.|この天ぷらはおいしい。|This tempura is delicious.
床屋 とこや barber_shop|床屋に行った。|I went to the barber.|床屋は駅の前だ。|The barbershop is opposite the station.|床屋で髪を切った。|I got my hair cut at the barber’s.
春 はる spring|春になった。|Spring came.|春は暖かい。|It’s warm in spring.|春と秋が好きだ。|I like spring and autumn.
パンツ - pants|黒いパンツを履く。|I wear black pants.|このパンツは長い。|These pants are long.|パンツを買うつもりだ。|I’m planning to buy pants.
美容院 びよういん hair_salon|美容院を予約した。|I booked a salon appointment.|美容院に行く。|I’m going to the salon.|美容院は二階です。|The salon is upstairs.
便 びん flight_or_service|次の便は何時？|When’s the next flight?|朝の便にした。|I chose the morning flight.|この便は高い。|This flight is expensive.
船 ふね boat|船で行った。|I went by boat.|船に乗りたい。|I want to ride a boat.|白い船が見える。|I can see a white boat.
野球 やきゅう baseball|野球が一番好きだ。|I like baseball best.|野球をするつもりだ。|I plan to play baseball.|野球を見よう。|Let’s watch baseball.
有名人 ゆうめいじん celebrity|有名人に会った。|I met a celebrity.|誰が有名人？|Who’s a celebrity?|有名人になった。|She became famous.
予約 よやく reservation|予約をした。|I made a reservation.|予約はありますか。|Do you have a reservation?|ホテルの予約を忘れた。|I forgot to book the hotel.
来学期 らいがっき next_semester|来学期は忙しくなる。|Next semester will get busy.|来学期も勉強する。|I’ll study next semester too.|来学期の予定は？|What are your plans for next semester?
りんご - apple|りんごを三つ買った。|I bought three apples.|赤いりんごをください。|A red apple, please.|りんごの方が好きだ。|I prefer apples.
暖かい あたたかい warm_weather|今日は暖かい。|It’s warm today.|暖かくなった。|It got warmer.|東京の方が暖かい。|Tokyo is warmer.
遅い おそい slow_or_late|バスは遅い。|The bus is slow.|もう遅いよ。|It’s late already.|帰りが遅くなった。|I got home late.
涼しい すずしい cool_weather|夜は涼しい。|It’s cool at night.|涼しくなった。|It got cooler.|山の方が涼しい。|It’s cooler in the mountains.
冷たい つめたい cold_to_touch|水が冷たい。|The water is cold.|冷たいお茶をください。|Cold tea, please.|手が冷たくなった。|My hands got cold.
眠い ねむい sleepy|もう眠い。|I’m already sleepy.|眠くなった。|I got sleepy.|今朝は眠かった。|I was sleepy this morning.
簡単 かんたん easy|簡単な試験だった。|It was an easy test.|簡単になった。|It got easier.|こっちの方が簡単だ。|This one is easier.
かかる - take_time_or_cost|一時間かかる。|It takes an hour.|いくらかかりますか。|How much does it cost?|どのぐらいかかった？|How long did it take?
泊まる とまる stay_overnight|旅館に泊まる。|I’ll stay at an inn.|どこに泊まった？|Where did you stay?|ホテルには泊まらない。|I won’t stay at a hotel.
なる - become|医者になった。|I became a doctor.|冬になると寒い。|When winter comes, it gets cold.|静かになった。|It became quiet.
払う はらう pay|私が払う。|I’ll pay.|もう払いました。|I’ve already paid.|カードで払った。|I paid by card.
決める きめる decide|もう決めた？|Have you decided yet?|明日決めよう。|Let’s decide tomorrow.|日を決めた。|We picked a date.
旅行する りょこうする travel|冬に旅行する。|I’ll travel in winter.|どこを旅行した？|Where did you travel?|一人で旅行するつもりだ。|I intend to travel alone.
練習する れんしゅうする practice|毎日練習する。|I practice every day.|歌を練習した。|I practiced singing.|一緒に練習しよう。|Let’s practice together.
歩く あるく walk|駅まで歩いた。|I walked to the station.|歩く方がいい。|Walking is better.|毎朝歩くつもりだ。|I plan to walk every morning.
一番 いちばん most_or_best|何が一番好き？|What do you like best?|冬が一番寒い。|Winter is coldest.|これが一番安い。|This is the cheapest.
か - or|水かお茶をください。|Water or tea, please.|今日か明日行く。|I’ll go today or tomorrow.|電車かバスで行く。|I’ll go by train or bus.
一か月 いっかげつ one_month|一か月かかる。|It takes a month.|一か月日本にいた。|I was in Japan for a month.|一か月後に帰る。|I’ll return in a month.
後 ご later_(after_a_duration)|一時間後に会おう。|Let’s meet in an hour.|二週間後に帰る。|I’ll return in two weeks.|一年後に来た。|He came a year later.
このごろ - lately|このごろ寒いね。|It’s cold lately.|このごろ忙しい？|Busy these days?|このごろよく歩く。|I walk a lot lately.
一週間 いっしゅうかん one_week|一週間休む。|I’ll take a week off.|一週間かかった。|It took a week.|一週間後に会おう。|Let’s meet in a week.
で - by_means_of|バスで通う。|I commute by bus.|船で帰る。|I’ll return by boat.|カードで払う。|I pay by card.
どうやって - how|どうやって行く？|How will you get there?|どうやって作った？|How did you make it?|どうやって帰る？|How are you getting home?
どちら - which_of_two|どちらがいいですか。|Which would you like?|どちらが速いですか。|Which is faster?|どちらが安いですか。|Which is cheaper?
どっち - which_(casual)|どっちが好き？|Which do you like?|どっちにする？|Which will you pick?|どっちが近い？|Which is closer?
どのぐらい - how_much_or_long|どのぐらいかかる？|How long will it take?|どのぐらい歩いた？|How far did you walk?|どのぐらい住んでいる？|How long have you lived there?
一年 いちねん one_year|一年日本に住んだ。|I lived in Japan for a year.|一年が過ぎた。|A year passed.|一年に二回行く。|I go twice a year.
早く はやく early|早く起きた。|I woke up early.|早く帰るつもりだ。|I plan to go home early.|早く来てください。|Please come early.
`].map(block=>block.trim().split('\n').map(row=>{
 const [info,...pairs]=row.split('|'),[w,k,m]=info.split(' ')
 return [w,k==='-'?w:k,m.replaceAll('_',' '),...pairs]
}))

const seasonEpisodes=[
[
['The invitation','Mary’s apartment','Casual questions','Mary gets a call just as the rain lets up.','Mary listens on a red telephone.',
`たけし~メアリーさん、明日、暇？~Mary, are you free tomorrow?
メアリー~うん。どうして？~Yeah. Why?
たけし~川の近くでバーベキューをするんだけど、来る？~We’re having a barbecue by the river. Want to come?
メアリー~うん、行く。何か要る？~Yeah, I’ll go. Do you need anything?
たけし~じゃあ、カメラを持ってきて。~Then bring your camera.
メアリー~うん、わかった。~Okay, got it.`,
'Short forms','With a friend, use the dictionary form for a present or future action. A rising voice makes a question without か. A casual noun or な-adjective question usually drops だ.','明日、暇？','Are you free tomorrow?','What should Mary bring?|Her camera|Gloves|A guitar|カメラ is a camera.'],
['Enough for everyone','Produce aisle','Opinions','Two friends have one shopping basket and different ideas about lunch.','Sue and Mary look at tomatoes.',
`スー~トマトは三つでいい？~Are three tomatoes enough?
メアリー~ううん、五つ要ると思う。~No, I think we need five.
スー~肉も買う？~Shall we buy meat too?
メアリー~たけしさんが持ってくると言っていたよ。~Takeshi said he’d bring it.
スー~じゃあ、野菜だけ買おう。~Then let’s just buy vegetables.`,
'と思います','Put the short form of an opinion before と. Keep だ after an affirmative noun or な-adjective. With a negative opinion, make the part before と negative.','明日は雨だと思います。','I think it will rain tomorrow.','How many tomatoes does Mary suggest?|Five|Three|Two|五つ is five things.'],
['Smoke on the river','Under the bridge','Reported speech','The grill is hot, but one guest is still missing.','Robert and Takeshi beside a charcoal grill.',
`ロバート~スーさんはまだ？~Is Sue still not here?
たけし~ちょっと遅くなると言っていた。~She said she’d be a little late.
ロバート~じゃあ、先に始める？~Shall we start without her, then?
たけし~ううん、もう少し待とう。~No, let’s wait a little longer.
ロバート~うん。じゃあ、写真を撮ろう。~Okay. Let’s take a photo, then.`,
'と言っていました','Put the reported words in short form before と. The ending 言っていました reports what someone said. It does not force the quoted action into the past.','遅くなると言っていました。','She said she would be late.','What will the two friends do first?|Wait for Sue|Leave|Start eating|もう少し means a little longer.'],
['At the checkout','Grocery counter','Negative forms','The cashier offers Sue a bag.','Groceries in a red basket.',
`店の人~袋は要りますか。~Do you need a bag?
スー~いいえ、要りません。~No, thank you.
メアリー~私も要らない。~I don’t need one either.`,
'ない forms','For う-verbs move the last sound to the あ row and add ない. Final う becomes わない. For る-verbs drop る and add ない. Remember しない, 来ない and ない for ある.','袋は要らない。','I don’t need a bag.','Who needs a bag?|Neither friend|Only Sue|Only Mary|Both decline.'],
['Before the first cut','Picnic table','Negative requests','Robert starts cutting vegetables. Mary wants to save one for a picture.','Robert prepares a vegetable.',
`メアリー~そのトマトは切らないでください。~Please don’t cut that tomato.
ロバート~どうして？~Why?
メアリー~写真を撮りたいから。~Because I want to take a picture.`,
'ないでください','Use the short negative, keep the final い, then add でください. This is a polite request to refrain from an action.','写真を撮らないでください。','Please don’t take photos.','What does Mary want to photograph?|A whole tomato|A basket|A camera|She asks Robert to leave the tomato uncut.'],
['A quiet cook','Riverside picnic','Activities as nouns','Sue finally arrives and takes over the cooking.','Sue mixes ingredients in a bowl.',
`メアリー~料理するのが好き？~Do you like cooking?
スー~うん。でも、食べるのが一番好き。~Yes. But I like eating best.
メアリー~私も。~Me too.`,
'Verb + のが','Turn a verb phrase into a noun with の. Use が before 好き, 上手 or 下手. The verb before の stays in its dictionary form here.','料理するのが好きです。','I like cooking.','What does Sue enjoy most?|Eating|Cleaning|Driving|一番 marks the top choice.'],
['Left behind','After lunch','Identifying the subject','A blue scarf is still on the bench.','An empty picnic table by the river.',
`たけし~誰がここに座っていた？~Who was sitting here?
メアリー~ロバートさんが座っていたよ。~Robert was sitting here.
たけし~じゃあ、電話しよう。~Then let’s call him.`,
'Question word + が','When asking who did something, use 誰が. In the answer, が identifies the missing person. Compare a topic already established with は.','誰が料理した？','Who cooked?','Who sat here?|Robert|Takeshi|Mary|ロバートさんが supplies the answer.'],
['On the way home','Evening train','Indefinite words','A commuter folds his newspaper. The friends check the bags one last time.','A commuter reads on the train.',
`スー~何か忘れた？~Did you forget something?
ロバート~ううん、何も忘れていないよ。~No, I haven’t forgotten anything.
スー~じゃあ、これは誰の？~Then whose is this?`,
'何か and 何も','何か means something or anything. Pair 何も with a negative verb to express nothing. Use この and a noun, or これ by itself, when you finally identify the object.','何も買わなかった。','I didn’t buy anything.','What does Robert claim?|He forgot nothing.|He lost a book.|He left his bag.|何も is paired with a negative.']
],[
['Under the lanterns','Outside the theater','Casual past','Mary spots Takeshi by the doors as the lights come on.','Mary and Takeshi outside a kabuki theater.',
`メアリー~たけしさん、もう切符を買った？~Takeshi, have you bought the tickets yet?
たけし~うん、昨日買った。~Yes, I bought them yesterday.
メアリー~高かった？~Were they expensive?
たけし~ううん、あまり高くなかったよ。~No, they weren’t very expensive.
メアリー~よかった。歌舞伎は初めてなんだ。~Good. This is my first time seeing kabuki.
たけし~じゃあ、早く入ろう。~Then let’s go in now.`,
'The た-form','Use the sound changes from the て-form, replacing て with た and で with だ. For a past negative, change the last い of ない to かった. 行った is irregular like 行って.','昨日、切符を買った。','I bought tickets yesterday.','When did Takeshi buy the tickets?|Yesterday|This morning|Last week|昨日 means yesterday.'],
['Three tickets','Box office','Past descriptions','The third ticket is for someone Mary met at a concert.','Three paper tickets on a counter.',
`メアリー~もう一枚は誰の？~Who’s the other ticket for?
たけし~昨日会った人のだよ。~It’s for the person we met yesterday.
メアリー~ギターを弾いていた人？~The person who was playing guitar?
たけし~うん。上手だったね。~Yes. He was good, wasn’t he?
メアリー~うん、すごくよかった。~Yes, he was really good.`,
'だった and かった','Nouns and な-adjectives take だった or じゃなかった. For い-adjectives replace い with かった or くなかった. いい becomes よかった.','ギターが上手だった。','He was good at guitar.','What did the guest play?|Guitar|Piano|Drums|ギターを弾く means play guitar.'],
['The final bow','Auditorium','Past opinions','The lights come up and the friends compare impressions.','A performer on a wooden stage.',
`たけし~歌舞伎はどうだった？~How was the kabuki performance?
メアリー~踊りがきれいだったと思う。~I thought the dancing was beautiful.
たけし~言葉はわかった？~Did you understand the words?
メアリー~少しだけ。でも、面白かったよ。~Only a little. But it was interesting.
たけし~また見に来よう。~Let’s come see it again.`,
'Past statement + と思う','Put the past tense inside the opinion. 面白かったと思います expresses a present judgment about a past event. For a な-adjective use だった before と.','きれいだったと思います。','I think it was beautiful.','How much did Mary understand?|A few words|Everything|Nothing|少しだけ means only a little.'],
['After the show','Shelter from the rain','Reporting the past','Sue and Robert walk back to the station.','Two friends sharing an umbrella.',
`スー~メアリーさんは何て言っていた？~What did Mary say?
ロバート~面白かったと言っていたよ。~She said it was interesting.
スー~よかったね。~I’m glad.`,
'Two moments in time','An event happened first. Someone spoke about it later. Show the earlier event with a short past form, then add と言っていました.','よかったと言っていました。','She said it was good.','Whose opinion does Robert report?|Mary’s|Sue’s|His own|Sue asks about Mary.'],
['Silk and wood','The costume display','Describing a noun','A red kimono in the foyer looks familiar.','A red silk kimono and a comb.',
`スー~これ、さっき見た着物？~Is this the kimono we saw a moment ago?
ロバート~うん、あの人が着ていた着物だよ。~Yes, it’s the kimono that performer was wearing.
スー~きれいだね。~It’s beautiful.`,
'A clause before a noun','Put a short-form clause directly before the noun. 昨日見た映画 means the film I saw yesterday. Use が for the subject inside the modifying clause.','母が作ったお弁当です。','It’s a lunch my mother made.','What does the clause describe?|A kimono|A song|A ticket|着物 is the noun at the end.'],
['Waiting for a reply','Station café','Already and not yet','Sue calls Mary about a homework deadline.','Sue at a café window.',
`スー~もう作文を書いた？~Have you written the essay yet?
メアリー~ううん、まだ書いていない。~No, I haven’t written it yet.
スー~じゃあ、一緒に書こう。~Then let’s write together.`,
'もう and まだ','Ask about completion with もう and a past verb. Affirm with もう書きました. For not yet, use まだ plus the negative ている form.','まだ書いていません。','I haven’t written it yet.','Has Mary finished her essay?|Not yet|Yes, yesterday|Yes, today|まだ書いていない means not yet.'],
['The small parcel','Mary’s room','Reasons','A gift arrives from Mary’s mother after her exam.','Mary opens a parcel.',
`メアリー~母にお菓子をもらった。~I got sweets from Mom.
スー~どうして？~Why?
メアリー~試験が終わったから。~Because my exams ended.`,
'Short form + から','Give the reason before から and the consequence after it. Nouns and な-adjectives need だ in the present affirmative, or だった for a past reason.','雨だったから、行かなかった。','I didn’t go because it was raining.','Why did Mary get sweets?|Her exams ended.|She had a cold.|It was her birthday.|終わった means ended.'],
['A line before bed','Sora’s desk','Counting objects','Sora tapes a ticket into a diary and counts the gifts left on the desk.','An open diary beside a theater ticket.',
`そら~お菓子がいくつある？~How many sweets are there?
スー~三つあるよ。~There are three.
そら~じゃあ、一つもらうね。~Then I’ll take one.`,
'Counting with つ','Use ひとつ through ここのつ for general objects. Ten is とお without つ. Ask いくつ for how many. Keep specific counters for tickets and people.','お菓子を二つ食べた。','I ate two sweets.','How many sweets will Sora take?|One|Two|Three|一つ is one item.']
],[
['The winter timetable','Tokyo station','Comparing two options','Mary and Takeshi compare ways to get to Nagano.','Mary and Takeshi at a station in the snow.',
`たけし~冬休みはどこかに行く？~Are you going anywhere for winter break?
メアリー~長野に行くつもり。~I’m planning to go to Nagano.
たけし~バスと新幹線と、どっちで行く？~Which will you take, the bus or the bullet train?
メアリー~バスの方が安いよね。~The bus is cheaper, right?
たけし~うん。でも、新幹線の方が速いよ。~Yes. But the bullet train is faster.
メアリー~じゃあ、新幹線にしよう。~Then let’s take the bullet train.`,
'より and の方が','Mark the preferred or stronger item with の方が. Mark the comparison point with より. To ask which of two, use どちら or casual どっち.','バスより新幹線の方が速いです。','The bullet train is faster than the bus.','Where is Mary going?|Nagano|Tokyo|Kyoto|長野 is Nagano.'],
['Three destinations','Travel desk','Superlatives','Robert picks between the mountains, the sea and a hot spring.','Robert looks through travel brochures.',
`スー~山と海と温泉の中で、どれが一番好き？~Of mountains, the sea and hot springs, which do you like best?
ロバート~温泉が一番好きだよ。~I like hot springs best.
スー~冬の温泉はいいね。~Hot springs are lovely in winter.
ロバート~うん。どこに泊まる？~Yes. Where shall we stay?
スー~駅の近くの旅館はどう？~How about the inn near the station?`,
'の中で一番','Set the group with の中で, then identify the top item with が一番. Use どれ for a set of things, どこ for places and 誰 for people.','季節の中で秋が一番好きです。','Of the seasons, I like autumn best.','Which does Robert like best?|Hot springs|Mountains|The ocean|温泉 means hot spring.'],
['A seat by the window','Ticket counter','Replacing a noun','Sue asks for a ticket on the earlier train.','Sue receives a ticket at a station counter.',
`スー~長野まで一枚お願いします。~One ticket to Nagano, please.
駅員~九時のと十時のがあります。~There’s a nine o’clock one and a ten o’clock one.
スー~じゃあ、九時のをください。~Then I’ll take the nine o’clock one.
駅員~お支払いは？~How would you like to pay?
スー~カードでお願いします。~By card, please.`,
'Using の for one','Use の to stand for an understood noun. Keep the い of an い-adjective and the な of a な-adjective. After a noun, use just の.','赤いのをください。','The red one, please.','Which departure does Sue choose?|Nine|Ten|Eleven|九時の identifies the earlier one.'],
['A promise on the platform','Departure gate','Plans','Mary checks whether Takeshi will be skiing too.','A bullet train alongside the platform.',
`メアリー~スキーをするつもり？~Are you planning to ski?
たけし~ううん、スキーはしないつもり。~No, I’m planning not to ski.
メアリー~じゃあ、何をするの？~Then what are you going to do?
たけし~写真を撮るつもりだよ。~I’m planning to take photos.`,
'Verb + つもり','Attach つもりです to a dictionary form to express an intention. Put ない before つもり for a plan not to do something.','旅館に泊まるつもりです。','I intend to stay at an inn.','What will Takeshi do?|Take pictures|Ski|Buy gloves|撮る means take a picture.'],
['On the mountain road','Local bus','Describing change','Snow starts falling as the bus climbs into the mountains.','A red bridge over a snowy valley.',
`スー~寒くなったね。~It’s gotten cold.
ロバート~うん。町も静かになった。~Yes. The town has gotten quiet too.
スー~雪がきれいだね。~The snow is beautiful.`,
'くなる and になる','Replace final い with く before なる. Use に after nouns and な-adjectives. The irregular いい becomes よくなる.','寒くなりました。','It has gotten cold.','What changed in the town?|It became quiet.|It became hot.|It became crowded.|静かになった describes a change.'],
['Beyond the glass','Train window','Somewhere and nowhere','Mary watches the houses disappear into the snow.','Mary looks out the window of a warm train.',
`メアリー~明日はどこかに行く？~Are you going anywhere tomorrow?
たけし~雪だから、どこにも行かない。~Because of the snow, I’m not going anywhere.
メアリー~じゃあ、旅館で休もう。~Then let’s rest at the inn.`,
'どこかに and どこにも','Use どこかに with a destination that has not been specified. With a negative verb use どこにも to say nowhere. Keep に before も.','どこにも行きません。','I’m not going anywhere.','What keeps Takeshi inside?|Snow|An exam|The fare|雪だから gives the reason.'],
['The last connection','Snowy platform','Travel time','A local bus is the last connection to the inn.','Snow falls at an empty station.',
`ロバート~駅から旅館までどうやって行きますか。~How do we get from the station to the inn?
駅員~バスで行けますよ。~You can take the bus.
ロバート~どのぐらいかかりますか。~How long does it take?
駅員~三十分ぐらいです。~About thirty minutes.`,
'で and かかる','Transportation takes で. Use から and まで for endpoints. Put a duration or cost before かかります without に. For walking, use 歩いて.','バスで三十分かかります。','It takes thirty minutes by bus.','How long is the ride?|Thirty minutes|One hour|Ten minutes|三十分 is half an hour.'],
['Snow at the inn','Hot spring village','Winter reading','At the inn, Sue finds a book of winter tales and reads aloud.','A snowy inn lit from within.',
`スー~この話を知っている？~Do you know this story?
ロバート~笠地蔵？ううん、知らない。~The Straw Hats for the Jizō Statues? No, I don’t.
スー~じゃあ、一緒に読もう。~Then let’s read it together.`,
'Following a story','Look for time expressions such as 年末, 夜 and 次の朝. Find the subject again when it changes. A short past form before a noun tells you which person or object the writer means.','次の朝、雪が降っていた。','The next morning, it was snowing.','What will the friends do?|Read together|Leave for Tokyo|Make hats|読もう is an invitation to read.']
]]

const seasonTasks=[[
`Are you free tomorrow? Casual.|明日 暇
Will you come? Casual.|来る
I’ll go. Casual.|行く
It’s quiet. Casual, include だ.|静かだ
I don’t like it. Casual.|好きじゃない||好きではない
It’s not expensive. Casual.|高くない`,
`I think it will rain.|雨 が 降る と思います
I think it’s cheap.|安い と思います
I think he’s a student.|学生だ と思います
I think she won’t come.|来ない と思います
I think it’s famous.|有名だ と思います`,
`He said he’d be late.|遅くなる と 言っていました
She said she’d go.|行く と 言っていました
He said he is busy.|忙しい と 言っていました
She said it’s quiet.|静かだ と 言っていました
He said he wouldn’t eat.|食べない と 言っていました`,
`Short negative of 買う|買わない
Short negative of 帰る|帰らない
Short negative of 切る|切らない
Short negative of 起きる|起きない
Short negative of 来る|来ない
Short negative of ある|ない
Short negative of する|しない`,
`Please don’t take photos.|写真 を 撮らないで ください
Please don’t cut this.|これ を 切らないで ください
Please don’t throw it away.|捨てないで ください
Please don’t forget.|忘れないで ください
Please don’t go.|行かないで ください`,
`I like cooking.|料理する の が 好きです||料理をするのが好きです
She is good at singing.|歌う の が 上手です||歌を歌うのが上手です
I’m bad at swimming.|泳ぐ の が 下手です
I like reading books.|本 を 読む の が 好きです
He is good at driving.|運転する の が 上手です`,
`Who will come?|誰 が 来ますか
Who cooked?|誰 が 料理しましたか||誰が料理をしましたか
Mary came.|メアリーさん が 来ました||メアリーが来ました
Who bought tomatoes?|誰 が トマト を 買いましたか
Which is good?|どれ が いいですか`,
`Will you eat something?|何か 食べますか
I won’t buy anything.|何も 買いません
I didn’t do anything.|何も しませんでした
Is there anything?|何か ありますか
I didn’t drink anything.|何も 飲みませんでした`
],[
`I bought a ticket. Casual.|切符 を 買った
I went to Kyoto. Casual.|京都 に 行った||京都へ行った
I didn’t go. Casual.|行かなかった
I drank tea. Casual.|お茶 を 飲んだ
I didn’t see it. Casual.|見なかった`,
`It was interesting. Casual.|面白かった
It wasn’t expensive. Casual.|高くなかった
It was quiet. Casual.|静かだった
It was good. Casual.|よかった||良かった
I wasn’t a student. Casual.|学生じゃなかった||学生ではなかった`,
`I think it was good.|よかった と思います
I think it was pretty.|きれいだった と思います
I think it wasn’t cheap.|安くなかった と思います
I think it ended.|終わった と思います
I think he was sick.|病気だった と思います`,
`She said it was fun.|楽しかった と 言っていました
She said it was interesting.|面白かった と 言っていました
He said he didn’t go.|行かなかった と 言っていました
She said she bought a ticket.|切符 を 買った と 言っていました
He said it was quiet.|静かだった と 言っていました`,
`the movie I saw yesterday|昨日 見た 映画
the book my father read|父 が 読んだ 本||父の読んだ本
the person who plays guitar|ギター を 弾く 人
the lunch my mother made|母 が 作った お弁当||母の作ったお弁当
the ticket I bought last week|先週 買った 切符`,
`I already ate.|もう 食べました
I haven’t eaten yet.|まだ 食べていません
I haven’t written it yet.|まだ 書いていません
Have you bought the tickets yet?|もう 切符 を 買いましたか
I haven’t gone yet.|まだ 行っていません`,
`Because it was raining. Use 雨だった.|雨だった から
Because I was sick. Casual.|病気だった から
I bought it because it was cheap. Casual.|安かった から 買った
I went home because I was tired. Use 疲れた.|疲れた から 帰った
I didn’t go because I was busy. Casual.|忙しかった から 行かなかった`,
`Two apples, please.|りんご を 二つ ください||りんご二つください
I ate three.|三つ 食べました
I bought five.|五つ 買いました
How many are there? Use いくつ.|いくつ ありますか
One cake, please.|ケーキ を 一つ ください||ケーキ一つください`
],[
`The train is faster than the bus.|バス より 電車 の 方 が 速いです||電車の方がバスより速いです
I prefer tea to coffee.|コーヒー より お茶 の 方 が 好きです||お茶の方がコーヒーより好きです
Which is cheaper? Use どちら.|どちら が 安いですか
The bus is cheaper. Use 方.|バス の 方 が 安いです
Tokyo is warmer. Use 方.|東京 の 方 が 暖かいです`,
`I like spring best.|春 が 一番 好きです
What do you like best?|何 が 一番 好きですか
This is the cheapest.|これ が 一番 安いです
Winter is the coldest.|冬 が 一番 寒いです
Which one is the fastest? Use どれ.|どれ が 一番 速いですか`,
`The white one, please.|白い の を ください||白いのください
I bought the cheap one.|安い の を 買いました
I like the quiet one.|静かな の が 好きです
This is mine.|これ は 私 の です
I chose the red one. Use にしました.|赤い の に しました`,
`I plan to go to Kyoto.|京都 に 行く つもりです||京都へ行くつもりです
I intend not to go.|行かない つもりです
I plan to stay at an inn.|旅館 に 泊まる つもりです
I plan to travel.|旅行する つもりです
I plan to take photos.|写真 を 撮る つもりです`,
`It got cold.|寒く なりました
It became quiet.|静かに なりました
I became a doctor.|医者 に なりました
It got better.|よく なりました||良くなりました
It got warmer.|暖かく なりました`,
`Are you going somewhere?|どこか に 行きますか||どこかへ行きますか|どこか行きますか
I’m not going anywhere.|どこ にも 行きません||どこへも行きません
I didn’t go anywhere.|どこ にも 行きませんでした||どこへも行きませんでした
Let’s go somewhere.|どこか に 行きましょう||どこかへ行きましょう
I want to go somewhere.|どこか に 行きたいです||どこかへ行きたいです`,
`I go by subway.|地下鉄 で 行きます
How will you go?|どうやって 行きますか
It takes thirty minutes.|三十分 かかります
I will go on foot.|歩いて 行きます
It takes two hours by bus.|バス で 二時間 かかります`,
`It snowed.|雪 が 降りました
the following morning|次 の 朝
It became night.|夜 に なりました
It became cold. Casual.|寒く なった
I returned home.|家 に 帰りました||家へ帰りました`
]]
const seasonTests=[
`Casual negative of 買う?|買わない|う becomes わない.|買あない|買いない
明日は雨（　）と思います。|だ|Keep だ after a noun.|な|の
来ない（　）言っていました。|と|Mark a quotation with と.|を|に
Negative of ある?|ない|This form is irregular.|あらない|いない
Please don’t eat.|食べないでください|Keep ない before で.|食べてください|食べませんか
泳ぐ（　）が好きです。|の|の turns an action into a noun.|に|を
誰（　）来ますか。|が|The person is unknown.|は|を
何（　）買いませんでした。 I bought nothing.|も|何も goes with a negative.|か|を`,
`Past short form of 泳ぐ?|泳いだ|泳いで becomes 泳いだ.|泳いた|泳った
Past of いい in casual speech?|よかった|Use よ before the ending.|いいだった|いかった
静か（　）と思います。 It was quiet.|だった|A past な-adjective takes だった.|かった|だ
忙しかった（　）言っていた。|と|Quote with と.|の|を
The book I read?|読んだ本|The clause goes before 本.|読むの本|本を読んだ
I haven’t seen it yet.|まだ見ていません|まだ pairs with negative ている.|もう見ました|まだ見ました
Because I was sick.|病気だったから|Use だった with a past noun.|病気かったから|病気からだった
Three general items?|みっつ|Listen for a small っ.|さんつ|みつつ`,
`AよりBの方が高い。 Which costs more?|B|より marks the comparison point.|A|They are equal.
Which word means most?|一番|Use it before the description.|一人|一枚
The quiet one?|静かなの|Keep な before の.|静かの|静かいの
Intend not to go?|行かないつもりです|Make the verb negative.|行きつもりです|行ったつもりです
It got better.|よくなりました|いい becomes よく.|いいくなりました|いいになりました
I won’t go anywhere.|どこにも行きません|Keep に before も.|どこかに行きます|どこもに行く
By train?|電車で|Mark the means with で.|電車を|電車の
二時間（　）。 It takes two hours.|かかります|A duration can precede かかる directly.|なります|払います`
]
const seasonCharacters=['員新聞作仕事電車休言読思次何','午後前名白雨書友間家話少古知来','住正年売買町長道雪立自夜朝持']
const kanjiSets=[
`会社員 かいしゃいん office_worker
新しい あたらしい new
新聞 しんぶん newspaper
聞く きく listen
作る つくる make
仕事 しごと work
電車 でんしゃ train
車 くるま car
休む やすむ rest
言う いう say
読む よむ read
思う おもう think
次 つぎ next
何 なに what
電話 でんわ telephone
作文 さくぶん essay
休日 きゅうじつ day_off
食事 しょくじ meal`,
`午前 ごぜん morning
午後 ごご afternoon
前 まえ front
名前 なまえ name
白い しろい white
雨 あめ rain
書く かく write
友達 ともだち friend
時間 じかん time
家族 かぞく family
話す はなす speak
少し すこし a_little
古い ふるい old
知る しる know
来る くる come
来週 らいしゅう next_week
家 いえ house
手紙 てがみ letter`,
`住む すむ reside
正月 しょうがつ New_Year
今年 ことし this_year
売る うる sell
買う かう buy
町 まち town
長い ながい long
道 みち road
雪 ゆき snow
立つ たつ stand
自分 じぶん oneself
夜 よる night
朝 あさ morning
持つ もつ hold
正しい ただしい correct
毎年 まいとし every_year
自転車 じてんしゃ bicycle
来年 らいねん next_year`
]

const seasonReading=[
['After the last train','田中さんは東京の会社員です。毎朝六時に起きて、電車で会社に行きます。電車の中で新聞を読みます。|仕事は九時から五時までです。金曜日は仕事の後で友達とカラオケに行きます。|土曜日は仕事がありません。家で料理をするのが好きです。',`Where does Tanaka work?|Tokyo|東京 is Tokyo.|Kyoto|Osaka
How does Tanaka commute?|By train|電車で marks transport.|By bus|By car
What does Tanaka read?|A newspaper|新聞 means newspaper.|A novel|A letter
What time does work start?|Nine|九時から means from nine.|Six|Five
When is karaoke?|Friday|金曜日 is Friday.|Saturday|Monday
What does Tanaka enjoy at home?|Cooking|料理をするのが好き describes a preference.|Singing|Reading`,`Introduce a fictional worker.|山田さんは会社員です。
Describe a commute.|毎日電車で会社に行きます。
Write a weekend activity.|土曜日は料理をします。
Add an opinion.|仕事は大変だと思います。`],
['Sora’s diary','土曜日の朝は雨だった。友達と映画を見るつもりだった。でも、友達は病気だったから、一人で出かけた。|午後一時に駅の前で古い本を買った。家に帰って、母が作ったお弁当を食べた。|夜、友達から電話があった。もう元気だと言っていた。',`What was the morning like?|Rainy|雨だった describes past weather.|Hot|Snowy
Why did Sora go alone?|A friend was ill.|病気だったから explains why.|The movie sold out.|The train was late.
When did Sora buy a book?|One in the afternoon|午後一時.|One in the morning|Noon
Where was the book purchased?|In front of the station|駅の前.|At home|On a train
Who prepared lunch?|Sora’s mother|母が作った modifies お弁当.|Sora’s friend|Sora
What did the friend report?|Feeling well again|もう元気だ.|Being busy|Moving away`,`Write the weather yesterday.|昨日は雨だった。
Describe an outing.|駅の前で本を買った。
Describe something someone made.|父が作ったカレーを食べた。
Report what a friend said.|友達は元気だと言っていた。`],
['Straw hats in the snow','年末の寒い日、おじいさんは町に笠を売りに行きました。でも、一つも売れませんでした。|帰り道に雪が降り始めました。道のそばにお地蔵さんが六つありました。笠は五つだけでした。最後のお地蔵さんには自分の手ぬぐいをかけました。|夜、家の外で音がしました。次の朝、家の前にお米や野菜がたくさんありました。おじいさんとおばあさんはいいお正月を迎えました。',`What did the man try to sell?|Straw hats|笠 means a straw hat.|Gloves|Rice
How many did he sell?|None|一つも with a negative means not even one.|Five|Six
When did snow start falling?|On the way home|帰り道 means the way back.|At breakfast|The next morning
How many statues were there?|Six|六つ means six.|Five|Two
What covered the last statue?|His own hand towel|自分の手ぬぐい.|A new hat|A coat
What did the couple find?|Rice and vegetables|お米や野菜 names the gifts.|Tickets|Money`,`Describe the weather.|雪が降っていました。
Give the man’s purpose.|町に笠を売りに行きました。
Describe a change.|寒くなりました。
Describe the following morning.|家の前にお米がありました。`]
]
const seasonLines=s=>s.trim().split('\n').map(row=>{
 const [name,j,en]=row.split('~')
 return [name,rubyText(j,x=>x).replace(/<ruby>(.*?)<rt>(.*?)<\/rt><\/ruby>/g,'{$1|$2}'),en]
})
function seasonUnit(kit){
 const {scene,t,b,vocab,choices,drills,split,sound}=kit,i=activeUnit-8,base=sources[0].grammar[activeUnit-1],wb=sources[1].grammar[activeUnit-1],read=sources[0].writing[activeUnit-1]
 words.push(...seasonDecks[i].map(r=>r.slice(0,5)))
 const links=[],questions=[],tests=seasonTests[i].split('\n')
 for(const [j,[title,where,topic,lead,alt,script,point,note,ex,en,check]] of seasonEpisodes[i].entries()){
  const [question,a,c,d,why]=check.split('|'),options=[c,d],right=(i+j+1)%3
  options.splice(right,0,a)
  const lines=seasonLines(script)
  scene(j===7?'side'+activeUnit:'s'+activeUnit+'-'+j,title,where,topic,lead,alt,lines,point,note,seasonLines('a~'+ex+'~b')[0][1],en,[question,options,right,why],[0,1,3,2,null,null,null,4][j])
  questions.push([question,a,why,c,d].join('|'))
 }
 for(let j=0;j<8;j++){
  const target=scenesU1[j],last=scenesU1.at(-1),p=last.groups.length
  const a=Math.floor(words.length*j/8),z=Math.floor(words.length*(j+1)/8)
  t('deck'+j,base+2,'Words · '+words[a][0]+' – '+words[z-1][0],'Choose the meaning.',vocab(a,z))
  const rows=drills(seasonTasks[i][j])
  const picks=rows.map((x,h)=>{const opts=[1,2].map(k=>rows[(h+k)%rows.length].answer);opts.splice((j+h)%3,0,x.answer);return pick(x.prompt,opts,x.answer,target.note)})
  t('focus'+j,base+9+j,target.topic,'Choose the wording that fits the situation.',[...choices(tests[j]),...picks])
  const id='practice'+j
  links.push(id)
  b(id,wb+[[1,2,3,0,4,5,6,6],[1,1,2,3,4,5,6,7],[0,1,2,3,4,5,5,6]][i][j],target.point,'Use kana, kanji or tiles. Unless marked casual, use polite sentences.',rows)
  if(target!==last)target.groups.push(...last.groups.splice(p))
 }
 if(i<2){
  const negatives='買わない 待たない 帰らない 入らない 持たない 使わない 座らない 立たない 遊ばない 読まない 飲まない 死なない 休まない 書かない 聞かない 行かない 泳がない 急がない 返さない 消さない 話さない 食べない 見ない 開けない 閉めない 降りない 借りない 忘れない 教えない しない 来ない'.split(' ')
  const items=negatives.flatMap((neg,j)=>{
   const [v,te]=changeTable[j],past=te.slice(0,-1)+(te.endsWith('て')?'た':'だ')
   return i?[build(v+' · short past',past,'Change て to た and で to だ.'),build(v+' · short past negative',neg.slice(0,-1)+'かった','Replace final い of ない with かった.')]:[build(v+' · short negative',neg,'Check the verb group first.')]
  })
  for(let j=0;j<items.length;j+=16)b('conjugate'+j,wb,'Verb lab · '+(j/16+1),'Write the complete short form.',items.slice(j,j+16))
 }else{
  t('station',252,'Departure board','Use the timetable to compare routes.',choices(`Which service arrives first?|新幹線|It arrives at ten.|バス|普通
Which costs the least?|バス|The bus costs ¥2,000.|普通|新幹線
How long does the local train take?|三時間|From 8 to 11.|二時間|一時間
Which departs last?|新幹線|It leaves at 9.|普通|バス`),'','東京 → 長野　練習用ダイヤ|バス　7:30 → 11:30　¥2,000|普通　8:00 → 11:00　¥3,500|新幹線　9:00 → 10:00　¥7,000')
 }
 const kanji=kanjiSets[i].replaceAll(' ','|').replaceAll('_',' ')
 kanjiLab(kit,read,143+2*i,seasonCharacters[i],kanji)
 const [story,passage,questionsText,writing]=seasonReading[i]
 t('storyRead',read+3,story,'Read the full passage. Use the Japanese clues to check your answers.',choices(questionsText),'',passage)
 b('compose',wb+[7,7,6][i],'Write in context','Make your own sentences, then compare with a model.',freePairs(writing))
 t('chat',base+15,'Conversation practice','Respond in your own words.',freePairs([`Invite a friend casually.|明日、バーベキューに来る？
Ask who is driving.|誰が運転する？
Report what a friend said.|友達は遅くなると言っていました。
Ask someone not to be late.|遅くならないでください。`,`Ask about the performance casually.|歌舞伎はどうだった？
Give your opinion.|面白かったと思います。
Ask if your friend already bought tickets.|もう切符を買った？
Answer in the negative.|ううん、まだ買っていない。`,`Compare two travel options.|バスより新幹線の方が速いです。
Explain a plan.|長野に行くつもりです。
Ask how long the trip takes.|どのぐらいかかりますか。
Describe a change in the weather.|寒くなりました。`][i]))
 for(const letter of 'ABC')sound(letter,wb+(i===2?7:8),'Listening journal · '+letter,['Identify a speaker or topic.','Write a phrase you recognized.','Summarize one detail in Japanese.'].map(p=>listen(p)))
 const list=split(kanji),write=list.slice(0,8).map(([j,r,m],n)=>[j+' · Reading?',r,m,list[n+1][1],list[n+2][1]].join('|')).join('\n')
 return {title:scenesU1[1].title,grammar:['Informal speech and quotations','Past forms and descriptions','Comparisons and plans'][i],writing:story,links,talk:scenesU1[1].lines,ask:questions[1]+'\n'+['Who will bring meat?|Takeshi|たけしさんが marks who.|Sue|Mary','Who met the guest yesterday?|Mary and Takeshi|昨日会った人.|Nobody|Only Sue','Where is the inn?|Near the station|駅の近く.|At sea|At school'][i],audio:['What event is planned?|A barbecue|Listen for バーベキュー.|A concert|A wedding\nWho receives the invitation?|Mary|Listen for メアリー.|Robert|Sue','What performance is discussed?|Kabuki|Listen for 歌舞伎.|Jazz|Ballet\nWhat are the two friends discussing?|Tickets|Listen for 切符.|Textbooks|Food','Which holiday is discussed?|Winter break|Listen for 冬休み.|Summer break|Spring break\nWhat are the speakers making?|Travel plans|Listen for destinations.|Dinner|Clothes'][i],write,test:seasonTests[i]}
}

