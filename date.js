function dateUnit({deck,scene,t,b,drills,choices,exact,trace,vocab,sound,k,w,split}){
deck(`映画|えいが|movie|映画を見ます。|I watch movies.
音楽|おんがく|music|音楽を聞きます。|I listen to music.
雑誌|ざっし|magazine|雑誌を読みます。|I read magazines.
スポーツ||sports|よくスポーツをします。|I often play sports.
デート||date with someone|日曜日はデートです。|I have a date on Sunday.
テニス||tennis|テニスをしませんか。|Would you like to play tennis?
テレビ||television|テレビを見ません。|I don’t watch TV.
アイスクリーム||ice cream|アイスクリームを食べます。|I eat ice cream.
ハンバーガー||hamburger|ハンバーガーをください。|A hamburger, please.
お酒|おさけ|alcohol or sake|お酒は飲みません。|I don’t drink alcohol.
お茶|おちゃ|green tea|お茶を飲みませんか。|Shall we have tea?
コーヒー||coffee|朝、コーヒーを飲みます。|I drink coffee in the morning.
水|みず|water|水をください。|Water, please.
朝ご飯|あさごはん|breakfast|朝ご飯を食べます。|I eat breakfast.
昼ご飯|ひるごはん|lunch|大学で昼ご飯を食べます。|I eat lunch at university.
晩ご飯|ばんごはん|dinner|晩ご飯は七時です。|Dinner is at seven.
家|いえ|house|あれは私の家です。|That’s my house.
うち||home, my place|うちに帰ります。|I go home.
学校|がっこう|school|学校に行きます。|I go to school.
カフェ||café|カフェで読みます。|I read at a café.
明日|あした|tomorrow|明日、京都に行きます。|I’m going to Kyoto tomorrow.
今日|きょう|today|今日は何をしますか。|What will you do today?
朝|あさ|morning|朝、本を読みます。|I read in the morning.
今晩|こんばん|tonight|今晩はどうですか。|How about tonight?
毎日|まいにち|every day|毎日勉強します。|I study every day.
毎晩|まいばん|every night|毎晩テレビを見ます。|I watch television every night.
週末|しゅうまつ|weekend|週末は何をしますか。|What do you do on weekends?
土曜日|どようび|Saturday|土曜日はちょっと……。|Saturday is a little difficult…
日曜日|にちようび|Sunday|日曜日はどうですか。|How about Sunday?
いつ||when|いつ帰りますか。|When are you coming back?
ごろ||approximately, at about|六時ごろです。|Around six.
行く|いく|to go|京都へ行きます。|I’m going to Kyoto.
帰る|かえる|to return|家に帰ります。|I’m going home.
聞く|きく|to listen|何を聞きますか。|What do you listen to?
飲む|のむ|to drink|お茶を飲みます。|I drink tea.
話す|はなす|to speak|日本語を話します。|I speak Japanese.
読む|よむ|to read|本を読みます。|I read a book.
起きる|おきる|to get up|七時に起きます。|I get up at seven.
食べる|たべる|to eat|魚を食べます。|I eat fish.
寝る|ねる|to sleep|十時に寝ます。|I go to bed at ten.
見る|みる|to watch or see|映画を見ませんか。|Would you like to see a movie?
来る|くる|to come|友達が来ます。|A friend is coming.
する||to do|何をしますか。|What will you do?
勉強する|べんきょうする|to study|図書館で勉強します。|I study at the library.
いい||good|いいですね。|Sounds good.
早い|はやい|early|早いですね。|You’re early!
あまり||not very often|あまり行きません。|I don’t go very often.
全然|ぜんぜん|not at all|全然飲みません。|I never drink it.
たいてい||usually|たいていうちで食べます。|I usually eat at home.
ちょっと||a little|今日はちょっと……。|Today’s a bit difficult…
時々|ときどき|sometimes|時々テニスをします。|I sometimes play tennis.
よく||often|よく来ますか。|Do you come often?
そうですね||let me think, that’s true|そうですね。たいてい七時です。|Let’s see. Usually at seven.
でも||but|でも、今日は行きません。|But I’m not going today.
どうですか||how about it|明日はどうですか。|How about tomorrow?
ええ||yes|ええ、いいですね。|Yes, that sounds good.`)
const verbs=split(`起きる|起き|おき|get up|ru
見る|見|み|watch|ru
食べる|食べ|たべ|eat|ru
寝る|寝|ね|sleep|ru
話す|話し|はなし|speak|u
聞く|聞き|きき|listen|u
行く|行き|いき|go|u
読む|読み|よみ|read|u
飲む|飲み|のみ|drink|u
帰る|帰り|かえり|return|u
来る|来|き|come|irregular
する|し|し|do|irregular
勉強する|勉強し|べんきょうし|study|irregular`)
for(const [v,j,r] of verbs){unitReadings[j]=r;unitReadings[j+'ます']=r+'ます';unitReadings[j+'ません']=r+'ません'}
scene('invite','Two tickets','Campus bridge','A weekend invitation','Takeshi has rehearsed the question all week. On the bridge, Mary pauses just long enough to make him nervous.','Takeshi fidgets with two tickets behind his back while Mary leans on the railing.',
[
  ["たけし", "メアリーさん、{週末|しゅうまつ}はたいてい{何|なに}をしますか。", "Mary, what do you usually do on weekends?"],
  ["メアリー", "そうですね。たいていうちで{勉強|べんきょう}します。でも、ときどき{映画|えいが}を{見|み}ます。", "Let me think. I usually study at home. But sometimes I see a movie."],
  ["たけし", "そうですか……。じゃあ、{土曜日|どようび}に{映画|えいが}を{見|み}ませんか。", "I see… Well, would you like to see a movie on Saturday?"],
  ["メアリー", "{土曜日|どようび}はちょっと……。", "Saturday doesn’t really work for me…"],
  ["たけし", "じゃあ、{日曜日|にちようび}はどうですか。", "How about Sunday, then?"],
  ["メアリー", "いいですね。", "Sounds good!"]
],
'Making room for a no','A negative polite verb followed by か can be an invitation. ちょっと literally means “a little.” In 土曜日はちょっと……, Mary trails off to decline Saturday politely. Offer an alternative with はどうですか.','{映画|えいが}を{見|み}ませんか。','Would you like to see a movie?',['Which day works for Mary?',['Saturday','Sunday','Neither day'],1,'She hesitates over Saturday and accepts Sunday with いいですね.'])
scene('mother','Out the door','Host family’s kitchen','Plans for Sunday','Sunday begins with a question from Mary’s host mother. Should she save a place at dinner?','Mary pauses over her shoe as her host mother opens the rice cooker.',
[
  ["メアリー", "おはようございます。", "Good morning."],
  ["お母さん", "おはよう。{早|はや}いですね。", "Good morning. You’re up early, aren’t you?"],
  ["メアリー", "ええ、{今日|きょう}は{京都|きょうと}に{行|い}きます。{京都|きょうと}で{映画|えいが}を{見|み}ます。", "Yes, I’m going to Kyoto today. I’m going to see a movie there."],
  ["お母さん", "いいですね。{何時|なんじ}ごろ{帰|かえ}りますか。", "That sounds nice. About what time will you be home?"],
  ["メアリー", "{九時|くじ}ごろです。", "Around nine o’clock."],
  ["お母さん", "{晩|ばん}ご{飯|はん}は？", "What about dinner?"],
  ["メアリー", "{食|た}べません。", "I won’t be eating at home."],
  ["お母さん", "そうですか。じゃあ、いってらっしゃい。", "I see. Well, have a good day!"],
  ["メアリー", "いってきます。", "I’m off. See you later!"]
],
'A habit or a plan?','The same polite nonpast form can describe a habit or a future plan. 毎日 points to a routine. 今日 or 明日 can put a single action on the calendar. In 晩ご飯は？ the rest of the question is understood. Mary’s 食べません tells her host mother she won’t be eating dinner at home.','{今日|きょう}は{京都|きょうと}に{行|い}きます。','Today I’m going to Kyoto.',['When does Mary expect to get home?',['At 7 sharp','At 8 sharp','Around 9'],2,'九時 is くじ. ごろ makes it approximate.'],0)
t('weekend',99,'Invite a friend','Use ませんか to invite and はどうですか to propose a time.',drills(`Would you like to see a movie?|映画 を 見ません か
Would you like to play tennis?|テニス を しません か
Would you like to have coffee?|コーヒー を 飲みません か
Would you like to eat lunch?|昼ご飯 を 食べません か
How about tonight?|今晩 は どうです か
How about tomorrow?|明日 は どうです か
That sounds good.|いい です ね`))
b('offer',36,'A change of plans','Translate each part of the exchange.',drills(`Mary · Would you like to see a movie on Saturday?|土曜日 に 映画 を 見ません か||土曜日映画を見ませんか
Takeshi · Saturday is a little difficult…|土曜日 は ちょっと
Mary · Then, how about Sunday?|じゃあ 日曜日 は どうです か||じゃ日曜日はどうですか
Takeshi · Sounds good.|いい です ね
Mary · Would you like to go to Kyoto?|京都 に 行きません か||京都へ行きませんか`))
sound('D',40,'A late invitation',[listen('What does he suggest first?',['Coffee at a café','Beer at a bar','Coffee at his place','Lunch']),listen('What time is it?',['8:00','9:00','10:00','11:00']),listen('What reasons does Mary give for declining? Write all that apply.'),listen('Which other ideas does he suggest?')])
scene('breakfast','The alarm wins','Takeshi’s apartment','Verb groups and polite forms','Mary remembers the last time they had breakfast together. Takeshi checked the clock and nearly sent his toast flying.','Takeshi wipes jam from his sleeve while Mary watches over her coffee cup.',
[
  ["たけし", "あ、もう{八時|はちじ}ですか。", "Oh, is it eight already?"],
  ["たけし", "{朝|あさ}ご{飯|はん}は……。コーヒーを{飲|の}みます。", "Breakfast… I’ll have coffee."],
  ["たけし", "うちでは{食|た}べません。", "I won’t eat at home."]
],
'The stem before ます','With a ru-verb, drop る. With a u-verb, shift the last sound to its i-row partner. 読む becomes 読み and 帰る becomes 帰り. Memorize 来る → きます and する → します. Add ません to the same stem for a negative.','{帰|かえ}る → {帰|かえ}ります → {帰|かえ}りません','To return → I’ll return → I won’t return.',['What does he plan to drink?',['Coffee','Water','Green tea'],0,'コーヒーを飲みます gives both the drink and the action.'],2)
t('verbs',93,'Thirteen verbs','Identify each verb family. Watch out for 帰る.',verbs.map(([v,j,r,m,f])=>pick(v+' · '+m,['ru','u','irregular'],f,v+' → '+j+'ます → '+j+'ません')))
t('convert',93,'Switch the ending','Change the polite form to the opposite polarity.',verbs.map(([v,j,r],i)=>build(j+(i%2?'ません':'ます'),j+' '+(i%2?'ます':'ません'),v+' → '+r+'ます / '+r+'ません')))
;['Dictionary','Polite affirmative','Polite negative'].forEach((label,i)=>b('form'+i,32,label+' · 13 verbs','Complete this column of the verb table. Use kana or kanji.',verbs.map(([v,j,r,m,f])=>build(m+' · '+f+' verb'+(i?' · '+v:''),i?j+' '+(i===1?'ます':'ません'):v,v+' → '+j+'ます / '+j+'ません'))))
t('meals',94,'Breakfast to dinner','Read each food or drink.',vocab(7,16))
const meals=split(`魚|fish|食べ
肉|meat|食べ
野菜|vegetables|食べ
水|water|飲み
コーヒー|coffee|飲み
お茶|green tea|飲み
映画|movies|見
テレビ|TV|見
本|books|読み
雑誌|magazines|読み
音楽|music|聞き
テニス|tennis|し`)
b('object',33,'Noun を verb','Make a statement with を. Leave out “I”.',meals.map(([j,m,v],i)=>build(m+' · '+(i%2?'negative':'affirmative'),j+' を '+v+(i%2?'ません':'ます'))))
b('openPair',33,'Two choices','Choose two items per group. Write one positive and one negative sentence.',split(`魚・肉・野菜|魚を食べます。肉を食べません。
水・コーヒー・お茶|お茶を飲みます。コーヒーを飲みません。
本・新聞・雑誌|本を読みます。新聞を読みません。
テニス・スポーツ・勉強|テニスをします。勉強をしません。`).map(([j,m])=>free(j,m)))
scene('study','Saturday’s alibi','Library archive','Objects, places and destinations','At the library, Mary caught Takeshi hiding a magazine inside his textbook. He still insists it counts as studying.','Mary lifts the corner of a magazine tucked inside Takeshi’s book.',
[
  ["メアリー", "たけしさん、どこで{勉強|べんきょう}しますか。", "Takeshi, where do you study?"],
  ["たけし", "{図書館|としょかん}で{勉強|べんきょう}します。", "I study at the library."],
  ["メアリー", "{何|なに}を{読|よ}みますか。", "What do you read?"],
  ["たけし", "ええと……{映画|えいが}の{雑誌|ざっし}です。", "Um… movie magazines."]
],
'Follow the verb','を marks what you act on. で marks where an action happens. に and へ (pronounced e) can mark the destination of 行く, 来る and 帰る. Watch how the particle changes when the place stays the same.','{図書館|としょかん}に{行|い}きます。{図書館|としょかん}で{本|ほん}を{読|よ}みます。','I go to the library. I read a book there.',['What is he really reading?',['A textbook','Movie magazines','A newspaper'],1,'映画の雑誌 puts the subject before の.'],1)
t('pastime',94,'Time off','Identify the activity or place.',[...vocab(0,7),...vocab(16,20)])
t('parts',95,'Pick the particle','Use に for a destination in this set. へ is also possible for motion.',split(`本＿読みます。|を|The object of 読む.
カフェ＿飲みます。|で|The café is the place of action.
学校＿行きます。|に|The school is a destination.
日本語＿話します。|を|The language is what you speak.
駅＿来ます。|に|The station is the destination.
大学＿テニスをします。|で|The activity takes place on campus.
音楽＿聞きます。|を|Music is the object.
うち＿帰ります。|に|Home is the destination.
うち＿寝ます。|で|Sleeping happens at home.
映画＿見ませんか。|を|The movie is what you see.`).map(([p,v,h])=>pick(p,['を','で','に'],v,h)))
b('places',34,'Where does it happen?','Put the place first, followed by the object when given.',drills(`I read books at the library.|図書館 で 本 を 読みます
I study Japanese at school.|学校 で 日本語 を 勉強します
I watch TV at home. Use うち.|うち で テレビ を 見ます
I drink coffee at the café.|カフェ で コーヒー を 飲みます
I go to school.|学校 に 行きます||学校へ行きます
I return home. Use うち.|うち に 帰ります||うちへ帰ります
I come to university.|大学 に 来ます||大学へ来ます
I see a movie in Kyoto.|京都 で 映画 を 見ます
Where do you study?|どこ で 勉強します か
Where are you going?|どこ に 行きます か||どこへ行きますか`))
sound('A',39,'Weekend itineraries',['Mary','Sora'].flatMap(n=>['Saturday','Sunday'].flatMap(d=>[listen(n+' · '+d+' · Where?',['School','Library','Home','Osaka','Tokyo','Kyoto']),listen(n+' · '+d+' · What activity?',['Read','Play sports','Study','See a movie','Have dinner'])])))

scene('tennis','One more serve','Rooftop courts','Frequency and topics','Mary remembers another Saturday, up on the roof. One tennis ball came perilously close to the edge.','Takeshi tries to free a tennis ball wedged in the rooftop fence.',
[
  ["メアリー", "{土曜日|どようび}はよくテニスをしますか。", "Do you often play tennis on Saturdays?"],
  ["たけし", "ええ、たいてい{大学|だいがく}でします。", "Yes. I usually play at the university."],
  ["メアリー", "{日曜日|にちようび}は？", "What about Sundays?"],
  ["たけし", "{日曜日|にちようび}はあまりしません。", "I don’t play very often on Sundays."]
],
'How often?','Put よく, たいてい or ときどき before the verb phrase. Pair あまり and ぜんぜん with a negative ending here. A time expression with は sets the topic and can contrast two days.','{日曜日|にちようび}は{全然|ぜんぜん}テニスをしません。','On Sundays I don’t play tennis at all.',['Which best describes his Sundays?',['He never plays.','He always plays.','He rarely plays.'],2,'あまりしません leaves open the possibility that he sometimes plays.'],3)
t('freq',100,'A matter of degree','Choose a translation.',vocab(44,56))
t('topic',101,'Change the topic','Read the contrast and choose the meaning.',choices(`土曜日は勉強します。日曜日は勉強しません。|I study on Saturday but take Sunday off.|The second は switches days.|I study both days.|I study on Sunday only.
水は飲みます。お酒は飲みません。|Water yes, alcohol no.|は replaces を to contrast drinks.|Neither drink.|Both drinks.
京都には行きます。東京には行きません。|I go to Kyoto, but not Tokyo.|に remains before the topic marker.|Tokyo only.|Both cities.
うちでは読みません。|I don’t read at home.|では highlights the place.|I read at home.|I don’t go home.`))
b('frequency',37,'Routine or exception?','Put the frequency word first. Use a negative verb with あまり or 全然.',drills(`I often go to the library.|よく 図書館 に 行きます||よく図書館へ行きます
I sometimes see movies.|時々 映画 を 見ます
I usually study at home. Use うち.|たいてい うち で 勉強します
I don’t drink coffee very often.|あまり コーヒー を 飲みません
I don’t watch TV at all.|全然 テレビ を 見ません
I often listen to music.|よく 音楽 を 聞きます
I occasionally play tennis.|時々 テニス を します
I don’t eat meat at all.|全然 肉 を 食べません
I rarely read magazines.|あまり 雑誌 を 読みません`))
b('yourday',38,'Your own routine','Answer in Japanese and compare with a possible response.',split(`よくスポーツをしますか。|ええ、よくテニスをします。
よく映画を見ますか。|いいえ、あまり見ません。
よく何を飲みますか。|よくお茶を飲みます。
どんな音楽を聞きますか。|日本の音楽を聞きます。
どこで勉強しますか。|うちで勉強します。
何時に起きますか。|六時に起きます。
何時ごろ寝ますか。|十時ごろ寝ます。
週末は何をしますか。|友達とテニスをします。
明日はどこに行きますか。|大学に行きます。`).map(([a,m])=>free(a,m)))
sound('C',40,'Sora’s habits',['Study Japanese','Visit the library','See American films','See Japanese films','Play tennis','Drink coffee'].map(a=>listen(a,['Daily','Often','Sometimes','Not often','Never'])))
scene('station','Which train?','Kyoto line','Times, days and schedules','On Sunday morning, Mary points at the station clock. Takeshi checks the plan they made last night.','On the escalator under the station clock, Mary turns as Takeshi checks a folded schedule.',
[
  ["たけし", "{何時|なんじ}に{京都|きょうと}に{行|い}きますか。", "What time are you going to Kyoto?"],
  ["メアリー", "{九時半|くじはん}に{行|い}きます。", "I’m going at nine thirty."],
  ["たけし", "{昼|ひる}ご{飯|はん}は？", "What about lunch?"],
  ["メアリー", "{十二時|じゅうにじ}ごろはどうですか。", "How about around noon?"]
],
'When to use に','Mark a specific clock time with に. Days of the week can take に or stand alone. Skip に after relative expressions such as 今日, 明日 and 毎日. Place ごろ after a clock time for an approximation.','{明日|あした}、{七時|しちじ}に{起|お}きます。','Tomorrow I’ll get up at seven.',['When is lunch proposed?',['Around noon','At 9:30','At 7:00'],0,'十二時ごろ is around twelve.'])
t('times',97,'Read the timetable','Identify the time expression.',vocab(20,31))
b('when',35,'Does the time take に?','Choose the usual pattern in a neutral sentence. Mark both possibilities for weekdays.',[...['七時','九時半','午後三時','午前十時'].map(v=>[v,0]),...['毎日','明日','朝','今日','今晩','毎晩','いつ','週末'].map(v=>[v,1]),['土曜日',2],['日曜日',2]].sort((a,b)=>a[0].localeCompare(b[0],'ja')).map(([j,i])=>{let os=['Use に','No に','Both possible'];return pick(j,os,os[i],['A specific hour.','This expression normally stands alone.','Weekdays can take に.'][i])}))
t('hours',98,'Build the schedule','Put the time first. Include に with exact hours.',drills(`I wake up at seven.|七時 に 起きます
I eat breakfast at eight.|八時 に 朝ご飯 を 食べます
I go to university at nine.|九時 に 大学 に 行きます||九時に大学へ行きます
I eat lunch at twelve thirty.|十二時半 に 昼ご飯 を 食べます
I go home around six. Omit the destination.|六時 ごろ 帰ります||六時ごろに帰ります
I go to sleep at eleven.|十一時 に 寝ます
What time do you get up?|何時 に 起きます か
When are you coming?|いつ 来ます か`))
b('plans',35,'Tomorrow’s plans','Use the cues in order and write a complete sentence.',drills(`Tomorrow • Kyoto • go|明日 京都 に 行きます||明日京都へ行きます
Every night • TV • watch|毎晩 テレビ を 見ます
Today • library • study|今日 図書館 で 勉強します||今日は図書館で勉強します
Every day • six • get up|毎日 六時 に 起きます
Sunday • tennis • play|日曜日 に テニス を します||日曜日テニスをします
Tonight • book • read|今晩 本 を 読みます
Around nine • return|九時 ごろ 帰ります||九時ごろに帰ります`))
sound('B',39,'Summer camp schedule',['6:00 am','7:30 am','9:00 am','12:30 pm','1:30 pm','3:00 pm','6:00 pm','7:30 pm','11:30 pm'].map(a=>listen(a+' · What is scheduled?')),'Listen for wake-up, meals, yoga, tennis, study, evening activities and bedtime.')
scene('waiting','The wrong entrance','Cinema clock','Fifteen kanji in context','Two cinema entrances, both under a clock. Mary checks her watch and looks for a familiar silhouette.','Mary looks up from the cinema bench as someone in a navy jacket passes.',
[
  ["メアリー", "{今|いま}、{何時|なんじ}ですか。", "What time is it now?"],
  ["係の人", "{一時半|いちじはん}です。", "It’s one thirty."],
  ["メアリー", "{映画|えいが}は{二時|にじ}ですか。", "Does the movie start at two?"],
  ["係の人", "ええ、{二時|にじ}ですよ。", "Yes, it starts at two."]
],
'Numbers, yen and hours','The first ten kanji are 一 二 三 四 五 六 七 八 九 十. Combine them with 百, 千 and 万 to build numbers. Add 円 for a price or 時 for an hour. Remember 四時 よじ, 七時 しちじ and 九時 くじ.','{千円|せんえん}・{四時半|よじはん}','One thousand yen · four thirty.',['How long until the movie?',['An hour','Half an hour','Two hours'],1,'It’s 一時半. The film starts at 二時.'],4)
const chars='一二三四五六七八九十百千万円時'
const rd='いち に さん よん ご ろく なな はち きゅう じゅう ひゃく せん まん えん じ'.split(' ')
t('readchar',304,'First fifteen kanji','Give a common reading in hiragana. Read 円 as currency and 時 as an hour suffix.',[...chars].map((j,i)=>({...exact(j,rd[i],'Hiragana only'),variants:({四:['し','よ'],七:['しち'],九:['く']})[j]})))
b('kanjipad',133,'Write the fifteen kanji','Write each character. Use the guide for the first attempt and hide it for the next.',trace(chars))
b('numbers',134,'Large numbers in kanji','Use Japanese place values. A group of ten thousand is 一万.',split(`41|四十一
300|三百
1,500|千五百
2,890|二千八百九十
10,000|一万
67,000|六万七千
128,000|十二万八千
1,000,000|百万`).map(([a,v])=>exact(a,v,'Kanji only')))
const prices=split(`300|三百円|さんびゃくえん
600|六百円|ろっぴゃくえん
800|八百円|はっぴゃくえん
1,800|千八百円|せんはっぴゃくえん
3,000|三千円|さんぜんえん
8,000|八千円|はっせんえん
15,000|一万五千円|いちまんごせんえん
25,000|二万五千円|にまんごせんえん`)
t('readprice',306,'Read the ticket prices','Write the full price in hiragana.',prices.map(([n,j,r])=>exact(j,r,'Hiragana only')))
b('tickets',134,'At the ticket window','Use kanji for the number and the unit.',prices.map(([n,j,r])=>exact('これはいくらですか。 ¥'+n,j,'Kanji and 円',r)))
const hours='いち に さん よ ご ろく しち はち く じゅう じゅういち じゅうに'.split(' ').map((r,i)=>[(i<10?chars[i]:'十'+chars[i-10])+'時',r+'じ'])
t('hours2',306,'Read the station clocks','Write the time in hiragana.',hours.map(([j,r])=>exact(j,r,'Hiragana only')))
b('timewrite',134,'Write the time','Use kanji, including 時.',hours.map(([j,r],i)=>exact('今、何時ですか。 '+(i+1)+':00',j,'Kanji only',r)))
scene('cinema','Before the lights dim','A daydream','Read and write a daily routine','In her mind, Mary is already in the theater. Takeshi has spilled the popcorn. Then the station chime cuts through the daydream. Where is he?','Takeshi picks popcorn off the neighboring seat while Mary holds the tub.',
[
  ["たけし", "メアリーさん、よく{映画|えいが}を{見|み}ますか。", "Mary, do you often see movies?"],
  ["メアリー", "いいえ、あまり{見|み}ません。たけしさんは？", "No, not very often. How about you, Takeshi?"],
  ["たけし", "ぼくは{毎週|まいしゅう}{見|み}ます。", "I see one every week."],
  ["メアリー", "じゃあ、{来週|らいしゅう}も……。", "Then how about next week, too…?"]
],
'Build a day in order','Start with the time, then a place and its particle, then an object and verb. Once the reader knows who the subject is, keep the story moving without repeating 私は.','{七時|しちじ}に{起|お}きます。うちで{朝|あさ}ご{飯|はん}を{食|た}べます。','I get up at seven. I eat breakfast at home.',['How often does Takeshi see movies in Mary’s daydream?',['Every night','Never','Every week'],2,'毎週 means every week. 毎晩 means every night.'],5)
const passage='わたしはまいにち七時におきます。うちであさごはんをたべます。八時にだいがくへいきます。九時ににほんごをべんきょうします。|十二時半にだいがくでひるごはんをたべます。ときどきコーヒーをのみます。四時にとしょかんでほんをよみます。|六時ごろうちへかえります。十時にテレビをみます。十二時ごろねます。'
t('day',307,'A student’s day','Read the diary and reconstruct the schedule. Use the text with or without your Y03 recording.',choices(`七時 · What happens?|Gets up|おきます means get up.|Goes to school|Goes to bed
When does the student leave for university?|八時|だいがくへいきます marks the trip.|七時|九時
九時 · What happens?|Studies Japanese|にほんご is Japanese.|Reads a novel|Plays tennis
What time is lunch?|十二時半|半 adds half an hour.|十二時|一時半
How often does the student drink coffee?|Sometimes|ときどき is sometimes.|Never|Every morning
四時 · Where is the student?|Library|としょかんで marks the reading location.|Home|Café
六時ごろ · What happens?|Returns home|うちへかえります means return home.|Wakes up|Sees a movie
When does the student watch television?|十時|テレビをみます is watch TV.|四時|六時
Bedtime?|十二時ごろ|The last verb is ねます.|十時ごろ|九時ごろ`),'Y03',passage)
t('write3',307,'Your day in Japanese','Write three parts of a short diary. Give times in kanji if you can.',[free('Morning · Get up and eat breakfast.','六時に起きます。うちで朝ご飯を食べます。'),free('Afternoon · A place and an activity.','午後二時に図書館で日本語を勉強します。'),free('Evening · Include a frequency word and bedtime.','毎晩、本を読みます。十一時ごろ寝ます。')])
b('last',38,'Leave a message','Apply the invitation and routine patterns in a short message.',[free('Ask a friend about a typical weekend.','週末はたいてい何をしますか。'),free('Invite your friend to an activity. Give a time and place.','日曜日に大学でテニスをしませんか。'),free('Decline gently, then propose another day.','日曜日はちょっと……。土曜日はどうですか。')])
return {title:'Coffee after class',grammar:'Verbs, particles and time',talk:[
  ["レン", "{今日|きょう}、カフェでお{茶|ちゃ}を{飲|の}みませんか。", "Would you like to have tea at the café today?"],
  ["ユイ", "{今日|きょう}はちょっと……。{明日|あした}はどうですか。", "Today doesn’t really work for me… How about tomorrow?"],
  ["レン", "いいですね。{三時|さんじ}はどうですか。", "Sounds good. How about three?"],
  ["ユイ", "ええ。", "Yes."]
],
ask:`Which day do they agree on?|Tomorrow|明日 is tomorrow.|Today|Sunday
At what time?|3:00|三時 is three o’clock.|2:00|4:00`,
audio:`What does Mary usually do on weekends?|Studies at home|Listen for うちで勉強します.|Plays tennis|Works
Which activity does Takeshi propose?|See a movie|映画を見ませんか is an invitation.|Have tea|Read a book
Which day does Mary decline?|Saturday|土曜日はちょっと trails off.|Sunday|Monday`,
write:`Which spells 10,000?|一万|Four zeros make one 万.|一千|十万
How do you read 四時?|よじ|The hour takes よ.|よんじ|しじ
Which is ¥3,800?|三千八百円|Three thousands and eight hundreds.|三百八十円|三万八千円
How do you read 九時?|くじ|九 takes く here.|きゅうじ|きゅじ`,
test:`Negative of 来ます?|来ません|きません is irregular.|来るません|来ります
京都＿映画を見ます。|で|The movie is seen there.|に|へ
日曜日はちょっと……|A soft refusal|An unfinished phrase lets the listener infer the rest.|An enthusiastic yes|A time
全然テレビを＿＿。|見ません|全然 takes a negative here.|見ます|見ました
What’s the polite form of 帰る?|帰ります|This is a u-verb.|帰ます|帰るます
七時＿起きます。|に|Mark a specific time.|を|で`}
}
