// Unit 3–4 visual references: original Night Express artwork + native schematics.
const u34Views=(()=>{
 const s=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const card=([label,art,detail,opts])=>{
  if(opts&&Number.isInteger(opts.index)&&/^u3-(daily|dest|invite|objects)$/.test(art)){
   const i=opts.index,col=i%4,row=Math.floor(i/4);
   return '<figure class="u34Card u3Picture"><div class="u3Atlas" role="img" aria-label="'+s(label)+'" style="--atlas:url(art/'+s(art)+'.png);--ax:'+(col*100/3)+'%;--ay:'+(row*50)+'%;--ratio:'+(art==='u3-objects'?'9/8':'1')+'"></div>'+
    (opts.showLabel||detail?'<figcaption>'+(opts.showLabel?'<b>'+s(label)+'</b>':'')+(detail?'<small>'+s(detail)+'</small>':'')+'</figcaption>':'')+'</figure>';
  }
  return '<figure class="u34Card"><img src="art/'+s(art)+'.webp" alt="" loading="lazy"><figcaption><b>'+s(label)+'</b>'+(detail?'<small>'+s(detail)+'</small>':'')+'</figcaption></figure>';
 };
 const cards=(rows,title='Picture cues')=>rows?.length?'<section class=u34Ref><h3>'+s(title)+'</h3><div class=u34Cards>'+rows.map(card).join('')+'</div></section>':'';
 const cell=(label,cls='')=>'<div class="u34Cell '+cls+'">'+s(label)+'</div>';
 const map=(rows,title)=>'<section class=u34Ref><h3>'+s(title)+'</h3><div class=u34Map role="img" aria-label="'+s(rows.map(r=>r.join(' | ')).join('; '))+'">'+rows.map(row=>row.length===1?'<div class=u34Road>'+s(row[0])+'</div>':'<div class=u34MapRow style="--cols:'+row.length+'">'+row.map(x=>cell(x,x.includes('公園')?'park':x==='—'?'blank':'')).join('')+'</div>').join('')+'</div></section>';
 const obj=(label,x,y,w=18,kind='object')=>'<span class="u34Obj '+s(kind)+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%">'+s(label)+'</span>';
 const room=()=>'<section class=u34Ref><h3>Room · へや</h3><div class=u34Room role="img" aria-label="Jeans on TV, clock in front of TV, flowers on chair, cat inside bag, hat on bag, umbrella and book on desk, dog and shoes under desk">'+
 obj('テレビ',4,23,30,'tv')+obj('ジーンズ',8,10,22)+obj('時計',11,48,18)+obj('いす',39,50,18,'chair')+obj('花',40,34,16)+obj('かばん',37,76,25,'bag')+obj('猫',42,86,15)+obj('帽子',42,66,15)+obj('つくえ',65,28,32,'desk')+obj('本',66,15,10)+obj('傘',79,15,17)+obj('犬',68,65,14)+obj('靴',83,72,13)+'</div></section>';
 const town=g=>'<section class=u34Ref><h3>Town · まち</h3><div class=u34Town>'+g.town.map(([l,symbol])=>'<div><b aria-hidden=true>'+s(symbol)+'</b><span>'+s(l)+'</span></div>').join('')+'</div></section>';
 const party=()=>'<section class=u34Ref><h3>Party photograph · position guide</h3><div class=u34Party role="img" aria-label="Six positions a to f; schematic only, not original photo">'+[['a',0,'Glasses'],['b',1,''],['d',2,''],['c',3,''],['f',4,''],['e',5,'']].map(([letter,i,detail])=>'<div class=u34Person><span class=u34Face'+(i===0?' glasses':'')+'></span><b>'+letter+'</b>'+(detail?'<small>'+detail+'</small>':'')+'</div>').join('')+'</div><p class=nativeNotice>Schematic reconstruction of the letter positions. Use the original recording and photograph if available.</p></section>';
 const building=()=>'<section class=u34Ref><h3>Building · ビル</h3><div class=u34Building>'+[['3F','日本語学校'],['2F','レストラン'],['1F','スーパー']].map(([f,p])=>'<div><b>'+f+'</b><span>'+p+'</span></div>').join('')+'</div></section>';
 const layout=(g)=>{
 switch(g.layout){
 case 'town':return town(g);
 case 'townmap':return map([['公園','図書館','スーパー'],['ホテル（カフェ）','病院','大学'],['ROAD · 道'],['—','郵便局','バス停']],'Town map · まち');
 case 'room':return room();
 case 'pairmap':return map([['大学','—','—','—','—','病院'],['ホテル（カフェ）','公園','スーパー','—','郵便局','コンビニ（本屋）'],['ROAD · 道'],['レストラン','高校','—','図書館','銀行','—']],'Combined map · adapted')+'<p class=nativeNotice>Bus stop: in front of the convenience store. Use the AI partner to practise asking for locations.</p>';
 case 'workmap':return map([['図書館','—'],['郵便局','銀行']],'Questions 4–5 · map');
 case 'drawroom':return '<section class=u34Ref><h3>Draw the room</h3><p>Use the worksheet’s description to draw your own arrangement on the canvas below.</p></section>';
 case 'party':return party();
 case 'building':return building();
 default:return '';
 }
 };
 const mini=kind=>kind==='paper'?'<div class=u34Mini><div class=u34Paper lower">雑誌</div><div class=u34Paper upper">新聞</div></div>':kind==='umbrella'?'<div class=u34Mini><div class=u34Umbrella>傘</div><div class=u34Desk>つくえ</div></div>':kind==='bag'?'<div class=u34Mini><div class=u34Bag>かばん <span>日本語の本</span></div></div>':'';
 const group=g=>(g.art?'<img class=u1TableBanner src="'+s(g.art)+'" alt="" loading="lazy">':'')+cards(g.visualCards,g.visualTitle||'Picture cues')+layout(g)+u2Views.grid(g.board,'Picture reference')+(g.foodLabels?'<p class=u34Food>'+s(g.foodLabels)+'</p>':'');
 const item=it=>(it.card?'<div class=u34Single>'+card(it.card)+'</div>':'')+mini(it.itemLayout);
 return {group,item};
})();