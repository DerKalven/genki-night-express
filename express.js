// New episodes. Each row holds the word, reading, sense and three parallel examples.
const expressDecks=[`
教科書 きょうかしょ textbook|教科書を忘れました。|I forgot my textbook.|教科書を開けてください。|Please open your textbook.|これは誰の教科書ですか。|Whose textbook is this?
漢字 かんじ kanji|漢字を三つ書きました。|I wrote three kanji.|この漢字を教えてください。|Please teach me this kanji.|漢字のテストがあります。|There’s a kanji test.
ページ - page|次のページを見てください。|Look at the next page.|十ページ読みました。|I read ten pages.|何ページですか。|What page are we on?
次 つぎ next|次は私です。|I’m next.|次の駅で降ります。|I’ll get off at the next station.|次の電車を待ちましょう。|Let’s wait for the next train.
今週 こんしゅう this_week|今週は忙しいです。|I’m busy this week.|今週、試験があります。|I have an exam this week.|今週の金曜日はどうですか。|How about this Friday?
来週 らいしゅう next_week|来週会いましょう。|Let’s meet next week.|来週は休みです。|We’re off next week.|来週の月曜日に返します。|I’ll return it next Monday.
来年 らいねん next_year|来年日本に行きます。|I’ll go to Japan next year.|来年は四年生です。|I’ll be a senior next year.|来年も来てください。|Please come again next year.
お金 おかね money|お金がありません。|I have no money.|お金を借りました。|I borrowed money.|お金はかばんの中です。|The money is in my bag.
荷物 にもつ luggage|荷物を持ちましょうか。|Shall I carry your bags?|荷物はここです。|Your luggage is here.|荷物が多いですね。|You have a lot of luggage.
窓 まど window|窓を開けましょうか。|Shall I open the window?|窓の外を見ました。|I looked out the window.|窓を閉めてください。|Please close the window.
電気 でんき light_or_electricity|電気をつけてください。|Please turn on the light.|電気を消しました。|I turned off the light.|電気を使います。|It uses electricity.
電車 でんしゃ train|電車で来ました。|I came by train.|電車を降りました。|I got off the train.|電車の中で本を読みます。|I read on the train.
病院 びょういん hospital|病院に行きます。|I’m going to the hospital.|病院は駅の右です。|The hospital is to the right of the station.|病院で母に会いました。|I met my mother at the hospital.
市民病院 しみんびょういん municipal_hospital|市民病院はどこですか。|Where’s the city hospital?|市民病院の前で待ちます。|I’ll wait outside the city hospital.|市民病院までお願いします。|To the city hospital, please.
パソコン - computer|パソコンを使ってもいいですか。|May I use the computer?|新しいパソコンを買いました。|I bought a new computer.|パソコンで書きました。|I wrote it on my computer.
ＣＤ しーでぃー CD|ＣＤを借りました。|I borrowed a CD.|ＣＤを二枚買いました。|I bought two CDs.|このＣＤを聞きましょう。|Let’s listen to this CD.
夜 よる night|夜は静かです。|It’s quiet at night.|夜、電話します。|I’ll call at night.|昨日の夜は寒かったです。|It was cold last night.
お風呂 おふろ bath|お風呂に入りました。|I took a bath.|お風呂は二階です。|The bath is upstairs.|お風呂の後で寝ます。|I go to bed after my bath.
シャワー - shower|朝シャワーを浴びます。|I shower in the morning.|シャワーはどこですか。|Where’s the shower?|シャワーの水が冷たいです。|The shower water is cold.
たばこ - cigarettes|たばこを吸いません。|I don’t smoke.|たばこを買いました。|I bought cigarettes.|ここでたばこを吸ってはいけません。|Smoking is prohibited here.
大変 たいへん tough|大変な一日でした。|It was a rough day.|仕事は大変ですか。|Is work hard?|それは大変ですね。|That sounds rough.
後で あとで later|後で電話します。|I’ll call later.|後で読みます。|I’ll read it later.|後で一緒に行きませんか。|Want to go together later?
遅く おそく late|遅く帰りました。|I came home late.|日曜日は遅く起きます。|I get up late on Sundays.|夜遅くまで勉強しました。|I studied until late at night.
すぐ - immediately|すぐ行きます。|I’m coming right away.|すぐ寝ました。|I went straight to bed.|すぐ返してください。|Please return it right away.
ちょっと - a_little|ちょっと待ってください。|Please wait a moment.|ちょっと寒いです。|It’s a bit cold.|ちょっと休みましょう。|Let’s rest for a bit.
ゆっくり - slowly|ゆっくり話してください。|Please speak slowly.|ゆっくり食べます。|I eat slowly.|うちでゆっくり休みました。|I took it easy at home.
本当ですか ほんとうですか really?|本当ですか。|Really?|それは本当ですか。|Is that true?|えっ、本当ですか。|What, really?
から - because|寒いですから、窓を閉めます。|I’ll close the window because it’s cold.|忙しいですから、行きません。|I’m busy, so I won’t go.|明日は休みですから、遅く起きます。|I’ll get up late because I’m off tomorrow.
忘れる わすれる forget|宿題を忘れました。|I forgot my homework.|よく傘を忘れます。|I often forget my umbrella.|名前を忘れました。|I forgot the name.
持ってくる もってくる bring_an_object|本を持ってきてください。|Please bring a book.|傘を持ってきました。|I brought an umbrella.|明日何を持ってきますか。|What will you bring tomorrow?
連れてくる つれてくる bring_someone|友達を連れてきます。|I’ll bring a friend.|犬を連れてきてもいいですか。|May I bring my dog?|弟を連れてきました。|I brought my little brother.
使う つかう use|これを使ってください。|Please use this.|毎日使います。|I use it every day.|何を使いましたか。|What did you use?
借りる かりる borrow|ペンを借りました。|I borrowed a pen.|本を借りに行きます。|I’m going to borrow a book.|これを借りてもいいですか。|Can I borrow this?
返す かえす return_something|明日返します。|I’ll give it back tomorrow.|本を返してください。|Please return the book.|もうお金を返しました。|I’ve already paid the money back.
教える おしえる teach_or_tell|道を教えてください。|Please give me directions.|英語を教えます。|I teach English.|誰が教えましたか。|Who taught you?
手伝う てつだう help|手伝いましょうか。|Shall I help?|母を手伝いました。|I helped my mother.|ちょっと手伝ってください。|Please give me a hand.
持つ もつ hold_or_carry|私が持ちます。|I’ll carry it.|これを持ってください。|Please hold this.|かばんを持ちましょうか。|Shall I carry your bag?
座る すわる sit_down|ここに座ってください。|Please sit here.|隣に座りました。|I sat next to someone.|どこに座りますか。|Where will you sit?
立つ たつ stand_up|立ってください。|Please stand up.|窓の前に立ちました。|I stood in front of the window.|ここに立ってもいいですか。|May I stand here?
入る はいる enter|部屋に入りました。|I entered the room.|入ってもいいですか。|May I come in?|ここに入ってはいけません。|You mustn’t enter here.
降りる おりる get_off|次で降ります。|I’m getting off at the next stop.|バスを降りました。|I got off the bus.|どこで降りますか。|Where are you getting off?
急ぐ いそぐ hurry|急いでください。|Please hurry.|駅まで急ぎました。|I hurried to the station.|少し急ぎましょう。|Let’s hurry a little.
遊ぶ あそぶ hang_out_or_play|友達と遊びました。|I hung out with friends.|公園で遊びましょう。|Let’s play in the park.|明日遊びませんか。|Want to hang out tomorrow?
休む やすむ rest_or_take_time_off|少し休みます。|I’ll rest a little.|授業を休みました。|I missed class.|今日は休んでください。|Please rest today.
開ける あける open|ドアを開けました。|I opened the door.|窓を開けてもいいですか。|May I open the window?|箱を開けてください。|Please open the box.
閉める しめる close|窓を閉めます。|I’ll close the window.|ドアを閉めてください。|Please close the door.|店を九時に閉めました。|I closed the shop at nine.
消す けす switch_off_or_erase|テレビを消しました。|I switched off the TV.|電気を消しましょう。|Let’s turn out the light.|これを消してもいいですか。|Can I erase this?
つける - switch_on|電気をつけます。|I’ll switch on the light.|テレビをつけてください。|Please turn on the TV.|ラジオをつけました。|I turned on the radio.
浴びる あびる take_a_shower|シャワーを浴びました。|I took a shower.|朝、日を浴びます。|I get some sun in the morning.|シャワーを浴びて寝ます。|I shower and go to bed.
吸う すう inhale_or_smoke|父はたばこを吸います。|My father smokes.|外で空気を吸いました。|I got some air outside.|ここで吸ってもいいですか。|May I smoke here?
死ぬ しぬ die|魚が死にました。|The fish died.|花がないと、蜂は死にます。|Without flowers, bees die.|犬は去年死にました。|The dog died last year.
電話をかける でんわをかける make_a_call|母に電話をかけます。|I call my mother.|誰に電話をかけましたか。|Who did you call?|後で電話をかけてください。|Please call later.
お風呂に入る おふろにはいる take_a_bath|夜お風呂に入ります。|I take a bath at night.|お風呂に入って寝ました。|I took a bath and went to bed.|もうお風呂に入りましたか。|Have you had a bath yet?
まっすぐ - straight_ahead|まっすぐ行ってください。|Go straight ahead.|まっすぐ帰りました。|I went straight home.|この道をまっすぐ行きます。|I follow this road straight ahead.
`,`
家族 かぞく family|家族は五人です。|There are five people in my family.|家族の写真です。|It’s a family photo.|家族と住んでいます。|I live with my family.
父 ちち my_father|父は教師です。|My father teaches.|父は京都にいます。|My dad is in Kyoto.|父と話しました。|I spoke with my dad.
母 はは my_mother|母は元気です。|My mom is well.|母に会いに行きます。|I’m going to see my mom.|母も働いています。|My mom works too.
姉 あね my_older_sister|姉は結婚しています。|My older sister is married.|姉の車です。|It’s my older sister’s car.|姉と歌いました。|I sang with my older sister.
兄 あに my_older_brother|兄は学生です。|My older brother is a student.|兄は背が高いです。|My older brother is tall.|兄に電話しました。|I called my older brother.
妹 いもうと my_younger_sister|妹は高校生です。|My younger sister is in high school.|妹の髪は短いです。|My little sister has short hair.|妹と買い物に行きます。|I go shopping with my little sister.
弟 おとうと my_younger_brother|弟は十歳です。|My little brother is ten.|弟が二人います。|I have two younger brothers.|弟は寝ています。|My younger brother is asleep.
兄弟 きょうだい siblings|兄弟はいますか。|Do you have siblings?|三人兄弟です。|I’m one of three siblings.|兄弟で遊びました。|We siblings played together.
お兄さん おにいさん someone’s_older_brother|お兄さんは何歳ですか。|How old is your older brother?|お兄さんも来ますか。|Is your older brother coming too?|お兄さんに会いました。|I met your older brother.
お姉さん おねえさん someone’s_older_sister|お姉さんはどこですか。|Where’s your older sister?|お姉さんですか。|Is that your older sister?|お姉さんは親切ですね。|Your older sister is kind.
おじいさん - grandfather|おじいさんはお元気ですか。|Is your grandfather well?|おじいさんはどこに住んでいますか。|Where does your grandpa live?|おじいさんと来ましたか。|Did you come with your grandfather?
おばあさん - grandmother|おばあさんは何歳ですか。|How old is your grandmother?|おばあさんも来ましたか。|Did your grandma come too?|おばあさんは歌が好きですか。|Does your grandmother like singing?
男の人 おとこのひと man|あの男の人は誰ですか。|Who’s that man?|男の人が二人います。|There are two men.|右の男の人は父です。|The man on the right is my dad.
女の人 おんなのひと woman|左の女の人は母です。|The woman on the left is my mom.|女の人が歌っています。|A woman is singing.|あの女の人を知っていますか。|Do you know that woman?
髪 かみ hair|姉は髪が長いです。|My older sister has long hair.|髪を切りました。|I got a haircut.|髪が黒いですね。|You have black hair.
目 め eye|猫は目が大きいです。|The cat has big eyes.|目を閉じてください。|Please close your eyes.|目が痛いです。|My eyes hurt.
口 くち mouth|口を開けてください。|Please open your mouth.|口が小さいです。|She has a small mouth.|口に何がありますか。|What’s in your mouth?
眼鏡 めがね glasses|眼鏡をかけています。|I’m wearing glasses.|眼鏡はどこですか。|Where are my glasses?|新しい眼鏡を買いました。|I bought new glasses.
会社 かいしゃ company|会社に行きます。|I’m heading to work.|父の会社は東京にあります。|Dad’s company is in Tokyo.|小さい会社です。|It’s a small company.
国 くに country|国に帰ります。|I’m returning to my country.|どこの国ですか。|Which country is it?|国の家族に電話します。|I call my family back home.
車 くるま car|車で行きましょう。|Let’s go by car.|白い車があります。|There’s a white car.|車を買いに行きました。|I went to buy a car.
アパート - apartment|駅の近くのアパートです。|It’s an apartment near the station.|アパートに住んでいます。|I live in an apartment.|アパートは古くて安いです。|The apartment is old and cheap.
コンビニ - convenience_store|コンビニでお茶を買います。|I buy tea at a convenience store.|コンビニは駅の前です。|The convenience store is in front of the station.|コンビニに行ってきます。|I’m off to the convenience store.
食堂 しょくどう cafeteria|食堂で食べます。|I eat at the cafeteria.|食堂は安いです。|The cafeteria is cheap.|食堂に何人いますか。|How many people are in the cafeteria?
サークル - campus_club|テニスのサークルに入りました。|I joined the tennis club.|サークルの友達です。|This is a friend from my club.|今日はサークルがあります。|My club meets today.
歌 うた song|この歌を知っていますか。|Do you know this song?|日本の歌が好きです。|I like Japanese songs.|歌を聞いています。|I’m listening to a song.
ゲーム - game|ゲームをしています。|I’m playing a game.|このゲームは難しいです。|This game is hard.|ゲームを買いました。|I bought a game.
ＤＶＤ でぃーぶいでぃー DVD|ＤＶＤを見ています。|I’m watching a DVD.|ＤＶＤを返しました。|I returned the DVD.|これは誰のＤＶＤですか。|Whose DVD is this?
頭がいい あたまがいい smart|弟は頭がいいです。|My little brother is smart.|頭がいいですね。|You’re clever.|頭がいい人です。|She’s a smart person.
かわいい - cute|かわいい猫ですね。|What a cute cat.|妹の犬はかわいいです。|My sister’s dog is cute.|かわいい写真です。|It’s a cute photo.
背が高い せがたかい tall|兄は背が高いです。|My older brother is tall.|背が高い人は誰ですか。|Who’s the tall person?|父も背が高いです。|My dad is tall too.
背が低い せがひくい short_in_stature|私は背が低いです。|I’m short.|背が低い人は弟です。|The short person is my little brother.|母も背が低いです。|My mom is short too.
長い ながい long|髪が長いです。|She has long hair.|長い映画でした。|It was a long film.|この歌は長いですね。|This song is long.
短い みじかい short_in_length|髪が短いです。|He has short hair.|短い手紙を書きました。|I wrote a short letter.|夏休みは短かったです。|Summer vacation was short.
速い はやい fast|電車は速いです。|The train is fast.|速い車ですね。|That’s a fast car.|このバスは速かったです。|This bus was fast.
親切 しんせつ kind|先生は親切です。|The teacher is kind.|親切な人です。|He’s a kind person.|みんな親切でした。|Everyone was kind.
便利 べんり convenient|駅が近くて便利です。|It’s handy having the station nearby.|便利な店ですね。|What a convenient store.|この町は便利です。|This town is convenient.
歌う うたう sing|何を歌っていますか。|What are you singing?|一緒に歌いましょう。|Let’s sing together.|日本語で歌いました。|I sang in Japanese.
かぶる - put_on_a_hat|帽子をかぶっています。|I’m wearing a hat.|赤い帽子をかぶりました。|I put on a red hat.|これをかぶってください。|Please put this on your head.
知る しる get_to_know|田中さんを知っていますか。|Do you know Tanaka?|知りません。|I don’t know.|昨日そのことを知りました。|I found out about it yesterday.
住む すむ live_in|どこに住んでいますか。|Where do you live?|家族と住んでいます。|I live with my family.|前は大阪に住んでいました。|I used to live in Osaka.
履く はく put_on_shoes_or_pants|靴を履きました。|I put on shoes.|ジーンズを履いています。|I’m wearing jeans.|この靴を履いてください。|Please put these shoes on.
太る ふとる gain_weight|犬が少し太りました。|The dog gained a little weight.|冬に太りました。|I gained weight in winter.|猫が太っています。|The cat is plump.
眼鏡をかける めがねをかける put_on_glasses|父は眼鏡をかけています。|My father wears glasses.|眼鏡をかけて読みます。|I put on glasses to read.|昨日は眼鏡をかけませんでした。|I didn’t wear glasses yesterday.
着る きる put_on_upper_body_clothes|シャツを着ています。|I’m wearing a shirt.|コートを着ました。|I put on a coat.|何を着て行きますか。|What are you wearing to go out?
勤める つとめる work_for|銀行に勤めています。|I work for a bank.|どこに勤めていますか。|Where do you work?|前は会社に勤めていました。|I used to work for a company.
痩せる やせる lose_weight|少し痩せました。|I lost a little weight.|犬は痩せています。|The dog is thin.|猫が痩せました。|The cat lost weight.
結婚する けっこんする get_married|姉は結婚しています。|My older sister is married.|去年結婚しました。|I got married last year.|来年結婚します。|We’re getting married next year.
何も なにも nothing_with_a_negative|何も食べませんでした。|I ate nothing.|何もありません。|There’s nothing here.|何も買いませんでした。|I didn’t buy anything.
一人 ひとり one_person|一人で行きます。|I’ll go alone.|弟が一人います。|I have one younger brother.|一人で住んでいます。|I live alone.
二人 ふたり two_people|二人で行きます。|The two of us will go.|姉が二人います。|I have two older sisters.|学生が二人来ました。|Two students came.
何人 なんにん how_many_people|何人いますか。|How many people are there?|何人来ましたか。|How many people came?|何人家族ですか。|How many people are in your family?
別に べつに not_particularly|別に何もしていません。|I’m not doing anything special.|別に高くないです。|It isn’t particularly expensive.|別に好きじゃないです。|I don’t particularly like it.
もしもし - hello_on_the_phone|もしもし、母です。|Hello, it’s Mom.|もしもし、スーさんですか。|Hello, is this Sue?|もしもし、聞こえますか。|Hello, can you hear me?
もちろん - of_course|もちろんです。|Of course.|もちろん行きます。|Of course I’ll go.|もちろんいいですよ。|Of course that’s fine.
よかったら - if_you_like|よかったらどうぞ。|Help yourself if you like.|よかったら来てください。|Come if you like.|よかったら一緒に行きませんか。|Would you like to come along?
`].map(block=>block.trim().split('\n').map(row=>{
 const [info,...pairs]=row.split('|'),[head,r,m]=info.split(' ')
 return [head,r==='-'?head:r,m.replaceAll('_',' '),...pairs]
}))

const unitScenes=[
[
['bag6','The empty pocket','Morning class','Making a request','Robert has his notes and a cassette. His textbook is still on his desk at home.','Robert searches his bag in class.',
`山下先生~ロバートさん、{次|つぎ}のページを{読|よ}んでください。~Robert, please read the next page.
ロバート~すみません。{教科書|きょうかしょ}を{忘|わす}れました。~I’m sorry. I forgot my textbook.
山下先生~じゃあ、メアリーさんの{教科書|きょうかしょ}を{見|み}てください。~Then please look at Mary’s textbook.
ロバート~メアリーさん、ちょっといいですか。~Mary, do you have a second?
メアリー~ええ、どうぞ。~Sure, go ahead.
山下先生~{明日|あした}は{教科書|きょうかしょ}を{持|も}ってきてくださいね。~Please bring your textbook tomorrow, okay?
ロバート~はい、すみません。~Yes, I’m sorry.`,
'てください','Start with the verb’s て-form and add ください. A voiced ending stays voiced in 読んでください. Use this pattern for an instruction or a polite request.','{次|つぎ}のページを{読|よ}んでください。','Please read the next page.','Whose book can Robert use?|Mary’s|His teacher’s|His own|メアリーさんの marks possession.'],
['bus6','One stop early','On the bus','Offering help','An umbrella slips against the seat. Robert notices a bag at his feet.','Robert and a passenger beside a wet window.',
`ロバート~すみません。このバスは{市民病院|しみんびょういん}に{行|い}きますか。~Excuse me, does this bus go to the city hospital?
女の人~ええ。{次|つぎ}で{降|お}りてください。~Yes. Get off at the next stop.
ロバート~ありがとうございます。あの、その{荷物|にもつ}を{持|も}ちましょうか。~Thank you. Um, shall I carry that bag for you?
女の人~ありがとうございます。でも、まだ{降|お}りません。~Thank you, but I’m not getting off yet.
ロバート~あ、そうですか。~Oh, I see.
女の人~あ、{次|つぎ}ですよ。~Oh, your stop’s next.`,
'ましょうか','Attach ましょうか to the ます stem to offer help. Listen for who will act. A single speaker can offer to carry someone else’s bag.','{荷物|にもつ}を{持|も}ちましょうか。','Shall I carry your bag?','Why does the passenger decline?|She is staying on the bus.|She has no bags.|She is driving.|まだ降りません means she isn’t getting off yet.'],
['clinic6','A seat by the door','Clinic reception','Asking permission','Robert has an hour before his appointment and a call to make.','Robert waits on a long bench near reception.',
`ロバート~ここに{座|すわ}ってもいいですか。~May I sit here?
受付~はい、どうぞ。~Yes, go ahead.
ロバート~ここで{電話|でんわ}をかけてもいいですか。~May I make a call here?
受付~すみません。ここで{電話|でんわ}をかけてはいけません。~I’m sorry. Calls aren’t allowed here.
ロバート~じゃあ、{外|そと}に{行|い}ってもいいですか。~Then can I go outside?
受付~ええ。{四時|よじ}に{来|き}てください。~Yes. Please come back at four.`,
'てもいいですか','Add もいいですか after the て-form to ask permission. To grant it, say いいですよ or どうぞ. The place where an action occurs takes で.','ここで{電話|でんわ}をかけてもいいですか。','May I make a call here?','When should he return?|Four|Five|Six|四時 is よじ.'],
['tape6','Rewind','Class recording','Making the て-form','A recording of the morning lesson is still inside the bag. Listen for the changes at the ends of the verbs.','A cassette and headphones inside a schoolbag.',
`山下先生~{聞|き}いてください。{書|か}く、{書|か}いて。~Please listen. Kaku, kaite.
ロバート~{行|い}く、{行|い}って。~Iku, itte.
山下先生~そうです。じゃあ、{泳|およ}ぐは？~Right. Now, what about oyogu?
ロバート~{泳|およ}いで。~Oyoide.`,
'Five sound changes','For う-verbs, う・つ・る become って, む・ぶ・ぬ become んで, く becomes いて, ぐ becomes いで and す becomes して. Remember 行く → 行って. For る-verbs replace る with て. する → して and 来る → 来て.','{書|か}いて、{読|よ}んでください。','Please write it and read it.','Which verb breaks the く rule?|行く|書く|聞く|行く becomes 行って.'],
['return6','The return desk','University library','Rules','The librarian points to a small sign near the door.','A student returns books across a counter.',
`ロバート~ここでコーヒーを{飲|の}んでもいいですか。~May I drink coffee here?
図書館の人~ここで{飲|の}んではいけません。~Drinking isn’t allowed here.
ロバート~じゃあ、{外|そと}で{飲|の}みます。~Then I’ll drink it outside.`,
'てはいけません','Add はいけません to the て-form to state a rule. This is a strong prohibition. For a gentle refusal, すみません、ちょっと… is often enough.','ここに{入|はい}ってはいけません。','You must not enter here.','Where will he drink his coffee?|Outside|At the counter|On the bus|外 means outside.'],
['route6','East exit','Station approach','Sequencing','Mary gives Robert a route to a curry shop near the tracks.','A bus passes beneath the railway bridge.',
`メアリー~{東口|ひがしぐち}を{出|で}て、{右|みぎ}に{曲|ま}がってください。~Leave through the east exit and turn right.
ロバート~{右|みぎ}ですね。~Right, correct?
メアリー~ええ。それから、まっすぐ{行|い}ってください。~Yes. Then go straight.`,
'Linking actions','Put the earlier action in the て-form. The final verb carries the tense or request. Use を with a place you leave and に for the direction of a turn.','バスを{降|お}りて、{歩|ある}きました。','I got off the bus and walked.','Which way does he turn?|Right|Left|Back|右 is right.'],
['curry6','Under the tracks','Curry shop','Giving reasons','Robert stops at the shop Mary recommended.','A small curry shop under the railway at dusk.',
`ロバート~どうしてこの{店|みせ}が{好|す}きですか。~Why do you like this place?
メアリー~カレーがおいしいですから。~Because the curry is delicious.
ロバート~じゃあ、カレーをください。~Then I’ll have the curry, please.`,
'A reason with から','Place から after a complete reason. You can put the reason first and follow it with a decision, or use the reason alone to answer どうして.','{安|やす}いですから、よく{来|き}ます。','I often come because it’s cheap.','Why does Mary like the shop?|The curry tastes good.|It is quiet.|It is close to home.|おいしいですから gives the reason.'],
['side6','Before bed','Robert’s room','Daily routines','With the textbook finally packed, Robert checks tomorrow’s plans.','Robert phones a friend beside his open notebook.',
`ロバート~{明日|あした}は{何時|なんじ}に{来|き}ますか。~What time are you coming tomorrow?
メアリー~{九時|くじ}に{行|い}きます。~I’ll be there at nine.
ロバート~じゃあ、もう{寝|ね}ます。~Then I’m going to bed now.`,
'Reading directions','Look at the last kanji in a compound. 口 is often read ぐち in station exits, but 出口 begins with で. Use から for the starting point of a route.','{東口|ひがしぐち}から{五分|ごふん}です。','It’s five minutes from the east exit.','When is Mary coming?|Nine|Ten|Eleven|九時 is くじ.']
],[
['cafe7','The girl in glasses','Campus café','Describing people','Sue slides an old photograph across the table. Mary has trouble recognizing her.','Sue shows Mary a photograph at a café.',
`メアリー~スーさん、これは{家族|かぞく}の{写真|しゃしん}ですか。~Sue, is this a photo of your family?
スー~ええ、{高校生|こうこうせい}の{時|とき}の{写真|しゃしん}です。~Yes. It’s from when I was in high school.
メアリー~スーさんはどの{人|ひと}ですか。~Which one are you?
スー~{左|ひだり}の、{眼鏡|めがね}をかけている{人|ひと}です。~I’m the one on the left wearing glasses.
メアリー~あ、{髪|かみ}が{長|なが}いですね。~Oh, you have long hair in this picture.
スー~ええ。{今|いま}は{短|みじか}いです。~Yes. It’s short now.`,
'Person は feature が','Introduce the person with は. Mark the feature being described with が. Use 背 for height and 髪 for hair.','{姉|あね}は{髪|かみ}が{長|なが}いです。','My older sister has long hair.','How can Mary identify Sue?|She wears glasses.|She is holding a child.|She is on the right.|眼鏡をかけている describes wearing glasses.'],
['photo7','Three generations','The photograph','Continuing states','A little boy sits high above the rest of the family. Mary wonders who is holding him.','An old family snapshot on a wooden table.',
`メアリー~この{背|せ}が{高|たか}い{人|ひと}はお{兄|にい}さんですか。~Is this tall man your older brother?
スー~いいえ、{姉|あね}の{夫|おっと}です。~No, he’s my older sister’s husband.
メアリー~お{姉|ねえ}さんは{結婚|けっこん}しているんですね。~Oh, so your sister is married.
スー~ええ。{今|いま}、ソウルに{住|す}んでいます。~Yes. She lives in Seoul now.
メアリー~この{子|こ}は{何歳|なんさい}ですか。~How old is this child?
スー~{三歳|さんさい}です。{姉|あね}の{子|こ}です。~He’s three. He’s my sister’s son.`,
'The result continues','結婚しました reports the wedding as an event. 結婚しています describes the resulting state. 住んでいます describes where someone lives. 知っています means you know something, but its usual negative answer is 知りません.','{姉|あね}はソウルに{住|す}んでいます。','My older sister lives in Seoul.','Who is holding the child?|Sue’s brother-in-law|Sue’s father|Sue’s brother|姉の夫 means an older sister’s husband.'],
['call7','The last coin','Station phone booth','Actions in progress','Sue calls Mary before catching the train. The line crackles.','Sue calls from a pay phone by the station.',
`スー~もしもし、メアリーさん、{今|いま}、{何|なに}をしていますか。~Hello, Mary. What are you doing now?
メアリー~{手紙|てがみ}を{書|か}いています。~I’m writing a letter.
スー~よかったら、うちにコーヒーを{飲|の}みに{来|き}ませんか。~Would you like to come over for coffee?
メアリー~いいですね。そらさんも{一緒|いっしょ}に{行|い}ってもいいですか。~That sounds nice. Can Sora come along too?
スー~もちろんです。~Of course.`,
'ている right now','Add います to the て-form to describe an action in progress. The polite past is ていました. With 何をしていますか, context distinguishes a current activity from an occupation.','{今|いま}、{手紙|てがみ}を{書|か}いています。','I’m writing a letter now.','What is Mary doing when Sue calls?|Writing a letter|Drinking coffee|Catching a train|書いています is an action in progress.'],
['shoes7','A pair of sneakers','On the train','Clothes','Mary needs to find Sora in a crowded train.','Shoes and jeans beside a folded umbrella.',
`メアリー~そらさんは{何|なに}を{着|き}ていますか。~What are you wearing, Sora?
そら~{白|しろ}いシャツを{着|き}ています。~I’m wearing a white shirt.
メアリー~ジーンズを{履|は}いていますか。~Are you wearing jeans?
そら~はい。{靴|くつ}は{白|しろ}いです。~Yes. My shoes are white.`,
'Four ways to wear','Use 着る for shirts and coats, 履く for pants and shoes, かぶる for hats and かける for glasses. Use the ている form for what someone has on now.','シャツを{着|き}ています。','I’m wearing a shirt.','What does Sora wear with jeans?|A white shirt|A black coat|A red sweater|白い modifies シャツ.'],
['music7','Listening booth','Record shop','Connecting descriptions','Sue takes a detour to hear a song her sister likes.','Sue listens through headphones in a record shop.',
`スー~この{歌|うた}を{知|し}っていますか。~Do you know this song?
メアリー~いいえ、{知|し}りません。~No, I don’t.
スー~{短|みじか}くて、いい{歌|うた}ですよ。~It’s a good, short song.`,
'くて and で','Replace the last い of an い-adjective with くて. For いい use よくて. Nouns and な-adjectives join with で. Leave tense to the last description.','この{店|みせ}は{安|やす}くて{便利|べんり}です。','This shop is cheap and convenient.','Who already knows the song?|Sue|Mary|Neither of them|Mary says 知りません.'],
['lunch7','Room for one more','Campus cafeteria','Counting people','One of the friends has already found a table.','Four friends eat in the university cafeteria.',
`スー~{何人|なんにん}ですか。~How many of us are there?
メアリー~{私|わたし}とそらさんとロバートさんとスーさんです。~Me, Sora, Robert and you.
スー~じゃあ、{四人|よにん}ですね。~So there are four of us.`,
'人 as a counter','Learn 一人 and 二人 as ひとり and ふたり. From three on, use the number plus にん, with 四人 read よにん. Place the count before います.','{食堂|しょくどう}に{四人|よにん}います。','There are four people in the cafeteria.','How many people need seats?|Four|Three|Five|Include the speaker in the count.'],
['side7','An extra print','Photo shop','Purpose of movement','One copy is for Sue’s sister. Mary would like a copy too.','Sue collects a yellow envelope from the photo shop.',
`メアリー~どこに{行|い}きますか。~Where are you going?
スー~{写真|しゃしん}を{取|と}りに{行|い}きます。~I’m going to pick up the photos.
メアリー~じゃあ、{私|わたし}も{行|い}きます。~Then I’ll go too.`,
'Stem + に行く','Take ます off the polite form and add に plus 行く, 来る or 帰る. The purpose takes に, and the place can take に or へ. 取りに行く means to go pick up. 撮りに行く means to go take a picture.','{写真|しゃしん}を{取|と}りに{行|い}きます。','I’m going to pick up the photos.','Why is Sue going out?|To collect photos|To buy a camera|To take a portrait|取る means to get or pick up.'],
['pen7','The envelope','Mary’s desk','Family terms','Mary adds a final paragraph before sending her letter home.','Mary writes by the light of a desk lamp.',
`メアリー~お{母|かあ}さん、お{元気|げんき}ですか。~Mom, how are you?
メアリー~{今日|きょう}はスーさんの{家族|かぞく}の{写真|しゃしん}を{見|み}ました。~I saw a picture of Sue’s family today.
メアリー~うちの{写真|しゃしん}も{送|おく}ってください。~Please send me a photo of our family too.`,
'Talking about family','When speaking to others about your own parents, use 父 and 母. Use お父さん and お母さん for someone else’s parents or when addressing your own. Likewise, distinguish 姉 from お姉さん.','{母|はは}は{高校|こうこう}の{先生|せんせい}です。','My mother is a high school teacher.','Who is Mary writing to?|Her mother|Her teacher|Sue’s sister|お母さん addresses her mom directly.']
]]

const expressKanji=[`東 ひがし east
西 にし west
南 みなみ south
北 きた north
口 くち mouth
出口 でぐち exit
右 みぎ right
左 ひだり left
五分 ごふん five_minutes
先生 せんせい teacher
学生 がくせい student
大学 だいがく university
大学生 だいがくせい university_student
外 そと outside
国 くに country
外国 がいこく foreign_country
外国人 がいこくじん foreigner
東口 ひがしぐち east_exit
西口 にしぐち west_exit
北口 きたぐち north_exit
南口 みなみぐち south_exit
十分 じゅっぷん ten_minutes`,`東京 とうきょう Tokyo
京都 きょうと Kyoto
子供 こども child
小さい ちいさい small
会う あう meet
会社 かいしゃ company
父 ちち my_father
母 はは my_mother
高い たかい high
学校 がっこう school
毎日 まいにち every_day
英語 えいご English
作文 さくぶん composition
帰る かえる return_home
入る はいる enter
高校 こうこう high_school
高校生 こうこうせい high_school_student
小学校 しょうがっこう elementary_school
会社員 かいしゃいん company_employee
入口 いりぐち entrance
日本語 にほんご Japanese
毎朝 まいあさ every_morning`]
const changeTable=`買う 買って かって
待つ 待って まって
帰る 帰って かえって
入る 入って はいって
持つ 持って もって
使う 使って つかって
座る 座って すわって
立つ 立って たって
遊ぶ 遊んで あそんで
読む 読んで よんで
飲む 飲んで のんで
死ぬ 死んで しんで
休む 休んで やすんで
書く 書いて かいて
聞く 聞いて きいて
行く 行って いって
泳ぐ 泳いで およいで
急ぐ 急いで いそいで
返す 返して かえして
消す 消して けして
話す 話して はなして
食べる 食べて たべて
見る 見て みて
開ける 開けて あけて
閉める 閉めて しめて
降りる 降りて おりて
借りる 借りて かりて
忘れる 忘れて わすれて
教える 教えて おしえて
する して して
来る 来て きて
持ってくる 持ってきて もってきて
連れてくる 連れてきて つれてきて
手伝う 手伝って てつだって
住む 住んで すんで
歌う 歌って うたって
知る 知って しって
履く 履いて はいて
着る 着て きて
かぶる かぶって かぶって
勤める 勤めて つとめて
結婚する 結婚して けっこんして
かける かけて かけて
太る 太って ふとって
痩せる 痩せて やせて`.split('\n').map(x=>x.split(' '))
const expressTasks=[
[
`Please open the window.|窓 を 開けて ください
Please wait a moment.|ちょっと 待って ください|Use ちょっと.|少し待ってください
Please return the book.|本 を 返して ください
Please read the textbook.|教科書 を 読んで ください
Please bring an umbrella.|傘 を 持ってきて ください
Please tell me your name.|名前 を 教えて ください|Mark the information with を.|お名前を教えてください`,
`Shall I carry your luggage?|荷物 を 持ちましょうか
Shall I help?|手伝いましょうか
Shall I open the window?|窓 を 開けましょうか
Shall I turn on the light?|電気 を つけましょうか
Shall I call a taxi?|タクシー を 呼びましょうか`,
`May I sit here?|ここ に 座って もいいですか
May I use this computer?|この パソコン を 使って もいいですか
May I come in?|入って もいいですか
May I borrow your textbook?|教科書 を 借りて もいいですか
May I miss class tomorrow?|明日 授業 を 休んで もいいですか`,
'',
`No smoking here.|ここ で たばこ を 吸って はいけません
You must not enter this room.|この 部屋 に 入って はいけません
You must not take photos.|写真 を 撮って はいけません
You must not use this computer.|この パソコン を 使って はいけません
You must not eat here.|ここ で 食べて はいけません`,
`I got up and ate breakfast.|起きて 朝ご飯 を 食べました
I borrowed a book and went home.|本 を 借りて 帰りました
I took a shower and went to bed.|シャワー を 浴びて 寝ました
Please get off the train and turn right.|電車 を 降りて 右 に 曲がって ください
I turned off the light and slept.|電気 を 消して 寝ました`,
`Because it is cold. Use a polite reason.|寒いです から
I’m busy, so I won’t go.|忙しいです から 行きません|Use a polite reason.|忙しいから行きません
It’s cheap, so I’ll buy it.|安いです から 買います||安いから買います
I like it, so I eat it often.|好きです から よく 食べます||好きだからよく食べます
I’m off tomorrow, so I’ll hang out with friends.|明日 は 休みです から 友達 と 遊びます||明日は休みだから友達と遊びます`,
`the east exit|東口
the west exit|西口
five minutes from the station|駅 から 五分
Please turn left.|左 に 曲がって ください
Please go straight.|まっすぐ 行って ください`
],[
`My older sister has long hair.|姉 は 髪 が 長いです||姉の髪は長いです
My father is tall.|父 は 背 が 高いです
My younger brother has big eyes.|弟 は 目 が 大きいです||弟の目は大きいです
My mother has short hair.|母 は 髪 が 短いです||母の髪は短いです
My younger sister has a small mouth.|妹 は 口 が 小さいです||妹の口は小さいです`,
`I live in Tokyo.|東京 に 住んでいます
My older sister is married.|姉 は 結婚しています
I work for a bank.|銀行 に 勤めています
I know Tanaka.|田中さん を 知っています
I don’t know.|知りません
I used to live in Kyoto.|京都 に 住んでいました`,
`I am reading a book.|本 を 読んでいます
I am drinking tea.|お茶 を 飲んでいます
I am writing a letter.|手紙 を 書いています
What are you doing?|何 を していますか
My mother is singing a song.|母 は 歌 を 歌っています
I was watching TV.|テレビ を 見ていました`,
`I’m wearing a shirt.|シャツ を 着ています
I’m wearing jeans.|ジーンズ を 履いています
I’m wearing a hat.|帽子 を かぶっています
My older brother wears glasses.|兄 は 眼鏡 を かけています
I’m wearing red shoes.|赤い 靴 を 履いています`,
`It’s cheap and delicious.|安くて おいしいです
It’s quiet and convenient.|静かで 便利です
She is kind and smart.|親切で 頭 が いいです
He is a student and is twenty.|学生で 二十歳です
It’s good and cheap.|よくて 安いです
It’s a small, quiet town.|小さくて 静かな 町です`,
`I have one younger sister.|妹 が 一人 います
I have two older brothers.|兄 が 二人 います
There are four students.|学生 が 四人 います
How many people are there?|何人 いますか
I live alone.|一人 で 住んでいます
Three friends came.|友達 が 三人 来ました`,
`I’m going to buy a book.|本 を 買い に 行きます
I came to see my mother.|母 に 会い に 来ました
I’m going home to sleep.|寝 に 帰ります
I went to take pictures.|写真 を 撮り に 行きました
I’m going to study at the library.|図書館 に 勉強し に 行きます||図書館へ勉強しに行きます|図書館に勉強に行きます
Won’t you come for coffee?|コーヒー を 飲み に 来ませんか`,
`my father|父
my mother|母
my older sister|姉
your older brother|お兄さん
your older sister|お姉さん
my younger sister|妹`
]]
const expressQuestions=[
`Ask someone to wait.|待ってください|待つ ends in つ.|待つてください|待んでください
Offer to carry it.|持ちましょうか|Use the stem before ましょうか.|持ってください|持ちますか
May I go home?|帰ってもいいですか|帰る is an う-verb.|帰りていいですか|帰ってください
Which is the て-form of 急ぐ?|急いで|ぐ becomes いで.|急いって|急ぎて
No entry.|入ってはいけません|The rule uses ては.|入ってもいいです|入ってください
I read and went to bed.|読んで寝ました|The last verb marks past tense.|寝て読みました|読みませんでした
Why stay home? It’s cold.|寒いですから|から supplies the reason.|寒いですか|寒いですよね
駅の東口を出て、左に曲がってください。 Which way?|Left|左 means left.|Right|Straight ahead
今日は休みですから、学校に行きません。 Why?|It’s a day off.|休み is a break.|It’s raining.|It’s expensive.
バスを降りて、店に入りました。 What happened first?|Got off the bus|The first verb sets up the sequence.|Entered the shop|Bought a ticket
ここで食べてもいいですか。 What is requested?|Permission to eat|てもいい asks permission.|Directions|Help carrying a bag`,
`姉は髪（　）長いです。|が|Mark the feature.|を|に
Where does she live? 東京に（　）。|住んでいます|Residence is a state.|住んでください|住みましたか
歌う in the progressive?|歌っています|う becomes って.|歌んでいます|歌いています
Which goes with 靴?|履いています|Use 履く for footwear.|着ています|かぶっています
Link 親切 and 静か.|親切で静かです|Use で after a な-adjective.|親切くて静かです|親切な静かです
Four people?|よにん|Use よ before にん.|よんにん|しにん
I’m going to eat.|食べに行きます|Use the stem of 食べます.|食べて行きます|食べるに行きます
父は高校の先生です。 Where does he teach?|High school|高校 means high school.|University|Elementary school
姉は去年結婚しました。今、京都に住んでいます。 Where is she based?|Kyoto|今 gives the present situation.|Tokyo|Seoul
妹は眼鏡をかけて、歌っています。 What is she doing?|Singing|歌っています is an action.|Studying|Sleeping
兄が一人、妹が二人います。 How many siblings do I have?|Three|One plus two.|Two|Four`
]
function expressUnit(kit){
 const {scene,t,b,vocab,choices,drills,split,sound}=kit,n=activeUnit-6,seven=!!n
 const base=seven?166:146,wb=seven?69:59,read=seven?324:318
 words.push(...expressDecks[n].map(w=>w.slice(0,5)))
 const qs=expressQuestions[n].split('\n'),links=[]
 const chars=seven?'京子小会社父母高校毎語文帰入':'東西南北口出右左分先生大学外国'
 const kanji=expressKanji[n].split('\n').map(row=>row.replaceAll(' ','|').replaceAll('_',' ')).join('\n')
 const forms=seven?changeTable.slice(34).concat(changeTable.slice(8,16)):changeTable.slice(0,34)
 const formRows=forms.map(([v,te,k])=>({...build(v+' → て-form',te,'Listen for the ending of '+v+'.'),alts:[k]}))
 const ask=unitScenes[n].map((row,i)=>{
  const [art,title,where,topic,lead,alt,script,point,note,ex,en,check]=row
  const [question,a,c,d,help]=check.split('|'),options=[c,d],right=(i+activeUnit)%3
  options.splice(right,0,a)
  scene(art,title,where,topic,lead,alt,turns(script),point,note,ex,en,[question,options,right,help],[0,3,1,2,null,null,null,4][i])
  return [question,a,help,c,d].join('|')
 })
 // Keep all three conversations together at the start, then attach practice to each episode.
 const addAt=(i,fn)=>{
   const last=scenesU1.at(-1),target=scenesU1[i],start=last.groups.length
   fn()
   if(last!==target)target.groups.push(...last.groups.splice(start))
 }
 for(let i=0;i<8;i++){
  const s=scenesU1[i],id='practice'+i
  links.push(id)
  addAt(i,()=>{
   const a=Math.floor(words.length*i/8),z=Math.floor(words.length*(i+1)/8)
   t('deck'+i,base+2,'Words · '+words[a][0]+' – '+words[z-1][0],'Choose the meaning. Review the example after answering.',vocab(a,z))
   const data=expressTasks[n][i]
   const rows=data?drills(data):formRows
   const page=(seven?[72,71,70,72,73,75,74,76]:[62,66,64,59,65,63,66,67])[i]
   if(data){
    const pickRows=rows.map((x,j)=>{
     const opts=[1,2].map(h=>rows[(j+h)%rows.length].answer)
     opts.splice((j+i)%3,0,x.answer)
     return pick(x.prompt,opts,x.answer,x.help||s.note)
    })
    t('focus'+i,base+10,s.topic,'Match the situation to a Japanese expression.',[...choices(qs[i]),...pickRows])
   }else t('focus'+i,156,'Sound changes','Choose the て-form.',forms.map(([v,te],j)=>{
     const opts=[v,te.slice(0,-1)+(te.endsWith('で')?'だ':'た')]
     opts.splice(j%3,0,te);return pick(v,opts,te,s.note)
   }))
   b(id,page,s.point,'Use kana or kanji. You can also switch to tiles.',rows)
   if(i===3&&seven)b('verbReview',69,'Review the て-form','Use the て-form alone.',formRows)
   if(i===5&&seven)t('count',182,'Count the group','Choose the reading for each group.',Array.from('一二三四五六七八九十').map((x,j)=>{const readings='ひとり ふたり さんにん よにん ごにん ろくにん しちにん はちにん きゅうにん じゅうにん'.split(' '),opts=[readings[(j+2)%10],readings[(j+4)%10]];opts.splice(j%3,0,readings[j]);return pick(x+'人',opts,readings[j],j===6?'ななにん is also used.':'Count people with 人.')}))
  })
 }
 kanjiLab(kit,read,seven?141:139,chars,kanji)
 if(!seven){
  t('notices',320,'Campus bulletin board','Match the notices to the right place and time.',choices(`Which group meets on Saturday?|Tennis club|土曜日 is Saturday.|Film club|All students
Where does the tennis club meet?|South exit|南口 is the south exit.|West exit|North exit
When does the film start?|At six in the evening|午後六時 is 6 p.m.|At nine in the morning|At noon
What must you bring to the film?|Student ID|学生証 is a student ID.|A textbook|A camera
What is closed on Friday?|Library|図書館 is the library.|Cafeteria|Station`),'','テニスサークル　土曜日の午前九時に駅の南口に来てください。|映画の会　木曜日の午後六時から大学の食堂で映画を見ます。学生証を持ってきてください。|図書館　今週の金曜日は休みです。')
 }else{
  t('profiles',326,'Family profiles','Read the family notes and choose the kanji that fits each sentence.',choices(`母は小（　）の先生です。|学校|小学校 means elementary school.|会社|作文
兄は東京の（　）に勤めています。|会社|会社 means company.|英語|毎日
妹は（　）で英語を勉強しています。|高校|高校 is high school.|毎朝|父
父は六時にうちに（　）。|帰ります|帰る means to return home.|入れます|会います
弟は日本語で（　）を書きました。|作文|作文 means composition.|小学校|毎朝`))
 }
 const passage=seven?'お母さん、お元気ですか。私は今、京都に住んでいます。毎日、学校で日本語を勉強しています。|友達のゆきさんは髪が短くて、眼鏡をかけています。お父さんは会社員で、お母さんは高校の先生です。|日曜日に二人で東京に写真を撮りに行きます。では、また。メアリー':'大学の東口を出て、右に曲がってください。五分ぐらいで、小さい店があります。|この店のカレーは安くて、おいしいですから、毎週金曜日に友達と行きます。|月曜日は休みです。店の中でたばこを吸ってはいけません。'
 t('readStory',read+3,seven?'A letter from Mary':'My favorite restaurant','Read the whole passage before answering.',choices(seven?`Where does Mary live?|Kyoto|京都に住んでいます.|Tokyo|Seoul
What does she study?|Japanese|日本語.|English|History
Who wears glasses?|Yuki|友達のゆきさん.|Mary|Mary’s mother
What does Yuki’s mother do?|Teaches high school|高校の先生.|Works for a company|Studies at university
Why are they going to Tokyo?|To take photos|写真を撮りに.|To eat|To work
When will they go?|Sunday|日曜日.|Monday|Saturday`:`Which exit?|East|東口.|North|West
Which turn?|Right|右.|Left|Neither
How far?|About five minutes|五分ぐらい.|Ten minutes|An hour
When does the writer visit?|Friday|金曜日.|Monday|Sunday
What is prohibited?|Smoking|吸ってはいけません.|Photography|Talking
When is it closed?|Monday|月曜日は休み.|Friday|Tuesday`),'',passage)
 b('personal',seven?76:67,seven?'Introduce a friend':'A busy morning','Use your own details. Compare your answer with one possible response.',freePairs(seven?`Where does your friend live?|友達は東京に住んでいます。
Describe their appearance.|髪が短くて、眼鏡をかけています。
Describe their job.|銀行に勤めています。
What are they doing right now?|今、昼ご飯を食べています。
Describe an outing together.|二人で映画を見に行きました。`:`Describe two morning activities.|起きて、シャワーを浴びます。
Ask for a favor.|窓を閉めてください。
Ask permission to do something.|ここに座ってもいいですか。
Give a rule at school.|ここで食べてはいけません。
Explain why you’re going home.|明日は試験ですから、帰ります。`))
 t('compose',read+4,seven?'Write home':'A neighborhood guide','Join the sentences into a short message.',freePairs(seven?`Greet someone at home.|お父さん、お元気ですか。
Introduce a new classmate.|友達のけんさんは大学生です。
Describe their family.|お姉さんが二人います。
Suggest a visit.|よかったら、遊びに来てください。`:`Name your favorite restaurant.|好きな店はさくらです。
Give directions from the station.|駅を出て、左に曲がってください。
Recommend a dish and give a reason.|おいしいですから、カレーを食べてください。
Mention a rule.|店で写真を撮ってはいけません。`))
 const prompts=seven?['Who is being described?','What physical detail did you hear?','Which activity or state did you hear?']:['Who is speaking?','Which action did you hear?','What request, rule or decision did you notice?']
 for(const letter of 'ABC')sound(letter,seven?77:68,'Listening notes · '+letter,prompts.map(p=>({...listen(p),hint:'Write a short note or a word you recognized.'})))
 const list=split(kanji)
 const write=list.slice(0,8).map(([j,r],i)=>[j+' · Reading?',r,list[i][2],list[i+1][1],list[i+2][1]].join('|')).join('\n')
 return {title:seven?'The last coin':'On the bus',grammar:seven?'Actions, states and descriptions':'Requests, rules and reasons',writing:seven?'School and family kanji':'Directions and campus kanji',links,talk:scenesU1[seven?2:1].lines,ask:ask[seven?2:1]+'\n'+(seven?'Who else might come?|Sora|そらさん.|Robert|Yuki':'Where is Robert going?|City hospital|市民病院.|School|Library'),audio:seven?'What is Sue showing?|A family photo|Listen for 家族の写真.|A map|A ticket\nWhat did she wear?|Glasses|Listen for 眼鏡.|A hat|A watch':'What did Robert forget?|Textbook|Listen for 教科書.|Wallet|Umbrella\nWhat is the teacher’s first request?|Read|Listen for 読んで.|Sing|Stand',write,test:qs.join('\n')}
}
