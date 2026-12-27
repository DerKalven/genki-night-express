expressDecks.forEach((deck,i)=>{
 dialogueLexicon.push(deck.map(row=>row.slice(0,3)))
 nightExamples.push(deck.map(row=>[row.slice(5,7),row.slice(7,9)]))
 const bank=expressQuestions[i].split('\n').map((s,j)=>{
  const [prompt,a,help,b,c]=s.split('|')
  return [j<7?'Grammar':'Reading',prompt,a,b,c,help]
 })
 for(const j of [0,1,2,4]){
  const [prompt,a,note,...alts]=expressTasks[i][j].split('\n')[0].split('|')
  bank.push(['Writing',prompt,a.replaceAll(' ',''),a.replaceAll(' ',''),note||unitScenes[i][j][8],alts])
 }
 checkpointBank.push(bank)
})
sideStories.push({
 title:'The other side of the tape',jp:'テープの裏',label:'Robert’s desk · 10 p.m.',alt:'Robert on the telephone beside a desk lamp.',
 lead:'Robert borrows Mary’s cassette to catch up on class. Halfway through, he hears a familiar voice.',
 lines:turns(`ロバート~もしもし、メアリーさん。{今|いま}、いいですか。~Hello, Mary. Is now a good time?
メアリー~はい。どうしましたか。~Yes. What’s up?
ロバート~テープを{聞|き}きました。{山下先生|やましたせんせい}の{声|こえ}の{後|あと}で、{歌|うた}を{聞|き}きました。~I listened to the tape. After Professor Yamashita’s voice, I heard a song.
メアリー~あ、それは{私|わたし}です。~Oh, that’s me.
ロバート~もう{一度|いちど}{聞|き}いてもいいですか。~May I listen again?
メアリー~{授業|じゅぎょう}ですか。~To the lesson?
ロバート~いいえ、{歌|うた}です。~No, the song.
メアリー~じゃあ、{一人|ひとり}で{聞|き}いてくださいね。~Then please listen to it alone, okay?`),
 questions:[['What comes first?',['A song','The teacher’s voice','A phone call on the tape'],1,'後で places the song after the teacher.'],['What does Robert want to replay?',['The song','The lesson','A radio show'],0,'He answers 歌です.'],['What condition does Mary set?',['Return it now','Turn it off','Listen alone'],2,'一人で means alone.']]
},{
 title:'One more envelope',jp:'もう一枚',label:'Photo shop · Closing time',alt:'Sue at the photo shop counter.',
 lead:'The clerk has put two prints into one envelope. Sue realizes she needs a third.',
 lines:turns(`店の人~{写真|しゃしん}は{二枚|にまい}ですね。~Two prints, right?
スー~はい。{一枚|いちまい}は{姉|あね}に、もう{一枚|いちまい}は{友達|ともだち}に{送|おく}ります。~Yes. I’ll send one to my older sister and the other to a friend.
店の人~あなたの{写真|しゃしん}は？~What about a copy for you?
スー~あ、そうですね。もう{一枚|いちまい}お{願|ねが}いします。~Oh, right. One more, please.
店の人~じゃあ、{明日|あした}の{午後|ごご}に{来|き}てください。~Then please come tomorrow afternoon.
スー~{午前中|ごぜんちゅう}はだめですか。~Would the morning be possible?
店の人~{午前中|ごぜんちゅう}は{休|やす}みですから。~We’re closed in the morning.
スー~じゃあ、{三時|さんじ}に{取|と}りに{来|き}ます。~Then I’ll come pick it up at three.`),
 questions:[['Who gets the first two prints?',['Two teachers','Her parents','Her sister and a friend'],2,'姉 and 友達 name the recipients.'],['How many prints in total?',['Three','Two','Four'],0,'Add もう一枚 to 二枚.'],['When will Sue return?',['This evening','Tomorrow at three','Tomorrow morning'],1,'The shop is closed in the morning.']]
})
if(activeUnit>=6){
 Object.assign(unitReadings,{ＣＤ:'しーでぃー',CD:'しーでぃー',DVD:'でぃーぶいでぃー',次:'つぎ',名前:'なまえ',使:'つか',忘:'わす',手伝:'てつだ',借:'か',返:'かえ',教え:'おしえ',持:'も',座:'すわ',開け:'あけ',閉め:'しめ',消:'け',吸:'す',呼:'よ',曲:'ま',降:'お',浴:'あ',立:'た',遊:'あそ',急:'いそ',死:'し',休:'やす',入っ:'はいっ',来て:'きて',授業:'じゅぎょう',寝:'ね',銀行:'ぎんこう',三人:'さんにん',四人:'よにん',二人:'ふたり',一人:'ひとり',東口:'ひがしぐち',西口:'にしぐち',北口:'きたぐち',南口:'みなみぐち',右:'みぎ',左:'ひだり',五分:'ごふん',忙:'いそが',着:'き',知:'し',履:'は',勤め:'つとめ',住:'す',歌っ:'うたっ',帽子:'ぼうし',結婚:'けっこん',眼鏡:'めがね',髪:'かみ',背:'せ',頭:'あたま',姉:'あね',兄:'あに',父:'ちち',母:'はは',弟:'おとうと',妹:'いもうと',長:'なが',短:'みじか',手紙:'てがみ',靴:'くつ',赤:'あか',会い:'あい',太:'ふと',痩:'や',静か:'しずか',町:'まち',連れて:'つれて'})
 for(const [,v,r] of changeTable)unitReadings[v]=r
}
if(activeUnit>=6){
 Object.assign(unitReadings,{傘:'かさ',明日:'あした',部屋:'へや',写真:'しゃしん',撮:'と',起き:'おき',食べ:'たべ',帰り:'かえり',寒:'さむ',行き:'いき',安:'やす',買い:'かい',好き:'すき',大き:'おおき',小さ:'ちいさ',東京:'とうきょう',田中:'たなか',お茶:'おちゃ',来ま:'きま',勉強:'べんきょう',飲み:'のみ',知り:'しり',一枚:'いちまい',二十歳:'はたち',読:'よ'})
}
function expressForms(lex,add,form){
 for(const line of `歌 うた song
一人 ひとり one person
もしもし - hello on the phone
まだ - not yet
外 そと outside
電話 でんわ telephone
はいけません - must not (after a verb in the て-form)
もいいです - permission (after a verb in the て-form)
東口 ひがしぐち east exit
出る でる to leave
曲がる まがる to turn
店 みせ shop
カレー - curry
寝る ねる to sleep
どうしましたか - what’s the matter?
山下先生 やましたせんせい Professor Yamashita
声 こえ voice
授業 じゅぎょう class
聞く きく listen
スー - Sue
夫 おっと husband
んですね - acknowledging something just learned
ソウル - Seoul
子 こ child
何歳 なんさい how old
三歳 さんさい three years old
手紙 てがみ letter
そら - Sora
白い しろい white
シャツ - shirt
四人 よにん four people
取る とる to pick up
送る おくる to send
一枚 いちまい one flat object
午前中 ごぜんちゅう during the morning
だめ - no good or not allowed
かける - put on (glasses)
いる - be (animate)
いいですか - is it okay?`.split('\n')){
  const [head,kana,...sense]=line.split(' ')
  if(!lex.has(head))add(activeUnit,[head,kana==='-'?head:kana,sense.join(' ')])
  form(head,head)
 }
 for(const [v,te,k] of changeTable)if(lex.has(v)){
  form(te,v,'て-form',k)
  for(const ending of ['いる','います','いますか','いました'])form(te+ending,v,'ている · ongoing action or state',k+ending)
 }
 for(const row of `忘れました 忘れる わすれました polite past
持ちましょうか 持つ もちましょうか offer to carry
降りません 降りる おりません polite negative
電話をかけて 電話をかける でんわをかけて て-form
出て 出る でて て-form
曲がって 曲がる まがって て-form
寝ます 寝る ねます polite nonpast
聞きました 聞く ききました polite past
眼鏡をかけている 眼鏡をかける めがねをかけている wearing glasses
飲みに 飲む のみに purpose of movement
取りに 取る とりに purpose of movement
知りません 知る しりません I don’t know
短くて 短い みじかくて linking adjective
送って 送る おくって て-form
送ります 送る おくります polite nonpast`.split('\n')){
  const [surface,head,pron,...info]=row.split(' ')
  if(lex.has(head))form(surface,head,info.join(' '),pron)
 }
}
