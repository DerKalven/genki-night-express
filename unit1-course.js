// Unit 1 source audit — original task order and source prompts, native UI.
// Source: user-supplied GENKI I 3rd ed., textbook 36–55, 296–299;
// workbook 16–22, 121–127. The inter-lesson katakana prep (23–24) is optional.
const unit1Course = (() => {
 const u=canonicalActivities[1], old=Object.fromEntries(Object.values(u).flat().map(g=>[g.id,g]));
 const q=(prompt,answer,extra={})=>({prompt,answer,...extra});
 const f=(prompt,model='',extra={})=>({prompt,model,free:true,...extra});
 const r=(prompt,model)=>({prompt,model,read:true});
 const c=(prompt,opts,answer)=>({prompt,opts,answer});
 const group=(id,name,note,items,extra={})=>({id,name,note,items,...extra});
 const rows=(xs)=>xs.map(([p,a,extra])=>q(p,a,extra));
 const use=(id,extra={})=>({...old[id],...extra});
 const people=[['Hart, Mary / メアリー','American','2nd year','19'],['Kimura Takeshi / きむら たけし','Japanese','4th year','22'],['Kim, Sora / ソラ','Korean (かんこくじん)','3rd year','20'],['Smith, Robert / ロバート','British (イギリスじん)','4th year','22'],['Professor Yamashita / やましたせんせい','Japanese','—','47']];
 const profile={title:'Orientation profiles',headers:['Name','Nationality','Year','Age'],rows:people,art:'art/intro.webp'};
 const schools={title:'University profiles',headers:['Name','School','Major / role'],rows:[['Hart, Mary','U. of Arizona','Japanese'],['Kimura Takeshi','Sakura Univ.','history (れきし)'],['Kim, Sora','Seoul Univ.','computer (コンピューター)'],['Smith, Robert','U. of London','business (ビジネス)'],['Prof. Yamashita','Sakura Univ.','Japanese teacher']],art:'art/courtyard.webp'};
 const family={title:'Mary’s host family',headers:['Family member','Occupation / school','Age'],rows:[['おとうさん (father)','かいしゃいん (works for a company)','48'],['おかあさん (mother)','かんごし (nurse)','45'],['おにいさん (elder brother)','だいがくいんせい (graduate student)','23'],['いもうと (younger sister)','こうこうせい (high school student)','16']]};
 const hours=['いちじ','にじ','さんじ','よじ','ごじ','ろくじ','しちじ','はちじ','くじ','じゅうじ','じゅういちじ','じゅうにじ'];
 const minutes=['いっぷん','にふん','さんぷん','よんぷん','ごふん','ろっぷん','ななふん','はっぷん／はちふん','きゅうふん','じゅっぷん／じっぷん','じゅういっぷん','じゅうにふん','じゅうさんぷん','じゅうよんぷん','じゅうごふん','じゅうろっぷん','じゅうななふん','じゅうはっぷん／じゅうはちふん','じゅうきゅうふん','にじゅっぷん／にじっぷん'];
 const ages=[[1,'いっさい'],[2,'にさい'],[3,'さんさい'],[4,'よんさい'],[5,'ごさい'],[6,'ろくさい'],[7,'ななさい'],[8,'はっさい'],[9,'きゅうさい'],[10,'じゅっさい／じっさい'],[11,'じゅういっさい'],[20,'はたち／にじゅっさい'],[21,'にじゅういっさい'],[35,'さんじゅうごさい'],[40,'よんじゅっさい']];
 const years=['いちねんせい','にねんせい','さんねんせい','よねんせい','ごねんせい','ろくねんせい'];
 const yearTable={title:'～ねんせい',headers:['Year','Reading'],rows:years.map((v,i)=>[String(i+1),v])};
 const ageTable={title:'～さい',headers:['Age','Reading'],rows:ages.map(x=>x.map(String))};
 const clockSet=['3:00','9:00','11:00','7:00','2:30','4:30','12:00','6:00'];
 const clockAnswers=['さんじです','くじです','じゅういちじです','しちじです','にじはんです','よじはんです','じゅうにじです','ろくじです'];
 const cities=[['London','ロンドン','6:00 P.M.','ごごろくじです'],['Stockholm','ストックホルム','7:00 P.M.','ごごしちじです'],['Nairobi','ナイロビ','9:00 P.M.','ごごくじです'],['New Delhi','ニューデリー','11:30 P.M.','ごごじゅういちじはんです'],['Bangkok','バンコク','1:00 A.M.','ごぜんいちじです'],['Sydney','シドニー','4:00 A.M.','ごぜんよじです'],['New York','ニューヨーク','1:00 P.M.','ごごいちじです'],['Rio de Janeiro','リオデジャネイロ','3:00 P.M.','ごごさんじです']];
 const numbers=[['0','ゼロ／れい','Both are common.'],['1','いち','いっぷん, いっさい'],['2','に','When reading isolated digits, にい may be heard.'],['3','さん','さんぷん'],['4','よん','よねんせい, よじ; しがつ; よんぷん'],['5','ご','Isolated digits may be pronounced ごう.'],['6','ろく','ろっぷん'],['7','なな','しちじ'],['8','はち','はっぷん, はっさい'],['9','きゅう','くじ'],['10','じゅう','じゅっぷん／じっぷん; じゅっさい／じっさい']];
 u.grammar=[
 group('u1g1','1 · X は Y です','Use です with nouns to identify or describe someone or something.',[
 r('Noun + です','がくせいです。 · (I) am a student.\nにほんごです。 · (My major) is Japanese.\nじゅうにじはんです。 · (It) is half past twelve.'),
 r('When context is clear','Japanese commonly omits the subject or topic if the listener already knows what is meant. If not, introduce it with は. The topic particle は is pronounced wa, not ha. こんにちは and こんばんは also retain the spelling は.'),
 r('X は Y です','せんこうは にほんごです。 · My major is Japanese.\nわたしは ソラ・キムです。 · I am Sora Kim.\nやましたさんは せんせいです。 · Mr. Yamashita is a teacher.\nメアリーさんは アメリカじんです。 · Mary is American.'),
 r('Particles and nouns','Particles follow noun phrases and mark their role. Japanese has no English-style indefinite article a/an or obligatory plural -s. がくせいです may refer to one student or several, depending on context.'),
 c('Which character marks the topic and is pronounced wa?',['わ','は','の'],'は')],{page:41,diagram:[['X','Topic'],['は','wa'],['Y','Description'],['です','Polite statement']]}),
 group('u1g2','2 · Question sentences','Add か to a polite statement. Use the appropriate question word.',[
 r('Make a yes/no question','りゅうがくせいです。 → りゅうがくせいですか。\nI am an international student. → Are you an international student? Japanese question sentences normally do not need a question mark.'),
 r('Question words','なん (what), なんじ (what time), なんさい (how old), なんねんせい (what year in school), なんばん (what number).'),
 r('なん or なに?','なん before です or a counter such as じ; なに before particles, and in なにじん (what nationality).'),
 q('Turn りゅうがくせいです into a question.','りゅうがくせいですか')],{page:42,diagram:[['Noun','Statement'],['です','Polite'],['か','Question']],table:{title:'Question and answer examples',headers:['Question','Answer','Meaning'],rows:[['せんこうは なんですか。','(せんこうは) えいごです。','What is your major? English.'],['いま なんじですか。','(いま) くじです。','What time is it? Nine.'],['メアリーさんは なんさいですか。','じゅうきゅうさいです。','How old? Nineteen.'],['なんねんせいですか。','にねんせいです。','What year? Second year.'],['でんわばんごうは なんばんですか。','867-5309です。','What is your telephone number? 867-5309.']]}}),
 group('u1g3','3 · Noun₁ の Noun₂','The first noun gives more information about the second. The second is the main idea.',[
 r('Two nouns connected by の','さくらだいがくの がくせい · a student at Sakura University. の may indicate possession, type, subject or place. It does not always translate as English “of.”'),
 r('One larger noun phrase','たけしさんの おかあさん は こうこうの せんせい です。\nTakeshi’s mother is a high school teacher. Both noun phrases act like ordinary nouns.'),
 q('Takeshi’s phone number','たけしさんのでんわばんごう')],{page:43,diagram:[['Noun 1','Specifies'],['の','Connects'],['Noun 2','Main idea']],table:{title:'Examples',headers:['Japanese','Meaning'],rows:[['たけしさんの でんわばんごう','Takeshi’s phone number'],['だいがくの せんせい','a college professor'],['にほんごの がくせい','a student of Japanese'],['にほんの だいがく','a college in Japan']]}}),
 group('u1expressions','Expression notes · 表現ノート','Usage and pronunciation from the lesson.',[
 r('あのう','Signals hesitation or a polite attempt to get someone’s attention, especially before interruption or a personal question.'),
 r('そうですか','Acknowledges what was just said. Rising intonation: Is that so? Falling intonation: I see.'),
 r('せんせい','A respectful title for another teacher, doctor, lawyer, etc. For your own occupation as a teacher or a family member’s, きょうし is the more modest word.'),
 r('～さん','Used after another person’s family or given name. Children may be called ～ちゃん or ～くん. Titles such as さん and せんせい are not used to refer to oneself.'),
 r('Referring to the listener','Rather than saying あなた, speakers commonly use the other person’s name and title. ハートさんは カナダじんですか。 is natural, without repeating あなたは.'),
 r('Numbers','See the reference chart. Sound changes depend on the counter or context.')],{page:44,table:{title:'Number readings and exceptions',headers:['Number','Reading','Notes'],rows:numbers}}),
 group('u1culture','Culture notes · Japanese names','Family name first; given name last. Middle names are not customary. Names are often written in kanji, and the same pronunciation can have many written forms.',[
 r('Family names and kanji','田中 (Tanaka) means “middle of the rice field.” Many surnames refer to natural or geographical features. ゆうこ may be written 裕子 or 優子.'),
 c('In Japanese name order, which comes first?',['Family name','Given name'],'Family name')],{page:45,table:{title:'Typical names',headers:['Family name','Men’s given name','Women’s given name'],rows:[['さとう / Satoo','ゆうと / Yuuto','さくら / Sakura'],['すずき / Suzuki','かいと / Kaito','ゆい / Yui'],['たかはし / Takahashi','そうた / Soota','あおい / Aoi'],['たなか / Tanaka','はるき / Haruki','りん / Rin'],['いとう / Itoo','だいすけ / Daisuke','かな / Kana']]}}),
 group('u1timeRef','Useful expressions · Time','Read the hours and minutes, then practice the four clock examples.',[
 r('Hours','Use ～じ. Pay special attention to よじ、しちじ、くじ.'),
 r('Minutes','～ふん／ぷん. 30 minutes can also be expressed with はん. ごぜん = A.M.; ごご = P.M.'),
 q('','ごごさんじ',{digital:'03:00 PM',alts:['ごごさんじです']}),q('','ごぜんくじじゅうはっぷん',{digital:'09:18 AM',alts:['ごぜんくじじゅうはちふん','ごぜんくじじゅうはっぷんです','ごぜんくじじゅうはちふんです']}),q('','いちじごじゅうごふん',{clock:'1:55',alts:['いちじごじゅうごふんです']}),q('','よじはん',{clock:'4:30',alts:['よじさんじゅっぷん','よじさんじっぷん','よじはんです']})],{page:55,tables:[{title:'Hours',headers:['Hour','Reading'],rows:hours.map((x,i)=>[String(i+1),x])},{title:'Minutes',headers:['Minute','Reading'],rows:minutes.map((x,i)=>[String(i+1),x]).concat([['30','さんじゅっぷん／さんじっぷん']])}]})
 ];
 // Each printed textbook subsection is an independent activity.
 const typed=g=>({...g,items:g.items.map(it=>{const {parts,...rest}=it;return rest})});
 const withProfile=(id,extra={})=>typed(use(id,{chart:'',table:profile,...extra}));
 const withSchool=(id,extra={})=>typed(use(id,{chart:'',table:schools,...extra}));
 const text=[
 withProfile('tp0',{example:'メアリーさん → メアリーさんは アメリカじんです。'}),
 withProfile('tp1',{tables:[profile,yearTable],table:null,example:'メアリーさん → メアリーさんは にねんせいです。'}),
 withProfile('tp2',{tables:[profile,ageTable],table:null,example:'メアリーさん → メアリーさんは じゅうきゅうさいです。'}),
 group('tintro','I D · Group work','Tell your group members your name, nationality, year in school, and age.',[f('Your introduction','(わたしは) メアリーです。アメリカじんです。にねんせいです。じゅうきゅうさいです。',{fields:['Name','Nationality','Year in school','Age']})],{page:47}),
 withProfile('tqa',{example:'メアリーさん／アメリカじん → Q：メアリーさんは アメリカじんですか。 A：はい、そうです。\nメアリーさん／さんねんせい → Q：メアリーさんは さんねんせいですか。 A：いいえ、にねんせいです。'}),
 withProfile('task0',{example:'Q：メアリーさんは なんさいですか。 A：じゅうきゅうさいです。'}),
 withProfile('task1',{example:'Q：メアリーさんは なんねんせいですか。 A：にねんせいです。'}),
 typed(use('tfamily',{chart:'',table:family})),
 typed(use('tno',{example:'student of the Japanese language → にほんごの がくせい'})),
 withSchool('tschool',{example:'メアリーさんは アリゾナだいがくの がくせいです。'}),
 withSchool('tmajor',{example:'メアリーさんの せんこうは にほんごです。'}),
 withSchool('tuni'),
 group('t1iiiD','III D · Group work','Ask group members questions as in III C. Record a question and the answer.',[f('Ask about school and major.','',{fields:['Question about school','Partner’s answer','Question about major','Partner’s answer']})],{page:51}),
 group('t1ivA','IV A · Telephone numbers — pair reading','Read the dialogue with your partner. Then practice using a different number.',[r('A：でんわばんごうは なんばんですか。','What is your telephone number?'),r('B：283-9547です。','に はち さん の きゅう ご よん なな です。'),r('A：283-9547ですね。','Repeat it back to confirm.'),r('B：はい、そうです。','Yes, that’s right.')],{page:51,code:'K01-20',digital:'283-9547'}),
 group('t1ivB','IV B · Telephone interviews','Ask three classmates their telephone numbers using the dialogue in IV A. Use fictional numbers if practicing alone.',[1,2,3].map(n=>f('Classmate '+n,'',{fields:['Name','Telephone number']})),{page:51}),
 group('tclock','V A · Tell the time','Look at the clocks and tell the time in Japanese.',clockSet.map((clock,i)=>q('いま なんじですか。',clockAnswers[i],{clock})),{page:52,code:'K01-22',clockBoard:hours.map((h,i)=>({time:(i+1)+':00',label:h})).concat([{time:'1:30',label:'いちじはん'}]),referenceCode:'K01-21',example:'いちじはんです。'}),
 group('t1vB','V B · Pair work — ask the time','Use the eight clocks from V A. Ask and answer as in the example.',clockSet.map((clock,i)=>f('Practise the exchange.', 'A：すみません。いま なんじですか。\nB：'+clockAnswers[i]+'。\nA：ありがとう ございます。\nB：いいえ。',{clock,fields:['A · Question','B · Answer','A · Thanks','B · Reply']})),{page:53,example:'A：すみません。いま なんじですか。 B：いちじはんです。 A：ありがとう ございます。 B：いいえ。'}),
 group('tmap','V C · World clocks','Look at the world-time board and answer the questions. These are the textbook’s fixed times, not current local times.',cities.map(([name,jp,time,a])=>q(jp+'は いま なんじですか。',a,{digital:time})),{page:53,code:'K01-23',world: cities.map(([n,j,t])=>[n,t]),example:'とうきょうは いま なんじですか。 → ごぜん さんじです。'}),
 group('t1viA','VI A · Class interviews','Ask five classmates questions and fill in the chart.',[1,2,3,4,5].map(n=>f('Classmate '+n,'',{fields:['Name','Nationality / hometown','Occupation / school','Age','Major, etc.']})),{page:54,code:'K01-24',table:{title:'Model interview',headers:['Question','Mary’s answer'],rows:[['おなまえは？','メアリー・ハートです。'],['ごしゅっしんは？','アリゾナです。'],['おしごとは？','がくせいです。'],['なんねんせいですか。','にねんせいです。'],['なんさいですか。','じゅうきゅうさいです。'],['せんこうは なんですか。','にほんごです。']]}}),
 group('t1viB','VI B · Role play','You’ve just met someone and want to get to know the person. Make a skit using Dialogue I as a model.',[f('Your conversation','',{fields:['A','B','A','B','A','B']})],{page:54}),
 group('t1viC','VI C · Self-introduction','Using Dialogue II as a model, introduce yourself to the class.',[f('Your introduction')],{page:54})
 ];u.text=text;
 // Workbook grammar and listening: keep the printed subsections distinct.
 const w1=old.w1.items,w2=old.w2.items,w3=old.w3.items,w4=old.w4.items;
 const sceneLabels=['Waking up','Before eating','Evening encounter','Arriving home','Bedtime','Class introduction','Stepping on a foot','Getting directions','Leaving home','Meeting a neighbor','Waving goodbye'];
 u.work=[
 group('w1i','1 I · X は Y です','Look at Takeshi’s profile and describe him in Japanese. Write three complete sentences.',w1.slice(0,3).map(({parts,...x})=>x),{page:16,table:{title:'Takeshi',headers:['Age','Nationality','Year'],rows:[['22 years old','Japanese','4th-year student']]}}),
 group('w1ii','1 II · X は Y です','Using the framework X は Y です, translate the following sentences into Japanese.',w1.slice(3).map(({parts,...x})=>x),{page:16}),
 group('w2i','2 I · Question sentences','Look at the orientation profiles and complete the conversation.',w2.slice(0,6).map(({parts,...x})=>x),{page:17,table:profile}),
 group('w2ii','2 II · Question sentences','Ask the right question for each reply.',w2.slice(6).map(({parts,...x})=>x),{page:17}),
 group('w3i','3 I · Noun₁ の Noun₂','Translate the phrases into Japanese using A の B.',w3.slice(0,5).map(({parts,...x})=>x),{page:18}),
 group('w3ii','3 II · Noun₁ の Noun₂','Translate the sentences into Japanese.',w3.slice(5).map(({parts,...x},i)=>({...x,prompt:['My major is Japanese language.','I am a student at Nihon University.','Professor Yamashita is a Japanese language teacher.','Is Takeshi a student at Sakura University?','Yes, that’s right.'][i]})),{page:18}),
 group('w4i','4 I · Time','Look at the digital clocks and write the answers.',w4.slice(0,4).map(({parts,...x})=>({...x,digital:x.prompt,prompt:'いま なんじですか。'})),{page:19}),
 group('w4ii','4 II · Telephone numbers','Ask three people their phone numbers and write them in Japanese and Arabic numerals. Fictional numbers can be used.',[1,2,3].map(n=>f('Person '+n,'',{fields:['Japanese','Arabic numerals']})),{page:19}),
 use('w5'),
 use('w6a',{note:'Listen to each phrase and choose the matching numbered picture. The new scene illustrations have the same situations as the source.',items:Array.from({length:11},(_,i)=>({prompt:'Phrase '+(i+1),opts:sceneLabels.map((_,n)=>String.fromCharCode(97+n)),audio:true,sceneChoices:true})),sceneBoard:sceneLabels}),
 use('w6b',{example:'とうきょう (Tokyo) → 8:00 A.M.',items:['パリ (Paris)','ソウル (Seoul)','ニューヨーク (New York)','ロンドン (London)','タイペイ (Taipei)','シドニー (Sydney)'].map(prompt=>({prompt,audio:true}))}),
 use('w6c',{example:'すずき → 51-6751',items:['かわさき','リー (Lee)','ウッズ (Woods)','クマール (Kumar)'].map(prompt=>({prompt,audio:true}))}),
 use('w6d',{items:['Akira is a first-year student.','Akira is a student at the University of America.','Akira’s major is history.','Kate is a second-year student.','Kate’s major is Japanese.'].map(prompt=>({prompt,opts:['○ True','× False'],audio:true}))})
 ];
 const kanaRows=[['a','あ','a'],['i','い','i'],['u','う','u'],['e','え','e'],['o','お','o'],...['かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほ','まみむめも'].flatMap((s,i)=>[...s].map((k,j)=>['',k,[['ka','ki','ku','ke','ko'],['sa','shi','su','se','so'],['ta','chi','tsu','te','to'],['na','ni','nu','ne','no'],['ha','hi','fu','he','ho'],['ma','mi','mu','me','mo']][i][j]])),['','や','ya'],['','ゆ','yu'],['','よ','yo'],...['らりるれろ'].flatMap(s=>[...s].map((k,j)=>['',k,['ra','ri','ru','re','ro'][j]])),['','わ','wa'],['','を','o (wo)'],['','ん','n']];
 const kana=kanaRows.map(([,k,r])=>[k,r]);
 const readNames=['たなか まいです。\nかいしゃいんです。','はらだ りょうです。\nだいがくせいです。\nせんこうは れきしです。','かとう ゆうとです。\nだいがくいんせいです。\nせんこうは けいざいです。','わたしの なまえは\nきたの ひろみです。\nこうこうの さんねんせいです。','やまだ まことです。\nだいがくせいです。\nせんこうは にほんごです。'];
 const aoi='はじめまして、まえかわ あおいです。\nにほんじんです。\nだいがくの いちねんせいです。\nせんこうは えいごです。\nよろしくおねがいします。';
 u.read=[
 group('r1kanaReference','Hiragana · stroke order','Study the 46 basic characters. Each cell shows the stroke sequence and reading.',kana.map(([k,romaji])=>({prompt:k,model:romaji,read:true,stroke:true})),{page:296,kanaBoard:kana}),
 use('tshape'),
 use('tnames'),
 group('tdots','I C · Add diacritical marks','Listen to the recording and add the marks ゛ or ゜ where needed.',rows([['いちこ · ichigo (strawberry)','いちご'],['たんこ · dango (dumpling)','だんご'],['さふとん · zabuton (cushion)','ざぶとん'],['かいこくしん · gaikokujin (foreigner)','がいこくじん'],['たんほほ · tanpopo (dandelion)','たんぽぽ'],['かんへき · ganpeki (cliff)','がんぺき']]).map(x=>({...x,strict:true})),{page:297,code:'Y01-3'}),
 group('tsmall','I D · Match the hiragana word','Listen and choose the matching word.',[
 c('shashin (photograph)',['しやしん','しゃしん'],'しゃしん'),c('dokusho (reading)',['どくしょ','どくしよ'],'どくしょ'),c('kyori (distance)',['きょり','きより'],'きょり'),c('hiyasu (to chill)',['ひゃす','ひやす'],'ひやす'),c('chairo (brown)',['ちゃいろ','ちやいろ'],'ちゃいろ'),c('onna no hito (woman)',['おんなのひと','おっなのひと'],'おんなのひと'),c('kitte (stamp)',['きて','きって'],'きって'),c('motto (more)',['もつと','もっと'],'もっと')],{page:298,code:'Y01-4'}),
 use('tlong',{note:'Read the following pairs, paying attention to long vowels.'}),
 group('torder','I F · Put hiragana in order','Rearrange the hiragana to make a word. Type the completed word.',rows([['わんで','でんわ'],['ごいえ','えいご'],['んほに','にほん'],['えなま','なまえ'],['んせせい','せんせい'],['がだいく','だいがく']]).map(x=>({...x,strict:true})),{page:298,example:'だともち → ともだち'}),
 group('tread','II · Reading practice','Read the five self-introductions and answer the questions.',[
 c('Who is an office worker?',['たなか','はらだ','かとう','きたの','やまだ'],'たなか'),c('Whose major is Japanese?',['たなか','はらだ','かとう','きたの','やまだ'],'やまだ'),c('Who is a high school student?',['たなか','はらだ','かとう','きたの','やまだ'],'きたの'),c('What is Harada’s major?',['にほんご','れきし','けいざい'],'れきし')],{page:299,code:'Y01-6',storyCards:readNames}),
 group('twrite','III · Writing practice','Read Aoi’s self-introduction and write your own.',[f('Your self-introduction')],{page:299,storyCards:[aoi]})
 ];
 // Each workbook hiragana exercise has all source words, English glosses, and independent handwriting practice.
 const gl=[
 [['carp','above','hill','autumn','pond','write'],['meet','house','love','face','voice','listen']],
 [['morning','land','one hand','sushi','season','outside'],['help','subway','world','umbrella','age','over there']],
 [['skin','something','bone','die','leaf','clumsy'],['boat','star','flower','navel','cloth','sarcasm']],
 [['town','store','chest','dream','fog','read'],['rice cake','wait','paper; hair','hot water','daughter','reservation']],
 [['laugh','night','yellow','sunny','Watch out!','psychology'],['understand','history','wake up','theory','next year','prosperity']]
 ];
 u.write=[];
 for(let i=0;i<5;i++){
  const orig=old['wk'+i],draw=orig.items.filter(x=>x.draw),non=orig.items.filter(x=>!x.draw), title=orig.name.split(' · ')[1];
  u.write.push(group('wk'+i+'a',(i+1)+' I · '+title,'Follow the numbered strokes, then trace and practice the characters.',draw.map(x=>({...x,stroke:true})),{page:121+i}));
  u.write.push(group('wk'+i+'b',(i+1)+' II · '+title,'Choose the right romanization for each hiragana word.',non.slice(0,6).map((x,j)=>({...x,prompt:x.prompt+' ('+gl[i][0][j]+')'})),{page:121+i}));
  u.write.push(group('wk'+i+'c',(i+1)+' III · '+title,'Write the words in hiragana.',non.slice(6).map((x,j)=>({...x,prompt:x.prompt.replace(/^III\.\d+　/,'')+' ('+gl[i][1][j]+')',strict:true})),{page:121+i}));
 }
 const dictationLayouts={wy2:['LL','LL','LLL','LLLL','LLLL','LLLLLL'],wy4:['LLs','LLs','LLs','LsLL','LsLLL','LsLLL'],wy6:['LsLs','LsL','LsL','LLLL','LsLL','LLL'],wy8:['LLLLL','LLLL','LLLLL','LLLLL','LLLsL','LLL']};
 for(let i=1;i<=8;i++){const id='wy'+i,g=use(id);if(dictationLayouts[id])g.items=g.items.map((x,j)=>({...x,prompt:'Word '+(j+1),kanaBoxes:dictationLayouts[id][j]}));
 if(i===3){g.items[3].opts=['きやく','きゃく'];}
 u.write.push(g)}
 // Katakana flashcards on inter-lesson workbook pages 23–24 are preparation for Unit 2.
 u.prep=[group('u1prep','Japanese Writing System 2 · Katakana','Optional preparation for Unit 2: flip the cards to check the romanization.',kana.map(([h,romaji])=>({prompt:String.fromCharCode(h.charCodeAt(0)+0x60),model:romaji,read:true})),{page:23})];
 const vocabRomaji=['daigaku','kookoo','gakusee','daigakusee','ryuugakusee','sensee','… nensee','ichinensee','senkoo','watashi','tomodachi','… san','… jin','nihonjin','ima','gozen','gogo','… ji','ichiji','han','niji han','Nihon','Amerika','… go','nihongo','… sai','denwa','… ban','bangoo','namae','nan/nani','anoo','hai','soo desu','soo desu ka','Igirisu','Oosutoraria','Kankoku','Kanada','Chuugoku','Indo','Ejiputo','Firipin','ajia kenkyuu','keezai','koogaku','kokusaikankee','konpyuutaa','seeji','seebutsugaku','bijinesu','bungaku','rekishi','isha','kaishain','kangoshi','kookoosee','shufu','daigakuinsee','bengoshi','okaasan','otoosan','oneesan','oniisan','imooto','otooto'];
 const dialogueRomaji=[['Konnichiwa. Kimura Takeshi desu.','Mearii Haato desu. Anoo, ryuugakusee desu ka.','Iie, nihonjin desu.','Soo desu ka. Nannensee desu ka.','Yonensee desu.'],['Hajimemashite. Mearii Haato desu.','Arizona daigaku no gakusee desu. Ninensee desu.','Senkoo wa nihongo desu. Juukyuusai desu.','Yoroshiku onegai shimasu.']];
 return {kana,sceneLabels,vocabRomaji,dialogueRomaji};
})();
