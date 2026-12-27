// Load the chosen volume before the first render. Keep the original storage key for unit one.
const activeUnit=typeof location==='undefined'?1: Number(location.search.match(/[?&]unit=([1-9]|10)(?:&|$)/)?.[1]||1)
const unitReadings={Tしゃつ:"てぃーしゃつ",tしゃつ:"てぃーしゃつ",誰:'だれ',何を:'なにを',何が:'なにが',何も:'なにも',頂戴:'ちょうだい',下さい:'ください',京都:'きょうと',駅:'えき',円:'えん',図書館:'としょかん',魚:'さかな',野菜:'やさい',肉:'にく',本:'ほん',今日:'きょう',毎朝:'まいあさ',朝御飯:'あさごはん',晩御飯:'ばんごはん',昼御飯:'ひるごはん',朝ご飯:'あさごはん',昼ご飯:'ひるごはん',晩ご飯:'ばんごはん',映画館:'えいがかん',家に:'うちに',家で:'うちで',家へ:'うちへ',お願いします:'おねがいします',一緒に:'いっしょに',何曜日:'なんようび',有難う:'ありがとう',美味しい:'おいしい',鞄:'かばん',豚カツ:'とんかつ',豚かつ:'とんかつ',財布:'さいふ',御茶:'おちゃ',珈琲:'こーひー'}
function prepareUnit(u){
 for(const a of [bookGroups,tracks,words,dialogue,units,scenesU1,selfChecks])a.length=0
 const k='K'+String(u).padStart(2,'0')+'-',w='W'+String(u).padStart(2,'0')+'-'
 const count=u>=4?3:2
 const names=['I','II','III'].slice(0,count)
 tracks.push(...[...names.flatMap(n=>['Dialogue '+n,'Dialogue '+n+' with pauses']),'Vocabulary · Japanese → English','Vocabulary · English → Japanese'].map((t,i)=>[k+'0'+(i+1),t]))
 const split=s=>s.trim().split('\n').map(row=>row.trim().split('|'))
 const deck=s=>words.push(...split(s).map(([j,r,m,ex,en])=>[j,r||j,m,ex,en]))
 // Keep dialogue triples structured. Furigana markup contains its own | separator.
 const scene=(art,title,where,topic,lead,alt,lines,point,note,example,meaning,check,extra)=>{
  const i=scenesU1.length
  scenesU1.push({art,title,where,topic,lead,alt,lines,point,note,example,meaning,lesson:point,i,groups:[],extra})
  selfChecks.push(check)
  if(i<count)add(0,'td'+(i+1),sources[0].grammar[u-1]+Number(u===2?i===1:i===2),'Dialogue '+names[i]+' · '+where,'',lines.map(([speaker,line,model])=>({prompt:speaker+'　'+line,model,read:true})),k+'0'+(2*i+1))
 }
 function add(b,id,p,name,note,rows,code='',chart=''){
  group(b,id,p,name,note,rows,code,chart)
  scenesU1.at(-1).groups.push(bookGroups.at(-1))
 }
 const t=(...args)=>add(0,...args),b=(...args)=>add(1,...args)
 const drills=s=>split(s).map(([a,v,h,...alts])=>({...build(a,v,h),alts}))
 const choices=s=>split(s).map(([a,v,h,...opts],i)=>{opts.splice((i*2+1)%(opts.length+1),0,v);return pick(a,opts,v,h)})
 const exact=(a,v,hint,help='')=>({prompt:a,answer:v,hint,help,exact:true})
 const trace=s=>[...s].map(prompt=>({prompt,draw:true}))
 const vocab=(start,end)=>words.slice(start,end).map(([a,r,m,j,e],i)=>{
  const os=[1,3,5].map(offset=>words[(start+i+offset)%words.length][2]);os.splice((i*3+1)%4,0,m)
  return pick(a+(a!==r?' 〔'+r+'〕':''),os,m,j+'  '+e)
 })
 const sound=(id,page,title,rows,chart='')=>b('audio'+id,page,title,'Listen for the details. Keep your answers for comparison.',rows,w+id,chart)
 let d=[shoppingUnit,dateUnit,firstDateUnit,okinawaUnit,expressUnit,expressUnit,seasonUnit,seasonUnit,seasonUnit][u-2]({deck,scene,t,b,drills,choices,exact,trace,vocab,sound,k,w,split})
 const quiz=x=>x.map(r=>q(r.prompt,'',r.opts,r.opts.indexOf(r.answer),r.help))
 const links=d.links||(u===2?['store','audioC','num','things2','owner','neg','loan0','wrap']:['offer','plans','form1','places','frequency','when','timewrite','last'])
 const gram=scenesU1.map((s,i)=>({...explain('Language note · '+(i+1),s.point,s.note,s.example,s.meaning,s.topic),link:links[i]}))
 dialogue.push(...d.talk)
 ;[d.title,words.length+' words in context',d.grammar,'Dialogue I · Listen for details',d.writing||(u===2?'Katakana and prices':'Numbers and time'),course[u-1]].forEach((v,i)=>activities[i][1]=v)
 activities[1][4]=Math.ceil(words.length/4);activities[2][4]=7
 units.push([{dialogue:true},...quiz(choices(d.ask))],vocab(0,words.length).map((r,i)=>({...q('What does this mean?',words[i][0],r.opts,r.opts.indexOf(r.answer),r.help),word:i})),gram,[{listen:true},...quiz(choices(d.audio))],quiz(choices(d.write)),quiz(choices(d.test)))
}
if(activeUnit>1)prepareUnit(activeUnit)


// A turn uses ~ as a delimiter because the reading annotations contain |.
function turns(s){return s.trim().split('\n').map(row=>{const f=row.split('~');if(f.length!==3)throw Error(row);return f})}
function kanjiLab({b,t,exact,trace,split},base,p,chars,entries){
 const rows=split(entries)
 t('kanjiMeaning',base,'Kanji in context','Choose the meaning of the whole word.',rows.map(([j,r,m],i)=>{const options=[1,3,6].map(n=>rows[(i+n)%rows.length][2]);options.splice((i*3+2)%4,0,m);return pick(j,options,m,j+' · '+r)}))
 b('traceKanji',p,'Handwriting','Trace each kanji, hide the guide, then try again.',trace(chars))
 t('readKanji',base+1,'Read each word','Enter the whole reading in hiragana.',rows.map(([j,r,m])=>exact(j,r,'Hiragana only',m)))
 b('writeKanji',p+1,'From kana to kanji','Keep the kana endings.',rows.map(([j,r,m])=>exact(r+' · '+m,j,'Kanji and kana',r)))
}
function freePairs(s){return s.trim().split('\n').map(row=>{let [a,b]=row.split('|');return free(a,b)})}
function still(art,where,alt){bookGroups.at(-1).illustration={...scenesU1.at(-1),art,where,alt}}

