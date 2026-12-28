// Native visual components for the Unit 1 source route. No page scans.
const u1Views=(()=>{
 const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const txt=x=>safe(x).replace(/\n/g,'<br>');
 const pose=(i,label,cls='u1Portrait')=>'<span class="'+cls+'" style="--px:'+((i%4)*100/3)+'%;--py:'+(Math.floor(i/4)*100/3)+'%" role="img" aria-label="'+safe(label)+'"></span>';
 const shot=(i,label)=>'<span class="u1Shot" style="--px:'+((i%3)*50)+'%;--py:'+(Math.floor(i/3)*100/3)+'%" role="img" aria-label="'+safe(label)+'"></span>';
 const table=t=>{
  if(!t)return '';
  const portraits=t.title==='Orientation profiles'||t.title==='University profiles'?[0,1,2,3,4]:t.title==='Mary’s host family'?[5,6,7,8]:t.title==='Takeshi'?[1]:null;
  return '<section class=u1TableBlock>'+ (t.art?'<img class=u1TableBanner loading=lazy src="'+safe(t.art)+'" alt="">':'')+'<h3>'+safe(t.title)+'</h3><div class=u1TableScroll><table><thead><tr>'+t.headers.map(x=>'<th scope=col>'+safe(x)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map((row,n)=>'<tr>'+row.map((x,i)=>i===0?'<th scope=row>'+(portraits?pose(portraits[n],x):'')+txt(x)+'</th>':'<td>'+txt(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>';
 };
 const diagram=parts=>parts?.length?'<div class=u1Diagram>'+parts.map(([h,s])=>'<div><strong lang=ja>'+txt(h)+'</strong><span>'+txt(s)+'</span></div>').join('<i aria-hidden=true>·</i>')+'</div>':'';
 const digital=time=>'<div class=u1Digital aria-label="'+safe(time)+'">'+safe(time)+'</div>';
 const scenes=labels=>'<section class=u1Scenes><h3>Picture choices</h3><div class=u1SceneGrid>'+labels.map((l,i)=>'<figure>'+shot(i,l)+'<figcaption>'+String.fromCharCode(97+i)+'</figcaption></figure>').join('')+'</div></section>';
 const choices=(i,items,value,makeButton)=>'<div class="nativeOptions u1PictureOptions">'+items.map((opt,k)=>makeButton('nativeChoice:'+i+'-'+k,shot(k,unit1Course.sceneLabels[k])+'<strong>'+safe(opt)+'</strong>','nativeOption '+(value===opt?'chosen saved':''))).join('')+'</div>';
 // Schematic world map with plotted exercise locations, not current time.
 const points=[[49.9,28.1],[55,23.7],[60.2,50.7],[71.5,33.7],[78,42.5],[92,68.9],[29.4,29.5],[38,62.7],[88.8,30]];
 const world=rows=>'<section class=u1World><h3>World-time board</h3><p>Fixed times for this exercise</p><div class=u1Map><div class=u1MapGrid></div><svg class=u1Continents viewBox="0 0 1000 470" role="img" aria-label="Schematic world map"><g fill="#345473" stroke="#6d8da6" stroke-width="2" stroke-linejoin="round"><path d="M55 92L110 54 170 51 215 77 261 66 309 105 302 153 258 180 248 216 209 214 186 181 145 161 126 121 77 118Z"/><path d="M247 225L291 223 343 247 380 268 365 320 328 350 302 405 279 409 266 365 276 322 243 270Z"/><path d="M387 62L421 36 451 55 443 96 402 99Z"/><path d="M464 111L492 79 548 69 565 82 599 57 670 53 732 69 788 60 847 85 910 99 945 132 910 162 875 154 844 191 809 163 789 198 750 218 744 257 720 231 693 196 656 198 619 172 593 187 555 163 525 180 479 151Z"/><path d="M474 192L527 175 576 195 611 249 583 288 563 346 528 352 503 295 467 264Z"/><path d="M816 299L855 277 901 294 933 327 914 350 868 350 832 335Z"/><path d="M770 254L794 252 810 270 796 280 775 272Z"/></g></svg>'+points.map(([x,y],i)=>'<span class=u1MapPin style="left:'+x+'%;top:'+y+'%">'+(i===8?'T':i+1)+'</span>').join('')+'</div><div class=u1WorldGrid>'+rows.concat([['Tokyo','3:00 A.M.']]).map(([city,time],i)=>'<div><b>'+(i===8?'T':i+1)+'</b><span>'+safe(city)+'<strong>'+safe(time)+'</strong></span></div>').join('')+'</div></section>';
 const stroke=(k,compact=false)=>{
 const paths=typeof kanaStrokeOrder!=='undefined'?kanaStrokeOrder[k]:null;if(!paths)return '';
 const start=p=>{const m=p.match(/^M\s*([\d.]+)[,\s]+([\d.]+)/i);return m?[+m[1],+m[2]]:[6,10]};
 return '<svg class="u1Stroke '+(compact?'compact':'')+'" viewBox="0 0 109 109" role="img" aria-label="Stroke order of '+safe(k)+'"><path d="M54.5 0V109M0 54.5H109" stroke="#6c8baa" stroke-dasharray="2 3" opacity=".35"/>'+paths.map((p,i)=>{const [x,y]=start(p);return '<path d="'+safe(p)+'" fill="none" stroke="#e6edf4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="'+Math.max(5,Math.min(104,x-4))+'" cy="'+Math.max(5,Math.min(104,y-5))+'" r="4.5" fill="#db9f79"/><text x="'+Math.max(5,Math.min(104,x-4))+'" y="'+Math.max(5,Math.min(104,y-5))+'" fill="#12253c" text-anchor="middle" dominant-baseline="central" font-size="6.4" font-weight="700">'+(i+1)+'</text>'}).join('')+'</svg>';
 };
 const kanaBoard=kana=>'<details class=u1TableBlock open><summary>Hiragana reference · あ–ん</summary><div class=u1KanaBoard>'+kana.map(([k,r])=>'<div>'+stroke(k,true)+'<span>'+safe(r)+'</span></div>').join('')+'</div></details>';
 const storyCards=(cards)=>'<div class=u1Stories>'+cards.map((x,i)=>'<article>'+pose(cards.length===1?14:9+i,'Profile '+(i+1))+'<div>'+txt(x)+'</div></article>').join('')+'</div>';
 const example=x=>x?'<details class=u1Example open><summary>Example</summary><div>'+txt(x)+'</div></details>':'';
 const boxes=x=>'<div class=u1Boxes aria-label="'+x.length+' character positions">'+[...x].map(c=>'<span class="'+(c==='s'?'small':'')+'"></span>').join('')+'</div>';
 return {table,diagram,digital,scenes,choices,world,stroke,kanaBoard,storyCards,example,boxes};
})();
