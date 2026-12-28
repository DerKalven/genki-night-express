const u56Views=(()=>{
 const s=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const cue=([icon,caption])=>'<div class=u56Cue><b aria-hidden=true>'+s(icon)+'</b><span>'+s(caption)+'</span></div>';
 const section=(title,body)=>'<section class=u34Ref><h3>'+s(title)+'</h3>'+body+'</section>';
 const point=([label,x,y])=>'<span class=u56Point style="--x:'+x+'%;--y:'+y+'%">'+s(label)+'</span>';
 const station=kind=>section('Station map · えき','<div class=u56Map role=img aria-label="North up; station center; labeled map locations"><div class=u56North>↑ 北</div><div class=u56Stop>えき</div>'+(kind==='reference'?[['a',10,44],['b',25,22],['c',55,87],['d',50,59],['e',86,13],['f',74,44]]:[['a',24,35],['b',37,25],['c',34,81],['d',72,81],['e',84,44]]).map(point).join('')+'</div>');
 const directions=()=>section('Directions · 道を聞く／教える','<div class=u56Dir>'+[['↑','まっすぐ'],['←','左に曲がる'],['→','右に曲がる'],['⇧','道を渡る'],['↰','二つ目の角を左に'],['↱','一つ目の信号を右に'],['← ◉ →','左側／右側'],['北 ↑ 南 ↓','North / South'],['西 ← 東 →','West / East']].map(cue).join('')+'</div>');
 const notices=arr=>section('Bulletin board · でんごんばん','<div class=u56Notices>'+arr.map(([title,body])=>'<article class=u56Notice><b>'+s(title)+'</b>'+s(body)+'</article>').join('')+'</div>');
 const item=it=>it.cue?cue(it.cue):'';
 const group=g=>(g.cueBoard?section('Picture reference','<div class=u56Board>'+g.cueBoard.map(cue).join('')+'</div>'):'')+(g.noticeboard?notices(g.noticeboard):'')+(g.stationMap?station(g.stationMap):'')+(g.directions?directions():'');
 return {item,group};
})();