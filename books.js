// Third edition. Print locations are internal navigation metadata.
const sources=[
 {name:'Textbook',id:'1o1JJbr3qnUCsteiHG_Kl3dzCZfndRPI1',offset:8,grammar:[36,56,82,102,128,146,166,186,210,230,254,272],writing:[296,300,304,308,312,318,324,329,334,340,346,352]},
 {name:'Workbook',id:'1e_l8gNU15dkiWbILqzFnm0VSqBGipELG',offset:4,grammar:[16,25,32,41,50,59,69,78,87,96,105,111],writing:[121,128,133,135,137,139,141,143,145,147,149,151]}
]
const bookGroups=[]
function group(book,id,page,name,note,items,code='',chart=''){
 bookGroups.push({book,id,page,name,note,items,code,chart})
 if(code&&!tracks.some(t=>t[0]===code))tracks.push([code,name])
}
const tb=(...a)=>group(0,...a),wb=(...a)=>group(1,...a)
const splitWords=s=>s.split(' ')
const build=(prompt,answer,help='')=>({prompt,parts:splitWords(answer),answer:answer.replaceAll(' ',''),help})
const pick=(prompt,opts,answer,help='')=>({prompt,opts,answer,help})
const free=(prompt,model='',hint='Write your response in Japanese.')=>({prompt,model,hint,free:true})
const listen=(prompt,opts)=>({prompt,opts,audio:true})
const say=(prompt,model)=>({prompt,model,read:true})
const make=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const chart1='Mary · American · Year 2 · 19|Takeshi · Japanese · Year 4 · 22|Sora · Korean · Year 3 · 20|Robert · British · Year 4 · 22|Prof. Yamashita · Japanese · Age 47'
const people=['たけしさん','ソラさん','ロバートさん','やましたせんせい']
const profile=[
 ['にほんじん','かんこくじん','イギリスじん','にほんじん'],
 ['よねんせい','さんねんせい','よねんせい'],
 ['にじゅうにさい','はたち','にじゅうにさい','よんじゅうななさい']]
const school='Mary · Arizona · Japanese|Takeshi · Sakura · History|Sora · Seoul · Computer science|Robert · London · Business|Prof. Yamashita · Sakura · Teaches Japanese'
const studyNote='Write in hiragana or kanji, or use the tiles. Punctuation is optional.'
tb('td1',36,'Dialogue I · At orientation','Read the full conversation. Use K01-01 for natural speech or K01-02 for pauses.',[
 say('たけし　こんにちは。きむら たけしです。','Hello. I’m Takeshi Kimura.'),
 say('メアリー　メアリー・ハートです。あの、りゅうがくせいですか。','I’m Mary Hart. Um, are you an international student?'),
 say('たけし　いいえ、にほんじんです。','No, I’m Japanese.'),
 say('メアリー　そうですか。なんねんせいですか。','I see. What year are you in?'),
 say('たけし　よねんせいです。','I’m a fourth-year student.'),
],'K01-01')
tb('td2',37,'Dialogue II · Mary’s introduction','Read Mary’s introduction to the new students. Show English to check your understanding.',[
 say('はじめまして。メアリー・ハートです。','Nice to meet you. My name is Mary Hart.'),
 say('アリゾナだいがくの がくせいです。にねんせいです。','I’m a second-year student at the University of Arizona.'),
 say('せんこうは にほんごです。じゅうきゅうさいです。','My major is Japanese and I’m nineteen.'),
 say('よろしく おねがいします。','I look forward to getting to know you.'),
],'K01-03')
tracks.push(['K01-04','Dialogue II with pauses'])
profile.forEach((arr,i)=>tb('tp'+i,46+(i===2?1:0),['I A · Nationalities','I B · Years in school','I C · Ages'][i],
['Use the profile chart to give each person’s nationality.','Say what year each student is in. Use よねんせい for year four.','State each person’s age. Use はたち for age twenty.'][i],
arr.map((v,j)=>build(people[j]+' · '+['Nationality','Year in school','Age'][i],people[j]+' は '+v+' です')),['K01-09','K01-10','K01-11'][i],chart1))
tb('tintro',47,'I D · Introduce yourself','Give four details about yourself or an imaginary student.',[free('Name, nationality, year and age','あきです。にほんじんです。にねんせいです。じゅうきゅうさいです。')])
const qa1=[['メアリーさん','いちねんせい','にねんせい'],['たけしさん','にほんじん'],['たけしさん','じゅうきゅうさい','にじゅうにさい'],['ソラさん','アメリカじん','かんこくじん'],['ロバートさん','よねんせい'],['ロバートさん','にじゅういっさい','にじゅうにさい'],['やましたせんせい','にほんじん']]
tb('tqa',48,'II A · Ask and answer','Use the character chart. Form the question, then answer it.',qa1.flatMap(([who,fact,other])=>[build(who+' · '+fact+'?',who+' は '+fact+' です か'),build(who+'は'+fact+'ですか。',other?'いいえ '+other+' です':'はい そう です')]),'K01-12',chart1)
;[2,1].forEach((col,i)=>tb('task'+i,48,i?'II B · Ask about year':'II B · Ask about age','Make a question for each person and give a short reply.',profile[col].flatMap((v,j)=>[build(people[j]+' · '+(i?'What year?':'How old?'),people[j]+' は '+(i?'なんねんせい':'なんさい')+' です か'),build(people[j]+' · Answer',v+' です')]),i?'K01-14':'K01-13',chart1))
tb('tfamily',49,'II C · Mary’s host family','Read the family profile and answer each question.',[
 ['おとうさん','かいしゃいん','はい そう です','よんじゅうはっさい'],['おかあさん','せんせい','いいえ かんごし です','よんじゅうごさい'],['おにいさん','かいしゃいん','いいえ だいがくいんせい です','にじゅうさんさい'],['いもうと','だいがくせい','いいえ こうこうせい です','じゅうろくさい']
].flatMap(([w,job,a,age])=>[build(w+'は '+job+'ですか。',a),build(w+'は なんさいですか。',age+' です')]),'K01-15','Father · Company employee · 48|Mother · Nurse · 45|Older brother · Graduate student · 23|Younger sister · High school student · 16')
const nouns=(rows)=>rows.map(([p,a])=>build(p,a,'Place the main noun last. の connects it to the noun that describes it.'))
tb('tno',50,'III A · Connect two nouns','Build each phrase with の.',nouns([
 ['My teacher','わたし の せんせい'],['My phone number','わたし の でんわばんごう'],['My name','わたし の なまえ'],['Takashi’s major','たかしさん の せんこう'],['Mary’s friend','メアリーさん の ともだち'],['A University of London student','ロンドンだいがく の がくせい'],['A teacher of Japanese','にほんご の せんせい'],['A high school teacher','こうこう の せんせい']]),'K01-16')
tb('tschool',50,'III B · Universities','Use の to link the university to a student or teacher.',['さくら','ソウル','ロンドン','さくら'].map((u,i)=>build(people[i]+' · University',people[i]+' は '+u+'だいがく の '+(i===3?'せんせい':'がくせい')+' です')),'K01-17',school)
tb('tmajor',50,'III B · Majors','Identify each student’s field of study.',['れきし','コンピューター','ビジネス'].map((m,i)=>build(people[i]+' · Major',people[i]+' の せんこう は '+m+' です')),'K01-18',school)
tb('tuni',51,'III C · Check the profiles','Answer with the information in the profile chart.',[
 ['メアリーさんのせんこうはビジネスですか。','いいえ にほんご です'],['たけしさんはアリゾナだいがくのがくせいですか。','いいえ さくらだいがく の がくせい です'],['たけしさんのせんこうはなんですか。','れきし です'],['ロバートさんはロンドンだいがくのがくせいですか。','はい そう です'],['ロバートさんのせんこうはなんですか。','ビジネス です'],['ソラさんのせんこうはけいざいですか。','いいえ コンピューター です'],['やましたせんせいはにほんだいがくのせんせいですか。','いいえ さくらだいがく の せんせい です']].map(([p,a])=>build(p,a)),'K01-19',school)
const telephone=i=>free('Contact '+(i+1)+' · Digits and kana','283-9547 → に はち さん の きゅう ご よん なな','Invent a phone number and write it both ways. Use の for the dash.')
tb('tphone',51,'III D & IV · Interviews','Use fictional details for these exchanges.',[free('Ask a classmate about their major.','せんこうは なんですか。'),say('でんわばんごうは なんばんですか。','Ask for a phone number. Repeat it back with ですね to check what you heard.'),...make(3,telephone)],'K01-20')
const timeItem=([p,a])=>build(p,a+' です','Use じ for the hour and はん for half past. The readings for 4, 7 and 9 are よじ, しちじ and くじ.')
tb('tclock',52,'V A · Tell the time','Read the eight clocks in order. Build the Japanese time.',[['3:00','さん じ'],['9:00','く じ'],['11:00','じゅういち じ'],['7:00','しち じ'],['2:30','に じ はん'],['4:30','よ じ はん'],['12:00','じゅうに じ'],['6:00','ろく じ']].map(timeItem),'K01-22')
tb('tmap',53,'V B & C · World clocks','Practice the exchange, then give the local time shown on the textbook map.',['すみません。いま なんじですか。'].map(p=>say(p,'Excuse me. What time is it? Respond with a time, then practice saying ありがとうございます。')).concat([['London · 6:00 PM','ごご ろく じ'],['Stockholm · 7:00 PM','ごご しち じ'],['Nairobi · 9:00 PM','ごご く じ'],['New Delhi · 11:30 PM','ごご じゅういち じ はん'],['Bangkok · 1:00 AM','ごぜん いち じ'],['Sydney · 4:00 AM','ごぜん よ じ'],['New York · 1:00 PM','ごご いち じ'],['Rio de Janeiro · 3:00 PM','ごご さん じ']].map(timeItem)),'K01-23')
tb('tfinal',54,'VI · Interviews and role play','Use fictional profiles to do the group activities on your own.',[...make(5,i=>free('Interview '+(i+1)+' · Name, hometown, occupation, age and major','メアリー・ハート、アリゾナ、だいがくせい、じゅうきゅうさい、にほんご')),free('Write a short conversation between two people meeting for the first time.','はじめまして。ゆいです。／れんです。ゆいさんは がくせいですか。／はい、そうです。'),free('Introduce yourself to the class.','はじめまして。れんです。にねんせいです。よろしく おねがいします。')],'K01-24')
const pairs=(s)=>s.split('|').map(row=>{const [prompt,a,b]=row.split(' ');return pick(prompt,[a,b],a.replace('*','')===a?b.replace('*',''):a.replace('*',''))}).map(x=>({...x,opts:x.opts.map(k=>k.replace('*',''))}))
tb('tshape',297,'I A · Similar kana','Choose the kana that matches the reading.',pairs('yo ま よ*|ho は ほ*|me ぬ め*|su む す*|ki さ き*|chi さ ち*|ta た* に|ro ろ* る|e え* ん'),'Y01-1')
const matchNames=(jp,en,options)=>splitWords(jp).map((p,i)=>pick(p,splitWords(options),splitWords(en)[i]))
tb('tnames',297,'I B · Names and places','Match the readings to names and place names.',[...matchNames('たなか やまもと さくま たかはし もりかわ','Tanaka Yamamoto Sakuma Takahashi Morikawa','Sakuma Tanaka Morikawa Takahashi Yamamoto'),...matchNames('くまもと おかやま もりおか よこはま みと','Kumamoto Okayama Morioka Yokohama Mito','Morioka Yokohama Mito Okayama Kumamoto')],'Y01-2')
tb('tdots',297,'I C · Voicing marks','Choose the correct spelling with ゛ or ゜.',pairs('ichigo いちこ いちご*|dango だんご* たんこ|zabuton さふとん ざぶとん*|gaikokujin がいこくじん* かいこくしん|tanpopo たんほほ たんぽぽ*|ganpeki がんぺき* かんへき'),'Y01-3')
tb('tsmall',298,'I D · Small kana','Choose the correct spelling for each reading.',pairs('shashin しやしん しゃしん*|dokusho どくしょ* どくしよ|kyori きょり* きより|hiyasu ひゃす ひやす*|chairo ちゃいろ* ちやいろ|onna-no-hito おんなのひと* おっなのひと|kitte きて きって*|motto もっと* もと'),'Y01-4')
tb('tlong',298,'I E · Vowel length','Read each pair aloud. Listen for the extra beat.',[['おばさん ／ おばあさん','aunt / grandmother'],['おじいさん ／ おじさん','grandfather / uncle'],['しゅじん ／ しゅうじん','husband / prisoner'],['おや ／ おおや','parent / landlord'],['せいき ／ せき','century / seat']].map(x=>say(...x)),'Y01-5')
tb('torder',298,'I F · Unscramble the words','Restore the six words in the textbook.',splitWords('わんで ごいえ んほに えなま んせせい がだいく').map((s,i)=>({prompt:['Telephone','English','Japan','Name','Teacher','University'][i],answer:splitWords('でんわ えいご にほん なまえ せんせい だいがく')[i],parts:[...s],ordered:true})))
const names=splitWords('たなか はらだ かとう きたの やまだ')
tb('tread',299,'II · Five self-introductions','Read the profiles and identify the speaker or subject.',[pick('Who works for a company?',names,names[0]),pick('Who studies Japanese?',names,names[4]),pick('Who is in high school?',names,names[3]),pick('What is Harada’s major?',['にほんご','れきし','けいざい'],'れきし')],'Y01-6','たなか まい · かいしゃいんです。|はらだ りょう · だいがくせいです。せんこうは れきしです。|かとう ゆうと · だいがくいんせいです。せんこうは けいざいです。|きたの ひろみ · こうこうの さんねんせいです。|やまだ まこと · だいがくせいです。せんこうは にほんごです。')
tb('twrite',299,'III · Write an introduction','Follow Aoi’s example with details of your choice.',[free('Write a greeting, name, nationality, school year, major and closing.','はじめまして。まえかわ あおいです。にほんじんです。だいがくの いちねんせいです。せんこうは えいごです。よろしく おねがいします。')])

wb('w1',16,'1 · X は Y です','Describe Takeshi, then translate five statements.',[
 ...['Age · 22','Nationality · Japanese','Year · Fourth'].map((v,i)=>build('I.'+(i+1)+'　Takeshi · '+v,'たけしさん は '+['にじゅうにさい','にほんじん','よねんせい'][i]+' です')),
 ...[['Ms. Ogawa is Japanese.','おがわさん は にほんじん です'],['Mr. Takeda is a teacher.','たけださん は せんせい です'],['I am an international student.','わたし は りゅうがくせい です'],['Haruna is a first-year student.','はるなさん は いちねんせい です'],['Ms. Yamamoto is 25 years old.','やまもとさん は にじゅうごさい です']].map(([p,a],i)=>build('II.'+(i+1)+'　'+p,a,'Use は for the topic. Give the description before です.'))])
wb('w2',17,'2 · Question sentences','Use the character chart. Complete both sides where the workbook leaves two blanks.',[
 ['I.1　メアリーさんは …  · First year?\nいいえ、にねんせいです。','いちねんせい です か'],
 ['I.2　やましたせんせいは …  · Age?\nよんじゅうななさいです。','なんさい です か'],
 ['I.3　たけしさんは …  · Japanese?','にほんじん です か'],['I.3　たけしさんは にほんじんですか。','はい そう です'],
 ['I.4　ロバートさんは …  · School year?','なんねんせい です か'],['I.4　ロバートさんは なんねんせいですか。','よねんせい です'],
 ['II.1　Ask a question for this reply.\nよねんせいです。','なんねんせい です か'],['II.2　Ask a question for this reply.\nじゅうきゅうさいです。','なんさい です か']
].map(([p,a])=>build(p,a,'なんさい asks about age. なんねんせい asks about year in school.')),'',chart1)
wb('w3',18,'3 · Noun の noun','Translate the five phrases, followed by four sentences. The final exchange includes a reply.',nouns([
 ['I.1　Takeshi’s phone number','たけしさん の でんわばんごう'],['I.2　My friend','わたし の ともだち'],['I.3　A teacher of English','えいご の せんせい'],['I.4　Yui’s major','ゆいさん の せんこう'],['I.5　A high school teacher','こうこう の せんせい'],
 ['II.1　My major is Japanese.','わたし の せんこう は にほんご です'],['II.2　I study at Nihon University.','わたし は にほんだいがく の がくせい です'],['II.3　Professor Yamashita teaches Japanese.','やましたせんせい は にほんご の せんせい です'],['II.4　Is Takeshi a Sakura University student?','たけしさん は さくらだいがく の がくせい です か'],['II.4　Yes, that’s right.','はい そう です']]))
wb('w4',19,'4 · Times and phone numbers','Answer いま なんじですか。 Include AM or PM. Then practice three fictional telephone numbers.',[
 ...[['05:00 PM','ごご ご じ'],['09:00 AM','ごぜん く じ'],['12:30 PM','ごご じゅうに じ はん'],['04:30 AM','ごぜん よ じ はん']].map(timeItem),...make(3,telephone)])
wb('w5',20,'5 · Personal questions','Use the profile of a fictional student. Compare your answer with one possible response.',[
 ['おなまえは？','さとう ゆいです。'],['おしごとは？','がくせいです。'],['なんねんせいですか。','にねんせいです。'],['なんさいですか。','じゅうきゅうさいです。'],['せんこうはなんですか。','えいごです。'],['でんわばんごうはなんばんですか。','に はち さん の きゅう ご よん なな です。']].map(([p,m])=>free(p,m)))
const scenes=['a · Waking up','b · Before eating','c · Evening encounter','d · Arriving home','e · Bedtime','f · Class introduction','g · Stepping on a foot','h · Getting directions','i · Leaving home','j · Meeting a neighbor','k · Waving goodbye']
wb('w6a',21,'6 A · Match the scene','For each of the eleven spoken phrases, choose the corresponding picture letter. Scene descriptions stand in for the drawings.',make(11,i=>listen('Phrase '+(i+1),scenes)),'W01-A')
wb('w6b',22,'6 B · City times','Enter the time you hear for each city, including AM or PM. Tokyo is the example at 8:00 AM.',splitWords('Paris Seoul New-York London Taipei Sydney').map(p=>listen(p.replace('-',' '))),'W01-B')
wb('w6c',22,'6 C · Phone numbers','Record the numbers given by the operator. The example for Suzuki is 51-6751.',['かわさき','リー','ウッズ','クマール'].map(p=>listen(p)),'W01-C')
wb('w6d',22,'6 D · Akira and Kate','Decide whether each detail agrees with their conversation.',['Akira is in his first year.','Akira attends the University of America.','Akira studies history.','Kate is in her second year.','Kate studies Japanese.'].map(p=>listen(p,['○ True','× False'])),'W01-D')
const kanaSets=[
 ['あいうえおかきくけこ','こい うえ おか あき いけ かく','koi ue oka aki ike kaku','kaku aki ue ike koi oka','au ie ai kao koe kiku','あう いえ あい かお こえ きく'],
 ['さしすせそたちつてと','あさ とち かたて すし きせつ そと','asa tochi katate sushi kisetsu soto','kisetsu soto katate tochi sushi asa','tasuke chikatetsu sekai kasa toshi asoko','たすけ ちかてつ せかい かさ とし あそこ'],
 ['なにぬねのはひふへほ','ひふ なにか ほね しぬ このは へた','hifu nanika hone shinu konoha heta','shinu hone nanika hifu heta konoha','fune hoshi hana heso nuno hiniku','ふね ほし はな へそ ぬの ひにく'],
 ['まみむめもやゆよ','まち みせ むね ゆめ もや よむ','machi mise mune yume moya yomu','mune mise moya yomu yume machi','mochi matsu kami oyu musume yoyaku','もち まつ かみ おゆ むすめ よやく'],
 ['らりるれろわをん','わらう よる きいろ はれ きをつけて しんり','warau yoru kiiro hare ki-o-tsukete shinri','yoru shinri hare ki-o-tsukete warau kiiro','wakaru rekishi me-o-samasu riron rainen hanei','わかる れきし めをさます りろん らいねん はんえい']]
kanaSets.forEach(([kana,j,r,opts,cues,a],i)=>wb('wk'+i,121+i,(i+1)+' · Hiragana '+kana[0]+'–'+kana.at(-1),'Trace each kana or write it from memory. Then match six readings and write six words.',[
 ...[...kana].map(prompt=>({prompt,draw:true})),...matchNames(j,r,opts),...splitWords(a).map((w,k)=>build('III.'+(k+1)+'　'+splitWords(cues)[k].replaceAll('-',' '),[...w].join(' ')))]))
const contrasts=[['かき かぎ','ぶんか ふんか','にんしん にんじん','けんぽう けんぼう'],['しょみ しゅみ','じんじゃ じんじょ','りよかん りょかん','きゃく きやく'],['さか さっか','いっさい いさい','あない あんない','ざっし ざし'],['おじさん おじいさん','さよなら さようなら','えいが えが','くうき くき']]
const dictations=[[2,2,3,4,4,6],[3,3,3,4,5,5],[4,3,3,4,4,3],[5,4,5,5,5,3]]
contrasts.forEach((set,i)=>{
 const page=126+Math.floor(i/2),title=['Voicing marks','Small や・ゆ・よ','Double consonants','Long vowels'][i]
 wb('wy'+(i*2+1),page,(i%2?'III':'I')+' · '+title,'Select the word you hear.',set.map((x,j)=>listen('Word '+(j+1),x.split(' '))),'WY-'+(i*2+1))
 wb('wy'+(i*2+2),page,(i%2?'IV':'II')+' · '+title+' dictation','Listen and type the missing words in hiragana.',dictations[i].map((n,j)=>listen('Word '+(j+1)+' · '+n+' kana')),'WY-'+(i*2+2))
})

