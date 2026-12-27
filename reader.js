// Dictionary senses from each unit, in order of introduction.
const dialogueLexicon = [
[["学生","がくせい","student"],["先生","せんせい","teacher"],["大学","だいがく","university"],["名前","なまえ","name"],["日本語","にほんご","Japanese language"],["専攻","せんこう","major"],["留学生","りゅうがくせい","international student"],["一年生","いちねんせい","first-year student"],["友達","ともだち","friend"],["今","いま","now"],["何時","なんじ","what time"],["半","はん","half past"],["英語","えいご","English language"],["日本人","にほんじん","Japanese person"],["大学生","だいがくせい","university student"],["電話番号","でんわばんごう","phone number"],["高校生","こうこうせい","high school student"],["二年生","にねんせい","second-year student"]],
[["これ","これ","this one"],["それ","それ","that one near you"],["あれ","あれ","that one over there"],["どれ","どれ","which one"],["この","この","this …"],["その","その","that … near you"],["あの","あの","that … over there"],["どの","どの","which …"],["ここ","ここ","here"],["そこ","そこ","there by you"],["あそこ","あそこ","over there"],["どこ","どこ","where"],["誰","だれ","who"],["おいしい","おいしい","delicious"],["魚","さかな","fish"],["とんかつ","とんかつ","pork cutlet"],["肉","にく","meat"],["メニュー","メニュー","menu"],["野菜","やさい","vegetables"],["傘","かさ","umbrella"],["かばん","かばん","bag"],["靴","くつ","shoes"],["財布","さいふ","wallet"],["ジーンズ","ジーンズ","jeans"],["自転車","じてんしゃ","bicycle"],["新聞","しんぶん","newspaper"],["スマホ","スマホ","smartphone"],["Tシャツ","ティーシャツ","T-shirt"],["時計","とけい","watch or clock"],["ノート","ノート","notebook"],["ペン","ペン","pen"],["帽子","ぼうし","hat"],["本","ほん","book"],["銀行","ぎんこう","bank"],["コンビニ","コンビニ","convenience store"],["トイレ","トイレ","restroom"],["図書館","としょかん","library"],["郵便局","ゆうびんきょく","post office"],["イギリス","イギリス","Britain"],["韓国","かんこく","Korea"],["中国","ちゅうごく","China"],["英語","えいご","English"],["経済","けいざい","economics"],["コンピューター","コンピューター","computer"],["ビジネス","ビジネス","business"],["歴史","れきし","history"],["お母さん","おかあさん","mother"],["お父さん","おとうさん","father"],["いくら","いくら","how much"],["円","えん","yen"],["高い","たかい","expensive or high"],["いらっしゃいませ","いらっしゃいませ","welcome to our shop"],["お願いします","おねがいします","please, as a request"],["ください","ください","please give me"],["じゃあ","じゃあ","well then"],["どうぞ","どうぞ","here you are"],["どうも","どうも","thanks"]],
[["映画","えいが","movie"],["音楽","おんがく","music"],["雑誌","ざっし","magazine"],["スポーツ","スポーツ","sports"],["デート","デート","date with someone"],["テニス","テニス","tennis"],["テレビ","テレビ","television"],["アイスクリーム","アイスクリーム","ice cream"],["ハンバーガー","ハンバーガー","hamburger"],["お酒","おさけ","alcohol or sake"],["お茶","おちゃ","green tea"],["コーヒー","コーヒー","coffee"],["水","みず","water"],["朝ご飯","あさごはん","breakfast"],["昼ご飯","ひるごはん","lunch"],["晩ご飯","ばんごはん","dinner"],["家","いえ","house"],["うち","うち","home, my place"],["学校","がっこう","school"],["カフェ","カフェ","café"],["明日","あした","tomorrow"],["今日","きょう","today"],["朝","あさ","morning"],["今晩","こんばん","tonight"],["毎日","まいにち","every day"],["毎晩","まいばん","every night"],["週末","しゅうまつ","weekend"],["土曜日","どようび","Saturday"],["日曜日","にちようび","Sunday"],["いつ","いつ","when"],["ごろ","ごろ","approximately, at about"],["行く","いく","to go"],["帰る","かえる","to return"],["聞く","きく","to listen"],["飲む","のむ","to drink"],["話す","はなす","to speak"],["読む","よむ","to read"],["起きる","おきる","to get up"],["食べる","たべる","to eat"],["寝る","ねる","to sleep"],["見る","みる","to watch or see"],["来る","くる","to come"],["する","する","to do"],["勉強する","べんきょうする","to study"],["いい","いい","good"],["早い","はやい","early"],["あまり","あまり","not very often"],["全然","ぜんぜん","not at all"],["たいてい","たいてい","usually"],["ちょっと","ちょっと","a little"],["時々","ときどき","sometimes"],["よく","よく","often"],["そうですね","そうですね","let me think, that’s true"],["でも","でも","but"],["どうですか","どうですか","how about it"],["ええ","ええ","yes"]],
[["ゲーム","ゲーム","game"],["アルバイト","アルバイト","part-time job"],["買い物","かいもの","shopping"],["クラス","クラス","class"],["犬","いぬ","dog"],["猫","ねこ","cat"],["人","ひと","person"],["子供","こども","child"],["あなた","あなた","you"],["いす","いす","chair"],["机","つくえ","desk"],["写真","しゃしん","photograph"],["花","はな","flower"],["レポート","レポート","paper for class"],["ご飯","ごはん","rice or a meal"],["パン","パン","bread"],["お寺","おてら","Buddhist temple"],["公園","こうえん","park"],["スーパー","スーパー","supermarket"],["バス停","バスてい","bus stop"],["病院","びょういん","hospital"],["ホテル","ホテル","hotel"],["本屋","ほんや","bookstore"],["町","まち","town"],["レストラン","レストラン","restaurant"],["昨日","きのう","yesterday"],["時間","じかん","time"],["一時間","いちじかん","one hour"],["先週","せんしゅう","last week"],["時","とき","when, at the time of"],["月曜日","げつようび","Monday"],["火曜日","かようび","Tuesday"],["水曜日","すいようび","Wednesday"],["木曜日","もくようび","Thursday"],["金曜日","きんようび","Friday"],["会う","あう","meet"],["ある","ある","exist, for things"],["買う","かう","buy"],["書く","かく","write"],["撮る","とる","take a photo"],["待つ","まつ","wait"],["分かる","わかる","understand"],["いる","いる","exist, for people or animals"],["ぐらい","ぐらい","approximately, about"],["ごめんなさい","ごめんなさい","I’m sorry"],["それから","それから","and then"],["だから","だから","so, therefore"],["たくさん","たくさん","many, a lot"],["と","と","and, with"],["どうして","どうして","why"],["一人で","ひとりで","alone"],["もしもし","もしもし","hello on the phone"],["右","みぎ","right side"],["左","ひだり","left side"],["前","まえ","front"],["後ろ","うしろ","behind"],["中","なか","inside"],["上","うえ","on, above"],["下","した","under, below"],["近く","ちかく","nearby"],["隣","となり","next door, next to"],["間","あいだ","between"]],
[["食べ物","たべもの","food"],["飲み物","のみもの","drink"],["果物","くだもの","fruit"],["休み","やすみ","day off, break"],["旅行","りょこう","trip"],["海","うみ","sea"],["サーフィン","サーフィン","surfing"],["お土産","おみやげ","souvenir"],["バス","バス","bus"],["天気","てんき","weather"],["宿題","しゅくだい","homework"],["テスト","テスト","test"],["誕生日","たんじょうび","birthday"],["部屋","へや","room"],["僕","ぼく","I, often used by men"],["Lサイズ","エルサイズ","size large"],["新しい","あたらしい","new"],["古い","ふるい","old, for things"],["暑い","あつい","hot weather"],["寒い","さむい","cold weather"],["熱い","あつい","hot to the touch"],["忙しい","いそがしい","busy"],["大きい","おおきい","big"],["小さい","ちいさい","small"],["面白い","おもしろい","interesting"],["つまらない","つまらない","boring"],["やさしい","やさしい","easy or kind"],["難しい","むずかしい","difficult"],["かっこいい","かっこいい","cool, good-looking"],["怖い","こわい","scary"],["楽しい","たのしい","fun"],["安い","やすい","inexpensive"],["好き","すき","like"],["嫌い","きらい","dislike"],["大好き","だいすき","love, really like"],["大嫌い","だいきらい","hate, strongly dislike"],["きれい","きれい","beautiful or clean"],["元気","げんき","healthy, energetic"],["静か","しずか","quiet"],["にぎやか","にぎやか","lively"],["暇","ひま","free, with time to spare"],["泳ぐ","およぐ","swim"],["聞く","きく","ask someone"],["乗る","のる","ride, get on"],["やる","やる","do"],["出かける","でかける","go out"],["一緒に","いっしょに","together"],["すごく","すごく","extremely, really"],["大丈夫","だいじょうぶ","okay, all right"],["とても","とても","very"],["どんな","どんな","what kind of"],["枚","まい","counter for flat things"]]
]

// Supplement the unit decks with the expressions, counters and inflections in the scripts.
const dialogueTerms = [
 [1,'四時半','よじはん','four thirty'],[3,'九時半','くじはん','nine thirty'],[3,'一時半','いちじはん','one thirty'],
 [1,'たけし','','Takeshi · given name'],[1,'きむら','','Kimura · family name'],[1,'メアリー','','Mary'],[1,'ハート','','Hart · family name'],[1,'アリゾナ','','Arizona'],[1,'ソラ','','Sora'],[1,'ロバート','','Robert'],[1,'ゆい','','Yui'],[1,'れん','','Ren'],[2,'ああ','','oh, I see'],[2,'あ','','oh'],
 [1,'こんにちは','','hello'],[1,'あのう','','um, excuse me'],[1,'そうですか','','I see · Is that so?'],
 [1,'はじめまして','','nice to meet you'],[1,'よろしく おねがいします','よろしく おねがいします','pleased to meet you'],
 [1,'はい','','yes'],[1,'いいえ','','no'],[1,'そうです','','that’s right'],[1,'私','わたし','I, me'],[1,'何','なん','what'],
 [1,'何年生','なんねんせい','what year of school'],[1,'三年生','さんねんせい','third-year student'],[1,'四年生','よねんせい','fourth-year student'],
 [1,'十九歳','じゅうきゅうさい','nineteen years old'],[1,'韓国人','かんこくじん','Korean person'],[1,'すみません','','excuse me, sorry'],
 [1,'録音','ろくおん','recording'],[1,'午後','ごご','p.m., afternoon'],[1,'四時','よじ','four o’clock'],[1,'五時','ごじ','five o’clock'],
 [1,'坂','さか','slope'],[1,'作家','さっか','writer'],[1,'お元気ですか','おげんきですか','how are you?'],
 [1,'です','','polite ending · is, am, are'],[1,'は','わ','marks the topic'],[1,'か','','marks a question'],[1,'の','','links nouns or shows possession'],
 [1,'も','','also, too'],[1,'さん','','polite suffix after a name'],[1,'お名前','おなまえ','name (polite)'],
 [1,'あっ','','oh!'],[1,'えっ','','what? · surprise'],[1,'よかった','','what a relief'],
 [2,'三千円','さんぜんえん','3,000 yen'],[2,'千八百円','せんはっぴゃくえん','1,800 yen'],[2,'三千五百円','さんぜんごひゃくえん','3,500 yen'],[2,'三百円','さんびゃくえん','300 yen'],
 [2,'ありがとう','','thank you'],[2,'ありがとうございます','','thank you (polite)'],[2,'テープ','','tape, cassette'],[2,'じゃないです','','is not · polite negative'],
 [2,'よ','','adds emphasis or new information'],[2,'ね','','seeks agreement'],[2,'を','お','marks the object of an action'],
 [3,'おはよう','','good morning'],[3,'おはようございます','','good morning (polite)'],[3,'いってらっしゃい','','take care, see you later'],
 [3,'いってきます','','I’m off, see you later'],[3,'京都','きょうと','Kyoto'],[3,'九時','くじ','nine o’clock'],[3,'八時','はちじ','eight o’clock'],
 [3,'十二時','じゅうにじ','twelve o’clock'],[3,'一時','いちじ','one o’clock'],[3,'二時','にじ','two o’clock'],[3,'三時','さんじ','three o’clock'],
 [3,'毎週','まいしゅう','every week'],[3,'来週','らいしゅう','next week'],[3,'もう','','already'],[3,'ええと','','let me think'],
 [3,'で','','marks where an action happens or how it is done'],[3,'に','','marks a time, destination or location'],[3,'では','','at this place · contrasts locations'],
 [4,'ただいま','','I’m home'],[4,'おかえりなさい','','welcome home'],[4,'どうでしたか','','how was it?'],[4,'お久しぶりです','おひさしぶりです','long time no see'],
 [4,'マクドナルド','','McDonald’s'],[4,'モスバーガー','','MOS Burger'],[4,'駅','えき','station'],[4,'ベンチ','','bench'],
 [4,'が','','marks the subject or the thing liked'],[4,'でした','','was, were · polite past'],[4,'にも','','to that place too'],
 [5,'沖縄','おきなわ','Okinawa'],[5,'二枚','にまい','two flat items'],[5,'もう一度','もういちど','one more time'],[5,'シーサー','','Okinawan guardian lion-dog'],
 [5,'色','いろ','color'],[5,'ウミガメ','','sea turtle'],[5,'ウィーン','','Vienna'],[5,'休む','やすむ','to rest'],[5,'ですが','','but, although'],[5,'わあ','','wow']
]
function makeDictionary(unit,extended=false){
 const lex=new Map(),forms=new Map()
 const add=(u,[head,kana,meaning])=>{
  if(!lex.has(head)||u===unit)lex.set(head,{head,kana:kana||head,meaning,unit:lex.get(head)?.unit||u})
 }
 dialogueLexicon.slice(0,Math.max(5,unit)).forEach((list,i)=>list.forEach(w=>add(i+1,w)))
 dialogueTerms.forEach(([u,...word])=>add(u,word))
 const form=(surface,head,grammar='',pronunciation='')=>{
  const term=lex.get(head)
  if(!term)throw Error('Unknown dialogue word '+head)
  forms.set(surface,{...term,surface,grammar,pronunciation:pronunciation||term.kana})
 }
 for(const t of lex.values())form(t.head,t.head)
 for(const head of '留学生 日本人 何年生 四年生 大学 学生 二年生 専攻 日本語 十九歳 私 今 録音 坂 作家 お元気ですか 元気 新しい 誰 時々 僕 明日 お土産 寒い 暑い 沖縄'.split(' '))form(lex.get(head).kana,head)
 for(const [a,b] of [['あの','あのう'],['よろしくおねがいします','よろしく おねがいします'],['じゃ','じゃあ'],['Ｌサイズ','Lサイズ'],['Ｔシャツ','Tシャツ']])form(a,b)
 if(unit!==1)form('あの','あの')
 form('何を','何','What · を marks the object','なにを')
 form('何が','何','What · が marks the subject','なにが')
 form('ユイ','ゆい')
 form('静かな','静か','な adjective before a noun','しずかな')
 form('きれいな','きれい','な adjective before a noun','きれいな')
 form('高かった','高い','い adjective · past affirmative','たかかった')
 form('高くなかった','高い','い adjective · past negative','たかくなかった')
 form('楽しかった','楽しい','い adjective · past affirmative','たのしかった')
 form('怖かった','怖い','い adjective · past affirmative','こわかった')
 form('難しくない','難しい','い adjective · nonpast negative','むずかしくない')
 const verbs=[
  ['待つ','待ち','まち'],['行く','行き','いき'],['帰る','帰り','かえり'],['飲む','飲み','のみ'],['読む','読み','よみ'],
  ['撮る','撮り','とり'],['分かる','わかり','わかり'],['ある','あり','あり'],['泳ぐ','泳ぎ','およぎ'],['買う','買い','かい'],
  ['やる','やり','やり'],['休む','休み','やすみ'],['会う','会い','あい'],
  ['見る','見','み',2],['食べる','食べ','たべ',2],['いる','い','い',2],
  ['来る','来','き',3],['する','し','し',3],['勉強する','勉強し','べんきょうし',3]
 ]
 const endings={'ます':'polite nonpast affirmative','ません':'polite nonpast negative','ました':'polite past affirmative','ませんでした':'polite past negative','ましょう':'polite suggestion','ましょうか':'polite suggestion or offer','ませんか':'polite invitation','ますか':'polite question','ましたか':'polite past question'}
 for(const [head,stem,kana,group=1] of verbs){
  const category=['','Group I · う-verb','Group II · る-verb','Group III · irregular verb'][group]
  lex.get(head).category=category
  for(const [ending,info] of Object.entries(endings))form(stem+ending,head,info,kana+ending)
 }
 if(extended){
  for(const [u,...w] of [
   [1,'母','はは','my mother'],[1,'へ','え','to, directed toward'],[1,'さくら','','Sakura · university name'],[1,'これでいい','','this is fine as it is'],
   [2,'赤い','あかい','red'],[2,'ストラップ','','strap'],[2,'カメラ','','camera'],[2,'長い','ながい','long'],[2,'同じ','おなじ','the same'],
   [3,'電車','でんしゃ','train'],[3,'から','','from, starting at'],[3,'持っていく','もっていく','to take something along'],
   [4,'チケット','','ticket'],[4,'夜','よる','night, evening'],[4,'電話','でんわ','phone, telephone call'],[4,'道','みち','street, road'],[4,'向こう','むこう','the other side'],
   [5,'しっ','','shh'],[5,'かわいい','','cute'],[5,'今度','こんど','this time'],[5,'二人とも','ふたりとも','both of you'],[5,'動く','うごく','to move']
  ]){add(u,w);form(w[0],w[0])}
  form('持っていきます','持っていく','polite nonpast affirmative','もっていきます')
  form('していますか','する','ている · asking about an action in progress','していますか')
  form('見てください','見る','て form + ください · please look','みてください')
  form('動かないでください','動く','ないでください · please do not move','うごかないでください')
  form('よくなかった','いい','irregular い adjective · past negative','よくなかった')
  form('小さかった','小さい','い adjective · past affirmative','ちいさかった')
  form('もういません','いる','no longer here · polite negative','もういません')
 }
 if(unit>=6)expressForms(lex,add,form)
 if(unit>=8)seasonForms(lex,add,form)
 const byLength=[...forms.keys()].sort((a,b)=>b.length-a.length)
 // Keep every ruby span intact, including stems followed by unannotated okurigana.
 function split(line){
  const units=[],cuts=new Map([[0,0]])
  let plain=''
  for(const m of line.matchAll(/\{([^|]+)\|([^}]+)\}|./gu)){
   plain+=m[1]||m[0];units.push(m[0]);cuts.set(plain.length,units.length)
  }
  const result=[]
  for(let k=0;k<plain.length;){
   const key=plain.startsWith('はいくら',k)||plain.startsWith('はいい',k)?'は':byLength.find(t=>plain.startsWith(t,k)&&cuts.has(k+t.length))
   let end=k+(key?.length||1)
   while(!cuts.has(end))end++
   result.push({source:units.slice(cuts.get(k),cuts.get(end)).join(''),term:forms.get(key)})
   k=end
  }
  return result
 }
 return {lex,split}
}
