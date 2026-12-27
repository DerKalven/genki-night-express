function shoppingUnit({deck,scene,t,b,drills,choices,exact,trace,vocab,sound,k,w,split}){
deck(`これ||this one|これはペンです。|This is a pen.
それ||that one near you|それは？|And that one?
あれ||that one over there|あれも高いです。|That one is expensive too.
どれ||which one|どれですか。|Which one is it?
この||this …|この本です。|It’s this book.
その||that … near you|その時計です。|It’s that watch.
あの||that … over there|あの人はだれですか。|Who is that person?
どの||which …|どのかばんですか。|Which bag?
ここ||here|ここです。|It’s here.
そこ||there by you|そこです。|It’s there by you.
あそこ||over there|あそこは銀行です。|That’s a bank over there.
どこ||where|トイレはどこですか。|Where is the restroom?
誰|だれ|who|だれの本ですか。|Whose book is it?
おいしい||delicious|おいしいですね。|It’s good, isn’t it?
魚|さかな|fish|これは魚ですか。|Is this fish?
とんかつ||pork cutlet|とんかつをください。|A pork cutlet, please.
肉|にく|meat|肉じゃないです。|It isn’t meat.
メニュー||menu|メニューをどうぞ。|Here’s the menu.
野菜|やさい|vegetables|野菜もおいしいです。|The vegetables are good too.
傘|かさ|umbrella|私の傘です。|It’s my umbrella.
かばん||bag|かばんはどれですか。|Which one is the bag?
靴|くつ|shoes|その靴をください。|Those shoes, please.
財布|さいふ|wallet|財布はどこですか。|Where’s the wallet?
ジーンズ||jeans|このジーンズです。|These jeans.
自転車|じてんしゃ|bicycle|あれは私の自転車です。|That’s my bike.
新聞|しんぶん|newspaper|新聞をください。|A newspaper, please.
スマホ||smartphone|それはスマホです。|That’s a smartphone.
Tシャツ|ティーシャツ|T-shirt|このTシャツはいくらですか。|How much is this T-shirt?
時計|とけい|watch or clock|その時計は高いです。|That watch is expensive.
ノート||notebook|ノートもください。|A notebook too, please.
ペン||pen|だれのペンですか。|Whose pen is it?
帽子|ぼうし|hat|この帽子ですか。|This hat?
本|ほん|book|英語の本です。|It’s an English book.
銀行|ぎんこう|bank|銀行はそこです。|The bank is there.
コンビニ||convenience store|あそこはコンビニです。|That’s a convenience store.
トイレ||restroom|トイレはあそこです。|The restroom is over there.
図書館|としょかん|library|ここは図書館です。|This is the library.
郵便局|ゆうびんきょく|post office|郵便局はどこですか。|Where’s the post office?
イギリス||Britain|イギリスの時計です。|It’s a British watch.
韓国|かんこく|Korea|韓国の友達です。|A friend from Korea.
中国|ちゅうごく|China|中国の本です。|It’s a book from China.
英語|えいご|English|専攻は英語です。|My major is English.
経済|けいざい|economics|経済の先生です。|An economics instructor.
コンピューター||computer|私のコンピューターです。|That’s my computer.
ビジネス||business|専攻はビジネスです。|I major in business.
歴史|れきし|history|歴史の本です。|It’s a history book.
お母さん|おかあさん|mother|お母さんは先生ですか。|Is your mother a teacher?
お父さん|おとうさん|father|お父さんも先生ですか。|Is your father a teacher too?
いくら||how much|これはいくらですか。|How much is this?
円|えん|yen|百円です。|It’s one hundred yen.
高い|たかい|expensive or high|高いですね。|That’s expensive, isn’t it?
いらっしゃいませ||welcome to our shop|いらっしゃいませ。どうぞ。|Welcome. Come in.
お願いします|おねがいします|please, as a request|これをお願いします。|I’ll have this, please.
ください||please give me|あれをください。|I’d like that one over there.
じゃあ||well then|じゃあ、これをください。|In that case, I’ll take this.
どうぞ||here you are|これ、どうぞ。|Here you go.
どうも||thanks|あ、どうも。|Oh, thanks.`)
scene('market','At the flea market','Flea market','Asking the price','Mary compares prices at a flea market. Just as she chooses a watch, a stranger picks up a wallet from the ground.','Mary blows dust from a yellow cassette player while the vendor untangles a cord.',
[
  ["メアリー", "すみません。これはいくらですか。", "Excuse me. How much is this?"],
  ["店の人", "それは{三千円|さんぜんえん}です。", "That one costs 3,000 yen."],
  ["メアリー", "{高|たか}いですね。じゃあ、あの{時計|とけい}はいくらですか。", "That’s expensive, isn’t it? Then how much is that watch over there?"],
  ["店の人", "あれは{三千五百円|さんぜんごひゃくえん}です。", "That one over there costs 3,500 yen."],
  ["メアリー", "そうですか。あれも{高|たか}いですね。", "I see. That one’s expensive too, isn’t it?"],
  ["店の人", "これは{千八百円|せんはっぴゃくえん}ですよ。", "This one is 1,800 yen."],
  ["メアリー", "じゃあ、その{時計|とけい}をください。", "Then I’ll take that watch, please."],
  ["知らない人", "これはだれの{財布|さいふ}ですか。", "Whose wallet is this?"],
  ["メアリー", "わたしの{財布|さいふ}です。ありがとうございます。", "It’s my wallet. Thank you very much."]
],
'これ or この？','これ stands alone. この needs a noun right after it. If you hold a watch and ask これはいくらですか, the seller can point to the same watch and call it それ.','この{時計|とけい}はいくらですか。','How much is this watch?',['Which watch does Mary choose?',['¥3,500','¥1,800','¥3,000'],1,'The seller calls it これ. Mary calls it その時計.'])
scene('noodles','The plastic menu','Restaurant','Ordering food','Behind the glass, every dish looks real. Mary points to a dish and asks what it is.','Mary leans close to the restaurant window to study the model dishes.',
[
  ["店の人", "いらっしゃいませ。メニューをどうぞ。", "Welcome. Here’s the menu."],
  ["メアリー", "どうも。これは{何|なん}ですか。", "Thanks. What’s this?"],
  ["店の人", "どれですか。ああ、とんかつです。", "Which one? Oh, that’s tonkatsu."],
  ["メアリー", "とんかつ？　{魚|さかな}ですか。", "Tonkatsu? Is it fish?"],
  ["店の人", "いいえ、{魚|さかな}じゃないです。{肉|にく}です。おいしいですよ。", "No, it’s not fish. It’s meat. It’s delicious."],
  ["メアリー", "じゃあ、これをお{願|ねが}いします。", "Then I’ll have this one, please."],
  ["メアリー", "すみません。トイレはどこですか。", "Excuse me. Where’s the restroom?"],
  ["店の人", "あそこです。", "It’s over there."],
  ["メアリー", "ありがとうございます。", "Thank you very much."]
],
'Ordering with を','Name the item, mark it with を (pronounced o), and finish with ください or お願いします. Use どれ to ask which item someone means.','とんかつをお{願|ねが}いします。','The pork cutlet, please.',['What does Mary order?',['Fish','Vegetables','Pork cutlet'],2,'これ refers back to the とんかつ she pointed to.'],0)
t('food',69,'At the counter','Recognize the words on the menu.',vocab(13,19))
t('order',77,'Order lunch','Ask politely using the ending shown.',drills(`This one, please. Use お願いします.|これ を お願いします
That one by you, please. Use ください.|それ を ください
Fish, please. Use お願いします.|魚 を お願いします
Vegetables, please. Use ください.|野菜 を ください
What is this?|これ は 何 です か
Which one is it?|どれ です か
Where is the restroom?|トイレ は どこ です か`))
sound('C',31,'The restaurant bill',['すきやき','うどん','てんぷら'].map(j=>listen(j+' · How many yen?')).concat(['Sukiyaki contains fish.','Mary finds sukiyaki expensive.','They both order udon.'].map(j=>listen(j,['○ True','× False']))))
scene('watch','A second look','Watch stall','Numbers and yen','Mary checks the receipt. The seller’s voice comes back to her, one price at a time.','Mary’s face is reflected in the display glass above a yellow digital watch.',
[
  ["店の人", "これは{千八百円|せんはっぴゃくえん}です。", "This one is 1,800 yen."],
  ["メアリー", "あの{時計|とけい}は？", "What about that watch over there?"],
  ["店の人", "{三千五百円|さんぜんごひゃくえん}です。", "It’s 3,500 yen."]
],
'Counting in yen','Read from the largest place down. 百 and 千 usually stand alone for 100 and 1,000. Ten thousand is 一万. Listen for さんびゃく, ろっぴゃく, はっぴゃく, さんぜん and はっせん.','{三千六百円|さんぜんろっぴゃくえん}です。','It costs 3,600 yen.',['What did Mary pay?',['せんはっぴゃくえん','さんぜんえん','さんびゃくえん'],0,'千 is a thousand and 八百 adds eight hundred.'],2)
const prices=split(`470|よんひゃくななじゅう
853|はっぴゃくごじゅうさん
1300|せんさんびゃく
17000|いちまんななせん
3612|さんぜんろっぴゃくじゅうに
5198|ごせんひゃくきゅうじゅうはち
46900|よんまんろくせんきゅうひゃく
90210|きゅうまんにひゃくじゅう
303|さんびゃくさん
604|ろっぴゃくよん
79|ななじゅうきゅう
5281|ごせんにひゃくはちじゅういち
160|ひゃくろくじゅう
24000|にまんよんせん
3600|さんぜんろっぴゃく
1800|せんはっぴゃく
3500|さんぜんごひゃく
8000|はっせん
10000|いちまん
800|はっぴゃく`)
t('yen',68,'Prices out loud','Read the label aloud, then choose the matching amount.',prices.map(([n,r],i)=>{let opts=[1,3].map(j=>prices[(j+i)%prices.length][1]+'えん');opts.splice(i%3,0,r+'えん');return pick('¥'+n,opts,r+'えん')}))
b('num',25,'Hear the numbers','Read or play each number and enter digits.',prices.slice(0,8).map(([n,r])=>exact(r,n,'Digits')),w+'1')
b('num2',25,'Write the price','Write the number in hiragana. Include えん when you see ¥.',prices.slice(8).map(([n,r],i)=>exact((i<4?'':'¥')+n,r+(i<4?'':'えん'),'Hiragana only')))
sound('A',31,'Prices at the kiosk',Array.from({length:5},(_,i)=>listen('Item '+(i+1)+' · Record the product and its price, or ? if no price is given.')))
scene('umbrella','Under one awning','Market arcade','Objects and distance','A gust turns the shopping street into a river of umbrellas. Mary spots the same yellow cassette player in a familiar bag.','Mary closes her umbrella and notices a yellow player in Takeshi’s satchel.',
[
  ["メアリー", "そのかばんは、たけしさんのですか。", "Is that bag yours, Takeshi?"],
  ["たけし", "はい。この{傘|かさ}もわたしのです。", "Yes. This umbrella is mine too."],
  ["メアリー", "あれは{何|なん}ですか。", "What’s that over there?"],
  ["たけし", "あれは{銀行|ぎんこう}ですよ。", "That’s a bank over there."]
],
'Whose side is it on?','Use こ near you, そ near the listener, あ away from both, and ど for questions. Pair the stem with れ for things or の before a noun.','そのかばんはだれのですか。','Whose bag is that one near you?',['What does Takeshi own besides the bag?',['A bicycle','An umbrella','A bank'],1,'傘 means umbrella. も adds a second item.'],1)
t('pointer',69,'Pointing words','Choose a meaning for each form.',vocab(0,13))
t('things',70,'Inside the bag','Read everyday objects from the market.',vocab(19,33))
const obs=[['ペン','pen'],['本','book'],['靴','shoes'],['かばん','bag'],['傘','umbrella'],['時計','watch'],['ノート','notebook'],['帽子','hat'],['自転車','bicycle']]
const near=['in your hand','near the listener','across the street']
b('things2',26,'This, that, or that over there','Translate using a stand-alone pointing word. Use 私 for “my”.',obs.map(([j,e],i)=>build((i%3===0?'This':i%3===1?'That':'That over there')+' is my '+(e==='shoes'?'pair of shoes':e)+'.', ['これ','それ','あれ'][i%3]+' は 私 の '+j+' です')))
t('name',71,'Point to a specific item','Ask how much the named item costs.',obs.map(([j,e],i)=>build(e+' · '+near[i%3],['この','その','あの'][i%3]+' '+j+' は いくら です か')))
b('store',27,'A watch shop conversation','Fill in the missing word from the speaker’s perspective.',choices(`Customer holding a watch · ＿＿時計はいくらですか。|この|時計 needs a modifier.|これ|その
Clerk, pointing at the customer’s watch · ＿＿ですか。|それ|The watch is near the listener.|この|これ
Customer points across the room · ＿＿時計は？|あの|Both are far away.|あれ|その
Clerk asks “Which watch?” · ＿＿時計ですか。|どの|Use どの before a noun.|どれ|どこ
Customer points into the distance · ＿＿です。|あれ|Use a stand-alone pronoun.|あの|どれ
Clerk holds a different watch · ＿＿時計は千円です。|この|It is in the speaker’s hand.|その|あの
Customer chooses the clerk’s watch · じゃあ、＿＿時計をください。|その|The seller is holding it.|それ|この`))

scene('wallet','Another wallet','Lost property','Places and ownership','Mary has her own wallet safely zipped away. She spots a second one beside the cassette player. This one has a student ID inside.','A hand shields an open student wallet from the rain beside a yellow cassette player.',
[
  ["メアリー", "これはだれの{財布|さいふ}ですか。", "Whose wallet is this?"],
  ["店の人", "メアリーさんのですか。", "Is it yours, Mary?"],
  ["メアリー", "いいえ、わたしのじゃないです。あ、たけしさんのですよ。", "No, it isn’t mine. Oh, it’s Takeshi’s!"],
  ["店の人", "たけしさんはどこですか。", "Where’s Takeshi?"]
],
'だれの and どこ','だれの asks about an owner. If both speakers know the object, leave the noun after の unspoken. どこ asks for a location. Here, there and over there are ここ, そこ and あそこ.','たけしさんのです。','It’s Takeshi’s.',['Who owns this second wallet?',['Takeshi','Mary','The shopkeeper'],0,'たけしさんの stands for たけしさんの財布.'])
t('places',72,'Find the landmark','Read each location.',vocab(33,38))
t('location',73,'Directions in the rain','Ask where each place is.',words.slice(33,38).map(([j,r,m])=>build('Where is the '+m+'?',j+' は どこ です か')))
b('where',28,'Here, there and over there','Reply with a place word and です.', ['Takeshi, right beside you','Sora, by your listener','Robert, far from both','The library, across the river','The bank, by the listener','The post office, where you stand'].map((j,i)=>build(j,['ここ','そこ','あそこ','あそこ','そこ','ここ'][i]+' です')))
t('whose',74,'Ask about the owner','Use これは and name the object.',obs.map(([j,e])=>build('Whose '+e+'?','これ は だれ の '+j+' です か')))
b('owner',28,'Match each item to its owner','Use the clues and reply with the name plus のです.',obs.slice(0,6).map(([j],i)=>build('これはだれの'+j+'ですか。',['メアリーさん','ソラさん','たけしさん'][i%3]+' の です')),'','メアリー　ペン・かばん | ソラ　本・傘 | たけし　靴・時計')
scene('kiosk','Empty pockets','Information booth','も and negative statements','At the information booth, Takeshi empties his pockets. The clerk offers him the wrong wallet.','Takeshi checks his pocket while the clerk waits beside a black purse.',
[
  ["係の人", "この{財布|さいふ}ですか。", "Is it this wallet?"],
  ["たけし", "いいえ、それはわたしのじゃないです。", "No, that’s not mine."],
  ["係の人", "これは？", "And this one?"],
  ["たけし", "それもわたしのじゃないです。", "That one isn’t mine either."]
],
'Adding a second topic','Replace は with も when a second topic shares the same description. Use noun + じゃないです for a polite negative. With a negative, も often translates as “either.”','これも{魚|さかな}じゃないです。','This isn’t fish either.',['How many of the offered wallets are his?',['Two','One','Neither'],2,'も carries the negative over to the second wallet.'],3)
t('family',75,'Introductions at the booth','Read the countries, subjects and family words.',vocab(38,48))
t('same',75,'Shared details','Give the matching second statement with も.',drills(`Mary is a student. Sora is a student too.|ソラさん も 学生 です
I’m also a student.|私 も 学生 です
This is expensive too.|これ も 高い です
This book is expensive too.|この 本 も 高い です
That one over there is also a Japanese book.|あれ も 日本語 の 本 です`))
b('neg',29,'Correct the clerk','Use じゃないです. For “either”, replace は with も.',drills(`This isn’t a book.|これ は 本 じゃないです
That isn’t a newspaper either.|それ も 新聞 じゃないです
That over there isn’t a bank.|あれ は 銀行 じゃないです
I’m not a teacher.|私 は 先生 じゃないです
This isn’t my wallet.|これ は 私 の 財布 じゃないです
Takeshi isn’t a first-year student.|たけしさん は 一年生 じゃないです
My major isn’t economics. Start with 専攻.|専攻 は 経済 じゃないです
Sora is also an international student.|ソラさん も 留学生 です`))
b('self',30,'Answer for yourself','Give your own answer. Compare the form with the example.',split(`日本人ですか。|いいえ、日本人じゃないです。
二年生ですか。|はい、二年生です。
十九歳ですか。|いいえ、十九歳じゃないです。
専攻は経済ですか。|いいえ、歴史です。
お母さんは日本人ですか。|いいえ、日本人じゃないです。
お父さんは先生ですか。|はい、先生です。
この本はだれのですか。|私のです。
時計はいくらですか。|三千円です。`).map(([a,v])=>free(a,v)))
sound('B',31,'Meet Christy',['Is Christy American?','What is her major?','Is her father Japanese?','Is her mother Japanese?'].map(a=>listen(a+' · Answer in Japanese.')))
scene('receipt','A name on the tape','Listening booth','Katakana and name tags','A cassette in the bag carries a name in blocky katakana. Mary reads it twice before pressing play.','Mary holds a cassette up to the booth window while Takeshi untangles a cable.',
[
  ["メアリー", "このテープはだれのですか。", "Whose tape is this?"],
  ["店の人", "ロバートさんのです。", "It’s Robert’s."],
  ["メアリー", "あ、ロバートさんも{大学|だいがく}の{友達|ともだち}です。", "Oh, Robert’s a friend from university too."]
],
'Reading katakana','Use ー to hold the previous vowel for another beat. Small ッ gives the following consonant a beat of its own. In シ the two short strokes sit on the left. In ツ they sit at the top.','コーヒーとケーキ','Coffee and cake',['Whose name is on the cassette?',['ロバート','メアリー','ソラ'],0,'The long mark extends the バ sound in ロバート.'],4)
const rows=['アイウエオカキクケコ','サシスセソタチツテト','ナニヌネノハヒフヘホ','マミムメモヤユヨ','ラリルレロワヲン']
const loan=['アイス ケーキ ココア カード コーヒー','テスト タクシー チーズ シャツ チケット','ノート ナイフ ハンバーガー ホテル ビデオ','メニュー ミルク ゲーム タイヤ ヨガ','ラジオ テレビ レモン ワイン ペン']
const hira=j=>j.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
rows.forEach((row,i)=>{
 const name=row[0]+' – '+row.at(-1)
 t('glyph'+i,300,'Read katakana · '+name,'Give the matching hiragana. Keep ヲ distinct from オ.',[...row].map(j=>exact(j,hira(j),'Hiragana only')))
 b('pad'+i,128+i,'Handwriting · '+name,'Trace each model. Hide the guide to try again from memory.',trace(row))
 b('loan'+i,128+i,'Loanwords · '+name,'Change the spelling to katakana. Keep the long vowel marks.',loan[i].split(' ').map(j=>exact(hira(j),j,'Katakana only')))
})
t('names',302,'Names on the cases','Write these names in katakana.',split(`めありー|メアリー
ろばーと|ロバート
そら|ソラ
きゃしー|キャシー
みしぇる|ミシェル
じゃくそん|ジャクソン`).map(([a,v])=>exact(a,v,'Katakana only')))
t('tag',303,'Your name tag','Use a middle dot to separate given name and family name.',[free('Write your name in katakana.','メアリー・ハート')])
scene('reunion','Found you','Last train','ね, よ and reading','Under the tracks, Mary finally gets the wallet back to Takeshi. There’s just enough time for one more question.','Takeshi tucks the wallet into his jacket as Mary looks back beneath the tracks.',
[
  ["メアリー", "たけしさん！　これ、たけしさんの{財布|さいふ}ですね。", "Takeshi! This is your wallet, right?"],
  ["たけし", "はい！　どうもありがとうございます。", "Yes! Thank you so much."],
  ["メアリー", "テープもここですよ。", "The tape is here too."],
  ["たけし", "あ、メアリーさん。{週末|しゅうまつ}は……。", "Oh, Mary, about this weekend…"]
],
'Checking or telling','Add ね to invite agreement or confirm a hunch. Use よ to tell someone something they may not know. The difference matters even when the rest of the sentence is identical.','ここですよ。','It’s right here, you know.',['Which ending asks Takeshi to confirm ownership?',['よ','ね','も'],1,'ですね invites confirmation.'],5)
t('money',76,'Shopping expressions','Match these phrases to their meaning.',vocab(48,words.length))
t('ending',76,'What do they mean?','Choose ね for agreement or よ to give new information.', ['Confirm the owner · たけしさんのです＿','Point out a hidden price · 千円です＿','Agree about the cost · 高いです＿','Recommend the cutlet · おいしいです＿','Confirm the meeting place · ここです＿','Tell a lost visitor · 銀行はあそこです＿'].map((j,i)=>pick(j,['ね','よ'],i%2?'よ':'ね')))
t('read2',303,'Labels at lost property','Read each label, then identify the item or its owner.',choices(`Who owns the hat?|キャシー|The first line rules out Mary.|メアリー|ジャクソン
Where is the bicycle from?|Australia|オーストラリア means Australia.|America|France
Which language is the book in?|French|フランス語 is French.|Spanish|English
Where are the shoes from?|America|The speaker rules out Italy.|Italy|Japan
Whose book is it?|ミシェル|の marks the owner.|キャシー|メアリー`),'','これはメアリーさんの帽子じゃないです。キャシーさんのです。|この自転車はオーストラリアのです。|ミシェルさんの本はスペイン語の本じゃないです。フランス語の本です。|ジャクソンさんの靴はイタリアのじゃないです。アメリカのです。')
b('wrap',30,'A final exchange','Answer freely, then compare your choices.',[free('Ask a shopper whose wallet this is.','これはだれの財布ですか。'),free('Deny ownership and identify the owner.','私のじゃないです。たけしさんのです。'),free('Order two things in two sentences.','とんかつをください。野菜もお願いします。')])
return {title:'At the kiosk',grammar:'これ, だれの, も and ね',talk:[
  ["ユイ", "このノートはいくらですか。", "How much is this notebook?"],
  ["レン", "{三百円|さんびゃくえん}です。", "It’s 300 yen."],
  ["ユイ", "じゃあ、これをください。ペンもお{願|ねが}いします。", "Then I’ll take this one. A pen too, please."]
],
ask:`How much is the notebook?|¥300|三百 is さんびゃく.|¥3,000|¥30
What does Yui add?|A pen|も adds a second item.|A book|A watch`,
audio:`What is the first price?|¥3,000|さんぜんえん|¥300|¥3,500
What does Mary buy?|A watch|Listen for とけい.|A wallet|A book
What does a stranger find?|A wallet|さいふ means wallet.|Shoes|A hat`,
write:`Which reads “ticket”?|チケット|Small ッ marks the extra beat.|チケト|チケート
Which is “coffee”?|コーヒー|Both vowels are long.|コヒー|コーヒ
Which is 800 yen?|はっぴゃくえん|八百 has a small っ.|はちひゃくえん|はっせんえん`,
test:`Which watch? |どの時計|どの goes before a noun.|どれ時計|どこ時計
Whose? |だれの|の marks possession.|どこ|だれ
I’m also a student.|私も学生です|Replace は with も.|私は学生です|学生じゃないです
That one over there.|あれ|Far from both speakers.|これ|それ
Where is the bank?|銀行はどこですか|どこ asks about location.|銀行はだれですか|銀行はいくらですか`}
}
