// Units 3–4: native source-based course extension. The previously transcribed
// dialogues, vocabulary and exercise identifiers are retained; no PDF embeds.
const unit34Course=(()=>{
 const q=(prompt,answer,extra={})=>({prompt,answer,...extra}), r=(prompt,model)=>({prompt,model,read:true}), c=(prompt,opts,answer)=>({prompt,opts,answer});
 const table=(title,headers,rows)=>({title,headers,rows});
 const g=(id,name,note,examples,items,extra={})=>({id,name,note,items:[...examples.map(([a,b])=>r(a,b)),...items],...extra});
 const u3=canonicalActivities[3],u4=canonicalActivities[4];
 const by=Object.fromEntries([u3,u4].flatMap(u=>Object.values(u).flat()).map(x=>[x.id,x]));
 const set=(id,obj)=>Object.assign(by[id],obj);
 const vb=table('Polite present · three verb groups',['Group','Dictionary','Affirmative','Negative'],[
 ['Ru','食べる','食べます','食べません'],['Ru','寝る','寝ます','寝ません'],['Ru','起きる','起きます','起きません'],['Ru','見る','見ます','見ません'],['U','飲む','飲みます','飲みません'],['U','読む','読みます','読みません'],['U','話す','話します','話しません'],['U','聞く','聞きます','聞きません'],['U','行く','行きます','行きません'],['U','帰る','帰ります','帰りません'],['Irregular','する','します','しません'],['Irregular','勉強する','勉強します','勉強しません'],['Irregular','来る（くる）','来ます（きます）','来ません（きません）']]);
 const parts=table('Particles and functions',['Particle','Function','Example'],[['を','Direct object','音楽を聞きます'],['で','Where an action takes place','図書館で勉強します'],['に','Destination / specific time','学校に行きます／七時に起きます'],['へ','Direction / destination','京都へ行きます']]);
 const times=table('Time expressions and に',['Use に','Do not use に','Optional に'],[['七時・日曜日・一月','今日・明日・今晩','朝'],['十二時半・土曜日','毎日・毎晩・いつ','週末'],['','', '七時ごろ']]);
 const freq=table('Frequency adverbs',['Frequency','Japanese','Verb form'],[['Every day','毎日','ます'],['Usually','たいてい','ます'],['Often','よく','ます'],['Sometimes','ときどき','ます'],['Not often / not much','あまり','ません'],['Not at all','ぜんぜん','ません']]);
 u3.grammar=[
 g('u3g1','1 · Verb conjugation','Japanese verbs have dictionary forms and polite forms. For ru-verbs remove final る before ます or ません. For u-verbs replace the final u-row sound with its i-row equivalent, then add ます or ません. する and 来る are irregular. Verbs ending in -aru and -oru are u-verbs; -iru and -eru are often ru-verbs but 帰る is an exception. Learn the verb group with each word.',[['食べる → 食べます／食べません','eat / do not eat'],['帰る → 帰ります／帰りません','return / do not return'],['来る → 来ます／来ません','くる → きます／きません']],[q('読む：polite affirmative','よみます'),q('起きる：polite negative','おきません'),q('する：polite negative','しません')],{table:vb}),
 g('u3g2','2 · Verb types and the nonpast','The polite nonpast form can describe actions that happen regularly or actions that will take place in the future. Time expressions and context tell you which interpretation is intended. ～ません is the negative; ～ますか makes a question.',[['毎日テレビを見ます。','I watch TV every day.'],['明日京都に行きます。','I will go to Kyoto tomorrow.'],['今晩勉強しません。','I will not study tonight.']],[q('I read books every day.','まいにちほんをよみます'),q('I will not go tomorrow.','あしたいきません')]),
 g('u3g3','3 · Particles を・で・に・へ','を marks the object of an action and is pronounced o. で marks the place where an action happens; に or へ marks the destination of movement. へ is pronounced e. に can also mark a specified time; へ cannot mark time.',[['うちで音楽を聞きます。','I listen to music at home.'],['大学に行きます。','I go to the university.'],['京都へ行きます。','I go to Kyoto.']],[c('図書館＿＿本を読みます。',['を','で','に','へ'],'で'),c('コーヒー＿＿飲みます。',['を','で','に','へ'],'を'),q('I will go to school.','がっこうにいきます',{alts:['がっこうへいきます']})],{table:parts,diagram:[['うちで','Place'],['音楽を','Object'],['聞きます','Action']]}),
 g('u3g4','4 · Time references','Use に for specific times and calendar days, such as 七時 and 日曜日. Do not use に with relative time words (今日、明日、今晩), recurring intervals (毎日、毎晩) or いつ. 朝 and 週末 may appear with or without に; に after ごろ is optional.',[['七時に起きます。','I get up at seven.'],['明日行きます。','I will go tomorrow.'],['日曜日に映画を見ます。','I will see a movie on Sunday.']],[c('毎日＿＿勉強します。',['に','No particle'],'No particle'),q('I get up at about seven.','しちじごろおきます',{alts:['しちじごろにおきます']})],{table:times}),
 g('u3g5','5 · ～ませんか','Use the polite negative question to invite somebody to do something together. ～ますか by itself generally asks whether someone will do the activity. Accept with いいですね, or politely hesitate with ちょっと…… if you cannot accept. Suggest another time if appropriate.',[['コーヒーを飲みませんか。','Would you like to have coffee?'],['いいですね。','That sounds good.'],['土曜日はちょっと……。','Saturday is not convenient.']],[q('Invite a friend to see a movie.','えいがをみませんか'),{prompt:'Invite a friend to do something this weekend.',free:true}],{art:'art/invite.webp'}),
 g('u3g6','6 · Adverbs of frequency','Use 毎日、たいてい、よく、ときどき to describe how often something happens. あまり and ぜんぜん in this lesson are paired with a negative verb. Frequency adverbs normally precede the verb or the object phrase.',[['よく映画を見ます。','I often see movies.'],['あまりテレビを見ません。','I do not watch much TV.'],['ぜんぜんお酒を飲みません。','I do not drink alcohol at all.']],[q('I sometimes drink coffee.','ときどきコーヒーをのみます'),q('I do not study much.','あまりべんきょうしません')],{table:freq}),
 g('u3g7','7 · Word order','The verb normally occurs at the end. A topic is often first; time, place and object typically precede the verb. Noun–particle units can move without fundamentally changing their roles, although emphasis may change.',[['私は今日図書館で日本語を勉強します。','Today I will study Japanese at the library.']],[q('I study Japanese at school every day.','まいにちがっこうでにほんごをべんきょうします',{alts:['わたしはまいにちがっこうでにほんごをべんきょうします']})],{diagram:[['私は','Topic'],['今日','Time'],['図書館で','Place'],['日本語を','Object'],['勉強します','Verb']]}),
 g('u3g8','8 · The topic particle は','は introduces the topic—what the sentence is about. It does not necessarily identify the grammatical subject. A time expression or an object can be the topic; a question may omit a predicate recoverable from the conversation.',[['週末は何をしますか。','As for the weekend, what do you do?'],['晩ご飯は？','What about dinner?'],['食べません。','I will not eat it.']],[{prompt:'What do you usually do on the weekend? Answer in Japanese.',free:true}]),
 g('u3expr','Expression notes','行く describes going away toward a destination; 来る describes movement toward the place of the speaker or relevant viewpoint. ちょっと…… can soften a refusal. はい and ええ both mean yes in conversation, but use はい for formal replies and answering when your name is called.',[['いってきます。／いってらっしゃい。','Said when leaving home and in reply.'],['ええ、そうです。','Yes, that is right.']],[{prompt:'Politely decline a Saturday invitation and suggest Sunday.',free:true}]),
 g('u3culture','Culture · Japanese houses','Traditional rooms may have tatami floors, sliding partitions (ふすま), translucent paper screens (しょうじ), and an entrance (げんかん) where shoes are removed. In a Japanese bath, wash and rinse before entering the tub.',[['畳（たたみ）','Tatami floor mats'],['玄関（げんかん）','Entryway'],['お風呂（おふろ）','Bath']],[c('Where do you usually remove outdoor shoes?',['げんかん','おふろ','たたみ'],'げんかん')],{visualCards:[['Entryway','street4'],['Home','mother']]})
 ];
 const existence=table('Existence and possession',['Subject','Positive','Negative','Example'],[['Object, place, event','あります','ありません','公園があります'],['Person or animal','います','いません','猫がいます']]);
 const loc=table('Position words',['Japanese','English'],[['右','right'],['左','left'],['前','in front of'],['後ろ','behind'],['中','inside'],['上','on / above'],['下','under'],['近く','near'],['となり','next to'],['間','between']]);
 const pastN=table('Noun sentences',['','Nonpast','Past'],[['Affirmative','学生です','学生でした'],['Negative','学生じゃないです','学生じゃなかったです'],['Formal negative','学生ではありません','学生ではありませんでした']]);
 const pastV=table('Polite verb forms',['Dictionary','Nonpast +','Nonpast −','Past +','Past −'],[['飲む','飲みます','飲みません','飲みました','飲みませんでした'],['食べる','食べます','食べません','食べました','食べませんでした'],['する','します','しません','しました','しませんでした'],['来る','来ます','来ません','来ました','来ませんでした']]);
 u4.grammar=[
 g('u4g1','1 · X があります／います','Use あります for nonliving things and events; います for people and animals. Place に + noun が + あります／います tells where something exists. The same verbs can express possession. An event held in a place uses で. Unlike です, these verbs assert existence.',[['あそこにホテルがあります。','There is a hotel over there.'],['公園に子供がいます。','There are children in the park.'],['土曜日にパーティーがあります。','There is a party on Saturday.'],['大学でパーティーがあります。','There is a party at the university.']],[c('犬が＿＿。',['あります','います'],'います'),q('There is a book on the desk.','つくえのうえにほんがあります')],{table:existence}),
 g('u4g2','2 · Describing where things are','Use X は Y の position です to describe where X is. For something between two references, say Y と Z の間. となり is commonly used for things of the same kind (people, buildings); よこ can refer more generally to the side. When an action takes place at a location, add で to the location phrase.',[['本はつくえの上です。','The book is on the desk.'],['銀行はホテルと病院の間です。','The bank is between the hotel and the hospital.'],['図書館の前で待ちます。','I will wait in front of the library.']],[q('The cat is inside the bag.','ねこはかばんのなかです'),q('The library is behind the hotel.','としょかんはホテルのうしろです')],{table:loc,diagram:[['猫は','Thing'],['かばんの中','Position'],['です','Predicate']],layout:'room'}),
 g('u4g3','3 · Past tense of nouns','For past affirmative noun predicates use ～でした. For past negative use ～じゃなかったです; a more formal alternative is ～ではありませんでした. The topic and noun do not change.',[['昨日は日曜日でした。','Yesterday was Sunday.'],['子供の時、いい子供じゃなかったです。','I was not a good child when I was little.']],[q('Yesterday was Monday.','きのうはげつようびでした'),q('It was not a test.','テストじゃなかったです')],{table:pastN}),
 g('u4g4','4 · Past tense of verbs','Convert the polite nonpast ます to ました and ません to ませんでした. This pattern applies to all three verb groups. Use time words such as 昨日 and 先週 for completed past actions.',[['映画を見ました。','I saw a movie.'],['たけしさんは来ませんでした。','Takeshi did not come.']],[q('I drank coffee.','コーヒーをのみました'),q('I did not study.','べんきょうしませんでした')],{table:pastV}),
 g('u4g5','5 · も','も means also or too. It replaces は, が or を; with other particles such as に and で, it follows them (にも, でも). Use it to add another entity, object, place or time to the previous statement.',[['私は京都に行きました。大阪にも行きました。','I went to Kyoto. I went to Osaka, too.'],['コーヒーを飲みます。お茶も飲みます。','I drink coffee. I also drink tea.'],['図書館で勉強します。うちでも勉強します。','I study at the library. I study at home, too.']],[c('公園に行きました。お寺＿＿行きました。',['も','にも','でも'],'にも'),q('I bought a book, too.','ほんもかいました')],{table:table('Adding も',['Original particle','With も'],[['は／が／を','も'],['に','にも'],['で','でも']])}),
 g('u4g6','6 · ～時間','To express a duration in hours, use number + 時間, without に. Add 半 after 時間 for a half hour and ぐらい for approximately; 半 precedes ぐらい. Compare 七時 (a time) and 七時間 (a duration).',[['一時間待ちました。','I waited for one hour.'],['二時間半ぐらい勉強しました。','I studied for about two and a half hours.']],[q('I watched TV for two hours.','にじかんテレビをみました'),q('about one and a half hours','いちじかんはんぐらい')],{table:table('Time versus duration',['Clock time','Duration'],[['一時','一時間'],['二時半','二時間半'],['七時ごろ','七時間ぐらい']])}),
 g('u4g7','7 · たくさん','たくさん means many or a lot. It can occur before a noun with の or after a noun marked by を or が, before the verb. It describes quantity, not frequency.',[['写真をたくさん撮りました。','I took many pictures.'],['人がたくさんいました。','There were many people.'],['たくさんの本があります。','There are many books.']],[q('I bought many books.','ほんをたくさんかいました',{alts:['たくさんのほんをかいました']})]),
 g('u4g8','8 · と','と joins nouns in a list, and marks the person with whom an action is performed. To say that you do something alone use 一人で.',[['本屋とお寺に行きました。','I went to a bookstore and a temple.'],['友だちと映画を見ました。','I saw a movie with a friend.'],['一人で行きました。','I went alone.']],[q('I went to Kyoto with a friend.','ともだちときょうとにいきました')]),
 g('u4expr','Expression notes','前 can refer to the area in front of something; 向かい means across from, and 裏 refers to the back side. えっ expresses surprise, あっ sudden recognition or realization. Avoid unnecessary あなた; address the other person by name or title when appropriate.',[['えっ、どうしてですか。','Oh, why?'],['あっ、たけしさん。','Oh, Takeshi.']],[{prompt:'Apologize to your friend after missing a meeting.',free:true}]),
 g('u4culture','Culture · Japanese holidays','The textbook holiday reference covers fixed calendar dates and holidays that move by weekday or year. The table below is a study reference for the source-era system; actual dates can change.',[['元日（がんじつ）','New Year’s Day'],['文化の日（ぶんかのひ）','Culture Day']],[q('New Year’s Day in Japanese','がんじつ')],{table:table('National holiday reference (source era)',['When','Holiday'],[['Jan 1','元日'],['Second Mon Jan','成人の日'],['Feb 11','建国記念の日'],['Feb 23','天皇誕生日'],['Around Mar 20','春分の日'],['Apr 29','昭和の日'],['May 3','憲法記念日'],['May 4','みどりの日'],['May 5','こどもの日'],['Third Mon Jul','海の日'],['Aug 11','山の日'],['Third Mon Sep','敬老の日'],['Around Sep 23','秋分の日'],['Second Mon Oct','スポーツの日'],['Nov 3','文化の日'],['Nov 23','勤労感謝の日']])})
 ];
 // Practice cues reconstructed as native reference cards, not page images.
 const action=[
 ['Listen to music','study','4:30 · Home'],['Drink coffee','breakfast','3:00 · Cafe'],['Speak Japanese','intro','Every day · College'],['Read a magazine','library4','2:00 · Library'],['Watch TV','cinema','Tonight · Home'],['Play tennis','tennis','Saturday · School'],['Study Japanese','study','Weekend · Library'],['Go','station',''],['Return','station',''],['Come','street4',''],['Get up','breakfast',''],['Go to bed','mother','']];
 const dest=[['Library','library4','3:00'],['My house','mother','Sunday'],['School','intro','8:30'],['Home','street4','5:30'],['United States','station','Tomorrow']];
 const schedule=[['Get up','breakfast','7:30 AM'],['Eat breakfast','breakfast','8:00 AM'],['Go to university','station','8:30 AM'],['Eat lunch','noodles','12:00 PM'],['Drink coffee','breakfast','4:00 PM'],['Go home','street4','6:00 PM'],['Eat dinner','noodles','7:30 PM'],['Go to bed','mother','11:30 PM']];
 const week=[['Home · write a report','study','Monday'],['Library · study','library4','Tuesday'],['School · tennis','tennis','Wednesday'],['Cafe · meet Takeshi','invite','Thursday'],['Friend’s home · dinner','noodles','Friday'],['Kyoto · movie','cinema','Saturday'],['Supermarket · shopping','market','Sunday']];
 const pictures=(id,rows)=>by[id].items.forEach((it,i)=>{if(rows[i]){it.card=rows[i];delete it.visual}});
 for(const id of ['t3verb','t3obj','t3loc'])pictures(id,action);
 pictures('t3dest',dest);pictures('t3destqa',dest);
 pictures('t3timeadd',action.slice(0,7).concat(dest));
 set('t3verb',{example:'食べる → 食べます／食べません',note:'Change each dictionary verb into its polite affirmative and negative forms. Use the picture cues for the following exercises.'});
 set('t3qa',{visualCards:action.slice(0,7)});
 set('t3dest',{example:'ソラさんは郵便局に行きます。'});
 set('t3schedule',{visualCards:schedule,example:'山下先生は午前七時半に起きます。'});
 set('t3scheduleB',{visualCards:schedule});
 set('t3invite',{art:'art/invite.webp'});
 by.t3invite.items[3].prompt='Eat hamburgers at McDonald’s';
 by.t3invite.items[4].prompt='Eat a meal at home';
 pictures('t3invite',[['Coffee','breakfast','Cafe'],['Tennis','tennis',''],['Movie','cinema',''],['Hamburger','market','McDonald’s'],['Meal','noodles','Home'],['Ice cream','market','']]);
 set('t3guess',{table:table('Secret choices',['Verb','Options'],by.t3guess.items.map(it=>[it.prompt,it.opts.join(' ／ ')]))});
 set('t3freq',{table:freq});
 set('w3verbs',{example:'たべる → たべます／たべません'});
 set('w3time1',{example:'七時に／今日（no に）'});
 set('audioA',{table:table('Weekend itinerary',['Person','Saturday','Sunday'],[['Mary','Where / activity','Where / activity'],['Sora','Where / activity','Where / activity']])});
 set('audioB',{visualCards:[['Morning activities','breakfast'],['Tennis','tennis'],['Study','study'],['Evening activities','cinema']]});
 set('r3price',{visualCards:[['Price tags and numbers','receipt']]});
 set('r3daily',{art:'art/study.webp'});
 // Unit 4 visual worksheets.
 const town=[['Hospital','🏥'],['Cafe','☕'],['Bank','🏦'],['Library','📚'],['Restaurant','🍽'],['Supermarket','🛒'],['Park','🌳'],['Hotel','🏨'],['Post office','✉'],['Bus','🚌'],['Bicycle','🚲'],['Dog','犬'],['Cat','猫'],['People','人']];
 set('t4iA',{layout:'town',town});
 if(!by.t4iA.items.some(x=>/公園/.test(x.prompt)))by.t4iA.items.push({prompt:'公園',model:'公園があります。',free:true});
 const takeshi=[['Monday','Chinese · English · Computer',''],['Tuesday','History','Club activity'],['Wednesday','Chinese · English · Computer',''],['Thursday','History','Club activity'],['Friday','English (test)','Party'],['Saturday','No school','Date'],['Sunday','No school','Part-time job']];
 set('t4iC',{table:table('Takeshi’s weekly schedule',['Day','Classes','Other plans'],takeshi),chart:''});
 set('t4iD',{table:table('Next week',['Day','My plans','Partner’s plans'],takeshi.map(([d])=>[d,'—','—']))});
 set('t4iiA',{layout:'townmap',chart:''});
 set('t4iiB',{layout:'room',chart:''});
 set('t4iiC',{layout:'pairmap',note:'Ask and answer location questions. The combined schematic is retained as an adapted solo map; practise with your AI partner to ask for each missing building.'});
 set('t4iiiA',{table:table('Professor Yamashita · 25 years ago',['Detail','Information'],[['Age','22'],['Year','Fourth-year college student'],['Student','Good student'],['Major','Japanese history']]),chart:''});
 set('t4iiiB',{table:table('Price options',['Item','A','B','C','D'],by.t4iiiB.items.map(it=>[it.prompt,...it.opts]))});
 pictures('t4iiiB',[['Umbrella','umbrella'],['Hat','market'],['T-shirt','shirts5'],['Clock','watch']]);
 set('t4iiiC',{board:['pizza','toast','salad','ramen','pasta','burger','teishoku'].map(key=>({key})),foodLabels:'Pizza · cereal · rice ball · bread · salad · ramen · sushi · tonkatsu · pasta · hamburger · fish'});
 for(const id of ['t4ivB','t4ivC','t4ivD'])set(id,{visualCards:week});
 pictures('t4ivB',week.slice(1));
 set('t4ivB',{example:'メアリーさんは月曜日にうちでレポートを書きました。'});
 pictures('t4viA',[['Tennis','tennis','2 hours'],['Study','study','3 hours'],['Listen to music','study','1½ hours'],['Wait','waiting','1 hour'],['Watch TV','cinema','2½ hours']]);
 set('t4viA',{example:'メアリーさんは八時間寝ました。'});
 set('t4viiA',{table:freq});
 const plan=[['Sun 16','Free','6 PM · Meet Mr. Tanaka'],['Mon 17','Free','Study in library'],['Tue 18','3 PM · Bank','Free'],['Wed 19','Free','Shopping in town'],['Thu 20','12–5 PM · Part-time job','Dinner at friend’s'],['Fri 21','Date','Free'],['Sat 22','12–5 PM · Part-time job','Free']];
 set('t4viiC',{table:table('May · partner calendars',['Day','Student A','Student B'],plan),chart:''});
 for(const id of ['t4dates','t4months'])set(id,{table:table(id==='t4dates'?'Days of the month':'Months',['Date','Reading'],by[id].items.map(it=>[it.prompt,it.answer])),adapted:false});
 set('w4loc1',{layout:'drawroom'});
 set('w4loc2',{layout:'workmap'});by.w4loc2.items.slice(0,3).forEach((it,i)=>{it.itemLayout=['paper','umbrella','bag'][i];delete it.visual});
 set('w4past1',{visualCards:[['Write a report at home','study','Friday'],['Part-time work at supermarket','market','Saturday'],['Movie in town with Mary','cinema','Sunday']]});
 set('w4listenA',{layout:'party'});
 set('r4kanjiB',{layout:'building',chart:''});
 set('r4memo',{art:'art/mother.webp'});
 set('r4weekend',{visualCards:[['Park & restaurant','bench4','Friday'],['Temple & shops','street4','Saturday'],['At home · study','study','Sunday']]});
 // The following fixed picture questions have a definite reference answer.
 for(const id of ['t3scheduleB','t4iiB','t4iiC','t4vB'])for(const it of by[id].items)it.fixedModel=true;
 // Keep the original study order for the reading/writing units.
 u3.read.unshift({id:'r3reference',name:'Kanji reference · 15 characters',note:'Read the numbers, yen and time characters before practising the source reading exercises.',items:[
 ['一','いち／ひと','one'],['二','に／ふた','two'],['三','さん／み','three'],['四','し／よん／よ','four'],['五','ご／いつ','five'],['六','ろく／む','six'],['七','しち／なな','seven'],['八','はち／や','eight'],['九','きゅう／く','nine'],['十','じゅう／とお','ten'],['百','ひゃく','hundred'],['千','せん','thousand'],['万','まん','ten thousand'],['円','えん','yen'],['時','じ／とき','time']].map(([k,kana,meaning])=>r(k,kana+' · '+meaning))});
 // Unit 4 room labels and picture-based practice use exact established answer cues.
 for(const it of by.t3timeadd.items.slice(7)){it.fixedModel=true;}
 const timed=['やましたせんせいはさんじにとしょかんにいきます','メアリーさんはにちようびにわたしのうちにきます','ロバートさんははちじはんにがっこうにきます','たけしさんはごじはんにうちにかえります','メアリーさんはあしたアメリカにかえります'];
 by.t3timeadd.items.slice(7).forEach((it,i)=>it.model=timed[i]);
 return {u3,u4};
})();