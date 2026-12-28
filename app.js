(()=>{
const $=s=>document.querySelector(s), main=$('main'),sheet=$('#sheet'),player=$('#player')
const icons={arrow:'M3 12h18m-8-8 8 8-8 8',
home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
head:'M3 15v-3a9 9 0 0 1 18 0v3M3 14q0-2 2-2h2v9H5q-2 0-2-2ZM21 14q0-2-2-2h-2v9h2q2 0 2-2Z',
repeat:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
settings:'M10 2h4l.7 2.7 2.2.9 2.4-1.2 2.5 3.9-2 2 .2 2.6 2 2-2.5 4-2.7-1-2.1 1.3L14 22h-4l-.7-2.8-2.1-1.3-2.7 1-2.5-4 2-2 .2-2.6-2-2 2.5-3.9 2.4 1.2 2.2-.9Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
chat:'M16 11a6 6 0 0 1-6 6H8l-5 3 1-5a7 7 0 1 1 12-4ZM14 16q1 3 4 3l4 2-1-4a6 6 0 0 0-4-9',
cards:'M10 5h9q2 0 2 2v12q0 2-2 2h-9q-2 0-2-2V7q0-2 2-2ZM5 17 2 6q-.4-2 1.5-2.5L13 1M12 11h5m-5 4h3',
checklist:'M8 5H5v16h14V5h-3 M9 3h6v4H9ZM8 14l3 3 5-6',
bookmark:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
play:'M6 4a1 1 0 0 1 1.5-.8l13 8a1 1 0 0 1 0 1.6l-13 8A1 1 0 0 1 6 20Z',
next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',check:'m5 12 4 4 10-10',close:'M6 6l12 12M6 18 18 6',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',blue:'M2 3',
download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
flip:'M4 9q1-5 8-5t8 5m0-5v5h-5M20 15q-1 5-8 5t-8-5m0 5v-5h5',
wave:'M3 10v4m4-9v14m5-17v20m5-16v12m4-8v4',
folder:'M2 6V4h8l2 3h10v13H2ZM2 10h20',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
}
function ic(k,n=20,fill=false){return k==='kana'?'<b lang=ja>あ</b>':'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const U=typeof activeUnit==='undefined'?1:activeUnit
const sourceCourse=U===1?unit1Course:U===2?unit2Course:null
const canonical=U<=6, deckOrder=canonical?sourceDeck:words.map((_,i)=>i), deckCount=deckOrder.length
const srcMeta=i=>sourceCardMeta.get(i)
const unitKey='genki'+U+'.v1',unitTitle=course[U-1]
document.title='GENKI I · Unit '+U+' · '+unitTitle
const dialogueCount=U>=4?3:2
const unitTabs=()=>'<div class=unitTabs aria-label="Choose a unit">'+course.slice(0,10).map((n,i)=>'<a href="?unit='+(i+1)+'" aria-label="Unit '+(i+1)+' · '+n+'" '+(i===U-1?'aria-current="page"':'')+'><b data-unit="'+no(i)+'">UNIT '+no(i)+'</b><span>'+n+'</span></a>').join('')+'</div>'
const initial=()=>({unit:U,version:1,srs:{},saved:[],done:[],at:[0,0,0,0,0,0],active:0,errors:[],attempts:0,right:0,furigana:true,large:false,deck:deckOrder[0],pending:{}})
let state=initial(),disk=true
try{Object.assign(state,JSON.parse(localStorage.getItem(unitKey)||'{}'))}catch{disk=false}
let pausedVersion=false,extraWrite=false
let screen='home',idx=0,pos=0,flip=false,selected=-1,tiles=[],answered=false,draft='',translated=false,review=false,reviewKeys=[],rpos=0,sessionScore=0,sessionCount=0,track=0,tracksHere={},audioLink='',activeMedia=-1,speed=1,toastTimer,offline=false,returnPage='home'
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600)}
function remember(){
if(screen!=='study'||review)return
if(!state.pending||typeof state.pending!=='object')state.pending={}
state.pending[idx]={pos,selected,tiles:tiles.slice(),draft,answered,extraWrite,extraHints}
}
function restore(){
const a=state.pending?.[idx],it=units[idx][pos]
if(!a||a.pos!==pos||!it.prompt)return
extraHints=Number.isInteger(a.extraHints)&&a.extraHints>=0&&a.extraHints<=4?a.extraHints:0
if(it.choices&&Number.isInteger(a.selected)&&a.selected>=0&&a.selected<it.choices.length)selected=a.selected
if(it.tiles&&Array.isArray(a.tiles)&&new Set(a.tiles).size===a.tiles.length&&a.tiles.every(t=>Number.isInteger(t)&&t>=0&&t<it.tiles.length))tiles=a.tiles.slice()
if(hasWriting(it)){
 if(typeof a.extraWrite==='boolean')extraWrite=a.extraWrite
 else if(tiles.length||selected>=0)extraWrite=false
}
if((it.type||hasWriting(it))&&typeof a.draft==='string')draft=a.draft
answered=a.answered===true&&(selected>=0||tiles.length>0||!!draft.trim())
if(answered){sessionCount=1;sessionScore=+isRight(it)}
}
function save(){try{localStorage.setItem(unitKey,JSON.stringify(state));disk=true}catch{disk=false;toast('Device storage unavailable. Export your progress before leaving.')}}
const btn=(a,t,c='primary',aria='')=>'<button data-a="'+a+'" class="'+c+'" '+(aria?'aria-label="'+esc(aria)+'"':'')+'>'+t+'</button>'
const bind=(name,value)=>name+':'+value
const jp=t=>'<span lang="ja">'+esc(t).replace(/\{([^|]+)\|([^}]+)\}/g,(_,a,b)=>state.furigana?'<ruby>'+a+'<rt>'+b+'</rt></ruby>':a)+'</span>'
function unitLabel(){return 'UNIT<b>'+no(U-1)+'</b>'}
function nav(){
const active=screen==='sourceIndex'||screen==='sourceSheet'?'bookIndex':['scene','bonus','extraReader'].includes(screen)||screen==='books'&&wholeDialogue(pageSet)?'dialogue':['notebook','cards','terminal','words'].includes(screen)?'terminal':screen==='home'?'home':'bookIndex'
$('nav').innerHTML=[['home','grid','Unit'],['dialogue','chat','Dialogue'],['terminal','cards','Flashcards'],['bookIndex','checklist','Practice']].map(([a,i,t])=>btn(a,ic(i,20)+t,a===active?'active':'')).join('')
$('.unitBadge').innerHTML=unitLabel()
$('#settings').innerHTML=ic('settings',22);document.body.classList.toggle('large',state.large)
}
function bookmark(i){const saved=state.saved.includes(i);return btn('save:'+i,ic('bookmark',22,saved),'bare '+(saved?'red':''),saved?'Remove saved word':'Save word')}
let cardLines=new Set(),startTouch=null,skipTap=false
function card(){
 const i=deckOrder.includes(state.deck)?state.deck:deckOrder[0], [head,baseKana,baseMeaning,j,e]=words[i], v=srcMeta(i)
 const word=v?(U<=2?(state.sourceKanji&&v.kanji?v.kanji:v.kana):(v.kanji||v.kana)):head
 const k=v?v.kana:baseKana,m=v?v.meaning:baseMeaning
 const examples=[[j,e],...(nightExamples[U-1][i]||[])].filter(([a,b])=>a&&b)
 const reading=state.deckKana!==false,furigana=state.deckRuby===true
 const image=({'図書館':'terminal','本':'study','新聞':'terminal','時計':'watch','財布':'wallet','傘':'umbrella','猫':'kitten','テニス':'tennis','映画':'cinema','海':'beach5','電話番号':'phone','旅行':'peak5','電話':'phone4','カフェ':'breakfast','写真':'side5','サーフィン':'surf5','お土産':'gift5','部屋':'hotel5','レストラン':'noodles'})[word]||scenesU1[i%scenesU1.length].art
 const context=examples.map(([s,t],n)=>'<button data-a="cardline:'+n+'" class="eg" aria-expanded="'+cardLines.has(n)+'"><b>'+no(n)+'</b><span><span lang="ja">'+(furigana?rubyText(s,esc):esc(s))+'</span><small>'+ (cardLines.has(n)?esc(t):ic('next',13)+' Show translation')+'</small></span></button>').join('')
 return '<div class="terminal"><div class="decktop">'+btn('home',ic('prev',18)+' UNIT '+no(U-1),'plain')+'<span>'+(v?'GENKI VOCABULARY':'FLASHCARDS')+'</span>'+btn('words',String(deckOrder.indexOf(i)+1)+' / '+deckCount,'plain','Browse all words')+bookmark(i)+'</div>'+
 '<div class="deckbody"><button class="display" data-a="flip" aria-label="'+(flip?'Hide answer':'Reveal answer')+'"><span class="cam"><img alt="" src="art/'+image+'.webp"><b>● CAM '+no(U-1)+'</b></span><span class="glass"><span class=phonetic lang="ja">'+(k!==word&&reading?esc(k):'')+'</span><strong style="--len:'+Math.max(4,Array.from(word).length)+'" lang="ja">'+esc(word)+'</strong>'+(sourceCourse&&state.sourceRomaji?'<span class=u1Romaji>'+esc(sourceCourse.vocabRomaji[deckOrder.indexOf(i)]||'')+'</span>':'')+'<span class=definition>'+(flip?esc(m):'Tap to reveal')+'</span></span></button>'+
 '<div class=terminalText><div class=decklabel><strong>'+(v?esc(v.category)+(v.additional?' · Additional':''):'In context')+'</strong><button data-a="cardkana" aria-pressed="'+reading+'">Word <i></i></button><button data-a="cardruby" aria-pressed="'+furigana+'">Furigana <i></i></button>'+(sourceCourse?'<button data-a="sourceRomaji" aria-pressed="'+!!state.sourceRomaji+'">Romaji <i></i></button>':'')+((v&&U<=2&&v.kanji)?'<button data-a="sourceKanji" aria-pressed="'+!!state.sourceKanji+'">Kanji <i></i></button>':'')+'</div>'+
 '<div class=examples>'+(flip?(context||'<div class=hiddenCard><p>Vocabulary meaning from the textbook.</p></div>'):'<div class=hiddenCard>'+ic('cards',28)+'<p>What does this word mean?</p><small>Flip the card to reveal the textbook meaning.</small></div>')+'</div></div></div>'+
 '<div class=deckbar>'+btn('prev',ic('prev',22),'deckStep','Previous word')+btn('flip',flip?'Flip card':'Reveal','deckFlip')+btn('next',ic('next',22),'deckStep','Next word')+'</div><div class=decklinks>'+btn('words','All words','plain')+btn('notebook','Notebook · '+deckHeads().length,'plain')+btn('srstart','Review · '+dueHeads().length,'plain')+'</div></div>'
}
function refreshDeck(reset=false){
 const el=$('.terminal'),y=el?.scrollTop||0,scroll=$('.examples')?.scrollTop||0
 const focus=document.activeElement?.dataset?.a
 main.innerHTML=card()
 if(!reset){$('.terminal').scrollTop=y;$('.examples').scrollTop=scroll}
 if(focus&&/^(flip|next|prev|cardkana|cardruby|cardline:\d|save:\d+)$/.test(focus))main.querySelector?.('[data-a="'+focus+'"]')?.focus({preventScroll:true})
}
function changeCard(step){
 state.deck=deckOrder[(Math.max(0,deckOrder.indexOf(state.deck))+step+deckCount)%deckCount]
 flip=false;cardLines.clear();save();refreshDeck(true)
}
document.addEventListener('touchstart',e=>{
 skipTap=false;startTouch=null
 if(screen==='terminal'&&e.touches.length===1&&e.target.closest('.deckbody'))startTouch=e.touches[0]
},{passive:true})
document.addEventListener('touchend',e=>{
 if(!startTouch||screen!=='terminal')return
 const x=e.changedTouches[0].clientX-startTouch.clientX,y=e.changedTouches[0].clientY-startTouch.clientY
 startTouch=null
 if(Math.abs(x)>48&&Math.abs(x)>1.7*Math.abs(y)){
  skipTap=true;setTimeout(()=>skipTap=false,400);changeCard(x<0?1:-1)
 }
},{passive:true})
document.addEventListener('touchcancel',()=>startTouch=null)
document.addEventListener('keydown',e=>{
 if(screen!=='terminal'||sheet.open||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changeCard(e.key==='ArrowRight'?1:-1)}
 else if(e.key===' '&&e.target===document.body){e.preventDefault();flip=!flip;refreshDeck()}
})

function activityList(){
return '<div class=rows>'+activities.map(([name,detail,icon,color,min],i)=>'<button data-a="start:'+i+'" class="act"><span class="symbol '+color+'">'+ic(icon,24)+'</span><span class=desc><strong>'+name+'</strong><small>'+detail+'</small></span><small class=time>'+min+' min</small><span class="status '+(state.done.includes(i)?'done':state.at[i]?'partial':'')+'">'+(state.done.includes(i)?ic('check',15):'')+'</span>'+ic('next',17)+'</button>').join('')+'</div>'
}
let sceneNo=0
const allGroups=scenesU1.flatMap(s=>s.groups)
const getScene=g=>scenesU1.find(s=>s.groups.includes(g))
const doneSet=g=>pageDone(g)===g.items.length
const nums=groups=>groups.reduce(([a,b],g)=>[a+pageDone(g),b+g.items.length],[0,0])
const no=n=>String(n+1).padStart(2,'0')
const stripes='<span class=stripes aria-hidden=true><i></i><i></i><i></i></span>'
const art=(s,cls='')=>'<img class="'+cls+'" src="art/'+s.art+'.webp" alt="'+esc(s.alt)+'">'
const tapeIcon='<span class=tape aria-hidden=true><i></i></span>'
const firstGap=groups=>groups.find(g=>!doneSet(g))
function currentScene(){
 const s=Number.isInteger(state.sceneIndex)?scenesU1[state.sceneIndex]:getScene(allGroups.find(g=>g.id===bookData().last))
 return s||getScene(firstGap(allGroups))||scenesU1[0]
}
function home(){
 const here=currentScene(),[d,n]=nums(allGroups),begun=state.sceneIndex!=null||d>0
 const pending=here.groups.find(g=>g.id===bookData().last&&!doneSet(g)&&!wholeDialogue(g))
 const label=d===n?'Revisit story':begun?'Continue':'Start story'
 const sceneArt=here.i===0&&U===2?'night-market':here.art
 const title=['新しい友達','買い物','デートの約束','初めてのデート','沖縄旅行','ロバートの一日','家族の写真','バーベキュー','歌舞伎','冬休みの予定'][U-1]
 const cover='<div class=nightCover><div class=nightFrame><img fetchpriority=high src="art/'+sceneArt+'.webp" alt="'+(sceneArt==='night-market'?'Mary examines a yellow cassette player at a rainy night market.':esc(here.alt))+'"><span lang="ja">'+title+'</span><h1 style="--size:'+([13.4,20,11.7,11.9,10.25,8.6,12.4,18,20,8.3][U-1])+'cqw">'+unitTitle+'</h1></div>'+
 btn(canonical?'originalStart':pending?'set:'+pending.id:'scene:'+here.i,'<b>'+no(here.i)+'</b><span><strong>'+esc(canonical?'Study GENKI':here.title)+'</strong><small>'+esc(canonical?'Original content · Third edition':here.topic)+'</small></span><i>'+ic('arrow',29)+'</i>','expressStart',label+' · '+here.title)+'</div>'
 const ordered=scenesU1.slice(here.i+1).concat(scenesU1.slice(0,here.i))
 const scenes=ordered.map(s=>{
 const [x,y]=nums(s.groups)
 return btn('scene:'+s.i,'<span class=shot>'+art(s)+'<b>'+no(s.i)+'</b>'+(x===y?'<i>'+ic('check',18)+'</i>':'')+'</span><strong>'+esc(s.title)+'</strong>','sceneTile')})
 const episodes='<div class="reel"><h2>'+(here.i===scenesU1.length-1?'Revisit':'Up next')+'</h2><div class="stills">'+scenes.slice(0,2).join('')+'</div><details class=moreScenes><summary>All scenes · '+scenesU1.length+'</summary><div class=stills>'+scenesU1.map(s=>s===here?btn('scene:'+s.i,'<span class=shot>'+art(s)+'<b>'+no(s.i)+'</b></span><strong>'+esc(s.title)+'</strong>','sceneTile'):scenes[ordered.indexOf(s)]).join('')+'</div></details></div>'
 const shelf=(canonical?sourceHomeLinks():'')+'<div class=nightShelf><div class="meter bt"><span>'+(canonical?'Adapted practice progress':'Unit '+U+' progress')+'</span><div class=bar><i style="width:'+100*d/n+'%"></i></div><b>'+Math.floor(d*100/n)+'%</b></div>'+
 '<div class=sides>'+[0,1].map(b=>{let [x,y]=statsFor(b);return btn(canonical?'sourceTab:'+(b?'work':'text'):'booktab:'+b,'<b>'+(b?'B':'A')+'</b><span><strong>'+sources[b].name+'</strong><small>'+x+' / '+y+'</small></span>'+ic('next',15),'side')}).join('')+'</div></div>'
 return '<div class=express>'+cover+'<div class=rail>'+(canonical?shelf+episodes:episodes+shelf)+unitTabs()+'</div></div>'+(deckHeads().length?revisionStrip():'')+extensionHome()+'<div class="columns extras"><section><div class="bt issue"><h2>Extra practice</h2>'+stripes+'</div>'+activityList()+'</section><aside><div class="bt issue"><h2>Vocabulary</h2>'+btn('words','All words','plain')+'</div>'+btn('terminal',ic('cards')+'<span>Flashcards</span><b>'+deckCount+'</b>'+ic('next',17),'linkrow')+btn('notebook',ic('book')+'<span>Vocabulary notebook</span><b>'+deckHeads().length+'</b>','linkrow')+btn('review',ic('repeat')+'<span>Mistake notebook</span><b>'+outstanding()+'</b>'+ic('next',17),'linkrow')+'</aside></div>'
}

function bookIndex(){
 const b=bookData().tab
 return '<div class=bookIndex><div class="bt issue">'+btn(canonical?'originalStart':'home',ic('prev',16)+(canonical?' Original GENKI':' Story scenes'),'plain')+(b<2?btn('studybook','Resume '+sources[b].name.toLowerCase(),'secondary'):btn('resume','Resume practice','secondary'))+'</div>'+bookTabs()+(b===2?activityList():bookRows(b))+'</div>'
}
function openScene(n){
 const s=scenesU1[n];if(!s)return
 if(n<dialogueCount)return openGroup(s.groups[0])
 sceneNo=n;state.sceneIndex=n;bookData().last=null;beginScene();save();go('scene')
}
function sceneStrip(s){
 return '<div class="studyhead scenehead">'+btn('home',ic('prev',20),'round','Back to story scenes')+'<strong>Unit '+U+' &nbsp; / &nbsp; Scene '+no(s.i)+'</strong><div class=push>'+btn('scene:'+Math.max(0,s.i-1),ic('prev',18),'bare','Previous scene').replace('<button ',s.i?'<button ':'<button disabled ')+btn(s.i===scenesU1.length-1?'home':'scene:'+(s.i+1),ic(s.i===scenesU1.length-1?'home':'next',18),'bare',s.i===scenesU1.length-1?'Home':'Next scene')+'</div></div>'
}
function fullArt(s){
 return '<figure class=film>'+art(s)+'<figcaption>'+s.where+'</figcaption></figure>'
}
function linesHtml(lines,english,scene,readings){
 return lines.map(([name,line,en],row)=>'<div class="lineScript '+(name==='メアリー'?'isMary':'')+'"><b lang=ja>'+esc(name)+'</b><div>'+clickableLine(scene,row,readings)+(sourceCourse&&scene<2&&readerMode==='study'&&state.sourceRomaji?'<small class=u1Romaji>'+esc(sourceCourse.dialogueRomaji[scene]?.[row]||'')+'</small>':'')+'</div><p class=english '+(english?'':'hidden')+'>'+esc(en)+'</p></div>').join('')
}
function quickCheck(s){
 const [question,options]=selfChecks[s.i]
 return '<section class=checkpoint><div class=eyebrow>Story check · Optional</div><h3>'+question+'</h3><div class=answers>'+options.map((opt,i)=>btn('selfcheck:'+i,opt,'option')).join('')+'</div><p role=status></p></section>'
}
function learnNote(s){
 return '<div class=learnNote><div class=eyebrow>Language note</div><h3>'+s.point+'</h3><p>'+s.note+'</p><div class=sample>'+jp(s.example)+'<small>'+s.meaning+'</small></div></div>'
}
function sceneTasks(s){
 const sets=s.groups.filter(g=>!wholeDialogue(g)),[x,y]=nums(sets)
 return '<section class=sets id=tasks>'+(sets.length?'<div class="bt issue"><h2>Scene practice</h2><small>'+x+' / '+y+'</small></div>'+sets.map(g=>{
 let n=pageDone(g)
 return btn('set:'+g.id,'<b class="srcTag b'+g.book+'">'+(g.book?'B':'A')+'</b><span class=desc><small>'+sources[g.book].name+(g.items[0].audio?' · Listening':'')+'</small><strong>'+g.name+'</strong></span><small>'+n+'/'+g.items.length+'</small>'+ic(doneSet(g)?'check':'next',16),'setline')
 }).join(''):'')+(s.extra!=null?btn('start:'+s.extra,ic('cards',20)+' Extra practice · '+activities[s.extra][0]+ic('next',16),'bonus'):'')+'</section>'
}
function nextScene(s){
 if(s.i===scenesU1.length-1){
 const g=firstGap(allGroups)
 return '<div class=closing><h2>End of the story</h2>'+(g?btn('scene:'+getScene(g).i,'Return to unfinished practice '+ic('next',16)) : '<p>Unit '+U+' complete · Both books</p>'+btn('review','Review Unit '+U)+(U<10?'<a class="unitOpen" href="?unit='+(U+1)+'">Next unit · '+course[U]+' →</a>':''))+'</div>'
 }
 return btn('scene:'+(s.i+1),'<small>Next scene</small><b>'+scenesU1[s.i+1].title+'</b>'+ic('next',18),'nextscene')
}
function sceneView(s,book=null){
 const g=book,first=s.i===0,more=s.i+1<dialogueCount
 const actions=g?btn('bkread',(more?'Next dialogue':firstGap(s.groups.slice(1))?'Continue to practice':'Next scene')+ic('next',16)):(firstGap(s.groups)?btn('set:'+firstGap(s.groups).id,'Continue to practice'+ic('next',16)):btn('openTasks','Review practice','secondary'))
 const caption=g?g.name:'Story dialogue'+(s.i===scenesU1.length-1&&U===1?' · Mary’s note':'')
 return '<section class="reader bookstudy">'+sceneStrip(s)+'<div class=spread><div class=firstCol>'+fullArt(s)+'<div class=storyIntro><div class=eyebrow>'+(g?(U>=6?'Adapted dialogue':'Textbook'):'Story interlude')+' · '+s.where+'</div><h1>'+s.title+'</h1><p>'+s.lead+'</p></div></div>'+
 '<div class=secondCol>'+dialoguePanel(s,g,caption)+quickCheck(s)+'<div class="actions sceneactions">'+actions+'</div>'+learnNote(s)+sceneTasks(s)+(more?'':nextScene(s))+'</div></div></section>'
}
function dialogueAudio(i,open=false){
 const audioIdx=tracks.findIndex(t=>t[0]==='K'+no(U-1)+'-0'+(i*2+1+Number(pausedVersion)))
 if(!tracksHere[audioIdx]&&trackInfo(audioIdx)[1]==='none')return audioNote(audioIdx)
 return '<details class="clip cassette" '+(open||canPlay(audioIdx)||pausedVersion?'open':'')+'><summary>'+tapeIcon+' Listen · '+trackCode(audioIdx)+'</summary><div class=mode><button data-a="bkaudio:0" aria-pressed="'+!pausedVersion+'">Natural</button><button data-a="bkaudio:1" aria-pressed="'+pausedVersion+'">With pauses</button></div>'+media(audioIdx)+official()+'</details>'
}
function exerciseArt(g){
 const s=getScene(g)
 return '<div class=exerciseArt>'+btn('scene:'+s.i,ic('prev',15)+' Scene '+no(s.i)+' · '+s.title,'sceneReturn')+fullArt(g.illustration||s)+'</div>'
}
function afterSet(g){
 const s=getScene(g)
 const rest=s.groups.filter(k=>!wholeDialogue(k))
 const next=firstGap(rest.slice(rest.indexOf(g)+1))||firstGap(rest.filter(k=>!k.items[0].audio))
 if(next)return openGroup(next,next.items.findIndex((x,i)=>!record(next,i).done))
 if(U>=6&&s.i<2&&doneSet(scenesU1[s.i+1].groups[0])){const target=firstGap(scenesU1[s.i+1].groups);if(target)return openGroup(target)}
 if(s.i<scenesU1.length-1)return openScene(s.i+1)
 const pending=firstGap(allGroups)
 if(pending){state.sceneIndex=getScene(pending).i;bookData().last=pending.id;save()}
 go('home');toast(pending?'Set complete. Continue to unfinished practice.':'Unit '+U+' complete!')
}
function profileCard(){
 return '<div class=ident><div><strong lang=ja>木村 たけし</strong><small>TAKESHI KIMURA</small></div><div><b><small>Age</small>22</b><b><small>From</small>Japan</b><b><small>Year</small>Fourth</b></div></div>'
}

function top(title,sub=''){return '<div class=pagehead><h1>'+title+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div>'}
function lessons(){return courseBooks()}
function wordlist(ids){let cat='';return ids.map(i=>{const v=srcMeta(i),name=v?(U<=2?v.kana:v.kanji||v.kana):words[i][0],k=v?.kana||words[i][1],m=v?.meaning||words[i][2],category=v?(v.additional?'Additional · ':'')+v.category:'';const title=category&&category!==cat?'<h3 class="sourceVocabGroup">'+esc(category)+'</h3>':'';cat=category;return title+'<div class="line word">'+btn('jumpCard:'+i,'<strong lang=ja>'+esc(name)+'</strong>','wordLink')+'<span lang=ja>'+esc(k===name?'':k)+'</span><span>'+esc(m)+'</span>'+bookmark(i)+'</div>'}).join('')}
function reviewPage(){
return revisionStrip()+otherDue()+overviewLink()+bookReview()
}
function render(scroll=false){
nav()
document.body.classList.toggle('coverPage',screen==='home')
document.body.classList.toggle('deckPage',screen==='terminal')
main.innerHTML=screen==='sourceIndex'?sourceIndex():screen==='sourceSheet'?sourceSheet():screen==='terminal'?card():screen==='bonus'?bonusPage():screen==='exam'?examPage():screen==='extraReader'?'<div class="reader bookstudy">'+btn('notebook','Back to notebook','plain')+dialoguePanel({i:scenesU1.length},null,activities[0][1])+'</div>':screen==='notebook'?vocabularyPage():screen==='cards'?cardsPage():screen==='scene'?sceneView(scenesU1[sceneNo]):screen==='bookIndex'?bookIndex():screen==='books'?bookQuestion():screen==='home'?home():screen==='course'?lessons():screen==='listen'?listening():screen==='review'?reviewPage():screen==='words'?top('Vocabulary','Unit '+U+' · '+deckCount+' words')+'<div class=sectionhead>'+btn('notebook','Vocabulary notebook','plain')+btn(canonical?'terminal':'start:1',canonical?'Study flashcards':'Practice words')+'</div><div class="panel list">'+wordlist(deckOrder)+'</div>':screen==='result'?result():study()
if(screen==='sourceSheet')initNativePads()
if(screen==='books'&&currentItem().draw)wirePad();if(activeMedia>=0&&$('#audioSlot'))$('#audioSlot').append(player);if(scroll)window.scrollTo(0,0)
}
function stopAudio(){loadId++;document.body.append(player);player.controls=false;player.pause();player.loop=false;player.removeAttribute('src');player.load();if(audioLink)URL.revokeObjectURL(audioLink);audioLink='';activeMedia=-1}
function go(v){rehearsal=null;stopAudio();screen=v;review=false;flip=false;render(true)}
function resetItem(){extraHints=0;extraWrite=defaultWrite(units[idx]?.[pos]||{});selected=-1;tiles=[];answered=false;draft='';translated=false}
function start(i,retry=false){
stopAudio();if(!['study','result'].includes(screen))returnPage=screen==='words'?'home':screen
review=retry;sessionScore=sessionCount=0
if(retry){returnPage='review';reviewKeys=state.errors.slice();rpos=0;[idx,pos]=reviewKeys[0].split('-').map(Number)}
else{idx=i;pos=state.at[i];state.active=i;save()}
screen='study';resetItem();if(!retry)restore();render(true)
}
function onward(){
if(!review){if(state.pending)delete state.pending[idx];state.at[idx]=pos+1;pos++;if(pos===units[idx].length){state.at[idx]=0;if(!state.done.includes(idx))state.done.push(idx);state.active=units.findIndex((u,i)=>!state.done.includes(i));if(state.active<0)state.active=0;screen='result'}save()}
else{rpos++;if(rpos===reviewKeys.length)screen='result';else [idx,pos]=reviewKeys[rpos].split('-').map(Number)}
if(screen==='result')stopAudio();resetItem();render(true)
}
function result(){return '<div class="study panel finish"><span class="symbol mint">'+ic('checklist',32)+'</span><h1>'+(review?'Review':activities[idx][0])+' complete</h1><p>'+sessionScore+' of '+sessionCount+' answers correct this session.</p><p>'+state.errors.length+' questions in your review list.</p><div class=actions>'+btn('home','Back to lesson','secondary')+(state.errors.length?btn('retry','Review mistakes'):state.done.length<6?btn('resume','Continue lesson'):btn('words','Browse vocabulary'))+'</div></div>'}

function isRight(item){return gradeExtra(item).ok}
function readyExtra(item){return writtenExtra(item)||item.type?!!draft.trim():item.tiles?tiles.length>0:selected>=0}
function check(){
const item=units[idx][pos]
if(answered||!readyExtra(item))return
answered=true;const key=idx+'-'+pos
sessionCount++;state.attempts++
const grade=gradeExtra(item)
logGrade('e-'+key,grade,extraHints,false,!!writtenExtra(item))
if(review&&state.pending?.[idx]?.pos===pos&&state.pending[idx].answered){
 state.pending[idx]={pos,selected,tiles:tiles.slice(),draft,answered,extraWrite,extraHints}
}
if(grade.ok){sessionScore++;state.right++;state.errors=state.errors.filter(k=>k!==key)}
else if(!state.errors.includes(key))state.errors.push(key)
remember();save();render();$('.feedback')?.scrollIntoView({block:'nearest'})
}
function study(){
const item=units[idx][pos], total=review?reviewKeys.length:units[idx].length,num=(review?rpos:pos)+1
const next=btn('onward',num===total?'Finish':'Continue')
let body=''
if(item.dialogue)body='<div class=bt><h2>'+activities[0][1]+'</h2>'+btn('translate',translated?'Hide English':'Show English','plain')+'</div><p>'+(U===1?'Yui and Ren meet before class. ':'')+'Read the conversation, then answer two questions.</p><div class=dialogue>'+dialogue.map(([who,line,en],i)=>'<div class="speech '+(i%2?'alt':'')+'"><b>'+who+'</b><div>'+clickableLine(scenesU1.length,i,state.furigana)+(translated?'<small>'+en+'</small>':'')+'</div></div>').join('')+'</div><div class=actions>'+next+'</div>'
else if(item.listen)body='<h2>Listen for the details</h2><p>'+(U>1?'Use Dialogue I from Unit '+U+' for these questions. Listen in the publisher’s video or add your recording below.':'Watch the first conversation between Mary and Takeshi in the publisher’s Unit '+U+' video, or play your own K01-01 recording. Listen for a name, nationality and year of study.')+'</p>'+official()+media(0)+'<div class=actions>'+next+'</div>'
else if(item.body)body='<div class=eyebrow>'+item.label+'</div><h2>'+item.title+'</h2><p>'+item.body+'</p><div class=example>'+jp(item.jp)+(translated?'<p>'+item.meaning+'</p>':'')+btn('translate',translated?'Hide translation':'Show translation','plain')+'</div><p>'+item.extra+'</p><div class=actions>'+next+'</div>'
else{
const spec=extraSpec(item),group=extraGroup(idx)
body=(idx===3?'<div class=bt>'+official()+ (canPlay(0)?'<div>'+btn('play:0','Play K'+no(U-1)+'-01','plain')+'<div id=audioSlot></div></div>':'')+'</div>':'')+'<div class=bt><h2>'+item.prompt+'</h2>'+(item.word!=null?bookmark(item.word):'')+'</div>'+(item.jp?'<div class=question>'+jp(item.jp)+'</div>':'')
if(item.choices)body+='<div class=choices>'+item.choices.map((v,i)=>'<button data-a="pick:'+i+'" class="option '+(answered&&i===item.correct?'correct':selected===i?answered?'incorrect':'picked':'')+'" '+(answered?'disabled':'')+'><b>'+String.fromCharCode(65+i)+'</b>'+v+'</button>').join('')+'</div>'
if(item.tiles)body+='<p>Tap the words in order. Tap a placed word to remove it.</p><div class=slots>'+tiles.map((v,i)=>btn('undo:'+i,item.tiles[v],'tile')).join('')+'</div><div class=tilebank>'+item.tiles.map((v,i)=>'<button class=tile data-a="tile:'+i+'" '+(tiles.includes(i)?'disabled':'')+'>'+v+'</button>').join('')+'</div>'
if(item.type)body+='<input aria-label="Answer in hiragana" lang=ja id=entry autocomplete=off placeholder="ひらがな" value="'+esc(draft)+'" '+(answered?'disabled':'')+'><div class=tilebank>'+[...new Set([...item.correct,...'がくせいんにほんごかはの'])].sort().map(s=>btn('letter:'+s,s,'tile small')).join('')+btn('erase','⌫','tile small','Erase character')+'</div>'
if(hasWriting(item))body=(!answered?answerMode('extramode',extraWrite,item.word!=null?'Choices':'Tiles'):'')+(extraWrite?extraWriter(item):body)
body+=answered?feedback(gradeExtra(item),spec,group,extraHints)+'<div class=actions>'+(review?btn('review','Notebook','plain'):'')+next+'</div>':hintBox(spec,group,extraHints,extraInput(item))+(item.choices&&!writtenExtra(item)?'':'<div class=actions><button class=primary id=check data-a=check '+(readyExtra(item)?'':'disabled')+'>Check answer</button></div>')
}
if(idx===2&&item.body)body+=btn('set:'+(item.link||'w'+(1+pos/3)),ic('checklist',17)+' Practice in the workbook · Unit '+U+'','plain')
return '<div class=study><div class=studyhead>'+btn('exit',ic('close'),'round','Leave activity')+'<b>'+(review?'Review':activities[idx][0])+'</b><div class=bar><i style="width:'+100*(num-1)/total+'%"></i></div><small>'+num+' / '+total+'</small></div><div class="panel inner">'+body+'</div></div>'
}
function official(){
return '<div class="bt official"><a class="plain video" href="https://vimeo.com/'+[604440513,604448612,604449624,604449900,604450075,604451084,604451422,604451529,604451851,604451942][U-1]+'" target=_blank rel=noopener>'+ic('play',15,true)+' Official Unit '+U+' video</a><a class=plain href="https://genki3.japantimes.co.jp/en/student/dialoguevideo.html" target=_blank rel=noopener>Publisher’s site</a></div>'}
const db=new Promise((resolve,reject)=>{const req=indexedDB.open('genki-audio'+(U===1?'':'-'+U),1);req.onupgradeneeded=()=>req.result.createObjectStore('files');req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result)})
async function fileOp(method,...args){const base=await db;return new Promise((resolve,reject)=>{let tx=base.transaction('files','readwrite'),req=tx.objectStore('files')[method](...args);tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error)})}
let tracksEd={}
async function readTracks(){const here={},ed={};for(const k of await fileOp('getAllKeys')){const e=k<extraTrack?await audioEdition(await fileOp('get',k)):0
// Drive has the third edition: do not let an old second-edition file hide it.
if(e===2&&driveLink?.files[audioMap[U].t3[k]?.[0]])continue
here[k]=true;if(k<extraTrack)ed[k]=e}tracksEd=ed;tracksHere=here}
async function loadTracks(){try{await readTracks();if(screen==='listen'||screen==='books'||screen==='bonus'||screen==='sourceSheet')render()}catch{}}
const trackInfo=i=>tracksHere[i]&&tracksEd[i]===0?['','','']:audioMap[U][tracksHere[i]&&tracksEd[i]===2?'t':'t3'][i]||['','','']
const trackCode=i=>i>=extraTrack||i===bonusTrack?tracks[i][0]:trackInfo(i)[1]==='none'?'':trackInfo(i)[0]||tracks[i][0]
const driveCode=i=>{if(!driveLink||tracksHere[i]||i===bonusTrack||oldExtra(i))return '';const c=trackCode(i);return driveLink.files[c]?c:''}
const bundledCode=i=>{if((location.hostname&&location.hostname!=='127.0.0.1'&&location.hostname!=='localhost')||U!==5||tracksHere[i]||i===bonusTrack||oldExtra(i))return '';const c=trackCode(i);return /^(K05-(0[1-9]|1[0-6])|W05-[ABC]|Y05-[12])$/.test(c)?'./audio/u05/'+c.replace('-','_')+'.mp3':''}
const canPlay=i=>!!tracksHere[i]||!!bundledCode(i)||!!driveCode(i)
const oldExtra=i=>i>=extraTrack&&i<extraTrack+audioMap[U].x.length
function audioNote(i){const [file,kind,note]=trackInfo(i);if(!kind||(!note&&tracksEd[i]!==2))return ''
return '<p class="audioNote '+kind+'">'+(kind==='none'?'<strong>No recording.</strong> ':kind==='similar'?'<strong>Similar conversation.</strong> ':kind==='close'?'<strong>Almost the same.</strong> ':'')+note+(tracksHere[i]&&tracksEd[i]===2?' <small>Second-edition file '+file+'. Add the third-edition files to replace it.</small>':'')+'</p>'}
function media(i){
return '<div class=media><div class=bt><strong>'+(trackCode(i)||'App scene')+'</strong>'+(tracksHere[i]?btn('remove:'+i,'Remove file','plain'):bundledCode(i)?'<small>Included on device</small>':driveCode(i)?'<small>From Google Drive</small>':'<small>Not added</small>')+'</div><p>'+tracks[i][1]+'</p>'+audioNote(i)+(canPlay(i)?'<div class=bt>'+btn('play:'+i,ic('play',14,true)+' Play track','secondary')+btn('speed',speed+'×','plain')+btn('loop',ic('repeat',17)+(player.loop?' Repeat on':' Repeat off'),'plain')+'</div>'+(driveCode(i)?btn('keepAudio:'+i,'Save for offline','plain'):''):'<label class="secondary file">'+ic('folder',18)+' Add audio file<input type=file data-track="'+i+'" accept="audio/*,.m4a,.mp3,.wav"></label>')+'<div id=audioSlot></div></div>'
}
function listening(){const empty=!audioCount()[0];return (empty?audioSetup():'')+'<div class=audioCover>'+fullArt(scenesU1[5])+'</div>'+top('Listen',U>=6?'Use the official video or add your recordings. The illustrated scenes adapt the lesson and may differ from the audio.':'Use the official video or pair these track codes with your own recordings.')+'<div class="panel inner listenbox">'+official()+media(track)+(empty?'':audioSetup())+'<div class=rows>'+tracks.slice(0,extraTrack).map(trackRow).join('')+'</div>'+moreAudio()+'</div>'}
function moreAudio(){const rows=tracks.map((t,i)=>[t,i]).filter(([,i])=>i>=extraTrack&&(!oldExtra(i)||tracksHere[i])),old=rows.some(([,i])=>oldExtra(i))
return '<details class=moreAudio '+(track>=extraTrack?'open':'')+'><summary>More recordings · '+rows.length+'</summary><p>Vocabulary, readings and practice from the book that do not have their own page in this app.</p><div class=rows>'+rows.map(([t,i])=>trackRow(t,i)).join('')+'</div>'+(old?'<p>Rows marked 2nd ed. are old files.</p>'+btn('oldAudio','Delete second-edition extras','plain'):'')+'</details>'}
const trackRow=([,t],i)=>btn('track:'+i,ic('wave')+'<strong>'+trackCode(i)+'</strong><span>'+t+(oldExtra(i)||tracksEd[i]===2?' · 2nd ed.':'')+'</span>'+(tracksHere[i]?ic('check'):bundledCode(i)?'<small>Included</small>':driveCode(i)?'<small>Drive</small>':trackInfo(i)[1]==='none'?'<small>No recording</small>':ic('next',16)),'track '+(i===track?'current':''))
const audioCount=()=>{const want=audioMap[U].t3.map((t,i)=>t[0]?i:-1).filter(i=>i>=0);return [want.filter(i=>canPlay(i)&&tracksEd[i]!==2).length,want.length]}
function audioSetup(){const [have,all]=audioCount()
return '<details class=audioSetup '+(have?'':'open')+'><summary>GENKI recordings · '+have+' of '+all+' ready in Unit '+U+'</summary>'
+(driveLink?'<h3>Connected to Google Drive</h3><p>The app plays the recordings from your folder. It needs internet and does not fill this device.</p><div class=bt>'+btn('driveAgain','Read the folder again','secondary')+btn('driveOff','Disconnect','plain')+'</div>'
:'<h3>Play from Google Drive</h3><p>The recordings stay in Drive and do not fill this device. You need internet to listen.</p><form id=driveForm class=driveForm><label>Drive folder link<input id=driveFolder type=url inputmode=url autocomplete=off placeholder="https://drive.google.com/drive/folders/…" required></label><label>Google key<input id=driveKey type=text autocomplete=off autocapitalize=off spellcheck=false placeholder="AIza…" required></label><button class=secondary type=submit>Connect to Drive</button></form>')
+'<p id=driveProgress role=status></p><details class=saveHere><summary>Save recordings on this device</summary><p>Choose the third-edition Textbook and Workbook zip files from Google Drive, or many MP3 files at once. The app puts every file in the right place in Units 1–10. The files stay on this device.</p><label class=line><span>Also add the extra practice recordings (about 141 MB more)</span><input type=checkbox id=audioExtras checked></label><label class="secondary file">'+ic('folder',18)+' Add all recordings<input type=file id=audioAll multiple accept=".zip,application/zip,audio/*,.mp3,.m4a"></label><p id=audioProgress role=status></p>'+btn('freeAudio','Delete saved recordings in all units','plain')+'</details></details>'}
async function connectDrive(link,key){const say=t=>{const p=$('#driveProgress');if(p){p.textContent=t;const d=p.closest('details');if(d)d.open=true}}
say('Reading your folder…')
try{const n=await driveConnect(link,key);stopAudio();await readTracks();render();say(n+' recordings ready for Units 1–10.');toast('Connected to Google Drive')}catch(e){say(e instanceof DriveError?e.message:'Could not connect. Try again.')}}
document.addEventListener('submit',e=>{if(e.target.id!=='driveForm')return;e.preventDefault();connectDrive($('#driveFolder').value,$('#driveKey').value)})
async function addAllAudio(input){
const out=$('#audioProgress'),extras=$('#audioExtras').checked,files=[...input.files];if(!files.length)return
stopAudio();out.textContent='Reading the files…'
try{const r=await importAudio(files,extras,(n,all)=>{const p=$('#audioProgress');if(p)p.textContent='Saving '+n+' of '+all+'. Keep this page open.'})
await readTracks();render()
const p=$('#audioProgress'),text=(r.saved?r.saved+' recordings saved for Units 1–10.':r.kept?'No new recordings.':'No GENKI recordings found in these files.')+(r.full?' Your device is full. Free some space and add the files again.':'')+(r.kept?' '+'Recordings already in the app stayed the same ('+r.kept+').':'')+(r.replaced?' '+r.replaced+' second-edition recordings were replaced.':'')+(r.later?' '+r.later+' files belong to Lessons 11 and 12, which are not in this app.':'')
if(p){for(let d=p.closest('details');d;d=d.parentElement.closest('details'))d.open=true;p.textContent=text}toast(r.saved?r.saved+' recordings saved':'No recordings saved')
}catch(e){const p=$('#audioProgress');if(p)p.textContent=e?.message==='zip'?'This zip is not complete. Download it again.':'Could not save the files. '+(e?.name||'Try again')+'.'}
}
// A short silent sound. Playing it inside the tap lets iPhone start the real track after it loads.
const silence='data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=='
let loadId=0
async function play(i){
const bundled=bundledCode(i),cloud=bundled?'':driveCode(i),code=cloud,b=$('[data-a="play:'+i+'"]'),label=b?.innerHTML
let id=loadId
try{if(i!==activeMedia){stopAudio();id=loadId;if(bundled){player.src=bundled;activeMedia=i}else{let f
if(cloud&&!driveCache.has(code)){player.src=silence;player.play().catch(()=>{});if(b){b.textContent='Loading…';b.disabled=true}}
f=cloud?await driveBlob(code):await fileOp('get',i)
if(id!==loadId)return
audioLink=URL.createObjectURL(f);player.src=audioLink;activeMedia=i}}
let slot=$('#audioSlot');if(slot){player.controls=true;slot.append(player)}player.playbackRate=speed;await player.play()
}catch(e){if(id===loadId)toast(e instanceof DriveError?e.message:e?.name==='NotAllowedError'?'Ready. Tap Play again.':e?.name==='AbortError'?'Tap Play again.':'Unable to play. Try an MP3 or M4A recording.')}
finally{if(b?.isConnected&&label){b.innerHTML=label;b.disabled=false}}
}
function modal(title,content){sheet.innerHTML='<div class=bt><h2>'+title+'</h2>'+btn('close',ic('close'),'bare','Close')+'</div>'+content;if(!sheet.open)sheet.showModal()}
function settings(){modal('Study settings','<p class=editionTag>GENKI Mobile 2.2</p>'+['furigana','large'].map((k,i)=>'<label class=line><strong>'+['Show furigana','Larger Japanese text'][i]+'</strong><input data-pref="'+k+'" type=checkbox '+(state[k]?'checked':'')+'></label>').join('')+''+(aiEnabled()?'<h3>AI tutor</h3>'+btn('aiSettings','Connect Gemini','secondary'):'')+'<h3>Offline study</h3><p>'+(offline?'Lesson files saved for offline study. External videos still need internet.':'Open this unit online to cache the lesson. External videos need internet.')+'</p><h3>Progress backup</h3><p>This backup covers Unit '+U+' in this browser. Save a backup to Files or Google Drive to transfer it. Audio files stay on this device.</p><div class=actions>'+btn('export','Export','secondary')+'<label class="secondary file">Import<input type=file id=import accept=".json,application/json"></label></div>')}
function backup(){let url=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Genki-I-unit-'+U+'-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function valid(s){
let range=(n,max)=>Number.isInteger(n)&&n>=0&&n<max
return (s.unit??1)===U&&(s.sceneIndex==null||range(s.sceneIndex,scenesU1.length))&&validBookData(s.books)&&validCoach(s)&&validSrs(s)&&extensionValid(s)&&(!s.pending||typeof s.pending==="object")&&s.version===1&&range(s.active,6)&&range(s.deck,words.length)&&Array.isArray(s.at)&&s.at.length===6&&s.at.every((p,i)=>range(p,units[i].length))&&[s.saved,s.done,s.errors].every(a=>Array.isArray(a)&&new Set(a).size===a.length)&&s.saved.every(i=>range(i,words.length))&&s.done.every(i=>range(i,6))&&s.errors.every(k=>typeof k==='string'&&/^\d-\d{1,2}$/.test(k)&&units[k[0]]?.[Number(k.slice(2))]?.prompt)&&range(s.right,1e9)&&range(s.attempts,1e9)&&s.right<=s.attempts&&typeof s.large==='boolean'&&typeof s.furigana==='boolean'}
document.addEventListener('change',async e=>{
let t=e.target
if(t.id==='audioAll')return addAllAudio(t)
if(t.dataset.pref){state[t.dataset.pref]=t.checked;save();render();return}
const file=t.files?.[0];if(!file)return
if(t.id==='import'){try{let incoming=JSON.parse(await file.text());if(!valid(incoming))throw Error();if(confirm('Replace progress on this device with your backup?')){state=incoming;initNotebook();initSrs();save();sheet.close();go('home');toast('Progress imported')}}catch{toast('Select a backup for Unit '+U+'.')}t.value='';return}
if(t.dataset.track!=null){try{await fileOp('put',file,Number(t.dataset.track));tracksHere[t.dataset.track]=true;tracksEd[t.dataset.track]=await audioEdition(file);render();toast('Track saved on this device')}catch{toast('Could not save this file. Check your device storage.')}}})
document.addEventListener('input',e=>{if(e.target.id==='entry'){draft=e.target.value;remember();save();$('#check').disabled=!draft.trim()}})
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&e.target.id==='entry')check()})
document.addEventListener('click',async e=>{
const b=e.target.closest('[data-a]');if(!b)return
const [a,v]=b.dataset.a.split(':'),n=Number(v)
if(skipTap&&e.detail&&screen==='terminal')return
if(a.startsWith('ai')&&aiEnabled()){void aiAction(a,v,n);return}
if(sourceAction(a,v,n))return
if(a==='dialogue')return openScene(currentScene().i<dialogueCount?currentScene().i:0)
if(a==='menu')return modal('GENKI I',unitTabs()+[['course','book','Course'],['listen','head','Listen'],['review','repeat','Review'],['notebook','cards','Vocabulary notebook'],['settings','settings','Study settings'],['progress','grid','My progress']].map(([key,icon,title])=>btn('menuGo:'+key,ic(icon)+'<span>'+title+'</span>'+ic('next',16),'linkrow')).join(''))
if(a==='menuGo'){sheet.close();if(v==='settings')return settings();if(v==='progress')return $('.avatar').click();return go(v)}
if(a==='jumpCard'){if(!deckOrder.includes(n))return;state.deck=n;save();cardLines.clear();return go('terminal')}
if(a==='sourceRomaji'){state.sourceRomaji=!state.sourceRomaji;save();return screen==='terminal'?refreshDeck():render()}
if(a==='sourceKanji'){state.sourceKanji=!state.sourceKanji;save();return refreshDeck()}
if(a==='terminal'){if(!deckOrder.includes(state.deck))state.deck=deckOrder[0];cardLines.clear();return go('terminal')}
if(a==='cardruby'){state.deckRuby=!state.deckRuby;save();return refreshDeck()}
if(a==='cardkana'){state.deckKana=state.deckKana===false;save();return refreshDeck()}
if(a==='cardline'){if(cardLines.has(n))cardLines.delete(n);else cardLines.add(n);return refreshDeck()}
if(extensionAction(a,n)||notebookActions(a,v,n))return
if(a==='coachhint')return takeHint()
if(a==='notes'){notebookFilter=v;render();return}
if(a==='notetry')return noteRetry(v)
if(a==='later'&&screen==='books'&&currentItem().audio){
 const s=getScene(pageSet),next=firstGap(s.groups.slice(s.groups.indexOf(pageSet)+1))
 if(next)return handleBook('set',next.id)
 return openScene(Math.min(s.i+1,scenesU1.length-1))
}
if(a==='scene')return openScene(n)
if(a==='openTasks')return $('#tasks')?.scrollIntoView({block:'start'})
if(a==='selfcheck'){
 const [question,options,key,why]=selfChecks[sceneNo]
 const correct=n===key
 document.querySelectorAll('.checkpoint button').forEach((el,i)=>{
 el.classList.toggle('incorrect',i===n&&!correct)
 el.classList.toggle('correct',correct&&i===key)
 el.setAttribute('aria-pressed',String(i===n))
 })
 $('.checkpoint p').textContent=correct?'Correct. '+why:'Try again. Read the exchange above or show the English.'
 return
}
if(a==='translations'){
 translated=!translated
 document.querySelectorAll('.fullscript .english').forEach(e=>e.hidden=!translated)
 b.textContent=translated?'Hide English':'Show English'
 b.setAttribute('aria-pressed',String(translated));return
}
if(a.startsWith('bk')||['booktab','studybook','set','redo','choosebook','plainentry','guide','unink','clearink'].includes(a))return handleBook(a,v)
if(a==='bookIndex'&&canonical){sourceTab='text';return go('sourceIndex')}
if(['home','bookIndex','course','listen','review','words'].includes(a))return go(a)
switch(a){
case 'resume':return start(state.active)
case 'start':return start(n)
case 'retry':return start(0,true)
case 'exit':return go(returnPage)
case 'onward':return onward()
case 'check':return check()
case 'settings':return settings()
case 'export':return backup()
case 'close':return sheet.close()
case 'progress':return modal('My progress','<p>Unit '+U+' · '+unitTitle+'</p>'+[...sources.map((b,i)=>[b.name+' items',statsFor(i).join(' / ')]),['Extra activities',state.done.length+' / 6'],['Extra answers correct',state.right+' / '+state.attempts],['Saved words',deckHeads().length],['Words due',dueHeads().length],['Learned words',deckHeads().filter(h=>learned(state.srs[h])).length],['Questions to review',outstanding()]].map(([k,v])=>'<div class=line><strong>'+k+'</strong>'+v+'</div>').join('')+'<p>'+(disk?'Saved in this browser':'Local storage unavailable')+'</p>'+btn('settings','Study settings','secondary'))
case 'flip':flip=!flip;return refreshDeck()
case 'prev':case 'next':return changeCard(a==='next'?1:-1)
case 'extramode':if(!answered){extraWrite=n===1;if(units[idx][pos].word!=null)state.vocabWrite=extraWrite;else state.preferWrite=extraWrite;remember();save()}break
case 'pick':if(!answered&&units[idx][pos].choices?.[n]!=null){selected=n;return check()}return
case 'translate':translated=!translated;break
case 'tile':if(!answered&&!tiles.includes(n))tiles.push(n);break
case 'undo':if(!answered)tiles.splice(n,1);break
case 'letter':case 'erase':if(!answered){draft=a==='letter'?draft+v:draft.slice(0,-1);remember();save();$('#entry').value=draft;$('#check').disabled=!draft.trim()}return
case 'track':stopAudio();track=n;render();$('.listenbox .media')?.scrollIntoView({block:'center'});return
case 'play':return play(n)
case 'loop':player.loop=!player.loop;b.innerHTML=ic('repeat',17)+(player.loop?' Repeat on':' Repeat off');return
case 'speed':speed=speed===1?.85:speed===.85?.7:1;player.playbackRate=speed;b.textContent=speed+'×';return
case 'driveAgain':return connectDrive(driveLink.link,driveLink.key)
case 'driveOff':if(!confirm('Disconnect Google Drive on this device? Your files in Drive stay.'))return;stopAudio();driveForget();await readTracks();break
case 'keepAudio':{b.disabled=true;b.textContent='Saving…';try{const f=await driveBlob(driveCode(n));await fileOp('put',f,n);stopAudio();await readTracks();toast('Saved for offline')}catch(x){toast(x instanceof DriveError?x.message:'Could not save. Check your device storage.')}break}
case 'freeAudio':if(!confirm('Delete the GENKI recordings saved on this device, in all units? Your progress and your own recordings stay.'))return;stopAudio();{const n=await removeSavedGenki();toast(n?n+' recordings deleted':'No saved recordings')};track=0;await readTracks();break
case 'oldAudio':if(!confirm('Delete the extra second-edition recordings in all units? Your progress stays.'))return;stopAudio();toast(await removeOldExtras()+' old recordings deleted');track=0;await readTracks();break
case 'remove':if(!confirm('Remove this local audio copy?'))return;stopAudio();await fileOp('delete',n);delete tracksHere[n];delete tracksEd[n];break
}
if(['tile','undo'].includes(a)){remember();save()}
render()
})
// Exercise sessions are separate from the original extra practice.
const bookData=()=>state.books??={answers:{},cursor:{},tab:0}
let pageSet,stepNo=0,plainEntry=false,inkOn=true,strokes=[]
const currentItem=()=>pageSet.items[stepNo]
const keyFor=(g,i)=>g.id+'-'+i
const record=(g,i)=>bookData().answers[keyFor(g,i)]||{}
const pageDone=g=>g.items.filter((x,i)=>record(g,i).done).length
const itemsFor=b=>bookGroups.filter(g=>g.book===b)
const statsFor=b=>itemsFor(b).reduce(([s,t],g)=>[s+pageDone(g),t+g.items.length],[0,0])
const missed=()=>bookGroups.flatMap(g=>g.items.flatMap((x,i)=>record(g,i).miss?[[g,i]]:[]))
const bookLink=(b,p,label)=>'<a target="_blank" rel="noopener noreferrer" href="https://drive.google.com/file/d/'+sources[b].id+'/view#page='+(p+sources[b].offset)+'">'+label+'</a>'
function bookTabs(){
return '<div class="booktabs">'+['Textbook','Workbook','Extra practice'].map((name,i)=>btn('booktab:'+i,ic(['book','checklist','cards'][i],18)+name,bookData().tab===i?'chosen':'')).join('')+'</div>'}
function bookRows(b){
 const list=itemsFor(b),[d,t]=statsFor(b)
 let h='<div class=sectionhead><h2>'+sources[b].name+'</h2><div class=summary><div class=bar><i style="width:'+100*d/t+'%"></i></div>'+d+' of '+t+'</div></div>'
 h+='<div class=sourcebox>'+bookLink(b,sources[b].grammar[U-1],ic('book',17)+' Open '+sources[b].name.toLowerCase()+' PDF')+'<small>Unit '+U+' · Adapted exercises</small></div>'
 let prev=''
 list.forEach((g,i)=>{
 const title=U>1?getScene(g).title:b?(g.page<21?'Grammar & practice':g.page<121?'Listening comprehension':g.page<126?'Reading & writing':'Hiragana listening'):(g.page<46?'Conversations':g.page<52?'Grammar & practice':g.page<296?'Time & review':'Reading & writing')
 if(title!==prev){if(prev)h+='</div>';prev=title;h+='<h3 class=groupname>'+title+'</h3><div class=rows>'}
 const n=pageDone(g),color=g.items[0].audio?'peach':g.page>120?'violet':b?'mint':'sky'
 const icon=g.items[0].audio?'head':g.page>120?'kana':b?'checklist':'book'
 h+=btn('set:'+g.id,'<span class="symbol '+color+'">'+ic(icon,22)+'</span><span class=desc><strong>'+g.name+'</strong><small>Unit '+U+' · '+(wholeDialogue(g)?(n===g.items.length?'Completed':n?'In progress':'Read dialogue'):n+'/'+g.items.length+' done')+'</small></span><span class="status '+(n===g.items.length?'done':n?'partial':'')+'">'+(n===g.items.length?ic('check',14):'')+'</span>'+ic('next',16),'act')
 if(g.id==='td'+dialogueCount)h+=btn('start:2','<span class="symbol violet">'+ic('book',22)+'</span><span class=desc><strong>Grammar guide</strong><small>Unit '+U+' · '+activities[2][1]+' · Guided practice</small></span>'+ic('next',16),'act')
 })
 return h+'</div>'
}
function courseBooks(){return top('Course','Both books · Third edition')+'<div class="panel list indexlist">'+course.map((name,i)=>'<details '+(i===U-1?'open':'')+'><summary>Unit '+(i+1)+' · '+name+'</summary>'+(i===U-1?'<div class=bt>'+btn('home','Story scenes','plain')+btn('booktab:0','Textbook activities','plain')+btn('booktab:1','Workbook activities','plain')+'</div>':i<10?'<a class="plain unitOpen" href="?unit='+(i+1)+'">Open illustrated unit →</a>':'<p>PDF study</p>')+sources.map((s,b)=>'<div class="sourcebox"><strong>'+s.name+'</strong><div>'+['grammar','writing'].map((k,j)=>{const p=s[k][i];return bookLink(b,p,(j?'Reading & writing':'Conversation & grammar'))}).join('')+'</div></div>').join('')+'</details>').join('')+'<p>Links open your Drive copies.</p></div>'}
function bookResume(b){
 const data=bookData(),list=itemsFor(b),last=list.find(g=>g.id===data.last&&pageDone(g)<g.items.length)
 return last||list.find(g=>pageDone(g)<g.items.length)||list[0]
}
function openGroup(g,at){
 if(!g)return
 if(pageSet!==g||screen!=='books'){stopAudio();pausedVersion=false;beginScene()}
 pageSet=g;sceneNo=getScene(g).i;state.sceneIndex=sceneNo;screen='books';const d=bookData();d.tab=g.book;d.last=g.id
 stepNo=wholeDialogue(g)?0:at??d.cursor[g.id]??0
 if(stepNo<0||stepNo>=g.items.length)stepNo=0
 if(!isPractice(g,stepNo))rehearsal=null
 if(!rehearsal)d.cursor[g.id]=stepNo
 plainEntry=pickEntry(g,rehearsal?.r||record(g,stepNo));strokes=[];inkOn=true;save();render(true)
}
const answerKey=()=>keyFor(pageSet,stepNo)
const answerRecord=()=>isPractice(pageSet,stepNo)?rehearsal.r:(bookData().answers[answerKey()]??={})
const kanaNorm=s=>String(s).normalize('NFKC').replace(/[\s。、！？!?.,・]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
// Match only readings that belong to this unit. Groups with the same sound
// but different meanings (e.g. 時 versus 字) are never globally interchangeable.
const jaForms={
 '私':'わたし','学生':'がくせい','先生':'せんせい','大学院生':'だいがくいんせい','大学生':'だいがくせい','大学':'だいがく','高校生':'こうこうせい','高校':'こうこう',
 '日本語':'にほんご','英語':'えいご','日本':'にほん','韓国':'かんこく','英国':'いぎりす','米国':'あめりか','人':'じん','専攻':'せんこう','留学生':'りゅうがくせい','友達':'ともだち','友だち':'ともだち','電話番号':'でんわばんごう','電話':'でんわ','番号':'ばんごう','名前':'なまえ','歴史':'れきし','看護師':'かんごし','今':'いま','午前':'ごぜん','午後':'ごご',
 '小川':'おがわ','山本':'やまもと','山下':'やました','武田':'たけだ','竹田':'たけだ','桜':'さくら','健':'たけし','武':'たけし','春菜':'はるな','春奈':'はるな','悠衣':'ゆい','結衣':'ゆい','由衣':'ゆい','蓮':'れん',
 '何年生':'なんねんせい','何歳':'なんさい','何才':'なんさい','何時':'なんじ','半':'はん','何':'なん','年生':'ねんせい','歳':'さい','才':'さい','時':'じ',
 '隆':'たかし','孝':'たかし','高志':'たかし','空':'そら','会社員':'かいしゃいん','経済':'けいざい','年':'とし'
}
const numeral=n=>(n>=10?(n>=20?'〇一二三四五六七八九'[Math.floor(n/10)]:'')+'十':'')+(n%10?'〇一二三四五六七八九'[n%10]:'')
const addCounter=(n,c,k)=>{for(const form of [n,numeral(n)])for(const counter of c)jaForms[form+counter]=k}
;['いち','に','さん','よ','ご','ろく','しち','はち','く','じゅう','じゅういち','じゅうに'].forEach((s,i)=>addCounter(i+1,['時','じ'],s+'じ'))
;['いち','に','さん','よ','ご','ろく'].forEach((s,i)=>addCounter(i+1,['年生','ねんせい'],s+'ねんせい'))
for(const [n,k] of Object.entries({16:'じゅうろく',19:'じゅうきゅう',20:'はたち',21:'にじゅういっ',22:'にじゅうに',23:'にじゅうさん',25:'にじゅうご',45:'よんじゅうご',47:'よんじゅうなな',48:'よんじゅうはっ'}))addCounter(Number(n),['歳','才','さい'],n==='20'?k:k+'さい')
if(U>1){
 for(const [jp,kana] of words)if(/[一-龯々]/.test(jp))jaForms[kanaNorm(jp)]=kanaNorm(kana)
 Object.assign(jaForms,unitReadings)
}
const readingPattern=new RegExp(Object.keys(jaForms).sort((a,b)=>b.length-a.length).join('|'),'gu')
function reading(s){
 return kanaNorm(s).replace(readingPattern,k=>jaForms[k]).replace(/にじゅっさい|にじっさい|にじゅうさい/g,'はたち').replace(/じ(?:30分|三十分|さんじゅっぷん|さんじっぷん)/g,'じはん').replace(/こんぴゅーた(?!ー)/g,'こんぴゅーたー')
}
function matchesJa(input,expected){
 if(U===5&&((input.includes('暑')&&expected.includes('熱'))||(input.includes('熱')&&expected.includes('暑'))))return false
 const a=reading(input),b=reading(expected)
 if(!a||!b)return false
 if(U>=3&&a!==b)return a.replace(/いえ([にへで])/g,'うち$1')===b.replace(/いえ([にへで])/g,'うち$1')
 return a===b
}
function answerMode(action,typed,other='Tiles'){
 return '<div class="mode" role="group" aria-label="Answer method">'+[[true,'Write'],[false,other]].map(([v,name])=>'<button data-a="'+action+':'+Number(v)+'" aria-pressed="'+(typed===v)+'">'+name+'</button>').join('')+'</div>'
}
function hasWriting(x){return x.tiles||x.word!=null}
function defaultWrite(x){
 if(x.word!=null)return state.vocabWrite??false
 return state.preferWrite??true
}
function writtenExtra(x){return hasWriting(x)&&extraWrite}
function extraModel(x){return x.word!=null?words[x.word][0]+' · '+words[x.word][1]:x.correct}
function extraWriter(x){
 const word=x.word!=null
 return '<div class=bt><h2>'+(word?'Write the Japanese word':esc(x.prompt))+'</h2>'+(word?bookmark(x.word):'')+'</div><div class="writingbox">'+(word?'<div class=question>'+esc(words[x.word][2])+'</div>':'')+'<label for="entry">Hiragana or kanji</label><input id=entry lang=ja autocomplete=off autocorrect=off spellcheck="false" maxlength=170 placeholder="日本語で入力" value="'+esc(draft)+'" '+(answered?'disabled':'')+'></div>'
}
function pickEntry(g,r){
 if(typeof r.plain==='boolean')return r.plain
 if(r.chosen?.length)return false
 if(r.text)return true
 if(g.id==='torder')return false
 return state.preferWrite??true
}
function wholeDialogue(g){return ['td1','td2','td3'].includes(g.id)}
function dialogueScreen(g){return sceneView(getScene(g),g)}
function bookAnswer(x,r){return x.parts&&!r.plain?(r.chosen||[]).map(i=>x.parts[i]).join(''):r.text||''}
function bookCorrect(x,r){return !!x.answer&&assess(x,bookAnswer(x,r),pageSet).ok}
function orderFor(x){const ids=x.parts.map((_,i)=>i);if(x.ordered)return ids;let seed=stepNo+pageSet.page*177;for(let i=ids.length-1;i>0;i--){seed=(seed*16807)%2147483647;const j=seed%(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}if(ids.map(i=>x.parts[i]).join('')===x.answer)ids.push(ids.shift());return ids}
function bookQuestion(){
 const g=pageSet,x=currentItem(),practice=isPractice(g,stepNo),r=practice?rehearsal.r:record(g,stepNo),N=g.items.length,done=!!r.done,checked=!!r.checked
 if(wholeDialogue(g))return dialogueScreen(g)
 const title=practice?'Notebook':sources[g.book].name
 const ref='<span class=eyebrow>Unit '+U+' · '+(g.book?'Workbook':'Textbook')+'</span>'
 let h='<section class="study bookstudy drill"><div class=studyhead>'+btn(practice?'review':'scene:'+getScene(g).i,ic('prev'),'round',practice?'Return to notebook':'Return to scene')+'<strong>'+title+'</strong><div class=bar><i style="width:'+pageDone(g)*100/N+'%"></i></div><small>'+(stepNo+1)+' / '+N+'</small></div>'+exerciseArt(g)+'<div class="panel inner"><div class="bt bookref">'+ref+(g.code&&trackCode(tracks.findIndex(t=>t[0]===g.code))?'<small>'+trackCode(tracks.findIndex(t=>t[0]===g.code))+'</small>':'')+'</div><h2>'+g.name+'</h2><p>'+g.note+'</p>'
 if(U===1&&g.id==='w1'&&stepNo<3)h+=profileCard()
 if(g.chart)h+='<details class=profileref '+(U>1||g.id==='w2'||g.id==='tread'?'open':'')+'><summary>'+(U>1?'Reading & clues':g.id==='tread'?'Read the profiles':g.chart===chart1?'Character chart':'Reference chart')+'</summary>'+g.chart.split('|').map(line=>'<div>'+line+'</div>').join('')+'</details>'
 if(g.code){const ti=tracks.findIndex(t=>t[0]===g.code)
 if(!tracksHere[ti]&&trackInfo(ti)[1]==='none')h+=audioNote(ti)
 else  h+='<details class="clip" '+(x.audio?'open':'')+'><summary>'+ic('head',17)+' '+trackCode(ti)+(canPlay(ti)?' · Play recording':' · Add your recording')+'</summary>'+media(ti)+'</details>'}
 if(x.audio)h+='<p class=annotation>Use the recording here or in OTO Navi. Check your response with your answer key.</p>'+btn('later','Save this set for later '+ic('next',16),'plain')
 const cue=U===1&&g.id==='w1'&&stepNo<3?['How old is Takeshi?','What nationality is Takeshi?','What year is Takeshi in?'][stepNo]:x.prompt
 h+='<div class="bookprompt '+(x.draw?'drawprompt':'')+'" lang=ja>'+esc(cue)+'</div>'
 if(x.draw){
 h+='<div class=pad><canvas width=440 height=440 id=writing aria-label="Practice handwriting here"></canvas><div>'+btn('guide',inkOn?'Hide guide':'Show guide','plain')+btn('unink','Undo stroke','plain')+btn('clearink','Clear','plain')+'</div></div>'
 }else if(x.opts)h+='<div class="choices bookoptions">'+x.opts.map((o,i)=>'<button data-a="choosebook:'+i+'" class="option '+(checked&&x.answer===o?'correct':r.text===o?checked&&x.answer?'incorrect':'picked':'')+'" '+(checked?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'
 else if(!x.read){
 if(x.parts&&!checked)h+=answerMode('plainentry',plainEntry)
 if(x.parts&&!plainEntry){const used=r.chosen||[]
 h+='<div class=slots>'+(used.map((v,i)=>btn('bkundo:'+i,x.parts[v],'tile')).join('')||'<small>Your answer</small>')+'</div>'+(checked?'':'<div class=tilebank>'+orderFor(x).map(i=>'<button class=tile data-a="bktile:'+i+'" '+(used.includes(i)?'disabled':'')+'>'+x.parts[i]+'</button>').join('')+'</div>')}
 else h+='<textarea id=booktext rows="'+(x.free?3:2)+'" maxlength=700 lang=ja aria-label="Your answer" placeholder="'+esc(x.hint||(x.parts?(/^wk/.test(g.id)?'Write in hiragana':'Hiragana or kanji'):'Your answer'))+'" '+(checked?'readonly':'')+'>'+esc(r.text||'')+'</textarea>'
 }
 if(checked){
 if(x.answer){
  const d=assess(x,bookAnswer(x,r),g)
  h+=feedback(d,x,g,r.hints,r.manual)
  if(!d.ok&&!r.manual&&r.plain&&!strictTask(x,g))h+='<p class=annotation>Other wordings may work. Compare the meaning and grammar before accepting your own wording.</p>'
 }else h+='<div role=status class="feedback coach manual"><strong>'+(x.read?'Meaning':x.free?'Sample response · Self-check':x.draw?'Practice recorded':'Response recorded')+'</strong><p>'+esc(x.model||x.help||(x.audio?'Compare with your answer key. No automatic score.':x.draw?'Compare your writing with the model above.':'Check the reading and try the next item.'))+'</p>'+(x.free?'<small>'+assistance(r.hints)+' · Compare your meaning, particles and ending. Your wording can differ.</small>':'')+'</div>'
 }else h+=hintBox(x,g,r.hints||0,bookAnswer(x,r))
 const ready=x.draw?strokes.length>0:x.read||!!bookAnswer(x,r).trim()
 h+='<div class="actions bookacts">'+(!practice&&stepNo>0?btn('bkprev','Previous','plain'):'')
 if(!checked&&!x.opts)h+='<button id=bkcheck class=primary data-a=bkcheck '+(ready?'':'disabled')+'>'+(x.read?'Reveal meaning':x.draw?'Save writing':x.audio?'Save response':x.free?'Compare answer':'Check answer')+'</button>'
 else if(checked){h+=btn('bkreset',r.miss?'Retry':'Redo','secondary')
 if(!strictTask(x,g)&&!x.opts&&!done&&r.miss&&r.plain)h+=btn('bkaccept','Accept my wording','plain')
 h+=practice?btn('review','Back to notebook'):btn('bknext',stepNo+1<N?'Next':(pageDone(g)<N?'Review set':'Finish & continue'))}
 h+='</div><details class=jumper><summary>Jump to an item · '+pageDone(g)+' of '+N+' done</summary><div class=tilebank>'+g.items.map((it,j)=>btn('bkstep:'+j,String(j+1),'round '+(j===stepNo?'active':record(g,j).done?'mint':record(g,j).miss?'rose':''))).join('')+'</div></details></div></section>'
 const paired={w1:'tp0',w2:'tqa',w3:'tno',w4:'tclock',w5:'tfinal',w6a:'td1',w6b:'tmap',w6c:'tphone',w6d:'tread',wk0:'tshape',wk1:'tnames',wk2:'tdots',wk3:'tsmall',wk4:'torder',td1:'w2',td2:'w5',tp0:'w1',tp1:'w1',tp2:'w1',tintro:'w5',tqa:'w2',task0:'w2',task1:'w2',tfamily:'w2',tno:'w3',tschool:'w3',tmajor:'w3',tuni:'w3',tphone:'w4',tclock:'w4',tmap:'w4',tfinal:'w5',tshape:'wk0',tnames:'wk1',tdots:'wy1',tsmall:'wy3',tlong:'wy7',torder:'wk4',tread:'w5',twrite:'w5'}
 const other=U===1?bookGroups.find(y=>y.id===paired[g.id]):getScene(g).groups.find(y=>y.book!==g.book&&!wholeDialogue(y))
 h+='<details class="hintnote"><summary>Language note · '+getScene(g).lesson+'</summary>'+learnNote(getScene(g))+'</details>'
 if(other)h+='<div class=paired>'+btn('set:'+other.id,ic(other.book?'checklist':'book',20)+'<span>Related '+sources[other.book].name.toLowerCase()+' practice · Unit '+U+'<br><strong>'+other.name+'</strong></span>','linkrow')+'</div>'
 return h
}
function paint(){
 const el=$('#writing');if(!el)return;const c=el.getContext('2d')
 c.clearRect(0,0,440,440)
 if(inkOn){c.fillStyle='#d8dfe3';c.font='340px "Hiragino Sans","Noto Sans CJK JP",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(currentItem().prompt,220,208)}
 c.lineWidth=11;c.strokeStyle='#172b41';c.lineJoin=c.lineCap='round'
 strokes.forEach(points=>{c.beginPath();c.moveTo(...points[0]);points.forEach(p=>c.lineTo(...p));c.stroke()})
 const b=$('#bkcheck');if(b)b.disabled=!strokes.length
}
function wirePad(){
 const el=$('#writing');if(!el)return
 const r=record(pageSet,stepNo);strokes=r.ink||[];paint();let draw=false
 const xy=e=>{let d=el.getBoundingClientRect();return [Math.round((e.clientX-d.left)*440/d.width),Math.round((e.clientY-d.top)*440/d.height)]}
 el.onpointerdown=e=>{if(!e.isPrimary||r.checked)return;el.setPointerCapture(e.pointerId);draw=true;strokes.push([xy(e)]);paint()}
 el.onpointermove=e=>{if(draw&&e.isPrimary){strokes.at(-1).push(xy(e));paint()}}
 el.onpointerup=el.onpointercancel=()=>{if(!draw)return;draw=false;answerRecord().ink=strokes;save()}
}
function handleBook(a,v){
 const n=+v,d=bookData()
 if(a==='booktab'){d.tab=n;save();go('bookIndex');return}
 if(a==='set'){
 const group=bookGroups.find(k=>k.id===v)
 if(!group)return
 const at=d.cursor[group.id]
 return openGroup(group,doneSet(group)?0:record(group,at).done?group.items.findIndex((x,i)=>!record(group,i).done):at)
 }
 if(a==='redo'){let [id,i]=v.split('-');return openGroup(bookGroups.find(k=>k.id===id),+i)}
 if(a==='studybook')return openGroup(bookResume(d.tab))
 if(screen!=='books')return
 const x=currentItem(),r=answerRecord(),g=pageSet
 if(wholeDialogue(g)){

 if(a==='bkaudio'){stopAudio();pausedVersion=n===1;render();$('.clip').open=true}
 if(a==='bkread'){
 g.items.forEach((it,i)=>d.answers[keyFor(g,i)]={done:true,checked:true})
 save()
 if(getScene(g).i+1<dialogueCount)return openScene(getScene(g).i+1)
 const next=U>=6?firstGap(allGroups.filter(k=>!wholeDialogue(k))):firstGap(getScene(g).groups.slice(1))
 return next?openGroup(next):openScene(dialogueCount)
 }
 return
 }
 if(a==='bkstep')return openGroup(g,n)
 if(a==='bkprev')return openGroup(g,stepNo-1)
 if(a==='bknext'){
 if(stepNo+1<g.items.length)return openGroup(g,stepNo+1)
 const missing=g.items.findIndex((_,i)=>!record(g,i).done)
 if(missing>=0)return openGroup(g,missing)
 save();return afterSet(g)
 }
 if(a==='bkreset'){const blank={miss:!!r.miss,plain:plainEntry};if(isPractice(g,stepNo))rehearsal.r=blank;else d.answers[answerKey()]=blank;strokes=[]}
 else if(a==='bkaccept'&&r.checked&&r.miss){r.miss=false;r.done=true;r.checked=true;r.manual=true;logGrade('b-'+answerKey(),assess(x,bookAnswer(x,r),g),r.hints,true,r.plain)}
 else if(r.checked)return
 else if(a==='guide'){inkOn=!inkOn;paint();$('#writing').nextElementSibling.firstElementChild.textContent=inkOn?'Hide guide':'Show guide';return}
 else if(a==='clearink'||a==='unink'){if(a==='clearink')strokes=[];else strokes.pop();r.ink=strokes;save();paint();return}
 else if(a==='plainentry'){plainEntry=n===1;r.plain=plainEntry;if(g.id!=='torder')state.preferWrite=plainEntry}
 else if(a==='bktile'){r.plain=plainEntry=false;r.chosen??=[];if(!r.chosen.includes(n))r.chosen.push(n)}
 else if(a==='bkundo')r.chosen.splice(n,1)
 else if(a==='choosebook'){if(x.opts?.[n]==null)return;r.text=x.opts[n];return handleBook('bkcheck')}
 else if(a==='bkcheck'){
 if(x.draw?!strokes.length:!x.read&&!bookAnswer(x,r).trim())return
 r.checked=true
 const grade=x.answer?assess(x,bookAnswer(x,r),g):null
 r.miss=!!grade&&!grade.ok;r.done=!r.miss
 if(grade)logGrade('b-'+answerKey(),grade,r.hints,false,r.plain)
 if(x.draw)r.ink=strokes
 }
 if(isPractice(g,stepNo)&&(a==='bkcheck'||a==='bkaccept')&&(!record(g,stepNo).done||r.done))d.answers[answerKey()]={...r}
 save();render()
 if(a==='bkcheck')$('.feedback')?.scrollIntoView({block:'nearest'})
}
document.addEventListener('input',e=>{if(e.target.id==='examText'&&screen==='exam'){
 const r=sideData().run
 if(r&&!r.checked){r.draft=e.target.value;$('#examSend').disabled=!r.draft.trim();save()}
 return
}
if(e.target.id==='wordSearch'){wordSearch=e.target.value;$('#wordRows').innerHTML=wordRows();return}
if(e.target.id==='booktext'){answerRecord().plain=!currentItem().parts||plainEntry;answerRecord().text=e.target.value;save();$('#bkcheck').disabled=!e.target.value.trim()}})

document.addEventListener('keydown',e=>{
 if(e.target.id==='examText'&&e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();sendExam();return}
 if(e.target.id==='booktext'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229&&(currentItem().parts||currentItem().acceptReading||currentItem().exact)){
 e.preventDefault()
 if(!e.target.readOnly&&e.target.value.trim())handleBook('bkcheck')
 }
})
function validBookData(d){
 if(d===undefined)return true
 if(!d||![0,1,2].includes(d.tab)||!d.answers||!d.cursor||typeof d.answers!=='object'||typeof d.cursor!=='object')return false
 return bookGroups.every(g=>{
 const p=d.cursor[g.id]
 if(p!=null&&(!Number.isInteger(p)||p<0||p>=g.items.length))return false
 return g.items.every((x,i)=>{
 let r=d.answers[keyFor(g,i)]
 if(!r)return true
 if(typeof r!=='object'||(r.text!=null&&typeof r.text!=='string'))return false
 if(r.chosen&&(!x.parts||!Array.isArray(r.chosen)||r.chosen.some(v=>!Number.isInteger(v)||v<0||v>=x.parts.length)))return false
 if(r.ink&&(!Array.isArray(r.ink)||r.ink.some(st=>!Array.isArray(st)||st.some(pt=>!Array.isArray(pt)||pt.length!==2||pt.some(n=>!Number.isFinite(n))))))return false
 return true
 })
 })
}


// GENKI Mobile 2.2. Only reviewed transformations can award credit.
// Keep the model, permitted alternatives and near misses separate.
const compact=s=>String(s).normalize('NFKC').replace(/[\s。、！？!?.,・]/g,'')
const strictTask=(x,g)=>x.exact||x.type||/^wk\d$/.test(g?.id)
const verdicts={correct:'Correct',alternative:'Correct · alternative',almost:'Almost correct',incorrect:'Not quite',manual:'Self-checked'}
function normalizedCount(s){
 return s.replace(/(?<!\d)\d{1,2}(?=時間|時|枚|分|歳|才|年生|円|人|本|冊|個|回|日間)/g,d=>numeral(+d)||'零')
}
function sound(s,model){
 let t=normalizedCount(compact(s))
 if(/映画|えいが/.test(model))t=t.replace(/観(?=ま|る|た|て|な)/g,'見')
 if(/音楽|おんがく/.test(model))t=t.replace(/聴/g,'聞')
 if(/出かけ|でかけ/.test(model))t=t.replace(/出掛/g,'出か')
 if(/ぐらい|くらい/.test(model))t=t.replace(/くらい/g,'ぐらい')
 return reading(t).replace(/いえ([にへで])/g,'うち$1')
}
function variantsFor(x,g){
 const model=x.answer,variants=[model,...(x.alts||[])],restricted=[]
 const addRule=(re,to)=>{for(const s of variants.slice())if(re.test(s))variants.push(s.replace(re,to))}
 addRule(/に(も)?(行き|帰り|来ま|来な)/,'へ$1$2')
 addRule(/(公園|上|下|バス停|近く)に(?=.+が(?:います|あります))/,'$1には')
 addRule(/じゃないです(か?)$/,'ではありません$1')
 addRule(/じゃないです(か?)$/,'じゃありません$1')
 addRule(/じゃないです(か?)$/,'ではないです$1')
 addRule(/じゃなかったです$/,'ではありませんでした')
 addRule(/映画を見/,'映画を観')
 addRule(/音楽を聞/,'音楽を聴')
 addRule(/出かけ/,'出掛け')
 addRule(/時間ぐらい/,'時間くらい')
 addRule(/^(私|わたし)は(?=.+(?:です|ありません)$)/,'')
 if(g?.id==='clothes')addRule(/^(写真|Tシャツ)を([一四]枚)(買いました|撮りました)$/,'$2の$1を$3')
 if(g?.id==='offers')addRule(/^明日出/,'明日は出')
 if(g?.id==='offer')addRule(/^じゃあ/,'では')
 if(g?.id==='hours')addRule(/ごろ帰/,'ごろに帰')
 if(g?.id==='lengths')addRule(/時間ぐらい/,'時間ほど')
 if(/^(I |I’m |I'm )/.test(x.prompt||'')&&!/^(私|わたし|僕)/.test(model)&&x.parts){
  for(const s of variants.slice()){
   if(/(?:first|omit|leave out|in order)/i.test(g?.note||''))restricted.push(['私は'+s,'This sentence works in context. For this drill, leave 私は implicit and start with '+x.parts[0]+'。'])
   else variants.push('私は'+s)
  }
 }
 if(g?.id==='room'&&/に.+が(います|あります)/.test(model)){
   const parts=model.match(/^(.+?)に(.+?)が((?:います|あります)か?)$/)
   if(parts)restricted.push([parts[2]+'が'+parts[1]+'に'+parts[3],'The Japanese works. This question asks you to start with the place, '+parts[1]+'。'])
 }
 if(x.parts&&['frequency','places','hours','plans'].includes(g?.id)){
  const p=x.parts,n=g.id==='places'||g.id==='hours'?2:1
  if(p.length>n+2&&/^(を|で|に|へ)$/.test(p[n+1])){
   const first=p.slice(0,n).join(''),second=p.slice(n,n+2).join('')
   const swapped=second+first+p.slice(n+2).join('')
   restricted.push([swapped,'This word order works in Japanese. The exercise asks you to begin with '+first+'。'])
  }
 }
 if(g?.id==='tastes'&&!model.includes('さん')&&!model.endsWith('か'))restricted.push(['私は'+model,'The sentence is natural. This exercise asks you to leave the subject implicit.'])
 return {variants:[...new Set(variants)],restricted}
}
const particleGuide={
 'で':'Use で for the setting of an action, or for the means of travel.',
 'に':'Use に for a destination, an exact time or the location of something that exists.',
 'へ':'Use へ after the destination of a movement verb.',
 'が':'Use が to mark what exists or what someone likes or dislikes.',
 'を':'Use を after the direct object of the action.',
 'の':'の links a noun to the following noun, as in 私の本.',
 'は':'The topic marker is written は, even though it sounds like “wa.”',
 'も':'も adds “also” or “too.” It replaces は, が or を and can follow に or で.',
 'と':'と marks a companion or joins two nouns.',
 'か':'Add か to the polite form to make a question.'
}
function particleTip(p,m){
 if(p==='に'){
  if(/が(?:います|あります)/.test(m))return 'Mark the place where something exists with に. Use で for an action there.'
  if(/時に|曜日に/.test(m))return 'Put に after the specified time to say when the action happens.'
  if(/行き|帰り|来ま/.test(m))return 'The destination takes に or へ. Use で for an action at that place.'
 }
 if(p==='で'&&/を/.test(m))return 'The action happens at this place, so mark the place with で.'
 if(p==='が'&&/好き|嫌い/.test(m))return 'Mark the thing you like or dislike with が before 好き or 嫌い.'
 return particleGuide[p]
}
function endingTip(m){
 if(/ませんか$/.test(m))return 'Use the polite negative ending ません followed by か to invite someone.'
 if(/ましょうか$/.test(m))return 'Add か after ましょう to make an offer or ask for agreement.'
 if(/ましょう$/.test(m))return 'Replace ます with ましょう to suggest doing something together.'
 if(/ませんでした$/.test(m))return 'The action did not happen. Use the polite negative past ending ませんでした.'
 if(/ません$/.test(m))return 'The verb is negative and nonpast. Replace ます with ません.'
 if(/ました$/.test(m))return 'The action already happened. Use the polite past ending ました.'
 if(/じゃなかったです$/.test(m))return 'Use じゃなかったです for the polite past negative of a noun or な adjective.'
 if(/くなかったです$/.test(m))return 'For a past negative い adjective, change the final い to くなかったです. いい uses よ as its stem.'
 if(/かったです$/.test(m))return 'Change the final い to かったです for past affirmative. いい becomes よかったです.'
 if(/くないです$/.test(m))return 'For a negative い adjective, change the final い to くないです. いい becomes よくないです.'
 if(/じゃないです$/.test(m))return 'じゃないです makes a noun or な adjective negative. ではありません is a more formal option.'
 if(/でした$/.test(m))return 'For a past affirmative noun or な adjective, change です to でした.'
 if(/ます$/.test(m))return 'Finish the polite nonpast statement with the verb stem and ます.'
 if(/ですか$/.test(m))return 'Add か to the polite ending です to ask a question.'
 if(/です$/.test(m))return 'Finish this polite statement with です.'
 return ''
}
const endingRE=/(じゃなかったです|くなかったです|じゃないです|くないです|かったです|ませんでした|ましょうか?|ませんか?|ましたか?|ますか?|でしたか?|ですか?)$/
function focusTip(x,g){
 const m=x.answer,p=x.parts?.find(v=>particleGuide[v])
 if(strictTask(x,g))return 'Check the requested form. '+(x.hint||'Write in hiragana.')
 if(g?.id==='lengths')return /時間|分/.test(m)?'A duration tells how long. It goes directly before the action without に.':'An exact hour takes に. 時間 describes duration.'
 if(g?.id==='frequency')return /ません$/.test(m)?'Pair あまり or 全然 with a negative verb.':'Put the frequency expression at the beginning for this exercise.'
 if(g?.id==='modify')return x.parts?.includes('な')?'Place な between the な adjective and its noun.':'An い adjective goes directly before the noun.'
 if(g?.id==='also')return particleGuide['も']
 if(/枚/.test(m))return 'Count flat objects with 枚 (まい). Put the number before the counter.'
 if(/^(offers|weekend|convert|form[12]|past|present|fourForms|morePast)$/.test(g?.id))return endingTip(m)||g.note
 return (p&&particleTip(p,m))||endingTip(m)||g?.note||''
}
function withinOne(a,b){
 if(!a||!b||Math.abs(a.length-b.length)>1)return false
 let i=0
 while(i<a.length&&a[i]===b[i])i++
 return a.slice(i+Number(a.length>=b.length))===b.slice(i+Number(b.length>=a.length))
}
function assess(x,input,g){
 const model=x.answer,raw=String(input||''),s=compact(raw),m=compact(model)
 const result=(kind,topic,why='',mark='',options=[])=>({kind,ok:kind==='correct'||kind==='alternative',topic,why,mark,model,raw,options})
 const near=(topic,why,mark)=>result('almost',topic,why,mark)
 const subject=g?.name||'Vocabulary'
 if(x.opts)return raw===model?result('correct',subject):result('incorrect',subject,x.help||g?.note||'Compare your choice with the model.')
 if(strictTask(x,g)){
  if([model,...(x.variants||[])].some(v=>compact(v)===s))return result(s===m?'correct':'alternative','Writing')
  const script=x.hint||'Hiragana only'
  if(sound(s,m)===sound(m,m)||(/hiragana/i.test(script)&&/[ァ-ヶ一-龯]/.test(s))||(/katakana/i.test(script)&&/[ぁ-ん一-龯]/.test(s))||(/kanji/i.test(script)&&!/[一-龯]/.test(s)))return near('Writing','Check the required script for this item. '+script+'.',m)
  return result(withinOne(s,m)?'almost':'incorrect','Spelling','Compare each character with the model. '+script+'.')
 }
 const {variants,restricted}=variantsFor(x,g)
 const a=sound(s,m),b=sound(m,m)
 const clash=(s.includes('暑')&&m.includes('熱'))||(s.includes('熱')&&m.includes('暑'))
 if(clash)return near('Word choice',m.includes('暑')?'Use 暑い for hot weather.':'Use 熱い for an object or liquid that feels hot.',m[0])
 const same=v=>!!a&&a===sound(v,m)
 const matched=variants.find(same)
 if(matched){
  let note=''
  if(s!==m){
   if(/映画/.test(m)&&s.includes('観'))note='観る emphasizes watching attentively. Both spellings work for a movie.'
   else if(s.includes('聴')&&/音楽/.test(m))note='聴く suggests attentive listening. 聞く also works here.'
   else if(/へも?(行|帰|来|いき|かえ|きま)/.test(s))note='Both に and へ can mark this destination.'
   else if(/くらい/.test(s)&&m.includes('ぐらい'))note='くらい and ぐらい both express an approximate amount here.'
   else if(m.includes('に')&&s.includes('には')&&!m.includes('には'))note='には makes the location the topic of the sentence.'
   else if(s.includes('出掛'))note='出掛ける and 出かける are two spellings of the same verb.'
   else if(/枚の/.test(s))note='A count before the noun takes の. A count after を goes directly before the verb.'
   else if(s.includes('時間ほど'))note='ほど also means “about” after a duration.'
   else if(normalizedCount(s)!==s)note='The number and counter match. Digits and kanji both work here.'
   else if(/ではありません|じゃありません/.test(s))note='This polite negative form works here too.'
   else note='Your wording matches the meaning of the model.'
  }
  return result(s===m?'correct':'alternative',subject,note,'',variants.slice(1).filter(v=>compact(v)!==s).slice(0,2))
 }
 for(const [other,why] of restricted)if(same(other))return near('Instructions',why,x.parts?.[0])
 if(g?.id==='lengths'&&/時間/.test(m)&&same(m.replace('時間','時に')))return near('Duration','時に means “at” that hour. Use 時間 for how long the action lasted.','時間')
 if(g?.id==='lengths'&&/時間|分/.test(m)&&same(m.replace(/時間半?|分/,'$&に')))return near('Duration','Leave に off a duration. Use に with an exact clock time.',m.match(/.+?(時間半?|分)/)[0])
 let at=0
 for(const part of x.parts||[]){
  const start=model.indexOf(part,at)
  if(start<0)continue
  at=start+part.length
  if(!particleGuide[part])continue
  for(const c of ['',...Object.keys(particleGuide),'わ','お']){
   if(c!==part&&same(model.slice(0,start)+c+model.slice(at)))return near('Particles',particleTip(part,m),[start,at])
  }
 }
 const ending=m.match(endingRE)?.[0]
 if(ending){
  const stem=b.slice(0,-ending.length)
  if(stem&&a.startsWith(stem)&&(/^(ます|まし|ませ|です|でし|じゃ|くな|かった|ない|だ|なか|で[はあ]|いで|る|た$)/.test(a.slice(stem.length))||a===stem))return near('Conjugation',endingTip(m),ending)
 }
 if(/枚|時間|歳|時|年生|分/.test(m)&&/[〇零一二三四五六七八九十\d]/.test(s)&&normalizedCount(s).replace(/[一二三四五六七八九十]+/g,'#')===normalizedCount(m).replace(/[一二三四五六七八九十]+/g,'#'))return result('incorrect','Numbers','Check the quantity or time. The counter is right.',m.match(/[一二三四五六七八九十]+/)?.[0])
 if(/(います|あります)/.test(m)&&same(m.replace(/います|あります/,v=>v==='います'?'あります':'います')))return near('Existence',m.includes('います')?'Use います for people and animals.':'Use あります for objects, plants or events.',m.includes('います')?'います':'あります')
 if(withinOne(a,b)&&b.length>1)return near('Spelling','Check the kana, including long vowels, small っ and voiced sounds. A single sound can change the meaning.')
 return result('incorrect',subject,'I couldn’t match this answer. '+(focusTip(x,g)||'Compare the meaning with the model.'))
}

function extraSpec(it,write=writtenExtra(it)){
 const word=write&&it.word!=null?words[it.word]:null
 const opts=write?null:it.choices
 const answer=word?(U>=4?word[0]:word[1]):opts?opts[it.correct]:it.correct
 const prompt=it.word!=null?(word?word[2]:words[it.word][0]+' · '+it.prompt):it.prompt
 return {answer,prompt,opts,help:it.why,type:it.type,alts:word?[word[0],word[1]]:[],parts:it.tiles?it.tiles.slice().sort((a,b)=>answer.indexOf(a)-answer.indexOf(b)):null}
}
function extraInput(it){return writtenExtra(it)||it.type?draft:it.tiles?tiles.map(i=>it.tiles[i]).join(''):it.choices?.[selected]||''}
function extraGroup(i){return {id:'extra',name:activities[i][0],note:['Follow the speaker and the details of the exchange.','Recall the word and its meaning in the scene.','Identify the pattern in the prompt.','Listen again for names, numbers and key words.','Pay attention to the spelling of the word.','Recall the pattern from the unit.'][i]}}
function gradeExtra(it){return assess(extraSpec(it),extraInput(it),extraGroup(idx))}
function markModel(d){
 const m=d.model
 if(d.ok||d.kind==='manual')return esc(m)
 let start,end
 if(Array.isArray(d.mark))[start,end]=d.mark
 else if(d.mark&&m.includes(d.mark)){start=m.lastIndexOf(d.mark);end=start+d.mark.length}
 else{
  const a=compact(d.raw)
  start=0;end=m.length
  while(start<Math.min(m.length,a.length)&&m[start]===a[start])start++
  while(end>start&&a.length-m.length+end>start&&m[end-1]===a[a.length-m.length+end-1])end--
  if(start>=end)return esc(m)
 }
 return esc(m.slice(0,start))+'<mark>'+esc(m.slice(start,end))+'</mark>'+esc(m.slice(end))
}
const assistance=n=>n===4?'Model revealed':n?'Hint '+n+' of 4':'Unaided'
function feedback(d,x,g,hints,manual=false){
 if(manual)d={...d,kind:'manual',why:'You accepted your wording after comparing it with the model.'}
 const guide=d.why||x.help||focusTip(x,g)
 return '<section role=status class="feedback coach '+d.kind+'"><div class=coachhead><strong>'+verdicts[d.kind]+'</strong><small>'+assistance(hints)+'</small></div>'+
 '<div class=answers><div><small>Your answer</small><span lang=ja>'+esc(d.raw)+'</span></div>'+
 (d.kind==='correct'?'':'<div><small>Model</small><span lang=ja>'+markModel(d)+'</span></div>')+'</div>'+
 (guide?'<p>'+esc(guide)+'</p>':'')+(x.help&&guide!==x.help?'<p class=asideTip>'+esc(x.help)+'</p>':'')+
 (d.options.length?'<details><summary>Other accepted answers</summary>'+d.options.map(s=>'<div lang=ja>'+esc(s)+'</div>').join('')+'</details>':'')+'</section>'
}
function hintText(x,g,level,raw){
 const m=x.answer||x.model,model={...x,answer:m},p=x.parts||[]
 const anchor=p.find(v=>particleGuide[v])
 const rule=focusTip(model,g),tip=endingTip(m)
 if(level===4)return m+'　'+(x.help||rule||g.note||'Compare the model with your response.')
 const strict=strictTask(x,g)
 if(level===1){
  if(strict)return 'Recall the reading, then check the required form. '+(x.hint||'Hiragana only')+'.'
  if(x.opts)return 'Focus on '+g.name+'. '+(g.note||'Compare the choices with the clue.')
  if(x.free)return 'Decide what information to include. '+g.note
  if(/時間|時に|分/.test(m))return 'Decide whether this describes a clock time or how long something lasts.'
  if(/枚/.test(m))return 'Which counter is used for flat objects?'
  if(g.id==='frequency')return 'How often does the action happen? Check whether the verb needs to be negative.'
  if(g.id==='offers')return 'Decide whether you are suggesting an activity together or offering to help.'
  if(g.id==='room')return 'Decide whether the thing in this place is animate or inanimate.'
  if(/^(morePast|present|fourForms|modify)$/.test(g.id))return 'Is this an い adjective or a な adjective? Check for an irregular stem.'
  if(endingRE.test(m))return 'Check the time, affirmative or negative meaning, and whether the speaker is asking a question.'
  return g.note||'Recall the word from the scene before you check its spelling.'
 }
 if(level===2){
  if(x.opts){
   if(x.opts.length>=3)return 'Rule out “'+x.opts.find(o=>o!==m)+'”. Compare the remaining choices.'
   return 'Read the two options side by side. What single detail changes the meaning?'
  }
  if(raw&&x.answer){
   const d=assess(x,raw,g)
   if(d.ok)return 'This answer looks ready. Check it before asking for another hint.'
   if(Array.isArray(d.mark))return 'Check the particle following '+m.slice(0,d.mark[0])+'…'
   if(d.topic==='Conjugation')return 'The stem matches. Check the ending for tense and polarity.'
  }
  if(anchor&&p.indexOf(anchor)>0)return 'Focus on the link after '+p.slice(0,p.indexOf(anchor)).join('')+'…'
  if(tip)return 'Work backwards from the ending. '+(/か$/.test(m)?'This line asks a question.':/ません|ないです|なかった/.test(m)?'You need a negative form.':/ました|でした|かった/.test(m)?'The action or state is in the past.':'Check the polite form.')
  return 'The model uses '+Array.from(compact(m)).length+' characters. Check for small kana and long vowels.'
 }
 if(x.opts){
  const at=x.opts.indexOf(m)
  return x.opts.length>2?'Narrow it down to “'+x.opts.filter((_,i)=>i===at||i===(at+x.opts.length-1)%x.opts.length).join('” or “')+'”.':'The correct choice starts with “'+m[0]+'”.'
 }
 if(g.id==='frequency')return rule
 if(g.id==='lengths'||g.id==='offers'||g.id==='weekend')return tip||rule||'Use ね to show agreement with the suggestion.'
 if(anchor)return particleTip(anchor,m)
 if(tip)return tip
 if(m.length===1){
  const rows=['あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほ','まみむめも','やゆよ','らりるれろ','わをん']
  const row=rows.find(v=>v.includes(kanaNorm(m)))
  if(row)return 'Look in this row of the kana chart　'+row
  return 'Check the first character of the word and its reading in the reference chart.'
 }
 return 'Start with '+m.slice(0,Math.max(1,Math.floor(m.length/3)))+'…'+(strict?' Check the remaining characters.':' '+(rule||''))
}
function hintBox(x,g,n,raw){
 if(!x.answer&&!(x.free&&x.model))return ''
 return '<aside class="hintSteps '+(n?'expanded':'')+'">'+(n?'<div aria-live=polite><small>'+['','01 · Concept','02 · Focus','03 · Clue','04 · Model & explanation'][n]+'</small><p>'+esc(hintText(x,g,n,raw))+'</p></div>':'')+(n<4?btn('coachhint',ic(n===3?'book':'chat',16)+' '+['Get a hint','Next hint','One more clue','Reveal model'][n]+' <span>'+(n+1)+'/4</span>','plain'):'')+'</aside>'
}
let extraHints=0,notebookFilter='open',rehearsal=null
const isPractice=(g,i)=>screen==='books'&&rehearsal?.key===keyFor(g,i)
function takeHint(){
 if(screen==='books'){
  const r=answerRecord()
  if(r.checked)return
  r.hints=Math.min(4,(r.hints||0)+1)
 }else if(screen==='study'&&!answered){extraHints=Math.min(4,extraHints+1);remember()}
 else return
 save();render();$('.hintSteps')?.scrollIntoView({block:'nearest'})
}
function logGrade(key,d,n,manual=false,write=false){
 const journal=state.coaching??={},old=journal[key]||{}
 const misses=(old.misses||0)+Number(!d.ok&&!manual)
 const status=manual?'manual':!d.ok?'open':n?'assisted':'recovered'
 journal[key]={misses,status,hints:n||0,peak:Math.max(old.peak||0,n||0),write,
  topic:(!d.ok?d.topic:old.topic)||d.topic,model:d.model,raw:d.raw.slice(0,700),
  lastError:!d.ok?d.raw.slice(0,700):old.lastError,why:!d.ok?d.why:old.why,
  attempts:(old.attempts||0)+Number(!manual),updated:Date.now()}
}
function validCoach(s){
 const level=v=>v==null||Number.isInteger(v)&&v>=0&&v<=4
 if(Object.values(s.books?.answers||{}).some(r=>!level(r?.hints)))return false
 if(s.coaching==null)return true
 return typeof s.coaching==='object'&&!Array.isArray(s.coaching)&&Object.values(s.coaching).every(r=>r&&['open','manual','assisted','recovered'].includes(r.status)&&level(r.hints)&&level(r.peak)&&['misses','attempts','updated'].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0)&&['topic','raw','model','why','lastError'].every(k=>r[k]==null||typeof r[k]==='string'))
}
function initNotebook(){
 if(!validCoach(state)){delete state.coaching;for(const r of Object.values(state.books?.answers||{}))if(r)delete r.hints}
 const log=state.coaching??={}
 for(const [g,i] of missed()){
  const r=record(g,i),x=g.items[i],key='b-'+keyFor(g,i)
  if(!x.answer||log[key])continue
  const d=assess(x,bookAnswer(x,r),g)
  if(d.ok&&r.checked){r.done=true;r.miss=false}
  logGrade(key,d,r.hints,false,r.plain)
 }
 for(const id of state.errors.slice()){
  const [i,j]=id.split('-').map(Number),it=units[i]?.[j],key='e-'+id
  if(!it?.prompt||log[key])continue
  const prev=state.pending?.[i],pending=prev?.pos===j&&prev.answered?prev:null
  const write=!!pending?.extraWrite,x=extraSpec(it,write),g=extraGroup(i)
  const raw=pending?(write||it.type?pending.draft:it.choices?.[pending.selected]||''):''
  const d=raw?assess(x,raw,g):{raw:'',model:x.answer,topic:g.name,why:it.why||g.note}
  if(d.ok){state.errors=state.errors.filter(k=>k!==id);if(state.right<state.attempts)state.right++}
  logGrade(key,d,0,false,write)
 }
 notebookFilter='open';rehearsal=null
}
function noteItem(key,r){
 if(!/^[be]-[a-zA-Z0-9_]+-\d+$/.test(key))return
 const [src,id,index]=key.split('-'),i=+index
 if(src==='b'){
  const g=bookGroups.find(v=>v.id===id),x=g?.items[i]
  if(x?.answer)return {g,i,label:(g.book?'Workbook':'Textbook')+' · Unit '+U+' · '+g.name,prompt:x.prompt}
 }else if(src==='e'&&units[+id]?.[i]?.prompt){
  const x=extraSpec(units[+id][i],r.write)
  return {idx:+id,i,label:'Extra · '+activities[+id][0],prompt:x.prompt}
 }
}
function outstanding(){return Object.values(state.coaching||{}).filter(r=>r.status==='open').length}
function bookReview(){
 const records=Object.entries(state.coaching||{}).filter(([k,r])=>(r.misses||r.peak)&&noteItem(k,r)).sort((a,b)=>b[1].misses-a[1].misses||b[1].updated-a[1].updated)
 const filters={open:'Retry',assisted:'With hints',recovered:'Resolved',manual:'Self-checked'}
 const selected=records.filter(([,r])=>r.status===notebookFilter)
 const topics=new Map()
 for(const [,r] of selected)topics.set(r.topic,(topics.get(r.topic)||0)+r.misses)
 const common=[...topics].filter(t=>t[1]).sort((a,b)=>b[1]-a[1]).slice(0,3)
 let h='<div class=notepage><div class=editionTag>GENKI MOBILE　/　2.2　 ·　UNIT '+no(U-1)+'</div><h1>Mistake notebook</h1><p>Retry missed questions or try an assisted answer again without hints.</p>'
 h+='<div class=noteTabs role=group aria-label="Notebook filters">'+Object.entries(filters).map(([id,t])=>'<button data-a="notes:'+id+'" aria-pressed="'+(id===notebookFilter)+'">'+t+' <b>'+records.filter(([,r])=>r.status===id).length+'</b></button>').join('')+'</div>'
 if(common.length)h+='<div class=topicLine><small>Most missed</small>'+common.map(([t,n])=>'<span>'+esc(t)+' × '+n+'</span>').join('')+'</div>'
 if(!selected.length)h+='<div class="panel emptyNote">'+ic('checklist',27)+'<div><strong>'+(notebookFilter==='open'?'No outstanding mistakes':'No entries here yet')+'</strong><p>'+(records.length?'Choose another filter or continue your lesson.':'Questions from both books and extra practice will appear here as you study.')+'</p></div></div>'
 for(const [key,r] of selected){
  const item=noteItem(key,r)
  h+='<article class="panel noteCard"><small>'+esc(item.label)+'</small><h3>'+esc(item.prompt)+'</h3><div class=noteMeta>'+esc(r.topic)+' · '+r.misses+' missed · '+assistance(r.hints)+'</div><div class=bt><details><summary>Review answer</summary>'+
   (r.lastError?'<small>Last missed answer</small><div lang=ja>'+esc(r.lastError)+'</div>':'')+
   '<small>Model</small><div lang=ja>'+esc(r.model)+'</div><p>'+esc(r.why||'Compare your response with the model.')+'</p></details>'+btn('notetry:'+key,'Practice','secondary')+'</div></article>'
 }
 return h+'<div class=actions>'+(state.errors.length?btn('retry','Retry extra practice','secondary'):'')+btn('start:5','Take lesson check','plain')+'</div></div>'
}
function noteRetry(key){
 const r=state.coaching[key],item=noteItem(key,r)
 if(!item)return
 if(item.g){
  const {g,i}=item
  rehearsal={key:keyFor(g,i),r:{plain:r.write,miss:r.status==='open'}}
  return openGroup(g,i)
 }
 stopAudio();idx=item.idx;pos=item.i;review=true;reviewKeys=[idx+'-'+pos];rpos=0;sessionScore=sessionCount=0;returnPage='review';screen='study';resetItem()
 if(hasWriting(units[idx][pos]))extraWrite=r.write
 render(true)
}
initNotebook()


// Interactive reading. Build once from the same complete scripts used in the scenes.

// Side B and cumulative practice have separate progress from the two book indexes.
const bonus=sideStories[U-1],bonusScene=scenesU1.length+1,bonusTrack=tracks.length
tracks.push(['Side B · '+no(U-1),bonus.title+' · Optional personal recording'])
const extraTrack=addExtraTracks(tracks,U)
const quizSize=12,skills=['Vocabulary','Grammar','Reading','Writing']
const rangeLabel=U===1?'Unit 1':'Units 1–'+U
const pool=new Map()
for(let i=0;i<U;i++){
 const unit=i+1
 checkpointBank[i].forEach(([skill,prompt,answer,b,c,help],j)=>{
  const key=unit+'q'+j
  pool.set(key,{key,unit,skill,prompt,answer,...(skill==='Writing'?{alts:[...new Set([b,...(help||[])])].filter(s=>s!==answer),help:c}:{opts:[answer,b,c],help})})
 })
 const deck=dialogueLexicon[i]
 deck.forEach(([word,kana,answer],j)=>{
  const key=unit+'v'+j
  const opts=[...new Set([answer,...[2,5,7,9,1].map(k=>deck[(j+k)%deck.length][2])])].slice(0,3)
  pool.set(key,{key,unit,skill:'Vocabulary',prompt:'What does this mean?',word,opts,answer,help:word+' · '+kana+' · '+answer})
 })
}
function extensionValid(s){
 const d=s.sideB
 if(d==null)return true
 const nonnegative=n=>Number.isSafeInteger(n)&&n>=0
 const keys=ks=>Array.isArray(ks)&&ks.length<=quizSize&&new Set(ks).size===ks.length&&ks.every(k=>pool.has(k))
 const answers=list=>Array.isArray(list)&&keys(list.map(x=>x?.key))&&list.every(x=>typeof x.raw==='string'&&x.raw.length<=200&&typeof x.ok==='boolean')
 if(!Array.isArray(d.picks)||d.picks.length>3||!d.picks.every(v=>nonnegative(v)&&v<3))return false
 if(!nonnegative(d.best)||d.best>quizSize||!nonnegative(d.rounds)||!answers(d.last)||!keys(d.missed))return false
 if(!d.history||!Object.entries(d.history).every(([k,h])=>pool.has(k)&&h&&nonnegative(h.seen)&&nonnegative(h.right)&&h.right<=h.seen))return false
 const r=d.run
 if(!r)return true
 if(!answers(r.results)||!pool.has(r.key)||!keys(r.retry)||typeof r.draft!=='string'||r.draft.length>200||typeof r.checked!=='boolean')return false
 const row=pool.get(r.key),n=r.results.length
 if(n>(r.retry.length||quizSize)||(!r.checked&&n===(r.retry.length||quizSize))||r.checked&&r.results.at(-1)?.key!==r.key)return false
 return row.opts?Array.isArray(r.order)&&r.order.length===3&&new Set(r.order).size===3&&r.order.every(i=>[0,1,2].includes(i)):true
}
function sideData(){
 return state.sideB??={picks:[],best:0,rounds:0,last:[],missed:[],history:{},run:null}
}
function storyScore(){return sideData().picks.filter((p,i)=>bonus.questions[i][2]===p).length}
const bonusArt=()=>art({art:'side'+U,alt:bonus.alt})
function extensionHome(){
 const d=sideData()
 return '<div class=sideShelf>'+btn('storyB',bonusArt()+'<span><small>Side B · Illustrated story</small><strong>'+bonus.title+'</strong><em>'+(d.picks.length===3?storyScore()+' / 3 correct':bonus.lines.length+' lines · 3 questions')+'</em></span>','shelfStory')+
 btn('exam','<span><small>'+rangeLabel+' · 12 questions</small><strong>Cumulative check</strong><em>'+(d.run?'Resume your check':d.rounds?'Best score · '+d.best+' / '+quizSize:'Vocabulary, grammar, reading & writing')+'</em></span>'+ic('checklist',31),'shelfExam')+'</div>'
}
function storyCheck(){
 const {picks}=sideData()
 let html='<section id=sideQuestions class="storyQuestions panel"><div class=bt><h2>Story check</h2><small>'+picks.length+' / 3</small></div>'
 bonus.questions.forEach(([prompt,choices,answer,why],i)=>{
  if(i>picks.length)return
  const choice=picks[i],checked=choice!=null,correct=choice===answer
  html+='<div id="sideQ'+i+'"><h3>'+(i+1)+'. '+esc(prompt)+'</h3><div class=choices>'+choices.map((v,j)=>'<button class="option '+(checked&&j===answer?'correct':choice===j?'incorrect':'')+'" data-a="storyPick:'+(3*i+j)+'" '+(checked?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>'+
  (checked?'<div class="feedback coach '+(correct?'correct':'incorrect')+'" role=status><strong>'+(correct?'Correct':'Not quite')+'</strong><p>'+esc(why)+'</p></div>':'')+'</div>'
 })
 if(picks.length===3)html+='<div class=bt><strong>'+storyScore()+' of 3 correct</strong>'+btn('storyRetry','Try again','plain')+'</div><div class=actions>'+btn('exam','Cumulative check')+'</div>'
 return html+'</section>'
}
function bonusPage(){
 return '<section class="reader bookstudy"><div class="studyhead scenehead">'+btn('home',ic('prev'),'round','Back to unit')+'<strong>Side B · Unit '+U+'</strong>'+btn('jumpB','Story check','plain')+'</div><div class=spread><div class=firstCol><figure class=film>'+bonusArt()+'</figure><div class=storyIntro><div class=eyebrow>'+bonus.label+'</div><h1>'+bonus.title+'</h1><p>'+bonus.lead+'</p></div></div>'+
 '<div class=secondCol>'+dialoguePanel({i:bonusScene},null,bonus.jp)+storyCheck()+
 '<div class=storyIndex><h2>Side B</h2>'+sideStories.map((s,i)=>'<a href="?unit='+(i+1)+'&amp;side=1" '+(i+1===U?'aria-current="page"':'')+'><small>'+no(i)+'</small>'+s.title+'</a>').join('')+'</div></div></div></section>'
}
function overviewLink(){
 const d=sideData()
 return '<div class=checkLink>'+btn('exam',ic('checklist')+' Cumulative check','plain')+'<span>'+(d.run?'In progress':d.missed.length?d.missed.length+' to retry':d.rounds?'Best '+d.best+' / '+quizSize:rangeLabel)+'</span></div>'
}
function chooseNext(r){
 const d=sideData(),rows=r.results.map(a=>pool.get(a.key)),seen=new Set(rows.map(x=>x.key))
 if(r.retry.length)return pool.get(r.retry[r.results.length])
 const counts=skills.map(k=>rows.filter(x=>x.skill===k).length)
 let list=[...pool.values()].filter(q=>!seen.has(q.key))
 // Guarantee all skills in the current unit and a sample from every earlier unit.
 const core=Math.min(4,quizSize-U+1)
 if(rows.length<core)list=list.filter(q=>q.unit===U&&q.skill===skills[rows.length])
 else if(rows.length<core+U-1)list=list.filter(q=>q.unit===rows.length-core+1&&(rows.length>=4||q.skill===skills[rows.length]))
 else if(Math.min(...counts)<2)list=list.filter(q=>counts[skills.indexOf(q.skill)]<2)
 // Prefer recent weak areas, while varying the item and avoiding repeated prompts.
 const lastKeys=new Set(d.last.map(x=>x.key))
 const weights=list.map(q=>{
  const h=d.history[q.key],recent=r.results.filter(x=>pool.get(x.key).skill===q.skill)
  const misses=recent.filter(x=>!x.ok).length
  const weak=(misses+0.5)/(recent.length+1)
  const trouble=h?(h.seen-h.right)/h.seen:0.35
  return {q,score:weak*3+trouble+(q.unit===U?0.22:0)-(lastKeys.has(q.key)?0.6:0)-counts[skills.indexOf(q.skill)]*0.21+Math.random()*0.65}
 })
 return weights.sort((a,b)=>b.score-a.score)[0].q
}
function setQuestion(r){
 const q=chooseNext(r)
 r.key=q.key;r.order=[0,1,2];r.draft='';r.checked=false
 for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r.order[i],r.order[j]]=[r.order[j],r.order[i]]}
}
function startExam(retry){
 const d=sideData()
 if(d.run||retry&&!d.missed.length)return
 const r=d.run={results:[],retry:retry?d.missed.slice():[]}
 setQuestion(r);save();go('exam')
}
function examGrade(q,value){return assess(q,value,{id:'exam',name:q.skill})}
function sendExam(index){
 const d=sideData(),r=d.run
 if(!r||r.checked||screen!=='exam')return
 const q=pool.get(r.key)
 const raw=q.opts?q.opts[index]:r.draft.trim()
 if(!raw)return
 const result=examGrade(q,raw)
 r.checked=true;r.results.push({key:q.key,raw,ok:result.ok})
 if(!r.retry.length){
  const h=d.history[q.key]??={seen:0,right:0}
  h.seen++;h.right+=Number(result.ok)
 }
 save();render();$('.feedback')?.scrollIntoView({block:'nearest'})
}
function nextExam(){
 const d=sideData(),r=d.run
 if(!r?.checked)return
 if(r.results.length===(r.retry.length||quizSize)){
  const misses=r.results.filter(v=>!v.ok).map(v=>v.key)
  if(!r.retry.length){
   d.last=r.results;d.best=Math.max(d.best,quizSize-misses.length);d.rounds++
  }
  d.missed=misses;d.run=null
 }else setQuestion(r)
 save();render(true)
}
function examPage(){
 const d=sideData(),r=d.run
 const back='<div class=studyhead>'+btn('home',ic('close'),'round','Return to unit')+'<strong>'+rangeLabel+' · '+(r?.retry.length?'Retry':'Cumulative check')+'</strong>'
 if(!r){
  const correct=d.last.filter(x=>x.ok).length
  let body=back+'</div><div class="panel examPanel"><div class=editionTag>GENKI MOBILE 2.2　 /　'+rangeLabel+'</div><h1>'+(d.rounds?'Your results':'Cumulative check')+'</h1>'
  if(d.rounds){
   body+='<div class=scoreLine><strong>'+correct+' / '+quizSize+'</strong><span>Latest check<br>Best '+d.best+' / '+quizSize+'</span></div>'
   const summary=skills.map(skill=>{
    const rows=d.last.filter(a=>pool.get(a.key).skill===skill)
    return {skill,n:rows.length,ok:rows.filter(a=>a.ok).length}
   }).sort((a,b)=>a.ok/a.n-b.ok/b.n)
   for(const {skill,n,ok} of summary)body+='<div class=skillBar><span>'+skill+'</span><div class=bar><i style="width:'+Math.round(100*ok/n)+'%"></i></div><b>'+ok+' / '+n+'</b></div>'
   const weakest=summary[0].skill
   body+='<p>'+(correct===quizSize?'Every answer was correct. Try a fresh mix when you’re ready.':(d.missed.length?'Focus next on '+weakest.toLowerCase()+'.':'All missed questions from this check are now resolved.')+' Retries leave your original score intact.')+'</p>'
   if(d.missed.length)body+=btn('examRetry','Retry missed · '+d.missed.length,'secondary')
   body+='<details class=examDetails><summary>Review your answers</summary>'+d.last.map((v,i)=>{
    const q=pool.get(v.key)
    return '<h3>'+(i+1)+'. '+esc(q.word||q.prompt)+'</h3><small>Unit '+q.unit+' · '+q.skill+'</small>'+feedback(examGrade(q,v.raw),q,{name:q.skill},0)
   }).join('')+'</details>'
  }
  body+='<p>Answer 12 questions on vocabulary, grammar, reading and writing. Later questions give extra practice in weaker areas. Your place is saved after each answer.</p><div class=actions>'+btn('examStart',d.rounds?'Start a new check':'Start check')+'</div></div>'
  return '<section class="study exam">'+body+'</section>'
 }
 const q=pool.get(r.key),n=r.results.length+(r.checked?0:1),count=r.retry.length||quizSize,last=r.results.at(-1)
 let html=back+'<div class=bar><i style="width:'+100*r.results.length/count+'%"></i></div><small>'+n+' / '+count+'</small></div><div class="panel examPanel"><div class=editionTag>Unit '+q.unit+' · '+q.skill+'</div><h2>'+esc(q.prompt)+'</h2>'
 if(q.word)html+='<div class=examWord lang=ja>'+esc(q.word)+'</div>'
 if(q.opts)html+='<div class=choices>'+r.order.map(i=>{
  const v=q.opts[i]
  return '<button class="option '+(r.checked?(q.answer===v?'correct':last.raw===v?'incorrect':''):'')+'" data-a="examPick:'+i+'" '+(r.checked?'disabled':'')+'>'+esc(v)+'</button>'
 }).join('')+'</div>'
 else if(!r.checked)html+='<label for=examText>Hiragana or kanji</label><input lang=ja id=examText maxlength=200 autocomplete=off value="'+esc(r.draft)+'"><div class=actions><button id=examSend class=primary data-a="examSend" '+(r.draft.trim()?'':'disabled')+'>Check answer</button></div>'
 if(r.checked)html+=feedback(examGrade(q,last.raw),q,{name:q.skill},0)+'<div class=actions>'+btn('examNext',n===count?'See results':'Continue')+'</div>'
 return '<section class="study exam">'+html+'</div></section>'
}
function openBonus(){readerMode='study';beginScene();go('bonus')}
function extensionAction(a,n){
 switch(a){
 case 'storyB':openBonus();break
 case 'jumpB':$('#sideQuestions')?.scrollIntoView({block:'start'});break
 case 'storyPick':{
  const i=Math.floor(n/3),d=sideData()
  if(i!==d.picks.length||i>2||screen!=='bonus')break
  d.picks.push(n%3);save();render();$('#sideQ'+i+' .feedback')?.scrollIntoView({block:'nearest'});break
 }
 case 'storyRetry':sideData().picks=[];save();render();$('#sideQuestions')?.scrollIntoView({block:'start'});break
 case 'exam':go('exam');break
 case 'examStart':startExam(false);break
 case 'examRetry':startExam(true);break
 case 'examPick':sendExam(n);break
 case 'examSend':sendExam();break
 case 'examNext':nextExam();break
 default:return false
 }
 return true
}
if(!extensionValid(state))delete state.sideB
if(typeof location!=='undefined'&&/[?&]side=1(?:&|$)/.test(location.search))screen='bonus'

const extendedDictionary=makeDictionary(U,true)
const dictionary=makeDictionary(U),contexts=new Map(),tokenById=new Map()
let readerMode='study',revealed=false,activeTerm=null,wordFilter='all',wordSearch=''
const scriptsByScene=scenesU1.map(s=>{
 if(canonical&&s.i<originalDialogues[U-1].length)return originalDialogues[U-1][s.i]
 if(U!==1||s.i>=2)return s.lines
 const rows=s.groups[0].items
 return s.i===0?rows.map(x=>[x.prompt.split('　')[0],x.prompt.slice(x.prompt.indexOf('　')+1),x.model]):
 [['メアリー',rows.map(x=>x.prompt).join(''),rows.map(x=>x.model).join(' ')]]
}).concat([dialogue,bonus.lines])
const tokens=scriptsByScene.map((lines,scene)=>lines.map(([speaker,line,en],row)=>(scene===bonusScene?extendedDictionary:dictionary).split(line).map(({source,term},index)=>{
 if(!term)return {source}
 const id=[scene,row,index].join('.'),entry={...term,source,id,scene,speaker,line,en}
 tokenById.set(id,entry)
 if(!contexts.has(term.head))contexts.set(term.head,[])
 contexts.get(term.head).push(entry)
 return entry
})))
const bareLine=line=>line.replace(/\{([^|]+)\|[^}]+\}/g,'$1')
function clickableLine(scene,row,readings){
 return '<span lang=ja>'+tokens[scene][row].map(t=>{
  const text=readings?jp(t.source):esc(bareLine(t.source))
  if(!t.id)return text
  return '<button class="term'+(isSaved(t.head)?' kept':'')+'" data-a="lookup:'+t.id+'" lang=ja>'+text+'</button>'
 }).join('')+'</span>'
}
function dialoguePanel(s,g,caption){
 const original=s.i===bonusScene,withAudio=g||original
 const mode=withAudio?readerMode:(readerMode==='listen'?'study':readerMode)
 const study=mode==='study',audio=mode==='listen',hidden=audio&&!revealed
 const controls='<div class=readModes role=group aria-label="Dialogue mode">'+[['study','Study'],['read','Reading'],...(withAudio?[['listen','Listening']]:[])].map(([key,title])=>'<button data-a="readmode:'+key+'" aria-pressed="'+(key===mode)+'">'+title+'</button>').join('')+'</div>'
 const tools=study?'<div class=readTools><button class=plain data-a="ruby" aria-pressed="'+state.furigana+'">Furigana '+(state.furigana?'on':'off')+'</button><button class=plain data-a="translations" aria-pressed="'+translated+'">'+(translated?'Hide English':'Show English')+'</button>'+(sourceCourse&&s.i<2?'<button class=plain data-a="sourceRomaji" aria-pressed="'+!!state.sourceRomaji+'">Romaji '+(state.sourceRomaji?'on':'off')+'</button>':'')+'</div>':''
 const clip=original?'<details class="clip cassette" '+(audio||tracksHere[bonusTrack]?'open':'')+'><summary>'+tapeIcon+' Story recording</summary>'+media(bonusTrack)+'</details>':g?dialogueAudio(s.i,audio):''
 const audioFirst=audio?clip+'<div class=listenLead><p>Listen for the main idea. Try the story check below when you’re ready.</p>'+btn('revealScript',hidden?'Reveal dialogue':'Hide dialogue','secondary')+'</div>':''
 return '<div class=fullscript><div class="bt scriptTitle"><h2>'+caption+'</h2></div>'+controls+tools+audioFirst+
 (hidden?'':'<p class=readHelp>'+ic('book',16)+' Tap a word for its meaning or save it for review.</p>'+linesHtml(scriptsByScene[s.i],study&&translated,s.i,study&&state.furigana))+
 (study&&s.gloss?'<p class=gloss>'+s.gloss+'</p>':'')+'</div>'+(!audio?clip:'')
}
function beginScene(){revealed=false;translated=false}
function origin(t){
 return t.scene===bonusScene?bonus.title:t.scene===scenesU1.length?'Extra dialogue':t.scene!=null?scenesU1[t.scene].title:'Unit '+U+' vocabulary'
}
function entryFor(head,occurrence){
 const t=tokenById.get(occurrence)
 if(t?.head===head)return t
 const first=contexts.get(head)?.[0]
 if(first){const i=words.findIndex(w=>w[0]===head);return srcMeta(i)?{...first,meaning:srcMeta(i).meaning}:first}
 const w=words.find(w=>w[0]===head)
 return w?{head,kana:w[1],meaning:w[2],unit:U,...dictionary.lex.get(head),...(srcMeta(words.indexOf(w))?{meaning:srcMeta(words.indexOf(w)).meaning,category:srcMeta(words.indexOf(w)).category}:{}),surface:head,line:w[3]||head,en:w[4]||w[2]}:null
}
function termDetails(t,showTranslation=false){
 const example=words.find(w=>w[0]===t.head)
 const category=t.category||dictionary.lex.get(t.head)?.category
 const extra=t.head==='待つ'?['一時間待ちました。','I waited for an hour.']:example?.slice(3)
 return '<div class=termDetails><div class=eyebrow>Unit '+t.unit+' · Dictionary form</div><div class=headword lang=ja>'+esc(t.head)+' <span>'+esc(t.kana)+'</span></div>'+
 '<strong>'+esc(t.head==='待つ'?'to wait':t.meaning)+'</strong>'+
 (category?'<p>'+esc(category)+'</p>':'')+
 (t.surface!==t.head||t.grammar?'<div class=wordForm><span lang=ja>'+esc(t.surface)+(t.pronunciation&&t.pronunciation!==t.surface?'　'+esc(t.pronunciation):'')+'</span>'+(t.grammar?'<small>'+esc(t.grammar)+'</small>':'')+'</div>':'')+
 '<div class=wordExample><small>'+esc(origin(t))+'</small><div>'+jp(t.line)+'</div>'+(showTranslation?'<p>'+esc(t.en)+'</p>':'<details><summary>Sentence meaning</summary><p>'+esc(t.en)+'</p></details>')+'</div>'+
 (extra?.[0]&&extra[0]!==bareLine(t.line)?'<div class=wordExample><small>Another example</small><div lang=ja>'+esc(extra[0])+'</div><p>'+esc(extra[1])+'</p></div>':'')+'</div>'
}
function showTerm(t){
 if(!t)return
 activeTerm=t
 const saved=isSaved(t.head),attach=saved&&t.id&&state.srs[t.head].origin!==t.id
 modal('Word study',termDetails(t)+
 '<div class="actions termActions">'+(saved?btn('unkeep','Remove from notebook','plain'):'')+
 (attach?btn('keep','Use this sentence'):saved?btn('close','Done'):btn('keep',ic('bookmark',17)+' Save to notebook'))+'</div>')
}
// Unit-local cards extend the existing progress records and travel with unit backups.
const dayMs=86400000
function validSrs(s){
 if(s.srs==null)return true
 return typeof s.srs==='object'&&!Array.isArray(s.srs)&&Object.entries(s.srs).every(([head,c])=>c&&entryFor(head)&&[c.due,c.interval,c.successes,c.reviews].every(n=>Number.isSafeInteger(n)&&n>=0)&&c.interval<=365&&c.due<8640000000000000&&(!c.origin||tokenById.get(c.origin)?.head===head))
}
function initSrs(){
 if(!validSrs(state))state.srs={}
 state.srs??={}
 for(const i of state.saved)if(words[i]&&!isSaved(words[i][0]))storeTerm(entryFor(words[i][0]))
 state.saved=words.flatMap(([h],i)=>isSaved(h)?[i]:[])
}
function isSaved(h){return Object.hasOwn(state.srs,h)}
function storeTerm(t){
 const h=t.head,i=words.findIndex(w=>w[0]===h)
 if(i>=0&&!state.saved.includes(i))state.saved.push(i)
 state.srs[h]??={due:0,interval:0,successes:0,reviews:0}
 if(t.id)state.srs[h].origin=t.id
}
function dropTerm(h){
 state.saved=state.saved.filter(i=>words[i][0]!==h)
 delete state.srs[h]
}
const learned=c=>c.successes>=2&&c.interval>=7
const deckHeads=()=>Object.keys(state.srs)
function dueHeads(now=Date.now()){
 return deckHeads().filter(h=>state.srs[h].due<=now).sort((a,b)=>(state.srs[a].due||Infinity)-(state.srs[b].due||Infinity))
}
function nextInterval(c,grade){
 if(grade==='again')return 0
 const d=c.interval
 return Math.min(365,grade==='hard'?(d?Math.ceil(d*1.2):0):grade==='easy'?Math.max(4,Math.round(d*3)):d===0?1:d===1?3:Math.round(d*2.4))
}
function schedule(c,grade,now=Date.now()){
 const days=nextInterval(c,grade),due=new Date(now)
 if(days)due.setDate(due.getDate()+days)
 else due.setTime(now+(grade==='hard'?12*3600000:600000))
 Object.assign(c,{due:due.getTime(),interval:days,successes:grade==='again'?0:c.successes+1,reviews:c.reviews+1,last:grade})
}
function dueName(c,now=Date.now()){
 if(!c.reviews)return 'New'
 if(c.due<=now)return 'Due now'
 const d=new Date(c.due)
 return d.toDateString()===new Date(now).toDateString()?'Due '+d.toLocaleTimeString('en',{hour:'numeric',minute:'2-digit'}):'Due '+d.toLocaleDateString('en',{month:'short',day:'numeric'})
}
function otherDue(){
 const links=[]
 for(let u=1;u<=10;u++)if(u!==U){
  try{
   const d=JSON.parse(localStorage.getItem('genki'+u+'.v1')||'{}')
   const count=d.srs?Object.values(d.srs).filter(c=>c?.due<=Date.now()).length:d.saved?.length
   if(count)links.push('<a href="?unit='+u+'&amp;notebook=1">Unit '+u+' · '+count+' due</a>')
  }catch{}
 }
 return links.length?'<div class=otherDue><small>Also due</small>'+links.join('')+'</div>':''
}
function revisionStrip(){
 const n=dueHeads().length
 return '<section class=revisionStrip><div>'+ic('cards',23)+'<div><strong>Vocabulary notebook</strong><small>'+deckHeads().length+' saved · '+n+' due in Unit '+U+'</small></div></div><div>'+btn('notebook','Open notebook','plain')+(n?btn('srstart','Review '+n):'')+'</div></section>'
}
function wordRows(){
 const search=kanaNorm(wordSearch).toLowerCase()
 const heads=deckHeads().filter(h=>{
  const c=state.srs[h],t=entryFor(h,c.origin)
  if(wordFilter==='due'&&c.due>Date.now()||wordFilter==='learned'&&!learned(c))return false
  return [h,t.kana,t.meaning,t.surface,bareLine(t.line)].some(v=>kanaNorm(v).toLowerCase().includes(search))
 }).sort((a,b)=>state.srs[a].due-state.srs[b].due)
 if(!heads.length)return '<p class="panel emptyNote">'+(!deckHeads().length?'Tap a word in a dialogue or bookmark a flashcard to begin.':search?'No matching words.':wordFilter==='due'?'You’re caught up for now.':'Recall a word successfully at least twice and reach a seven-day interval to move it here.')+'</p>'
 const full=deckHeads()
 return heads.map(h=>{
  const c=state.srs[h],t=entryFor(h,c.origin)
  return '<article class="panel vocabEntry"><div class=bt><div><strong lang=ja>'+esc(h)+'</strong> <span lang=ja>'+esc(t.kana)+'</span></div><small class="'+(c.due<=Date.now()?'isDue':'')+'">'+dueName(c)+'</small></div><p>'+esc(t.meaning)+'</p>'+
  '<div class=sentence>'+jp(t.line)+'</div><div class=bt>'+ (t.scene!=null?btn(t.scene===bonusScene?'storyB':t.scene===scenesU1.length?'extraSource':'savedScene:'+t.scene,esc(origin(t)),'plain'):'<small>'+esc(origin(t))+'</small>')+btn('srword:'+full.indexOf(h),'Word details','plain')+'</div></article>'
 }).join('')
}
function vocabularyPage(){
 const count=deckHeads().length,due=dueHeads().length,known=deckHeads().filter(h=>learned(state.srs[h])).length
 return '<section class=notepage><div class=editionTag>GENKI MOBILE / 2.2　 ·　UNIT '+no(U-1)+'</div><h1>Vocabulary notebook</h1><div class=readTools>'+btn('review','Mistake notebook','plain')+btn('words','All unit words','plain')+'</div>'+
 '<div class=dueBanner><div><small>Review now</small><strong>'+due+' '+(due===1?'word':'words')+'</strong></div>'+(due?btn('srstart','Start review'):btn('start:1','Practice vocabulary','secondary'))+'</div>'+otherDue()+
 '<div class=noteTabs role=group aria-label="Filter saved words">'+[['all','Saved',count],['due','Due',due],['learned','Learned',known]].map(([k,title,n])=>'<button aria-pressed="'+(wordFilter===k)+'" data-a="srfilter:'+k+'">'+title+' <b>'+n+'</b></button>').join('')+'</div>'+
 '<input type=search id=wordSearch aria-label="Search saved words" placeholder="Search Japanese or English" value="'+esc(wordSearch)+'"><div id=wordRows>'+wordRows()+'</div>'+
 '<details class=hintnote><summary>How review works</summary><p>New words are due immediately. Recall the reading and meaning before you reveal the answer. Your rating sets the next review. For a new word, Again means ten minutes, Hard means twelve hours, Good means one day and Easy means four days. Two successful recalls and an interval of at least seven days count as learned. Lesson completion is tracked separately.</p><p>Cards stay in this browser and are included in your unit backup.</p></details></section>'
}
let session=null
function startCards(){
 const queue=dueHeads()
 if(!queue.length)return go('notebook')
 session={queue,index:0,revealed:false,again:0}
 go('cards')
}
function rateCard(grade){
 if(screen!=='cards'||!session?.revealed||!['again','hard','good','easy'].includes(grade))return
 const head=session.queue[session.index]
 schedule(state.srs[head],grade)
 if(grade==='again')session.again++
 session.index++;session.revealed=false
 save();render(true)
}
function cardsPage(){
 const {queue,index,revealed:shown,again}=session
 const done=index===queue.length
 if(done)return '<div class="study panel finish"><div class=editionTag>Unit '+U+' · Spaced review</div><h1>Session complete</h1><p>'+index+' reviewed · '+(index-again)+' recalled'+(again?' · '+again+' to retry in 10 minutes':'')+'</p>'+otherDue()+'<div class=actions>'+btn('notebook','Notebook','secondary')+btn('home','Back to story')+'</div></div>'
 const h=queue[index],c=state.srs[h],t=entryFor(h,c.origin)
 return '<section class="study srStudy"><div class=studyhead>'+btn('notebook',ic('close'),'round','Leave spaced review')+'<strong>Unit '+U+' · Review</strong><div class=bar><i style="width:'+100*index/queue.length+'%"></i></div><small>'+(index+1)+' / '+queue.length+'</small></div>'+
 '<div class="panel srFlash">'+(shown?'':'<div class=eyebrow>'+esc(origin(t))+'</div>')+
 (shown?termDetails(t,true)+'<p>How well did you remember it?</p><div class=ratings>'+[['again','Again'],['hard','Hard'],['good','Good'],['easy','Easy']].map(([v,label])=>{
  const d=nextInterval(c,v)
  return btn('srrate:'+v,label+'<small>'+(d?d+(d===1?' day':' days'):v==='hard'?'12 hours':'10 min')+'</small>',v==='good'?'primary':'secondary')
 }).join('')+'</div>':'<div class=recall><strong lang=ja>'+esc(t.surface)+'</strong><p lang=ja>'+esc(bareLine(t.line))+'</p><small>Recall the reading and meaning.</small></div>'+btn('srshow','Reveal answer'))+'</div></section>'
}
function notebookActions(a,v,n){
 switch(a){
 case 'readmode':readerMode=v;beginScene();render();break
 case 'revealScript':revealed=!revealed;render();break
 case 'ruby':state.furigana=!state.furigana;save();render();break
 case 'lookup':showTerm(tokenById.get(v));break
 case 'srword':{const h=deckHeads()[n];showTerm(entryFor(h,state.srs[h].origin));break}
 case 'cardInfo':showTerm(entryFor(words[n][0],state.srs[words[n][0]]?.origin));break
 case 'keep':case 'unkeep':{
  if(!activeTerm)return true
  if(a==='keep')storeTerm(activeTerm);else dropTerm(activeTerm.head)
  save();sheet.close();activeTerm=null;render();toast(a==='keep'?'Saved to vocabulary notebook':'Removed from notebook');break
 }
 case 'save':{
  const t=entryFor(words[n][0]),present=isSaved(t.head)
  if(present)dropTerm(t.head);else storeTerm(t)
  save();if(screen==='terminal')refreshDeck();else render();toast(present?'Removed from notebook':'Saved to vocabulary notebook');break
 }
 case 'notebook':wordFilter='all';wordSearch='';go('notebook');break
 case 'savedScene':readerMode='study';openScene(n);break
 case 'extraSource':beginScene();go('extraReader');break
 case 'srfilter':wordFilter=v;render();break
 case 'srstart':startCards();break
 case 'srshow':if(screen==='cards'){session.revealed=true;render()}break
 case 'srrate':rateCard(v);break
 default:return false
 }
 return true
}
// Refresh the queue when resuming study without disturbing drafts or an active card.
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&!sheet.open&&['home','notebook','review'].includes(screen))render()
})
// Native original-course activities. New progress keys prevent old page-completion
// flags from being mistaken for completed interactive exercises.
let sourceTab=U<=6?'dialogue':'text',sourceOffset=0
const sourceKinds=[['dialogue','Dialogues'],['vocab','Vocabulary'],...(U<=6?[['grammar','Grammar']]:[]),['text','Textbook practice'],['work','Workbook'],['read','Reading & writing'],['write','Workbook writing'],...(U===1?[['prep','Katakana preview']]:[])]
const sourceState=()=>U===1?(state.nativeStudyUnit1Audit??={answers:{},done:{},cursor:{}}) : U===2?(state.nativeStudyUnit2Audit??={answers:{},done:{},cursor:{}}):(state.nativeStudy??={answers:{},done:{},cursor:{}})
const pageList=()=>canonicalActivities[U]?.[sourceTab]||[]
const sourceGroup=()=>pageList()[sourceOffset]
const sourceKey=()=>sourceTab+'-'+sourceGroup()?.id
const getRec=()=>sourceState().answers[sourceKey()]??={}
const sourceProgress=()=>{const keys=Object.entries(canonicalActivities[U]||{}).filter(([k])=>k!=='prep').flatMap(([k,gs])=>gs.map(g=>k+'-'+g.id));return [keys.filter(k=>sourceState().done[k]).length,keys.length]}
const sourceTabTitle=()=>sourceKinds.find(([k])=>k===sourceTab)?.[1]||'Activities'
function sourceHomeLinks(){
 const [d,n]=sourceProgress()
 return '<section class="originalHome"><div class="bt"><h2>Original GENKI</h2><small>'+d+' / '+n+' activities completed</small></div><div class="sourceHomeGrid">'+[['sourceTab:dialogue','Dialogues','chat'],[U<=6?'sourceTab:vocab':'terminal','Vocabulary · '+deckCount,'cards'],...(U<=6?[['sourceTab:grammar','Grammar','book']]:[]),['sourceTab:text','Textbook','book'],['sourceTab:work','Workbook','checklist'],['sourceTab:read','Reading & writing','kana'],['sourceTab:write','Workbook writing','kana']].map(([a,t,i])=>btn(a,ic(i,20)+'<strong>'+t+'</strong>'+ic('next',15),'sourceLink')).join('')+'</div>'+(aiEnabled()?'<div class=aiHomeNote>'+btn('aiSettings','AI tutor · 先生','aiButton')+'</div>':'')+btn('adaptedPractice','Night Express · Extra practice','plain')+'</section>'
}
function sourceIndex(){
 const [d,n]=sourceProgress(),list=pageList()
 return '<section class=sourceCourse><div class=bt>'+btn('home',ic('prev',17)+' Unit','plain')+btn('adaptedPractice','Extra practice','plain')+'</div><h1>Original GENKI</h1><p>Unit '+U+' · Third edition · Interactive practice</p><div class="sourceNav">'+sourceKinds.map(([k,t])=>btn('sourceTab:'+k,t,'sourceChip '+(k===sourceTab?'selectedSource':''))).join('')+'</div><div class=bt><h2>'+sourceTabTitle()+'</h2><small>'+d+' / '+n+' activities completed</small></div>'+
 (sourceTab==='dialogue'?'<div class=sourceRows>'+['I','II','III'].slice(0,dialogueCount).map((n,i)=>btn('scene:'+i,'Dialogue '+n+' '+ic('next',18),'sourceIndexRow')).join('')+'</div>':sourceTab==='vocab'?'<div class=sourceRows>'+btn('terminal','Study '+deckCount+' vocabulary cards','sourceIndexRow')+btn('words','Browse vocabulary','sourceIndexRow')+(U===1?'<div class=u1Example><h3>Original vocabulary recordings</h3><p>K01-05 / K01-06: core vocabulary (Japanese–English / English–Japanese). K01-07 / K01-08: additional vocabulary. Import your recordings in Listen.</p>'+btn('listen','Open audio library','secondary')+'</div>':U===2?'<div class=u1Example><h3>Original vocabulary recordings</h3><p>K02-05 / K02-06: Japanese–English / English–Japanese. Import your recordings in Listen.</p>'+btn('listen','Open audio library','secondary')+'</div>':'')+'</div>':'')+
 '<div class=sourceRows>'+list.map((g,i)=>{const key=sourceTab+'-'+g.id,s=sourceState(),status=s.done[key]?'Completed':Object.keys(s.answers[key]||{}).length?'In progress':g.items.length+' items';return btn('sourceOpen:'+i,'<span class="sourceNum">'+String(i+1).padStart(2,'0')+'</span><span><strong>'+esc(g.name)+'</strong><small>'+status+(g.adapted?' · Adapted activity':'')+'</small></span>'+ic(s.done[key]?'check':'next',20),'sourceIndexRow')}).join('')+'</div></section>'
}
const natText=s=>jp(String(s||'')).replace(/\n/g,'<br>')
const natScene=arr=>arr?.length?'<div class="nativeScene">'+arr.map(x=>'<div>'+natText(x)+'</div>').join('')+'</div>':''
function natClock(time){
 const [h,m]=time.split(':').map(Number)
 return '<div class=nativeClock aria-label="Analog clock"><div class=clockDial>'+Array.from({length:12},(_,i)=>{const a=(i+1)*Math.PI/6;return '<b style="left:'+(50+39*Math.sin(a))+'%;top:'+(50-39*Math.cos(a))+'%">'+(i+1)+'</b>'}).join('')+'<i class=clockHour style="transform:rotate('+(h*30+m/2)+'deg)"></i><i class=clockMinute style="transform:rotate('+(m*6)+'deg)"></i><i class=clockDot></i></div></div>'
}
function natCompare(v,a,strict=false){
 if(a===undefined||a===null)return false
 const norm=s=>String(s).normalize('NFKC').trim().toLowerCase().replace(/[\s,，。、.!?！？・]/g,'')
 if(norm(v)===norm(a))return true
 if(!strict&&/^\d+$/.test(String(a))&&String(v).replace(/[¥￥,，円\s]/g,'')===String(a))return true
 if(strict)return false
 if(/[ぁ-んァ-ヶ一-龯]/.test(a)){
  const ja=s=>reading(s).replace(/ー/g,'ー').replace(/へいきます/g,'にいきます').replace(/へかえります/g,'にかえります').replace(/わたしは/g,'').replace(/はいええ/g,'はい')
  return ja(v)===ja(a)
 }
 return false
}
function natStatus(it,r){
 if(it.draw)return it.stroke&&U<=6?(Array.from({length:9},(_,i)=>r.attempts?.[i]?.length>0).every(Boolean)?'saved':''):(r.ink?.length?'saved':'')
 if(it.game)return r.win===true?'correct':r.guesses?.length>=2?'incorrect':''
 if(it.fields){if(!it.fields.every((_,i)=>String(r.values?.[i]||'').trim()))return '';if(!it.answers)return 'saved';if(!r.checked)return '';return it.answers.every((a,i)=>natCompare(r.values[i],a,it.strict))?'correct':'incorrect'}
 if(it.multi){if(!r.checked)return '';if(!it.answer)return 'saved';return JSON.stringify([...(r.selected||[])].sort())===JSON.stringify([...it.answer].sort())?'correct':'incorrect'}
 if(it.read)return r.checked?'saved':''
 if(!String(r.value||'').trim())return ''
 if(it.audio&&!it.answer||it.free||!it.answer)return 'saved'
 if(!r.checked)return ''
 return [it.answer,...(it.alts||[])].some(a=>natCompare(r.value,a,it.strict||it.exact))?'correct':'incorrect'
}
function natItem(it,i,rec){
 const r=rec[i]||{},st=natStatus(it,r),label=st==='correct'?'Correct':st==='incorrect'?'Try again':st==='saved'?(it.audio?'Recorded · self-check':'Saved'):''
 const head='<header><span class=nativeItemNo>'+String(i+1).padStart(2,'0')+'</span><span class=nativePrompt>'+natText(it.displayPrompt??it.prompt)+'</span>'+(label?'<span class="nativeStatus '+st+'">'+label+'</span>':'')+'</header>'
 const field=(key,value,placeholder,multi=false)=>'<label class=sourceField>'+(placeholder?'<span>'+esc(placeholder)+'</span>':'')+(multi?'<textarea rows=3':'<input type=text')+' data-native-input="'+i+'-'+key+'" lang=ja autocomplete=off autocorrect=off spellcheck=false '+(multi?'>'+esc(value||'')+'</textarea>':'placeholder="Type your answer" value="'+esc(value||'')+'">')+'</label>'
 let body=''
 if(it.draw){body=U<=6&&it.stroke?'<div class=u1PadGroups>'+[0,1].map(g=>'<section><h4>'+(g?'Recall · six repetitions':'Trace · three repetitions')+'</h4><div class=u1Pads>'+Array.from({length:g?6:3},(_,n)=>{const k=n+(g?3:0);return '<div><canvas width=250 height=250 data-native-pad="'+i+'" data-native-attempt="'+k+'" aria-label="Practice '+esc(it.prompt)+' '+(k+1)+'"></canvas>'+btn('nativeClear:'+i+'-'+k,'Clear','plain')+'</div>'}).join('')+'</div></section>').join('')+'</div>':'<div class=nativePad><canvas width=250 height=250 data-native-pad="'+i+'" aria-label="Draw '+esc(it.prompt)+'"></canvas>'+btn('nativeClear:'+i,'Clear','secondary')+'</div>'}
 else if(it.game){const guesses=r.guesses||[];body='<p>Guess your partner’s choice ('+guesses.length+'/2 guesses).</p><div class=nativeOptions>'+it.opts.map((o,k)=>btn('nativeGuess:'+i+'-'+k,natText(o),'nativeOption '+(guesses.includes(k)?'chosen':''))).join('')+'</div>'+(guesses.length?'<p role=status>'+esc(r.win?'はい、そうです。 Score!':guesses.length>=2?'いいえ。 No points this round.':'いいえ。 Try once more.')+'</p>':'')}
 else if(it.pictureChoices&&U===2){body=u2Views.choices(i,it,r.value,st,btn)}
 else if(it.sceneChoices){body=u1Views.choices(i,it.opts,r.value,btn)}
 else if(it.opts){body='<div class=nativeOptions>'+it.opts.map((o,k)=>{const chosen=it.multi?(r.selected||[]).includes(k):r.value===o;return btn('nativeChoice:'+i+'-'+k,natText(o),'nativeOption '+(chosen?'chosen '+st:''))}).join('')+'</div>'+ (it.multi?btn('nativeCheck:'+i,'Check selections','secondary'):'')}
 else if(it.read){body='<div class=nativeFeedback>'+natText(it.model||'')+'</div>'+btn('nativeRead:'+i,r.checked?'Reviewed':'Mark reviewed','secondary')}
 else if(it.fields){body='<div class=nativeFields>'+it.fields.map((f,j)=>field('f'+j,r.values?.[j],f)).join('')+'</div>'+(it.answers?btn('nativeCheck:'+i,'Check answers','secondary'):'')}
 else {body=field('v',r.value,it.hint||'',it.free)+(!it.audio&&!it.free&&it.answer?btn('nativeCheck:'+i,'Check answer','secondary'):'')}
 if(U===2&&it.nameTag){body+='<div class="u2NameTag '+esc(it.nameTag)+'" id="nameTag'+i+'">'+esc(r.value||'メアリー・ハート')+'</div>'}
 if(it.reply){body+='<div class=nativePartner>'+btn('nativeReply:'+i,r.reveal?'Hide partner response':'Ask partner','secondary')+(r.reveal?'<p>'+natText(it.reply)+'</p>':'')+'</div>'}
 if(it.model&&!it.read){body+='<details class=nativeModel><summary>Compare with a model response</summary><p>'+natText(it.model)+'</p></details>'}
 if(st==='incorrect'&&!it.game){body+='<div class=nativeFeedback role=status>Review your answer. '+(it.answer||it.answers?btn('nativeReveal:'+i,r.show?'Hide suggested answer':'Show suggested answer','plain'):'')+(r.show?'<p>'+natText(it.answers?.join(' / ')||it.answer)+'</p>':'')+'</div>'}
 if(aiEnabled())body+=nightAI.buttons(sourceGroup(),it,i,r,btn)
 return '<article class=nativeItem id="nativeItem'+i+'">'+head+(it.clock?natClock(it.clock):'')+(it.digital?u1Views.digital(it.digital):'')+(it.stroke?u1Views.stroke(it.prompt):'')+(it.kanaBoxes?u1Views.boxes(it.kanaBoxes):'')+(U===2?u2Views.grid(it.pictures)+u2Views.positions(it.positions):U>=3&&U<=6?u34Views.item(it):'')+(U>=5&&U<=6?u56Views.item(it):'')+natScene(it.scene)+(it.visual&&!it.hideVisual?'<div class=nativeVisual>'+natText(it.visual)+'</div>':'')+body+'</article>'
}
function sourceSheet(){
 const g=sourceGroup();if(!g)return sourceIndex()
 const rec=getRec(),done=sourceState().done[sourceKey()],complete=g.items.filter((it,i)=>['correct','saved'].includes(natStatus(it,rec[i]||{}))).length
 const i=g.code?tracks.findIndex((t,i)=>trackCode(i)===g.code):-1
 const audio=g.code?'<section class=sourceAnswer><h2>Original recording · '+esc(g.code)+'</h2>'+(i>=0?media(i):'<p>Connect the matching third-edition recording in Audio settings. This track is not currently available.</p>')+(g.items.some(it=>it.audio)?'<p>Listening answers are saved for self-check. They are not graded without the official answer key.</p>':'')+'</section>':''
 const chart=g.chart&&!g.hideChart?'<div class=nativeChart>'+g.chart.split('|').map(x=>'<div>'+natText(x)+'</div>').join('')+'</div>':''
 const refAudio=g.referenceCode?tracks.findIndex((t,i)=>trackCode(i)===g.referenceCode):-1;
 const extra=U<=6?(u1Views.diagram(g.diagram)+(g.table?u1Views.table(g.table):'')+(g.tables||[]).map(u1Views.table).join('')+u1Views.example(g.example)+(g.digital?u1Views.digital(g.digital):'')+(g.world?u1Views.world(g.world):'')+(g.kanaBoard?u1Views.kanaBoard(g.kanaBoard):'')+(g.storyCards?u1Views.storyCards(g.storyCards):'')+(g.sceneBoard?u1Views.scenes(g.sceneBoard):'')+(g.clockBoard?'<details class=u1TableBlock><summary>Hour reference · じかん</summary><div class=u1ClockBoard>'+g.clockBoard.map(x=>'<div>'+natClock(x.time)+'<b>'+esc(x.label)+'</b></div>').join('')+'</div>'+(refAudio>=0&&canPlay(refAudio)?btn('play:'+refAudio,'Play hour reference · '+g.referenceCode,'secondary'):'<p class=nativeNotice>Import the original '+esc(g.referenceCode)+' recording in Listen to hear the hours.</p>')+'</details>':'')):'';
 
 return '<section class=sourceCourse><div class=bt>'+btn('sourceBack',ic('prev',17)+' '+sourceTabTitle(),'plain')+'<small>'+complete+' / '+g.items.length+' answered</small></div><h1>'+esc(g.name)+'</h1><p class=nativeInstruction>'+esc(g.note||'')+'</p>'+(g.adapted?'<p class=nativeNotice>Adapted exercise · same learning objective; original items not fully verified.</p>':'')+
 '<div class=sourcePager>'+btn('sourcePrevious',ic('prev',20),'secondary','Previous activity').replace('<button ','<button '+(sourceOffset===0?'disabled ':''))+'<small>Activity '+(sourceOffset+1)+' of '+pageList().length+'</small>'+btn('sourceNext',ic('next',20),'secondary','Next activity').replace('<button ','<button '+(sourceOffset===pageList().length-1?'disabled ':''))+'</div>'+extra+(U===2?u2Views.extra(g):U>=3&&U<=6?u34Views.group(g):'')+(U>=5&&U<=6?u56Views.group(g):'')+chart+(g.hideScene?'':natScene(g.scene))+audio+'<div class=nativeItems>'+g.items.map((it,i)=>natItem(it,i,rec)).join('')+'</div><div class=sourceBottom>'+btn('sourceDone',done?'Mark incomplete':'Mark complete',done?'secondary':'primary')+btn(sourceOffset===pageList().length-1?'sourceBack':'sourceNext',sourceOffset===pageList().length-1?'Back to activities':'Next activity '+ic('next',16),'secondary')+'</div></section>'
}
function sourceAction(a,v,n){
 if(!canonical)return false
 if(a.startsWith('native')){
  const [i,j]=String(v).split('-').map(Number),g=sourceGroup(),it=g?.items[i];if(!it)return true
  const r=getRec()[i]??={}
  if(a==='nativeChoice'){if(it.multi){r.selected??=[];r.selected=r.selected.includes(j)?r.selected.filter(k=>k!==j):r.selected.concat(j);r.checked=false}else{r.value=it.opts[j];r.checked=true}}
  else if(a==='nativeCheck'||a==='nativeRead')r.checked=true
  else if(a==='nativeReveal')r.show=!r.show
  else if(a==='nativeReply')r.reveal=!r.reveal
  else if(a==='nativeClear'){if(Number.isInteger(j)&&r.attempts)r.attempts[j]=[];else r.ink=[]}
  else if(a==='nativeGuess'){r.guesses??=[];if(r.win||r.guesses.length>=2||r.guesses.includes(j))return true;r.secret??=Math.floor(Math.random()*it.opts.length);r.guesses.push(j);r.win=j===r.secret}
  else return false
  save();const y=window.scrollY;render();window.scrollTo(0,y);return true
 }
 switch(a){
 case 'originalStart':sourceTab=U<=6?'dialogue':'text';go('sourceIndex');return true
 case 'sourceTab':if(!sourceKinds.some(([k])=>k===v))return true;sourceTab=v;sourceOffset=0;go('sourceIndex');return true
 case 'sourceBack':go('sourceIndex');return true
 case 'sourceOpen':case 'sourceNext':case 'sourcePrevious':{
  const next=a==='sourceOpen'?n:sourceOffset+(a==='sourceNext'?1:-1)
  if(next<0||next>=pageList().length)return true
  sourceOffset=next;sourceState().cursor[sourceTab]=next;save();go('sourceSheet');return true
 }
 case 'sourceDone':sourceState().done[sourceKey()]=!sourceState().done[sourceKey()];save();render();return true
 case 'adaptedPractice':bookData().tab=2;save();go('bookIndex');return true
 default:return false
 }
}
document.addEventListener('input',e=>{
 if(screen!=='sourceSheet'||!e.target.dataset.nativeInput)return
 const [i,k]=e.target.dataset.nativeInput.split('-'),r=getRec()[i]??={}
 if(k==='v')r.value=e.target.value;else{r.values??={};r.values[k.slice(1)]=e.target.value}
 r.checked=false;if(r.aiGrade){const item=sourceGroup()?.items[i],result=document.querySelector('#nativeItem'+i+' [data-ai-grade-result]');if(item&&result)result.hidden=r.aiGrade.answer!==nightAI.answer(item,r)}save();if(U===2&&sourceGroup()?.items[i]?.nameTag){const tag=document.querySelector('#nameTag'+i);if(tag)tag.textContent=r.value||'メアリー・ハート'}
})
document.addEventListener('keydown',e=>{
 if(screen==='sourceSheet'&&e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&e.target.dataset.nativeInput&&e.target.tagName==='INPUT'){const i=Number(e.target.dataset.nativeInput.split('-')[0]);if(sourceGroup()?.items[i]?.answer||sourceGroup()?.items[i]?.answers){e.preventDefault();sourceAction('nativeCheck',String(i),i)}}
})
// Pointer-based drawing works for a mouse, touch and Apple Pencil.
function initNativePads(){
 if(screen!=='sourceSheet')return
 main.querySelectorAll('canvas[data-native-pad]').forEach(c=>{
  const i=Number(c.dataset.nativePad),r=getRec()[i]??={},ctx=c.getContext('2d'),attempt=c.dataset.nativeAttempt==null?null:Number(c.dataset.nativeAttempt);if(!ctx)return;const ink=attempt===null?(r.ink??=[]):((r.attempts??={})[attempt]??=[])
  function paint(){ctx.clearRect(0,0,250,250);ctx.strokeStyle='#a9d2e9';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(125,0);ctx.lineTo(125,250);ctx.moveTo(0,125);ctx.lineTo(250,125);ctx.stroke();ctx.fillStyle='rgba(160,190,220,.23)';ctx.font='180px "Klee One",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';if(attempt===null||attempt<3)ctx.fillText(sourceGroup().items[i].prompt,125,132);ctx.strokeStyle='#1b4b70';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';for(const line of ink){if(!line.length)continue;ctx.beginPath();ctx.moveTo(...line[0]);for(const point of line.slice(1))ctx.lineTo(...point);if(line.length===1)ctx.lineTo(line[0][0]+.1,line[0][1]);ctx.stroke()}}
  let drawing=false;const point=e=>{const b=c.getBoundingClientRect();return [(e.clientX-b.left)*250/b.width,(e.clientY-b.top)*250/b.height]}
  c.addEventListener('pointerdown',e=>{e.preventDefault();drawing=true;c.setPointerCapture(e.pointerId);ink.push([point(e)]);paint()})
  c.addEventListener('pointermove',e=>{if(drawing){ink.at(-1).push(point(e));paint()}})
  const end=()=>{if(drawing){drawing=false;save()}};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);paint()
 })
}

// Gemini integration — Units 1–2. Original exercises and local progress remain independent.
let aiActive=null,aiPending=false,aiSequence=0;
const aiEnabled=()=>U<=6;
const aiModalOpen=()=>sheet.open&&!!sheet.querySelector('#aiModalRoot');
const aiModal=(title,markup)=>modal(title,'<div id=aiModalRoot>'+markup+'</div>');
function aiSettings(notice=''){
 aiActive=null;
 aiModal('AI tutor · 先生',nightAI.settingsMarkup(btn,notice)+((state.aiMistakes||[]).length?'<details class=u1Example><summary>Recent AI corrections · '+state.aiMistakes.length+'</summary>'+state.aiMistakes.slice(-8).reverse().map(x=>'<div class=aiFeedback><small>'+esc(x.title)+'</small><p lang=ja>'+nightAI.html(x.answer)+'</p>'+nightAI.feedback(x.result)+'</div>').join('')+'</details>':''));
}
function aiRemember(title,answer,result){
 if(!['revise','partial'].includes(result.verdict))return;state.aiMistakes??=[];state.aiMistakes.push({title:String(title).slice(0,180),answer:String(answer).slice(0,700),result});state.aiMistakes=state.aiMistakes.slice(-30);
}
function aiRenderWorksheet(ctx){if(screen==='sourceSheet'&&sourceKey()===ctx.key){const y=window.scrollY;render();window.scrollTo(0,y)}}
function aiContext(i){const g=sourceGroup(),it=g?.items[i];if(!it)return null;const r=getRec()[i]??={};return {g,it,r,i,key:sourceKey()}}
function aiChatState(ctx){
 const x=ctx.r.aiChat;if(x&&Array.isArray(x.messages)&&['study','conversation'].includes(x.style))return x;
 const rol=nightAI.role(ctx.g,ctx.it);
 const chat={style:'study',swap:false,messages:[{role:'assistant',text:rol.opener,translation:''}],complete:false,review:null};ctx.r.aiChat=chat;save();return chat;
}
function aiChatView(ctx,notice=''){
 const chat=aiChatState(ctx),rol=nightAI.role(ctx.g,ctx.it,chat.swap);if(!rol)return;
 aiActive=ctx;const last=chat.messages.filter(m=>m.role==='user').length,maxed=last>=10,done=chat.complete;
 const messages=chat.messages.map(m=>'<div class="aiMessage '+(m.role==='user'?'user':'assistant')+'"><span>'+esc(m.role==='user'?'YOU':rol.title.toUpperCase())+'</span><div lang=ja>'+nightAI.html(m.text)+'</div>'+(m.translation?'<details><summary>English</summary>'+nightAI.html(m.translation)+'</details>':'')+'</div>'+(m.feedback?nightAI.feedback(m.feedback):'')).join('');
 aiModal(rol.title+' · 会話','<section class=aiChat><div class=aiChatHeader><strong>'+esc(ctx.g.name)+'</strong><div>'+nightAI.html(ctx.it.prompt)+'</div><small>'+nightAI.html(ctx.g.note||'Practise this original exercise in Japanese.')+'</small></div>'+
 '<div class=aiChatTools>'+btn('aiMode:0','Study','secondary').replace('<button ','<button aria-pressed="'+(chat.style==='study')+'" ')+btn('aiMode:1','Conversation','secondary').replace('<button ','<button aria-pressed="'+(chat.style==='conversation')+'" ')+(rol.swappable?btn('aiSwap','Switch roles','secondary'):'')+btn('aiReset','Restart','plain')+'</div>'+
 '<p class=aiChatHelp>'+(chat.style==='study'?'Corrections after each turn.':'Talk naturally; corrections appear when you finish.')+' · '+last+'/10 turns</p><div class=aiMessages id=aiMessageList aria-live=polite>'+messages+'</div>'+
 (notice?'<div class=aiNotice role=status>'+nightAI.html(notice)+'</div>':'')+(chat.review?nightAI.feedback(chat.review):'')+
 (!done&&!maxed?'<div class=aiChatEntry><textarea id=aiChatInput rows=2 lang=ja placeholder="Type your Japanese response…" '+(aiPending?'disabled':'')+'></textarea>'+btn('aiSend',aiPending?'Waiting…':'Send','primary').replace('<button ','<button '+(aiPending?'disabled ':'') )+'</div>':'<p class=aiChatHelp>'+(done?'Your partner has completed this conversation.':'Turn limit reached.')+' Record what you discovered in the original worksheet.</p>')+
 '<div class=aiChatTools>'+(last?btn('aiReview','Finish & review','secondary').replace('<button ','<button '+(aiPending?'disabled ':'') ):'')+btn('aiReturn','Return to worksheet','plain')+'</div></section>');
 const list=sheet.querySelector('#aiMessageList');if(list)list.scrollTop=list.scrollHeight;
}
async function aiAction(a,v,n){
 if(!aiEnabled())return;
 if(a==='aiSettings'){aiSettings();return}
 if(a==='aiForget'){if(aiPending)return;nightAI.forget();aiSettings('Disconnected. Your Gemini key remains in Cloudflare.');return}
 if(a==='aiConnect'){
  if(aiPending)return;
  try{
   nightAI.set(sheet.querySelector('#aiWorkerURL')?.value,sheet.querySelector('#aiAccessToken')?.value);
   aiPending=true;aiSettings('Testing Gemini… One small test request is being sent.');
   await nightAI.call({mode:'probe'});
   if(aiModalOpen()&&!aiActive)aiSettings('Connected successfully. Gemini is ready.');
  }catch(e){if(aiModalOpen()&&!aiActive)aiSettings(String(e.message||e))}finally{aiPending=false}
  return
 }
 if(a==='aiGrade'){
  const ctx=aiContext(n);if(!ctx||!nightAI.openCheck(ctx.it))return;
  if(!nightAI.config().connected){aiSettings('Connect the AI tutor first, then return to your worksheet.');return}
  const answer=nightAI.answer(ctx.it,ctx.r);if(!answer.trim()){toast('Enter your answer first.');return}
  if(aiPending)return;aiPending=true;const seq=++aiSequence;aiActive=ctx;
  aiModal('AI teacher · 先生','<div class=aiNotice role=status>Reviewing your answer…</div>');
  try{
   const result=await nightAI.call({mode:'grade',unit:U,exercise:nightAI.context(ctx.g,ctx.it),answer});
   ctx.r.aiGrade={answer,result};aiRemember(ctx.g.name,answer,result);save();aiRenderWorksheet(ctx);
   if(seq===aiSequence&&aiModalOpen()&&aiActive===ctx)aiModal('AI teacher · 先生',nightAI.feedback(result)+btn('aiReturn','Return to worksheet','secondary'));
  }catch(e){if(seq===aiSequence&&aiModalOpen()&&aiActive===ctx)aiModal('AI teacher · 先生','<div class=aiNotice>'+nightAI.html(e.message||e)+'</div>'+btn('aiReturn','Return to worksheet','secondary'))}
  finally{aiPending=false}
  return
 }
 if(a==='aiRole'){
  const ctx=aiContext(n);if(!ctx||!nightAI.role(ctx.g,ctx.it))return;
  if(!nightAI.config().connected){aiSettings('Connect the AI tutor first, then return to your worksheet.');return}
  if(aiPending)return;aiChatView(ctx);return
 }
 if(a==='aiReturn'){aiActive=null;aiSequence++;sheet.close();return}
 const ctx=aiActive;if(!ctx||!nightAI.role(ctx.g,ctx.it)||!aiModalOpen()||aiPending)return;
 const chat=aiChatState(ctx);
 if(a==='aiMode'){chat.style=n===1?'conversation':'study';save();aiChatView(ctx);return}
 if(a==='aiReset'||a==='aiSwap'){
  if(chat.messages.some(m=>m.role==='user')&&!confirm('Start a new conversation? The current role-play transcript will be replaced.'))return;
  if(a==='aiSwap'&&!nightAI.role(ctx.g,ctx.it).swappable)return;
  const swap=a==='aiSwap'?!chat.swap:chat.swap,rol=nightAI.role(ctx.g,ctx.it,swap);
  ctx.r.aiChat={style:chat.style,swap,messages:[{role:'assistant',text:rol.opener,translation:''}],complete:false,review:null};save();aiChatView(ctx);return
 }
 if(a==='aiSend'){
  const answer=String(sheet.querySelector('#aiChatInput')?.value||'').trim().slice(0,700);if(!answer){toast('Type your response in Japanese.');return}
  if(chat.complete||chat.messages.filter(m=>m.role==='user').length>=10)return;
  const history=chat.messages.map(({role,text})=>({role,text})),rol=nightAI.role(ctx.g,ctx.it,chat.swap);
  chat.messages.push({role:'user',text:answer});aiPending=true;aiChatView(ctx,'Your partner is thinking…');
  let error='';try{
   const result=await nightAI.call({mode:'role',unit:U,style:chat.style,exercise:nightAI.context(ctx.g,ctx.it,rol),answer,history});
   chat.messages.push({role:'assistant',text:result.reply,translation:result.translation,feedback:chat.style==='study'?result:null});chat.complete=result.complete;chat.review=null;
   if(chat.style==='study')aiRemember(ctx.g.name,answer,result);save();
  }catch(e){chat.messages.pop();error=String(e.message||e)}
  finally{aiPending=false;if(aiModalOpen()&&aiActive===ctx){aiChatView(ctx,error);if(error){const input=sheet.querySelector('#aiChatInput');if(input)input.value=answer}}}
  return
 }
 if(a==='aiReview'){
  if(!chat.messages.some(m=>m.role==='user'))return;
  aiPending=true;aiChatView(ctx,'Preparing conversation feedback…');let error='';
  try{
   const result=await nightAI.call({mode:'review',unit:U,style:chat.style,exercise:nightAI.context(ctx.g,ctx.it,nightAI.role(ctx.g,ctx.it,chat.swap)),history:chat.messages.map(({role,text})=>({role,text}))});
   chat.review=result;chat.complete=true;aiRemember(ctx.g.name,chat.messages.filter(m=>m.role==='user').map(m=>m.text).join('\n'),result);save()
  }catch(e){error=String(e.message||e)}finally{aiPending=false;if(aiModalOpen()&&aiActive===ctx)aiChatView(ctx,error)}
 }
}

initSrs()
if(typeof location!=='undefined'&&/[?&]notebook=1(?:&|$)/.test(location.search))screen='notebook'


if(typeof location!=='undefined'&&/[?&]cards=1(?:&|$)/.test(location.search)){screen='terminal';if(!deckOrder.includes(state.deck))state.deck=deckOrder[0]}
render();loadTracks()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offline=true}).catch(()=>{})

})()
