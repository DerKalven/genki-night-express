function okinawaUnit(kit){
const {deck,scene,t,b,drills,choices,exact,vocab,sound,split}=kit
deck(`食べ物|たべもの|food|沖縄の食べ物が好きです。|I like Okinawan food.
飲み物|のみもの|drink|飲み物はいかがですか。|Would you like a drink?
果物|くだもの|fruit|果物を食べます。|I eat fruit.
休み|やすみ|day off, break|あしたは休みです。|I’m off tomorrow.
旅行|りょこう|trip|楽しい旅行でした。|It was a fun trip.
海|うみ|sea|海で泳ぎました。|I swam in the sea.
サーフィン||surfing|サーフィンをしましょう。|Let’s go surfing.
お土産|おみやげ|souvenir|これ、お土産です。|Here’s a souvenir.
バス||bus|バスに乗ります。|I’ll take the bus.
天気|てんき|weather|いい天気ですね。|Nice weather, isn’t it?
宿題|しゅくだい|homework|宿題をやりました。|I did my homework.
テスト||test|テストはどうでしたか。|How was the test?
誕生日|たんじょうび|birthday|今日は僕の誕生日です。|Today is my birthday.
部屋|へや|room|静かな部屋です。|It’s a quiet room.
僕|ぼく|I, often used by men|僕も行きます。|I’ll go too.
Lサイズ|エルサイズ|size large|Lサイズはありますか。|Do you have a large?
新しい|あたらしい|new|新しい本です。|It’s a new book.
古い|ふるい|old, for things|古いホテルでした。|It was an old hotel.
暑い|あつい|hot weather|今日は暑いです。|It’s hot today.
寒い|さむい|cold weather|昨日は寒かったです。|It was cold yesterday.
熱い|あつい|hot to the touch|このお茶は熱いです。|This tea is hot.
忙しい|いそがしい|busy|今週は忙しいです。|I’m busy this week.
大きい|おおきい|big|大きい魚がいます。|There’s a big fish.
小さい|ちいさい|small|小さい店です。|It’s a small store.
面白い|おもしろい|interesting|面白い映画でした。|It was an interesting movie.
つまらない||boring|授業はつまらなかったです。|Class was boring.
やさしい||easy or kind|やさしい先生です。|A kind teacher.
難しい|むずかしい|difficult|難しいテストでした。|It was a difficult test.
かっこいい||cool, good-looking|あの人はかっこいいです。|That person is good-looking.
怖い|こわい|scary|怖い映画を見ました。|I saw a scary movie.
楽しい|たのしい|fun|旅行は楽しかったです。|The trip was fun.
安い|やすい|inexpensive|この店は安いです。|This store is inexpensive.
好き|すき|like|海が好きです。|I like the sea.
嫌い|きらい|dislike|魚が嫌いです。|I dislike fish.
大好き|だいすき|love, really like|音楽が大好きです。|I love music.
大嫌い|だいきらい|hate, strongly dislike|テストが大嫌いです。|I hate tests.
きれい||beautiful or clean|きれいな海です。|It’s a beautiful sea.
元気|げんき|healthy, energetic|お元気ですか。|How are you?
静か|しずか|quiet|ここは静かです。|It’s quiet here.
にぎやか||lively|にぎやかな町です。|It’s a lively town.
暇|ひま|free, with time to spare|今、暇ですか。|Are you free now?
泳ぐ|およぐ|swim|一緒に泳ぎましょう。|Let’s swim together.
聞く|きく|ask someone|先生に聞きます。|I’ll ask the teacher.
乗る|のる|ride, get on|電車に乗りました。|I took a train.
やる||do|あしたやります。|I’ll do it tomorrow.
出かける|でかける|go out|よく出かけますか。|Do you go out often?
一緒に|いっしょに|together|一緒に行きませんか。|Would you like to go together?
すごく||extremely, really|すごくきれいでした。|It was really beautiful.
大丈夫|だいじょうぶ|okay, all right|大丈夫ですよ。|You’ll be fine.
とても||very|とても楽しかったです。|It was a lot of fun.
どんな||what kind of|どんな町ですか。|What kind of town is it?
枚|まい|counter for flat things|二枚ください。|Two, please.`)
Object.assign(unitReadings,{Lさいず:'えるさいず',lさいず:'えるさいず',沖縄:'おきなわ',昨日:'きのう',明日:'あした',町:'まち',高い:'たかい',良い:'いい',良く:'よく',良かった:'よかった',格好:'かっこう',映画:'えいが',店:'みせ',写真:'しゃしん',音楽:'おんがく',魚:'さかな',犬:'いぬ',猫:'ねこ',公園:'こうえん',茶:'ちゃ',電車:'でんしゃ',行き:'いき',泳ぎ:'およぎ',乗り:'のり',出かけ:'でかけ',聞き:'きき',撮り:'とり',読み:'よみ',帰り:'かえり',飲み:'のみ',食べ:'たべ',買い:'かい',見ま:'みま',来ま:'きま',勉強:'べんきょう',持ち:'もち',手伝い:'てつだい',窓:'まど',開け:'あけ',一枚:'いちまい',二枚:'にまい',三枚:'さんまい',四枚:'よんまい',五枚:'ごまい',六枚:'ろくまい',七枚:'ななまい',八枚:'はちまい',九枚:'きゅうまい',十枚:'じゅうまい',何枚:'なんまい',切符:'きっぷ',千八百円:'せんはっぴゃくえん',山:'やま',川:'かわ',優しい:'やさしい',易しい:'やさしい',綺麗:'きれい',賑やか:'にぎやか',人:'ひと',日本人:'にほんじん',面白:'おもしろ',夏:'なつ',冬:'ふゆ'})
scene('beach5','The first wave','Okinawa · At the beach','Describing the sea','The morning ferry has barely docked. Ken is ready for a swim. Robert already has a plan for tomorrow.','Ken tests the surf with one foot while Robert empties a shoe on the seawall.',turns(`ロバート~いい{天気|てんき}ですね。~Nice weather, isn’t it?
けん~そうですね。でも、ちょっと{暑|あつ}いですね。~It is. But it’s a little hot, isn’t it?
ロバート~ええ。わあ、きれいな{海|うみ}！~Yeah. Wow, what a beautiful sea!
けん~{泳|およ}ぎましょう。~Let’s go for a swim.
けん~ロバートさんはどんなスポーツが{好|す}きですか。~Robert, what kind of sports do you like?
ロバート~サーフィンが{好|す}きです。あした{一緒|いっしょ}にやりましょうか。~I like surfing. Shall we go surfing together tomorrow?
けん~でも、{難|むずか}しくないですか。~But isn’t it difficult?
ロバート~{大丈夫|だいじょうぶ}ですよ。~You’ll be fine.`),'Two kinds of adjectives','An い-adjective keeps its final い before a noun. A な-adjective needs な there. Although きれい ends in the sound い, it belongs to the な group.','きれいな{海|うみ}ですね。','What a beautiful sea.',['What does Robert suggest for tomorrow?',['A swim','Surfing','A bus tour'],1,'He says サーフィン, then あした一緒にやりましょうか.'])
scene('shirts5','Two in large','Souvenir stall','Counting flat objects','A fish print catches Robert’s eye. Listen for the price of one shirt and the number he orders.','Robert checks the size of a fish-print shirt as the vendor folds a matching one.',turns(`ロバート~すみません、このＴシャツは、いくらですか。~Excuse me, how much is this T-shirt?
店の人~{千八百円|せんはっぴゃくえん}です。~It’s 1,800 yen.
ロバート~あのう、Ｌサイズがありますか。~Um, do you have it in a large?
店の人~はい、ありますよ。~Yes, we do.
ロバート~じゃ、Ｌサイズを{二枚|にまい}ください。~Then I’ll take two in large, please.`),'Number + 枚','Use 枚 for thin, flat things such as shirts, tickets and photos. Place the count after を and before the verb. Ask how many with 何枚.','{写真|しゃしん}を{三枚|さんまい}{撮|と}りました。','I took three photos.',['How much do the two shirts cost altogether?',['¥1,800','¥3,800','¥3,600'],2,'Two shirts at ¥1,800 each cost ¥3,600.'])
scene('gift5','One question too many','Back on campus','Past descriptions','Robert brings a souvenir home. Takeshi has plenty of questions about the trip, until Robert asks one of his own.','Takeshi looks away while folding his souvenir shirt as Robert waits for an answer.',turns(`たけし~ロバートさん、{旅行|りょこう}は{楽|たの}しかったですか。~Robert, did you enjoy your trip?
ロバート~ええ、{沖縄|おきなわ}の{海|うみ}はすごくきれいでしたよ。~Yes, the sea in Okinawa was absolutely beautiful!
たけし~よかったですね。ぼくも{海|うみ}が{大好|だいす}きです。ホテルは{高|たか}かったですか。~That’s great. I love the sea, too. Was the hotel expensive?
ロバート~いいえ、あまり{高|たか}くなかったです。これ、おみやげです。~No, it wasn’t very expensive. Here’s a souvenir for you.
たけし~ありがとう。~Thanks.
ロバート~たけしさんのデートはどうでしたか。~How was your date, Takeshi?
たけし~……~…`),'How was it?','For an い-adjective, replace い with かったです. For a past negative use くなかったです. For a な-adjective use でした or じゃなかったです. あまり softens a negative.','ホテルはあまり{高|たか}くなかったです。','The hotel wasn’t very expensive.',['What makes Takeshi go quiet?',['A question about his date','The price of the hotel','A missing souvenir'],0,'Remember the two different meeting places in Unit 4.'],3)
t('nouns',130,'Packing for Okinawa','Food, travel, school and everyday life.',vocab(0,16))
t('clothes',138,'At the souvenir counter','Use the counter for flat objects.',drills(`Two large ones, please.|Lサイズ を 二枚 ください|The count goes after を.|エルサイズを二枚ください
Three tickets, please.|切符 を 三枚 ください|Use 枚 for tickets.
I bought one T-shirt.|Tシャツ を 一枚 買いました|One is いちまい.
I took four photos.|写真 を 四枚 撮りました|Four is よんまい.
How many photos did you take?|写真 を 何枚 撮りました か|How many flat things is なんまい.|写真は何枚撮りましたか
It’s 1,800 yen.|千八百円 です|八百 is はっぴゃく.|1800円です`))
t('count',138,'Count to ten','Write each whole count in hiragana.',Array.from('一二三四五六七八九十',(j,i)=>exact(j+'枚',unitReadings[j+'枚'],'Hiragana only')))
scene('hotel5','A room with a view','From Robert’s camera · Hotel','Present forms','Rewind to check-in. The fan rattles, the TV is ancient and Ken can see the sea.','Ken sits in front of a fan while Robert tries the coin slot on the massage chair.',turns(`けん~この{部屋|へや}は{大|おお}きいですね。~This room is big, isn’t it?
ロバート~ええ。でも、テレビは{古|ふる}いですね。~Yes. But the TV is old, isn’t it?
けん~ここは{静|しず}かですか。~Is it quiet here?
ロバート~いいえ、あまり{静|しず}かじゃないです。~No, it’s not very quiet.`),'Present negatives','For い-adjectives, drop い and add くないです. For な-adjectives add じゃないです. The negative of いい is よくないです.','この{部屋|へや}は{大|おお}きくないです。','This room isn’t big.',['What is old?',['The room','The television','A bus'],1,'テレビは古いですね describes the television.'],2)
const adjectives=words.slice(16,41).concat([['いい','いい','good'],['高い','たかい','expensive']]).map(([j,r,m],i)=>{
 const na=i>=16&&i<=24,stem=j.endsWith('いい')?j.slice(0,-2)+'よ':j.slice(0,-1)
 if(!na&&/[一-龯]/.test(stem))unitReadings[stem]=r.slice(0,-1)
 const forms=na?[j+'です',j+'じゃないです',j+'でした',j+'じゃなかったです']:[j+'です',stem+'くないです',stem+'かったです',stem+'くなかったです']
 return {j,r,m,na,forms}
})
const lookup=j=>adjectives.find(a=>a.j===j)
const inflect=(js,forms)=>js.split(' ').flatMap(j=>forms.map(n=>{
 const a=lookup(j),v=a.forms[n],s=['nonpast affirmative','nonpast negative','past affirmative','past negative'][n]
 const alts=n%2?(a.na?[j+(n===1?'じゃありません':'じゃありませんでした'),v.replace('じゃ','では'),j+(n===1?'ではありません':'ではありませんでした')]:[v.replace(/くな(い|かった)です$/,n===1?'くありません':'くありませんでした')]):[]
 return {prompt:j+' · '+a.m+' · '+s,answer:v,acceptReading:true,hint:'Type the polite form in Japanese.',help:(a.na?'な':'い')+' adjective · '+a.forms.join(' / '),alts}
}))
t('adjectiveDeck',131,'Words for a first impression','Match each adjective to its meaning.',vocab(16,41))
t('classify',132,'Which family?','Which pattern does the adjective use?',adjectives.map(({j,m,na})=>pick(j+' · '+m,['い','な'],na?'な':'い',j+(na?'な':'')+' + noun')))
b('present',50,'Describe the room','Type the polite positive and negative forms. Include です where needed.',inflect('大きい 高い 怖い 面白い 古い いい 静か きれい 元気 好き 嫌い にぎやか',[0,1]))
b('questions',51,'First impressions','Answer in a complete sentence. Vary affirmative and negative answers.',freePairs(`今、忙しいですか。|いいえ、あまり忙しくないです。
あなたの町はにぎやかですか。|はい、とてもにぎやかです。
日本語は難しいですか。|はい、ちょっと難しいです。
今日は暑いですか。|いいえ、今日は寒いです。
あなたの部屋は大きいですか。|いいえ、大きくないです。
週末は暇ですか。|はい、暇です。`))
sound('A',58,'Apartment hunting',[listen('How old is the building?',['新しい','古い']),...['きれいですか。','静かですか。','部屋は大きいですか。','部屋がたくさんありますか。'].map(p=>listen(p,['はい','いいえ'])),listen('What is the rent?',['90,400円','94,000円'])])
scene('surf5','One more try','On the water','Irregular forms','Ken’s first ride lasts a few seconds. His second attempt starts with a question.','Ken catches his breath on the yellow board while Robert steadies it.',turns(`ロバート~どうでしたか。~How was it?
けん~{怖|こわ}かったです。でも、{楽|たの}しかったです。~It was scary. But it was fun.
けん~もう{一度|いちど}やりましょうか。~Shall we try again?
ロバート~ええ、やりましょう！~Yes, let’s!`),'いい changes to よい before endings','Remember the sequence いいです, よくないです, よかったです, よくなかったです. The same change occurs inside かっこいい.','{天気|てんき}はよかったです。','The weather was good.',['How did Ken feel?',['Scared but happy','Bored','Too tired to try again'],0,'怖かった and 楽しかった are both in the past.'])
b('fourForms',52,'Four ways to describe it','Type a complete polite predicate. Pay attention to time and polarity.',inflect('新しい 忙しい 寒い 難しい 小さい いい 暇 にぎやか 好き きれい',[0,1,2,3]))
t('morePast',134,'The next morning','Retell yesterday’s experiences in the past.',inflect('暑い 楽しい 怖い かっこいい 安い 静か 高い 面白い',[2,3]))
b('yesterday',53,'Looking back','Describe yesterday in Japanese.',freePairs(`昨日の天気はどうでしたか。|あまりよくなかったです。
昨日は暇でしたか。|いいえ、忙しかったです。
先週のテストはどうでしたか。|難しかったです。
最後に見た映画はどうでしたか。|とても面白かったです。
旅行は楽しかったですか。|はい、すごく楽しかったです。`))

scene('market5','The guardian lions','Market arcade','Modifying nouns','Imagine Mary and Takeshi on a trip of their own. At a market, she spots two ceramic shisa, the guardian lions of Okinawa. Which one will she pick?','Mary opens her purse while the vendor wraps a small shisa beside a larger one.',turns(`たけし~どんなお{土産|みやげ}を{買|か}いますか。~What kind of souvenir are you going to buy?
メアリー~この{小|ちい}さいシーサーはどうですか。~How about this little shisa?
たけし~いいですね。きれいな{色|いろ}ですね。~I like it. What a beautiful color!
メアリー~じゃ、これをください。~Then I’ll take this one, please.`),'どんな + noun','Ask about qualities with どんな. Answer with an adjective directly before the noun. Choose 静かな町 for a quiet town or 小さい町 for a small town.','どんな{町|まち}ですか。にぎやかな{町|まち}です。','What kind of town is it? It’s lively.',['What does Mary choose?',['A shirt','A little shisa','A photograph'],1,'小さい describes the shisa.'])
const mods=split(`a new hotel|新しい|ホテル
an old book|古い|本
a big room|大きい|部屋
a small shop|小さい|店
a scary movie|怖い|映画
a fun trip|楽しい|旅行
a difficult test|難しい|テスト
an interesting book|面白い|本
a beautiful sea|きれい|海
a quiet room|静か|部屋
a lively town|にぎやか|町
a healthy person|元気|人
a favorite food|好き|食べ物
a good teacher|いい|先生`)
b('counter',54,'Count the souvenirs','Write only the count, using 枚.',[1,2,3,4,5,6,7,8,9,10].map((v,i)=>({prompt:v+' '+['shirt','tickets','photos','postcards','shirts','photos','tickets','postcards','photos','shirts'][i],answer:'一二三四五六七八九十'[i]+'枚',acceptReading:true,alts:[v+'枚'],hint:'Hiragana or kanji'})))
b('modify',54,'Describe the noun','Write just the noun phrase.',mods.map(([m,j,n])=>build(m,j+(lookup(j).na?' な ':' ')+n,lookup(j).na?'Add な before a noun.':'Keep the final い.')))
t('kinds',135,'Ask about a place','Ask a どんな question.',drills(`What kind of town is it?|どんな 町 です か|どんな goes before the noun.
What kind of person is she? Omit the subject.|どんな 人 です か|Use 人.
What kind of hotel was it?|どんな ホテル でした か|It’s in the past.
What kind of movies do you like?|どんな 映画 が 好き です か|Mark the thing liked with が.
What kind of music do you like?|どんな 音楽 が 好き です か|音楽 means music.`))
sound('B',58,'The dating show',['吉田さん','川口さん','中山さん'].flatMap(n=>[listen(n+' · What kind of person do they like?'),listen(n+' · What do they do on days off?')]).concat(listen('Who does Suzuki choose?',['吉田さん','川口さん','中山さん'])))
scene('reef','Through the glass','Aquarium tunnel','Likes and dislikes','On their imagined outing, Mary and Takeshi stop at the aquarium. A sea turtle glides past the glass.','A sea turtle glides overhead as Mary and Takeshi watch in the aquarium tunnel.',turns(`メアリー~たけしさんは{魚|さかな}が{好|す}きですか。~Takeshi, do you like fish?
たけし~ええ。メアリーさんは？~Yes. How about you, Mary?
メアリー~{私|わたし}はウミガメが{大好|だいす}きです。~I love sea turtles.
たけし~あっ、あそこにいますよ！~Oh, there’s one over there!`),'は marks the person, が marks the preference','好き and 嫌い behave like な-adjectives. Name the person with は and what they like or dislike with が. 大好き expresses a stronger feeling.','{私|わたし}は{海|うみ}が{大好|だいす}きです。','I love the sea.',['What does Mary love?',['Sea turtles','Surfing','Music'],0,'ウミガメ is a sea turtle.'],1)
t('verbs',131,'On the move','Recognize the verbs, adverbs and counter.',vocab(41,words.length))
b('tastes',55,'Say what you like','Omit the subject unless a name is given.',drills(`I like music.|音楽 が 好き です|好き takes が.
I love the sea.|海 が 大好き です|Use 大好き for love.
I dislike fish.|魚 が 嫌い です|Use 嫌い.
I hate tests.|テスト が 大嫌い です|Use 大嫌い.
I don’t like homework very much.|宿題 が あまり 好き じゃないです|あまり goes with the negative.|あまり宿題が好きじゃないです|宿題はあまり好きじゃないです
Robert likes surfing.|ロバートさん は サーフィン が 好き です|Name the person first.|ロバートはサーフィンが好きです
Do you like sports?|スポーツ が 好き です か|Use が for the thing liked.|スポーツは好きですか
What kind of food do you like?|どんな 食べ物 が 好き です か|どんな comes before 食べ物.`))
b('favorites',55,'Your own favorites','Answer in Japanese.',freePairs(`どんなスポーツが好きですか。|テコンドーが好きです。
どんな映画が好きですか。|面白い映画が好きです。
どんな食べ物が嫌いですか。|辛い食べ物が嫌いです。
子供の時、何が大好きでしたか。|猫が大好きでした。`))
sound('C',58,'Mary and Takeshi’s tastes',['メアリー','たけし'].flatMap(x=>['J-pop','Rock','Classical music','Anime','Horror movies'].map(y=>listen(x+' · '+y,['大好き','好き','嫌い','大嫌い','No clear preference stated']))))
scene('peak5','Above the harbor','Mountain trail','Suggestions and offers','Back in Robert’s travel album, the trail runs steeply uphill. At the lookout, Robert sets down his water bottle and reaches for the camera.','Robert untangles his camera strap as two travelers reach the lookout.',turns(`ロバート~ここで{休|やす}みましょう。~Let’s rest here.
けん~ええ。すごくきれいですね。~Yes. It’s really beautiful, isn’t it?
ロバート~{写真|しゃしん}を{撮|と}りましょうか。~Shall I take a picture for you?
けん~お{願|ねが}いします。~Yes, please.`),'ましょう and ましょうか','Replace ます with ましょう to suggest doing something together. Add か to ask for agreement. When the action helps the listener, ましょうか can offer to do it for them.','かばんを{持|も}ちましょうか。','Shall I carry your bag?',['What does Robert offer?',['A bus ride','A drink','To take a photo'],2,'The action is 写真を撮る.'])
t('travel',136,'On the road','Choose the particle that fits the verb.',choices(`バス＿乗ります。|に|Mark the vehicle you board.|を|が
海＿泳ぎます。|で|Mark where you swim.|に|を
先生＿聞きます。|に|Mark the person you ask.|が|で
宿題＿やります。|を|Homework is the object.|に|が
友達＿出かけます。|と|Mark your companion.|を|が
沖縄＿行きます。|に|Mark the destination.|が|で
旅行＿好きです。|が|Mark what you like.|で|を
きれい＿山ですね。|な|きれい needs な before a noun.|の|い`))
b('offers',56,'Shall we? Shall I?','Finish suggestions with ましょう and offers or questions with ましょうか.',drills(`Let’s swim together.|一緒に 泳ぎましょう|泳ぎます becomes 泳ぎましょう.
Let’s take the bus.|バス に 乗りましょう|Mark the bus with に.
Let’s go out tomorrow.|明日 出かけましょう|出かけます becomes 出かけましょう.
Let’s ask the teacher.|先生 に 聞きましょう|聞く means ask here.
Let’s eat together.|一緒に 食べましょう|Keep the stem 食べ.
Shall we go surfing?|サーフィン を しましょう か|Ask for agreement.|サーフィンをやりましょうか
Shall I carry your bag?|かばん を 持ちましょう か|Use 持つ.
Shall I open the window?|窓 を 開けましょう か|Use 開ける.
Shall I take a picture?|写真 を 撮りましょう か|Use 撮る.
Shall I help?|手伝いましょう か|Use 手伝う.`))
b('best',57,'Your best trip','Use your answers to build a short travel story.',freePairs(`どこに行きましたか。|沖縄に行きました。
だれと行きましたか。|友達と行きました。
天気はどうでしたか。|暑かったですが、いい天気でした。
何をしましたか。|海で泳ぎました。山にも行きました。
食べ物はどうでしたか。|とてもおいしかったです。
Combine the details into a short story. Include one negative.|友達と沖縄に行きました。海で泳ぎました。ホテルは高くなかったです。楽しい旅行でした。`))
scene('letter5','Two postcards','Vienna and Okinawa · Reading studio','Travel writing','Mary reads a message from Moe in Vienna and a postcard Robert sent home from Okinawa. Read both to find out how their trips differ.','Mary reads two postcards by the harbor at dusk.',turns(`もえ~{今|いま}、ウィーンにいます。~I’m in Vienna now.
もえ~ここはちょっとさむいです。~It’s a little cold here.
ロバート~{今|いま}、{私|わたし}はおきなわにいます。~I’m in Okinawa now.
ロバート~ここはあついですが、いい{天気|てんき}です。~It’s hot here, but the weather is good.`),'Joining two thoughts with が','At the end of a polite clause, が can connect contrasting thoughts. Keep the tense of each clause. Open a postcard with お元気ですか and sign off with お元気で.','{山|やま}は{高|たか}かったですが、とてもきれいでした。','The mountain was high, but it was beautiful.',['Which writer mentions cold weather?',['Robert','Moe','Both'],1,'さむい is cold weather.'],4)
kanjiLab(kit,312,137,'山川元気天私今田女男見行食飲',`山|やま|mountain
川|かわ|river
元気|げんき|healthy
天気|てんき|weather
私|わたし|I
今|いま|now
今日|きょう|today
田んぼ|たんぼ|rice field
山田|やまだ|Yamada
女の人|おんなのひと|woman
男の人|おとこのひと|man
見る|みる|see
行く|いく|go
食べる|たべる|eat
飲む|のむ|drink
食べ物|たべもの|food
飲み物|のみもの|beverage
今月|こんげつ|this month
女の子|おんなのこ|girl
男の子|おとこのこ|boy`)
t('loans',315,'Café vocabulary','Write the word in katakana. Include long vowel marks.',split(`Vienna|ウィーン
coffee|コーヒー
concert|コンサート
classical music|クラシック
café|カフェ
cake|ケーキ`).map(([a,v])=>exact(a,v,'Katakana only')))
t('vienna',315,'Moe in Vienna','Decide whether the text supports each detail.',choices(`Is Vienna a beautiful city?|Yes|とてもきれいなまち describes Vienna.|No
Was the castle new?|No|ふるかった means it was old.|Yes
Did she take many photos?|Yes|たくさんしゃしんをとりました confirms it.|No
Does she mention going to the ballet?|No|She mentions a classical concert.|Yes
Does she say she drinks beer every day?|No|She names coffee.|Yes
Does she eat cake?|Yes|ケーキも食べます adds cake.|No
Does she name McDonald’s?|No|She talks about cafés.|Yes`),'Y05-1','今、ウィーンにいます。ここはちょっとさむいです。ウィーンはとてもきれいなまちです。|きのうはおしろを見ました。ふるかったですが、とてもきれいでした。たくさんしゃしんをとりました。|よるはクラシックのコンサートに行きました。よかったです。|ウィーンにはカフェがたくさんあります。まいにちカフェでコーヒーを飲みます。ケーキも食べます。すごくおいしいです。')
t('postcard',316,'Robert writes home','Use yesterday and today to separate the two outings.',choices(`Where is Robert?|Okinawa|おきなわ is Okinawa.|Vienna|Kyoto
What is the weather like?|Hot but fine|あついですが introduces a contrast.|Cold and wet|Windy
What did he do yesterday?|Swam with a friend|きのう introduces the swim.|Hiked|Went shopping
Where did he go today?|To a mountain|山 means mountain.|To a concert|To a castle
Who went with him today?|A Japanese man and a Mexican woman|男の人 and 女の人 identify the two people.|Two Japanese men|His mother
What does he love about Okinawa?|The food|食べものもだいすきです adds the food.|The buses|The cafés
When did he write?|September 9|九月九日 gives the date.|July 9|September 7`),'Y05-2','おかあさん、お元気ですか。今、私はおきなわにいます。ここはあついですが、いい天気です。|きのうはともだちといっしょにうみでおよぎました。今日は日本人の男の人とメキシコ人の女の人と山に行きました。たいへんでしたが、とてもきれいでした。たのしいりょこうです。おきなわの食べものもだいすきです。|では、お元気で。九月九日　ロバート・スミス')
t('writeHome',317,'Send a postcard','Use a fictional address for practice. Start with the postal code, then go from the largest area to the smallest. Add 様 after the recipient’s name.',freePairs(`Write a sample address and recipient.|〒100-0001　東京都千代田区千代田一丁目二番三号　山田花子様
Greet your reader and describe the weather.|お元気ですか。今、京都にいます。ここはちょっと寒いです。
Write about two outings and sign off with a date and name.|昨日はお寺に行きました。今日は川で泳ぎました。とても楽しかったです。では、お元気で。八月五日　けん`))
return {title:'A quiet café',grammar:'Adjectives and invitations',writing:'Travel kanji',links:['modify','counter','fourForms','present','yesterday','modify','tastes','offers','best'],talk:turns(`ユイ~どんなカフェが{好|す}きですか。~What kind of cafés do you like?
けん~{静|しず}かなカフェが{好|す}きです。~I like quiet cafés.
ユイ~じゃ、あのカフェに{行|い}きましょうか。~Then shall we go to that café over there?
けん~ええ、{行|い}きましょう。~Yes, let’s go.`),
ask:`What does Ken prefer?|Quiet cafés|静かな describes the café.|Lively cafés|Old cafés
What does Yui suggest?|Going to the café over there|あの points to a place away from both speakers.|Swimming|Going home`,
audio:`How does Ken describe the weather?|A little hot|Listen for ちょっと暑い.|A little cold|Very cold
What sport does Robert like?|Surfing|サーフィンが好きです states a preference.|Tennis|Baseball
What worries Ken?|The difficulty|難しくないですか means isn’t it difficult?|The cost|The hotel`,
write:`Read 今.|いま|Now.|きょう|こんげつ
Read 元気.|げんき|Well or energetic.|てんき|けんき
Read 川.|かわ|River.|やま|そら
Which means food?|食べ物|From 食べる.|飲み物|天気`,
test:`Which means a quiet town?|静かな町|静か needs な.|静か町|静かい町
Past of いいです?|よかったです|Use よ before endings.|いいでした|いかったです
Polite past negative of 高い?|高くなかったです|Replace い with くなかったです.|高いじゃなかったです|高くないでした
魚＿好きです。|が|Mark what you like.|を|で
Two tickets, please.|切符を二枚ください。|Use 枚 for flat objects.|切符を二人ください。|切符を二時ください。
Which is an offer?|持ちましょうか。|Shall I carry it?|持ちました。|持ちませんでした。`}
}
