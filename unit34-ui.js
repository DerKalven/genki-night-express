// Unit 3–4 visual references: original Night Express artwork + native schematics.
const u34Views=(()=>{
 const s=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const art4=([label,art,detail,opts])=>{
  const meta=typeof unit4AtlasMeta!=='undefined'?unit4AtlasMeta[art.slice(3)]:null;
  if(!meta||!opts||!Number.isInteger(opts.index))return '';
  const i=opts.index,col=i%meta.cols,row=Math.floor(i/meta.cols);
  return '<div class="u4Atlas" role="img" aria-label="'+s(label)+'" style="--atlas:url(art/'+s(art)+'.png);--ax:'+(col*100/(meta.cols-1))+'%;--ay:'+(row*100/(meta.rows-1))+'%;--ac:'+meta.cols*100+'%;--ar:'+meta.rows*100+'%;--ratio:'+meta.ratio+'"></div>';
 };
 const card=([label,art,detail,opts])=>{
  if(opts&&/^u4-(week|weekend|town|food|mo|spatial)$/.test(art)){
   return '<figure class="u34Card u4Picture">'+art4([label,art,detail,opts])+
    (opts.showLabel||detail?'<figcaption>'+(opts.showLabel?'<b>'+s(label)+'</b>':'')+(detail?'<small>'+s(detail)+'</small>':'')+'</figcaption>':'')+'</figure>';
  }
  if(opts&&Number.isInteger(opts.index)&&/^u3-(daily|dest|invite|objects)$/.test(art)){
   const i=opts.index,col=i%4,row=Math.floor(i/4);
   return '<figure class="u34Card u3Picture"><div class="u3Atlas" role="img" aria-label="'+s(label)+'" style="--atlas:url(art/'+s(art)+'.png);--ax:'+(col*100/3)+'%;--ay:'+(row*50)+'%;--ratio:'+(art==='u3-objects'?'9/8':'1')+'"></div>'+
    (opts.showLabel||detail?'<figcaption>'+(opts.showLabel?'<b>'+s(label)+'</b>':'')+(detail?'<small>'+s(detail)+'</small>':'')+'</figcaption>':'')+'</figure>';
  }
  return '<figure class="u34Card"><img src="art/'+s(art)+'.webp" alt="" loading="lazy"><figcaption><b>'+s(label)+'</b>'+(detail?'<small>'+s(detail)+'</small>':'')+'</figcaption></figure>';
 };
 const cards=(rows,title='Picture cues')=>rows?.length?'<section class=u34Ref><h3>'+s(title)+'</h3><div class=u34Cards>'+rows.map(card).join('')+'</div></section>':'';
 const mapIndex={'病院':0,'カフェ':1,'銀行':2,'図書館':3,'レストラン':4,'スーパー':5,'公園':6,'ホテル':7,'郵便局':8,'バス停':9,'コンビニ':11,'大学':15,'高校':15};
 const cell=(label,cls='',illustrated=false)=>{
  const key=label.split('（')[0],i=mapIndex[key];
  return '<div class="u34Cell '+cls+(illustrated?' u4MapCell':'')+'">'+
   (illustrated&&i!==undefined?'<div class=u4MapThumb>'+art4([label,'u4-town','',{index:i}])+'</div>':'')+
   '<span>'+s(label)+'</span></div>';
 };
 const map=(rows,title,illustrated=false,bus=false)=>'<section class=u34Ref><h3>'+s(title)+'</h3><div class="u34Map'+(illustrated?' u4IllustratedMap':'')+(bus?' u4PairMap':'')+'" role="img" aria-label="'+s(rows.map(r=>r.join(' | ')).join('; '))+'">'+rows.map(row=>row.length===1?'<div class=u34Road>'+s(row[0])+(bus?'<span class=u4BusStop>バス停</span>':'')+'</div>':'<div class=u34MapRow style="--cols:'+row.length+'">'+row.map(x=>cell(x,x.includes('公園')?'park':x==='—'?'blank':'',illustrated)).join('')+'</div>').join('')+'</div></section>';
 const obj=(label,x,y,w=18,kind='object')=>'<span class="u34Obj '+s(kind)+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%">'+s(label)+'</span>';
 const roomDiagram=()=>'<section class=u34Ref><h3>Room · へや</h3><div class=u34Room role="img" aria-label="Jeans on TV, clock in front of TV, flowers on chair, cat inside bag, hat on bag, umbrella and book on desk, dog and shoes under desk">'+
 obj('テレビ',4,23,30,'tv')+obj('ジーンズ',8,10,22)+obj('時計',11,48,18)+obj('いす',39,50,18,'chair')+obj('花',40,34,16)+obj('かばん',37,76,25,'bag')+obj('猫',42,86,15)+obj('帽子',42,66,15)+obj('つくえ',65,28,32,'desk')+obj('本',66,15,10)+obj('傘',79,15,17)+obj('犬',68,65,14)+obj('靴',83,72,13)+'</div></section>';
 const room=g=>g.roomArt?'<section class=u34Ref><h3>Room · へや</h3><div class=u4Wide>'+art4(g.roomArt)+'</div></section>':roomDiagram();
 const town=g=>'<section class=u34Ref><h3>Town · まち</h3><div class=u34Town>'+g.town.map(([l,symbol])=>'<div><b aria-hidden=true>'+s(symbol)+'</b><span>'+s(l)+'</span></div>').join('')+'</div></section>';
 const partyDiagram=()=>'<section class=u34Ref><h3>Party photograph · position guide</h3><div class=u34Party role="img" aria-label="Six positions a to f; schematic only, not original photo">'+[['a',0,'Glasses'],['b',1,''],['d',2,''],['c',3,''],['f',4,''],['e',5,'']].map(([letter,i,detail])=>'<div class=u34Person><span class=u34Face'+(i===0?' glasses':'')+'></span><b>'+letter+'</b>'+(detail?'<small>'+detail+'</small>':'')+'</div>').join('')+'</div><p class=nativeNotice>Schematic reconstruction of the letter positions. Use the original recording and photograph if available.</p></section>';
 const buildingDiagram=()=>'<section class=u34Ref><h3>Building · ビル</h3><div class=u34Building>'+[['3F','日本語学校'],['2F','レストラン'],['1F','スーパー']].map(([f,p])=>'<div><b>'+f+'</b><span>'+p+'</span></div>').join('')+'</div></section>';
 const party=g=>g.partyArt?'<section class=u34Ref><h3>Party picture · position guide</h3><div class=u4PartyArt>'+art4(g.partyArt)+[['a',14,8],['b',48,8],['d',82,8],['c',12,55],['f',51,49],['e',83,51]].map(([l,x,y])=>'<b class=u4PartyMark style="left:'+x+'%;top:'+y+'%">'+l+'</b>').join('')+'</div><p class=nativeNotice>Adapted illustration of the six letter positions, not the original photograph. Use the original recording for listening practice; responses are saved for self-check.</p></section>':partyDiagram();
 const building=g=>g.buildingArt?'<section class=u34Ref><h3>Building · ビル</h3><div class=u4BuildingArt>'+art4(g.buildingArt)+'<div class=u4FloorLabels><div><b>3F</b> 日本語学校</div><div><b>2F</b> レストラン</div><div><b>1F</b> スーパー</div></div></div></section>':buildingDiagram();
 const layout=(g)=>{
 switch(g.layout){
 case 'town':return town(g);
 case 'u4town':return '';
 case 'townmap':return map([['公園','—','図書館','スーパー'],['ホテル（カフェ）','病院','大学','—'],['ROAD · 道'],['—','郵便局','バス停','—']],'Town map · まち',g.illustratedMap);
 case 'room':return room(g);
 case 'pairmap':return map([['大学','—','—','—','—','病院'],['ホテル（カフェ）','公園','スーパー','—','郵便局','コンビニ（本屋）'],['ROAD · 道'],['レストラン','高校','—','図書館','銀行','—']],'Combined map · adapted',g.illustratedMap,true)+'<p class=nativeNotice>Use the AI partner to practise asking for locations.</p>';
 case 'workmap':return map([['図書館','—'],['郵便局','銀行']],'Questions 4–5 · map',g.illustratedMap);
 case 'drawroom':return '<section class=u34Ref><h3>Draw the room</h3><p>Use the worksheet’s description to draw your own arrangement on the canvas below.</p></section>';
 case 'party':return party(g);
 case 'building':return building(g);
 default:return '';
 }
 };
 const mini=kind=>kind==='paper'?'<div class=u34Mini><div class="u34Paper lower">雑誌</div><div class="u34Paper upper">新聞</div></div>':kind==='umbrella'?'<div class=u34Mini><div class=u34Umbrella>傘</div><div class=u34Desk>つくえ</div></div>':kind==='bag'?'<div class=u34Mini><div class=u34Bag>かばん <span>日本語の本</span></div></div>':'';
 const memo=chart=>'<section class="u4Memo"><header>メモ</header><div lang=ja>'+String(chart||'').split('|').map((line,i,a)=>'<p'+(i===a.length-1?' class=u4MemoSign':'')+'>'+s(line)+'</p>').join('')+'</div></section>';
 const group=g=>(g.bannerCue?'<section class=u34Ref><h3>Town · まち</h3><div class=u4Wide>'+art4(g.bannerCue)+'</div></section>':'')+(g.art?'<img class=u1TableBanner src="'+s(g.art)+'" alt="" loading="lazy">':'')+cards(g.visualCards,g.visualTitle||'Picture cues')+layout(g)+(g.memoNote?memo(g.chart):'')+(g.boardHidden?'':u2Views.grid(g.board,'Picture reference'))+(g.foodLabels&&!g.hideFoodLabels?'<p class=u34Food>'+s(g.foodLabels)+'</p>':'');
 const item=it=>(it.card?'<div class=u34Single>'+card(it.card)+'</div>':'')+ (it.artDiagram?'<details class=u4MiniGuide><summary>Position diagram</summary>'+mini(it.itemLayout)+'</details>':mini(it.itemLayout));
 return {group,item};
})();