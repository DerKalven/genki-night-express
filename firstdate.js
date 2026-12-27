function firstDateUnit(kit){
const {deck,scene,t,b,drills,choices,exact,vocab,sound,split}=kit
deck(`ゲーム||game|ゲームをしました。|I played a game.
アルバイト||part-time job|今日はアルバイトです。|I work part-time today.
買い物|かいもの|shopping|母と買い物をします。|I go shopping with my mother.
クラス||class|クラスはありません。|There’s no class.
犬|いぬ|dog|犬がいます。|There’s a dog.
猫|ねこ|cat|猫が二匹います。|There are two cats.
人|ひと|person|あの人はだれですか。|Who’s that person?
子供|こども|child|公園に子供がいます。|There’s a child in the park.
あなた||you|あなたのですか。|Is it yours?
いす||chair|いすの下です。|It’s under the chair.
机|つくえ|desk|机の上に本があります。|There’s a book on the desk.
写真|しゃしん|photograph|写真を撮りましょう。|Let’s take a picture.
花|はな|flower|花を買いました。|I bought flowers.
レポート||paper for class|レポートを書きます。|I’ll write a paper.
ご飯|ごはん|rice or a meal|ご飯を食べました。|I had a meal.
パン||bread|パンを買います。|I’ll buy bread.
お寺|おてら|Buddhist temple|お寺に行きました。|I went to a temple.
公園|こうえん|park|公園で会います。|We’ll meet in the park.
スーパー||supermarket|スーパーの前です。|It’s in front of the supermarket.
バス停|バスてい|bus stop|バス停で待ちます。|I’ll wait at the bus stop.
病院|びょういん|hospital|病院の近くです。|It’s near the hospital.
ホテル||hotel|ホテルはどこですか。|Where’s the hotel?
本屋|ほんや|bookstore|本屋にも行きました。|I went to a bookstore too.
町|まち|town|小さい町です。|It’s a small town.
レストラン||restaurant|レストランで食べました。|I ate at a restaurant.
昨日|きのう|yesterday|昨日は日曜日でした。|Yesterday was Sunday.
時間|じかん|time|時間がありますか。|Do you have time?
一時間|いちじかん|one hour|一時間待ちました。|I waited an hour.
先週|せんしゅう|last week|先週、京都に行きました。|I went to Kyoto last week.
時|とき|when, at the time of|子供の時、犬がいました。|I had a dog as a child.
月曜日|げつようび|Monday|月曜日に会います。|We’ll meet on Monday.
火曜日|かようび|Tuesday|火曜日も休みです。|Tuesday is a day off too.
水曜日|すいようび|Wednesday|水曜日に泳ぎます。|I swim on Wednesdays.
木曜日|もくようび|Thursday|木曜日に帰ります。|I’ll return on Thursday.
金曜日|きんようび|Friday|金曜日に何をしますか。|What will you do on Friday?
会う|あう|meet|友達に会いました。|I met a friend.
ある||exist, for things|駅があります。|There’s a station.
買う|かう|buy|パンを買いました。|I bought bread.
書く|かく|write|手紙を書きました。|I wrote a letter.
撮る|とる|take a photo|ここで撮りました。|I took the picture here.
待つ|まつ|wait|友達を待ちます。|I’ll wait for my friend.
分かる|わかる|understand|分かりません。|I don’t understand.
いる||exist, for people or animals|犬もいます。|There’s a dog too.
ぐらい||approximately, about|二時間ぐらいです。|About two hours.
ごめんなさい||I’m sorry|本当にごめんなさい。|I’m really sorry.
それから||and then|それから、帰りました。|Then I went home.
だから||so, therefore|雨です。だから、行きません。|It’s raining, so I won’t go.
たくさん||many, a lot|たくさん食べました。|I ate a lot.
と||and, with|友達と話しました。|I talked with a friend.
どうして||why|どうして来ませんでしたか。|Why didn’t you come?
一人で|ひとりで|alone|一人で行きました。|I went alone.
もしもし||hello on the phone|もしもし、メアリーさん。|Hello, Mary?
右|みぎ|right side|駅の右です。|It’s to the right of the station.
左|ひだり|left side|左にあります。|It’s on the left.
前|まえ|front|店の前です。|It’s in front of the shop.
後ろ|うしろ|behind|後ろにいます。|Someone’s behind you.
中|なか|inside|かばんの中です。|It’s inside the bag.
上|うえ|on, above|上にあります。|It’s above it.
下|した|under, below|机の下です。|It’s under the desk.
近く|ちかく|nearby|駅の近くです。|It’s near the station.
隣|となり|next door, next to|隣は本屋です。|Next door is a bookstore.
間|あいだ|between|駅と公園の間です。|It’s between the station and the park.`)
Object.assign(unitReadings,{一人:'ひとり',二時間:'にじかん',三時間:'さんじかん',四時間:'よじかん',土曜日:'どようび',日曜日:'にちようび',日本人:'にほんじん',映画:'えいが',週末:'しゅうまつ',飲み:'のみ',話し:'はなし',聞き:'きき',買い:'かい',撮り:'とり',書き:'かき',待ち:'まち',食べ:'たべ',起き:'おき',来ま:'きま',行き:'いき',見ま:'みま',読み:'よみ',会い:'あい',勉強:'べんきょう',帰り:'かえり',椅子:'いす',子ども:'こども',店:'みせ',兄:'あに',母:'はは',寺:'てら',雑誌:'ざっし',音楽:'おんがく',明日:'あした',沢山:'たくさん',一時間半:'いちじかんはん',家:'うち'})
scene('street4','Which way?','Outside the station','Positions','Mary has the right day and the right time. Now she needs to find the meeting place.','Mary bows to an older man beside the crossing. The round hotel is visible beyond the tram.',turns(`メアリー~すみません。マクドナルドはどこですか。~Excuse me. Where’s McDonald’s?
知らない人~あそこにホテルがありますね。マクドナルドはあのホテルの{前|まえ}ですよ。~You see that hotel over there? McDonald’s is in front of it.
メアリー~ありがとうございます。~Thank you very much.`),'Landmark + の + position','Start with a familiar landmark. ホテルの前 means “in front of the hotel.” For two landmarks, join them with と before の間.','{駅|えき}と{本屋|ほんや}の{間|あいだ}です。','It’s between the station and the bookstore.',['Where should Mary go?',['Inside the hotel','In front of the hotel','Behind the hotel'],1,'前 means in front.'])
scene('father4','Home early','The host family’s kitchen','Past verbs','The kettle is still warm. Mary’s host father asks about the movie.','Mary looks out the window while her host father slides a cup of tea past her camera.',turns(`メアリー~ただいま。~I’m home.
お父さん~おかえりなさい。{映画|えいが}はどうでしたか。~Welcome home. How was the movie?
メアリー~{見|み}ませんでした。たけしさんは{来|き}ませんでした。~I didn’t see it. Takeshi didn’t come.
お父さん~えっ、どうしてですか。~What? Why?
メアリー~わかりません。だから、{一人|ひとり}で{本屋|ほんや}とお{寺|てら}に{行|い}きました。~I don’t know. So I went to a bookstore and a temple by myself.
お父さん~{人|ひと}がたくさんいましたか。~Were there a lot of people?
メアリー~はい。お{寺|てら}で{写真|しゃしん}をたくさん{撮|と}りました。{公園|こうえん}にも{行|い}きました。~Yes. I took a lot of pictures at the temple. I went to a park, too.
お父さん~そうですか。~I see.`),'ました and ませんでした','For a completed action, change ます to ました. For something that didn’t happen, change ません to ませんでした. 来る becomes きます in polite speech.','{映画|えいが}を{見|み}ませんでした。','I didn’t see the movie.',['Where did Mary take photos?',['At the cinema','At the park','At the temple'],2,'お寺で marks the place of the action.'])
scene('phone4','The other sign','Evening phone call','Duration','A call from Takeshi puts a second restaurant on the map.','Takeshi stares at two unused tickets while holding the phone to his ear.',turns(`たけし~もしもし、メアリーさん。~Hello, Mary?
メアリー~あっ、たけしさん。{今日|きょう}{来|き}ませんでしたね。~Oh, Takeshi. You didn’t come today, did you?
たけし~{行|い}きましたよ。モスバーガーの{前|まえ}で{一時間|いちじかん}{待|ま}ちました。~I did go! I waited in front of MOS Burger for an hour.
メアリー~モスバーガーじゃないですよ。マクドナルドですよ。~It wasn’t MOS Burger. It was McDonald’s.
たけし~マクドナルド……ごめんなさい！~McDonald’s… I’m sorry!`),'一時 or 一時間','一時 is a point on the clock. Use に for the time an event starts. 一時間 measures how long it lasts and goes before the verb without に. Add ぐらい for an estimate.','{一時|いちじ}に{来|き}ました。{一時間|いちじかん}{待|ま}ちました。','I came at one and waited an hour.',['What went wrong?',['Wrong restaurant','Wrong day','Wrong hour'],0,'Takeshi waited at MOS Burger. Mary went to McDonald’s.'],3)
t('wordsA',104,'Around town','Recognize the people, places and objects in the story.',vocab(0,25))
t('replay',110,'Two accounts','Compare both versions of the date.',choices(`Who asked about the film?|Mary’s host father|He asks 映画はどうでしたか。|The passerby|Takeshi
What did Mary actually do?|Visited a bookstore and temple|本屋とお寺 names both stops.|Saw a film|Went straight home
Who was with her?|Nobody|一人で means alone.|Takeshi|Her host father
How long did Takeshi wait?|One hour|一時間 measures duration.|Until one|Half an hour
What did he say at the end?|I’m sorry|ごめんなさい is an apology.|See you tomorrow|Thank you`))
still('stranded','The other end of the line','Mary checks the coin return beneath the rain-streaked roof of a phone booth.')
sound('B',49,'A family conversation',[listen('お父さんは今日何をしましたか。'),listen('お母さんは何をしましたか。'),listen('メアリーさんとお父さんはあした何をしますか。')])

scene('kitten','Under the bench','Park · Mary’s photos','Existence','Mary looks through the photos one by one. In the first frame, two eyes shine under a bench.','A calico kitten under a park bench watches Mary lower her camera.',turns(`メアリー~あっ、{猫|ねこ}がいますよ。~Oh, there’s a cat!
子供~どこですか。~Where?
メアリー~ベンチの{下|した}です。~Under the bench.
子供~あっ、{犬|いぬ}もいますね。~Oh, there’s a dog, too!`),'あります and います','With が, introduce what exists. People and animals take います. Objects, plants and events take あります. Put the location before に.','{公園|こうえん}に{猫|ねこ}がいます。','There’s a cat in the park.',['Where is the cat?',['On a bench','Under a bench','By a tree'],1,'下 means under.'],1)
const creatures=['猫','犬','人','子供','先生','友達']
const objects=['花','本','机','いす','パン','写真','クラス','時間','アルバイト']
t('exist',111,'Look closely','Complete each sentence with the right positive verb.',[...creatures,...objects].map((a,i)=>{const yes=i<6?'います':'あります';return pick(a+'が＿＿。',['あります','います'],yes,i<6?'People and animals take います.':'Things, plants and events take あります.')}))
b('room',41,'What’s there?','Start with the place. Mark it with に.',drills(`There’s a cat in the park.|公園 に 猫 が います|An animal takes います.
There’s a book on the desk.|机 の 上 に 本 が あります|上 means on top.
There’s a dog under the chair.|いす の 下 に 犬 が います|Use の to connect the landmark and position.
There’s a child at the bus stop.|バス停 に 子供 が います|A child takes います.
There’s a hotel near the station.|駅 の 近く に ホテル が あります|駅の近く is near the station.
There’s no class today.|今日 は クラス が ありません|An event takes ありません.|今日はクラスはありません
Are there flowers in the park?|公園 に 花 が あります か|Plants take あります.
Is anyone there? Use だれか.|だれか います か|Someone is animate.|だれかがいますか
I don’t have time. Omit I.|時間 が ありません|Use ある to express possession.|時間はありません`))
scene('junction','Two burger shops','Station district · Takeshi’s map','Locations','Takeshi unfolds a map. This time he checks the landmarks on both sides of the street.','Takeshi holds a folded street map against the neighborhood map at the intersection.',turns(`たけし~ホテルの{隣|となり}に{何|なに}がありますか。~What’s next to the hotel?
駅員~{本屋|ほんや}があります。~There’s a bookstore.
たけし~バス{停|てい}はどこですか。~Where’s the bus stop?
駅員~{本屋|ほんや}と{駅|えき}の{間|あいだ}です。~It’s between the bookstore and the station.`),'Starting with a known place','When you already know what you’re locating, mark it with は. End the location with です or にあります. For a person use にいます.','{本屋|ほんや}はホテルの{隣|となり}です。','The bookstore is next to the hotel.',['Which place is between two landmarks?',['Hotel','Bookstore','Bus stop'],2,'本屋と駅の間 is between the bookstore and the station.'])
t('positions',112,'Time and position','Recall the rest of the unit vocabulary.',vocab(25,words.length))
const loc=split(`right of the hotel|ホテルの右
left of the hospital|病院の左
in front of the bookstore|本屋の前
behind the station|駅の後ろ
inside the bag|かばんの中
on the chair|いすの上
under the desk|机の下
near the park|公園の近く
next to the supermarket|スーパーの隣
between the park and the hotel|公園とホテルの間`)
t('short',113,'Name the position','Write only the location phrase.',loc.map(([m,j])=>build(m,j.replace('の',' の '),'The position comes last.')))
b('map',42,'Read the block','Use the map as viewed from above. Answer with です.',drills(`Where is the hotel relative to the bookstore? Use 左.|ホテル は 本屋 の 左 です|Look left from the bookstore.
Where is the station relative to the bus stop? Use 右.|駅 は バス停 の 右 です|The station is on the far right.
Where is the bus stop? Use 本屋 first, then 駅.|バス停 は 本屋 と 駅 の 間 です|Place と between the two landmarks.
Where is the bookstore relative to the hotel? Use 隣.|本屋 は ホテル の 隣 です|隣 means next door.`),'','West → East|ホテル　｜　本屋　｜　バス停　｜　駅')
b('describe',42,'A room from memory','Picture your room and describe it.',freePairs(`Name two things in the room.|部屋に机といすがあります。
Describe what is on your desk.|机の上に本があります。
Locate something in relation to the door.|ドアの右にいすがあります。`))
sound('A',49,'The family photo',['Ken','Rika','Mike','Takeshi','Mother','Father'].map(n=>listen(n+' · Note the position or the person next to them.')))
scene('library4','The library clock','Library · Earlier that afternoon','Past nouns','An old classmate recognizes Mary. For a moment the library feels like high school again.','Mary pauses in the revolving door beneath the library clock.',turns(`ユイ~メアリーさん！　お{久|ひさ}しぶりです。~Mary! It’s been a while.
メアリー~ユイさん！　{高校生|こうこうせい}の{時|とき}、よくここに{来|き}ましたね。~Yui! We used to come here a lot in high school, didn’t we?
ユイ~ええ。{毎日|まいにち}ここで{勉強|べんきょう}しました。~Yes. We studied here every day.`),'Looking back with でした','For nouns, です becomes でした. The negative past is じゃなかったです or じゃありませんでした. Use noun + の時 to introduce a period of life.','{昨日|きのう}は{日曜日|にちようび}じゃなかったです。','Yesterday wasn’t Sunday.',['When did they study here together?',['In high school','Last week','Yesterday'],0,'高校生の時 refers to their high school days.'],2)
const ns=split(`学生|student
先生|teacher
高校生|high school student
留学生|international student
月曜日|Monday
休み|day off
日本人|Japanese person
一年生|first-year student`)
Object.assign(unitReadings,{休み:'やすみ'})
b('nouns',43,'Was it?','Give just the predicate in polite past form.',ns.flatMap(([j,m])=>[build(m+' · was',j+' でした','Noun + でした.'),{...build(m+' · was not',j+' じゃなかったです','じゃありませんでした also works.'),alts:[j+'じゃありませんでした',j+'ではありませんでした',j+'ではなかったです']}]))
const verbs=split(`飲む|飲み|drink
話す|話し|speak
聞く|聞き|listen
買う|買い|buy
撮る|撮り|take a picture
書く|書き|write
待つ|待ち|wait
ある|あり|exist, thing
食べる|食べ|eat
起きる|起き|get up
する|し|do
来る|来|come`)
b('past',44,'Polite past forms','Give just the verb.',verbs.flatMap(([j,stem,m])=>['ました','ませんでした'].map((end,i)=>build(j+' · '+m+' · '+(i?'negative':'affirmative'),stem+' '+end,stem+'ます → '+stem+end))))
t('days',115,'A week in reverse','Write the day in hiragana.',split(`Monday|げつようび
Tuesday|かようび
Wednesday|すいようび
Thursday|もくようび
Friday|きんようび
Saturday|どようび
Sunday|にちようび`).reverse().map(([a,v])=>exact(a,v,'Hiragana')))
b('weekend',45,'What did you do?','Respond about your own weekend. Compare the structure with the model.',freePairs(`週末、何をしましたか。|土曜日に買い物をしました。
どこで昼ご飯を食べましたか。|うちで食べました。
だれと映画を見ましたか。|友達と見ました。
日曜日に何時に起きましたか。|九時に起きました。
昨日、テレビを見ましたか。|いいえ、見ませんでした。
子供の時、よく何をしましたか。|よく公園で遊びました。`))
scene('bench4','An empty seat','Station platform · Takeshi’s story','Adding も','Takeshi tries to explain the hour he spent waiting. Mary has a story of her own.','Takeshi waits at the end of a row of empty seats beside his satchel.',turns(`たけし~{一時間|いちじかん}ぐらい{待|ま}ちました。~I waited for about an hour.
メアリー~{私|わたし}も{待|ま}ちましたよ。~I waited, too!
たけし~それから、どこに{行|い}きましたか。~Where did you go after that?
メアリー~{本屋|ほんや}に{行|い}きました。お{寺|てら}にも{行|い}きました。~I went to a bookstore. I went to a temple, too.`),'What does も add?','Use も in place of は, が or を in these sentences. Keep に or で before も when adding a destination or the place where something happened.','{本屋|ほんや}にも{行|い}きました。','I went to the bookstore, too.',['Who else waited?',['The clerk','Mary','The station attendant'],1,'私も means me too.'])
b('also',46,'Add one more detail','Rewrite the cue to mean “too.”',drills(`Takeshi waited. I waited too.|私 も 待ちました|Replace は with も.
There is a dog. There is a cat too.|猫 も います|Replace が with も.
I bought bread. I bought flowers too.|花 も 買いました|Replace を with も.
I went to the park. I went to the temple too.|お寺 にも 行きました|Keep the destination に.
I studied at home. I studied at the library too.|図書館 でも 勉強しました|Keep the action marker で.
I met Yui. I met Mary too.|メアリーさん にも 会いました|会う takes に.
I read a book. I read a magazine too.|雑誌 も 読みました|Replace を with も.`))
t('lengths',117,'How long?','Use ぐらい only for estimates.',drills(`I waited for one hour.|一時間 待ちました|No に after the duration.
I came at one.|一時 に 来ました|Use に for a clock time.
I studied for about two hours.|二時間 ぐらい 勉強しました|ぐらい follows the duration.
I read a book for half an hour. Use 三十分.|三十分 本 を 読みました|Place the duration before the action.|本を三十分読みました
I waited for an hour and a half.|一時間半 待ちました|半 goes at the end.
I watched TV for three hours.|三時間 テレビ を 見ました|Add 間 for duration.|テレビを三時間見ました`))
Object.assign(unitReadings,{三十分:'さんじゅっぷん'})
b('particles',47,'Make the connections','Choose the particle or leave the space empty.',choices(`駅＿友達に会いました。|で|The meeting happens at the station.|に|を
九時＿帰りました。|に|Nine is a clock time.|で|を
一時間＿待ちました。|No particle|A duration goes directly before the verb.|に|を
友達＿公園に行きました。|と|With a friend.|で|が
机の上＿本があります。|に|This is where something exists.|で|を
本屋＿お寺に行きました。|と|Join the two destinations.|に|の
写真＿たくさん撮りました。|を|Pictures are the object.|で|に
友達＿会いました。|に|Mark the person you met.|を|で
高校生＿時、よく泳ぎました。|の|Join a noun to 時.|が|を
昨日＿勉強しました。|No particle|昨日 is relative to today.|に|を`))
b('personal',48,'A second chance','Imagine the two meet the next day. Answer as Mary or Takeshi.',freePairs(`昨日、どこで待ちましたか。|マクドナルドの前で待ちました。
何時間ぐらい待ちましたか。|一時間ぐらい待ちました。
それから、何をしましたか。|一人で本屋に行きました。
今度はどこで会いますか。|駅の前で会いましょう。`))
still('apology','The next morning','Takeshi grips his bag strap as Mary turns a can of coffee in her hands.')
sound('C',49,'Compare three schedules',[listen('Which date do you hear?',['9月10日','9月13日','9月14日','9月18日']),listen('What day of the week is it?'),...['ソラ','メアリー','ロバート'].map(x=>listen(x+' · List all the activities you hear.'))],'Study · Take photos · Go to Tokyo|Read · Sing karaoke · Shop')
scene('calendar4','Friday to Sunday','Mary’s desk · Reading studio','Reading a diary','Turn to a different weekend in Mary’s diary. Trace the three days in order, then leave a note of your own.','Mary holds up a calendar at her desk as a train passes the window.',turns(`メアリー~{金曜日|きんようび}は{友達|ともだち}と{公園|こうえん}に{行|い}きました。~On Friday I went to the park with a friend.
メアリー~{土曜日|どようび}は{一人|ひとり}でお{寺|てら}に{行|い}きました。~On Saturday I went to a temple alone.
メアリー~{日曜日|にちようび}は{日本語|にほんご}を{勉強|べんきょう}しました。~On Sunday I studied Japanese.`),'と, それから and だから','と joins two nouns, or marks a companion before an action. それから puts events in sequence. だから gives the result of what you just said.','{友達|ともだち}と{話|はな}しました。それから、{帰|かえ}りました。','I talked with a friend. Then I went home.',['Which day did Mary go alone?',['Friday','Saturday','Sunday'],1,'一人で appears with 土曜日.'],4)
kanjiLab(kit,308,135,'日本人月火水木金土曜上下中半',`日本|にほん|Japan
日本人|にほんじん|Japanese person
本|ほん|book
人|ひと|person
月曜日|げつようび|Monday
火曜日|かようび|Tuesday
水曜日|すいようび|Wednesday
木曜日|もくようび|Thursday
金曜日|きんようび|Friday
土曜日|どようび|Saturday
日曜日|にちようび|Sunday
上|うえ|above
下|した|below
中|なか|inside
九時半|くじはん|half past nine
水|みず|water
木|き|tree
お金|おかね|money
一月|いちがつ|January
半年|はんとし|half a year`)
t('floors',310,'Read a directory','Use the building listing.',choices(`日本語学校の下は何ですか。|レストラン|One floor below the school.|スーパー|ホテル
スーパーの上は何ですか。|レストラン|Look at the second floor.|日本語学校|本屋
What is on the third floor?|Japanese language school|日本語学校 is a language school.|Supermarket|Bookstore`),'','3F　日本語学校|2F　レストラン|1F　スーパー')
t('message',310,'A note on the table','Read the whole note.',choices(`Who is the note for?|Her mother|おかあさんへ gives the recipient.|A classmate|Her teacher
Where will she study?|At university|だいがくで marks the place.|At home|At the station
Will she eat dinner at home?|No|たべません is negative.|Yes|Only on Sunday
When will she return?|Around 9:30|半 is half and ごろ means around.|At 9 sharp|Around 10:30`),'','おかあさんへ|きょうはともだちとだいがくでべんきょうします。うちでばんごはんをたべません。九時半ごろかえります。|メアリー')
t('diary',311,'Mary’s weekend','Follow the events across three days.',choices(`Who joined her on Friday?|A Japanese friend|日本人のともだちと names her companion.|Her mother|Nobody
Where did they talk?|In the park|こうえんで locates the conversation.|At home|At school
Where did they go next?|A restaurant|それから signals the next event.|A temple|The station
What did Mary buy on Saturday?|Sweet buns|おまんじゅう are filled buns.|A magazine|Flowers
Who else got up late on Sunday?|Her mother|おかあさんも means her mother too.|Her father|Her friend
What did she read in the morning?|A magazine|ざっし is a magazine.|A report|A diary
What followed her Japanese study?|Writing a report|レポートもかきました adds the last task.|Shopping|A trip to the park`),'Y04','金曜日に日本人のともだちとこうえんにいきました。こうえんでともだちとはなしました。それから、レストランへいきました。たくさんたべました。|土曜日は一人でおてらへいきました。たくさんみせがありました。みせでおまんじゅうをかいました。|日曜日はおそくおきました。おかあさんもおそくおきました。わたしはあさ、ざっしをよみました。それから、おかあさんとひるごはんをたべました。ごごは日本語をべんきょうしました。レポートもかきました。')
t('journal',311,'Your weekend in writing','Use at least two of the new kanji.',freePairs(`Leave a note with your destination and return time.|お母さんへ　友達と町に行きます。七時半ごろ帰ります。
Write three sentences about your weekend.|土曜日に京都に行きました。お寺で写真を撮りました。日曜日はうちで本を読みました。`))
return {title:'Meet again',grammar:'Places and past events',writing:'Days and directions',links:['map','past','particles','room','describe','nouns','also','writeKanji'],talk:turns(`たけし~{日曜日|にちようび}に{会|あ}いませんか。~Would you like to meet on Sunday?
メアリー~ええ。どこで{会|あ}いますか。~Sure. Where shall we meet?
たけし~{駅|えき}の{前|まえ}はどうですか。~How about in front of the station?
メアリー~いいですね。{二時|にじ}に{会|あ}いましょう。~Sounds good. Let’s meet at two.`),
ask:`Where will they meet?|In front of the station|駅の前 is the front of the station.|In a park|Inside the station
At what time?|Two|二時 means two o’clock.|One|Three`,
audio:`What is Mary looking for?|McDonald’s|Listen for マクドナルド.|The hotel|MOS Burger
What landmark does the passerby use?|A hotel|Listen for ホテル.|A train station|A bus stop
Where is the restaurant?|In front of it|Listen for 前.|Behind it|Inside it`,
write:`Read 火曜日.|かようび|火 is か here.|ひようび|げつようび
Read 日本人.|にほんじん|人 has the reading じん here.|にほんひと|にほんにん
Read 九時半.|くじはん|Nine thirty.|きゅうじはん|くじなか
Which means below?|下|した is below.|上|中`,
test:`公園に人が＿＿。|います|Use いる for people.|あります|です
A photo is on the desk. 机の上＿写真があります。|に|Mark where it exists.|で|と
I didn’t wait.|待ちませんでした|Use the polite negative past.|待ちました|待ちません
Around two hours?|二時間ぐらい|ぐらい estimates duration.|二時に|二時ごろ
I went to Kyoto too. 京都＿行きました。|にも|Keep に.|もに|でも
Which means I was a student?|学生でした|でした is the past of です.|学生です|学生でしたか`}
}
