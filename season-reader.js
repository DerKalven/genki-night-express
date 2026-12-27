seasonDecks.forEach((deck,i)=>{
 dialogueLexicon.push(deck.map(row=>row.slice(0,3)))
 nightExamples.push(deck.map(row=>[row.slice(5,7),row.slice(7,9)]))
 const bank=seasonTests[i].split('\n').map(row=>{
  const [p,a,h,b,c]=row.split('|');return ['Grammar',p,a,b,c,h]
 })
 for(let j=0;j<4;j++){
  const [p,a,h,...alts]=seasonTasks[i][j].split('\n')[0].split('|')
  bank.push(['Writing',p,a.replaceAll(' ',''),a.replaceAll(' ',''),h||seasonEpisodes[i][j][7],alts])
 }
 for(const line of seasonReading[i][2].split('\n').slice(0,4)){
  const [p,a,h,b,c]=line.split('|')
  bank.push(['Reading',seasonReading[i][1].replaceAll('|',' ')+' '+p,a,b,c,h])
 }
 checkpointBank.push(bank)
})
sideStories.push(
{title:'A familiar voice',jp:'電車の中で',label:'Last train · 10 p.m.',alt:'An office worker reads the evening paper.',lead:'A phone rings in the quiet carriage. Robert has finally remembered what he left behind.',
lines:seasonLines(`ロバート~もしもし、たけしさん。何か忘れたと思う。~Hello, Takeshi. I think I forgot something.
たけし~カメラ？~Your camera?
ロバート~ううん。青いマフラーだよ。~No, my blue scarf.
たけし~あ、スーさんが持っているよ。~Oh, Sue has it.
ロバート~本当？~Really?
たけし~明日、学校に持ってくると言っていた。~She said she’d bring it to school tomorrow.
ロバート~よかった。明日は寒いからね。~Good. It’s going to be cold tomorrow.`),
questions:[['What is missing?',['A camera','A scarf','A newspaper'],1,'マフラー is a scarf.'],['Who has it?',['Sue','Mary','Takeshi'],0,'スーさんが identifies Sue.'],['Where will they get it back?',['The train','The river','School'],2,'学校に marks the destination.']]},
{title:'The ticket in the diary',jp:'日記の中の切符',label:'Sora’s desk · Midnight',alt:'A theater ticket on an open diary.',lead:'Sora finds an old ticket between two blank sheets. Sue remembers the evening differently.',
lines:seasonLines(`そら~この切符、覚えている？~Do you remember this ticket?
スー~去年のコンサートの？~The one from last year’s concert?
そら~ううん、先月見た歌舞伎のだよ。~No, it’s from the kabuki play we saw last month.
スー~あ、雨が降った日？~Oh, the day it rained?
そら~うん。傘が一つしかなかった。~Yes. We only had one umbrella.
スー~駅まで歩いたね。~We walked to the station, didn’t we?
そら~うん。楽しかったね。~Yeah. That was fun.`),
questions:[['What was the ticket for?',['A concert','A train','Kabuki'],2,'Sora corrects the first guess.'],['When did they go?',['Last month','Yesterday','Last year'],0,'先月 means last month.'],['What did they share?',['A coat','An umbrella','A book'],1,'傘が一つ means one umbrella.']]},
{title:'Before the first train',jp:'雪の朝',label:'At the inn · Dawn',alt:'Snow around the glowing windows of an inn.',lead:'Snow changes the plan for the morning. The friends agree on one last stop.',
lines:seasonLines(`メアリー~雪が多くなったね。~There’s more snow now.
たけし~駅まで歩くつもり？~Are you planning to walk to the station?
メアリー~ううん、バスで行こう。~No, let’s take the bus.
たけし~次のバスは八時だよ。~The next bus is at eight.
メアリー~まだ一時間あるね。~We still have an hour.
たけし~じゃあ、もう一度温泉に入ろう。~Then let’s take one last dip in the hot spring.
メアリー~いいね。でも、遅くならないでね。~Sounds good. But don’t be late.`),
questions:[['How will they reach the station?',['By bus','On foot','By boat'],0,'バスで indicates how they travel.'],['When is the next bus?',['At seven','At eight','At nine'],1,'八時 is eight.'],['What will they do first?',['Buy tickets','Ski','Enjoy the hot spring'],2,'温泉に入る means to bathe in a hot spring.']]})
if(activeUnit>=8){
 Object.assign(unitReadings,sentenceReadings,{来る:'くる',来ない:'こない',来なかった:'こなかった',来ます:'きます',来た:'きた',来ません:'きません',見た:'みた',行った:'いった',良:'よ',切符:'きっぷ',食べ:'たべ',言って:'いって',高く:'たかく',何も:'なにも',何か:'なにか',何を:'なにを',何が:'なにが',何時:'なんじ',疲:'つか',読んだ:'よんだ',降る:'ふる',降った:'ふった',降りました:'ふりました',二つ:'ふたつ',三つ:'みっつ',四つ:'よっつ',五つ:'いつつ',帰った:'かえった',降りた:'おりた',降りなかった:'おりなかった',三十分:'さんじゅっぷん',次:'つぎ',好き:'すき',手伝:'てつだ',遅く:'おそく',家に:'いえに',家へ:'いえへ',私:'わたし'})
}
if(activeUnit===9)unitReadings.十='とお'
if(activeUnit===10)unitReadings.後='ご'
function seasonForms(lex,add,form){
 for(const row of `どう - how
川 かわ river
んだけど - conversational lead-in
わかった - got it or understood
三つ みっつ three things
五つ いつつ five things
だけ - only
先に さきに first or ahead
少し すこし a little
袋 ふくろ bag
一番 いちばん most
マフラー - scarf
だ - informal form of です
本当 ほんとう really
青い あおい blue
切符 きっぷ ticket
初めて はじめて first time
なんだ - casual explanation after a noun
早く はやく early or quickly
だった - was (casual)
どうだった - how was it?
踊り おどり dance
言葉 ことば words or language
また - again
何て なんて what (before a verb of speech)
さっき - a moment ago
着物 きもの kimono
お菓子 おかし sweets
いくつ - how many
日 ひ day
しか - only (with a negative)
まで - up to or as far as
冬休み ふゆやすみ winter vacation
長野 ながの Nagano
つもり - intention
方 ほう alternative in a comparison
山 やま mountain
温泉 おんせん hot spring
旅館 りょかん Japanese inn
十時 じゅうじ ten o’clock
お支払い おしはらい payment
カード - card
雪 ゆき snow
三十分 さんじゅっぷん thirty minutes
話 はなし story
笠地蔵 かさじぞう Straw Hats for the Jizō Statues
しよう - let’s do it
いる - be present
いいね - sounds good
ない - not present
だけど - but
のだ - explanatory ending
つもりだ - intend to
どこかに - somewhere
どこにも - nowhere (with a negative)
ている - continuing action or state
着ていた きていた was wearing
しない - do not do
忘れていない わすれていない haven’t forgotten
書いていない かいていない haven’t written
少しだけ すこしだけ only a little
見に みに in order to see
行けます いけます can go
寒くなった さむくなった became cold
多くなった おおくなった increased in quantity
ならない - not become
もらう - receive
なる - become
降る ふる rain or snow falls
覚える おぼえる remember
終わる おわる finish
弾く ひく play an instrument
歩く あるく walk
切る きる cut
言う いう say
要る いる need
忘れる わすれる forget
入る はいる enter
撮る とる take a photograph
座る すわる sit
知る しる know
かかる - take time
高い たかい expensive
面白い おもしろい interesting`.split('\n')){
 const [w,r,...m]=row.split(' ')
 if(!lex.has(w))add(activeUnit,[w,r==='-'?w:r,m.join(' ')])
 form(w,w)
 }
 for(const row of `言っていた 言う いっていた reported speech
買おう 買う かおう invitation
待とう 待つ まとう invitation
撮ろう 撮る とろう invitation
要ります 要る いります polite
要りません 要る いりません negative
要らない 要る いらない casual negative
切らない 切る きらない casual negative
撮りたい 撮る とりたい want to take
座っていた 座る すわっていた past state
忘れた 忘れる わすれた casual past
買った 買う かった casual past
高かった 高い たかかった past
高くなかった 高い たかくなかった past negative
入ろう 入る はいろう invitation
会った 会う あった casual past
弾いていた 弾く ひいていた past progressive
面白かった 面白い おもしろかった casual past
来よう 来る こよう invitation
見た 見る みた past
書いた 書く かいた past
書こう 書く かこう invitation
もらった もらう もらった past
終わった 終わる おわった past
覚えている 覚える おぼえている present state
降った 降る ふった past
なかった ない なかった past
歩いた 歩く あるいた past
なった なる なった past
行かない 行く いかない negative
休もう 休む やすもう invitation
かかります かかる かかります polite
知らない 知る しらない negative
読もう 読む よもう invitation
行こう 行く いこう invitation`.split('\n')){
 const [w,h,k,...m]=row.split(' ')
 form(w,h,m.join(' '),k)
 }
}
