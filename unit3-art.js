// UNIT 3 — fresh original Night Express picture cues.
// No exercise keys, grading answers, role-play data or source references are replaced.
(()=>{
 const u=canonicalActivities[3];
 const by=Object.fromEntries(Object.values(u).flat().map(g=>[g.id,g]));
 const cue=(atlas,index,label,detail='',showLabel=false)=>[label,'u3-'+atlas,detail,{index,showLabel}];
 const daily=by.t3verb.items.map((it,i)=>cue('daily',i,it.card[0],it.card[2]));
 const people=['Professor Yamashita','Mary','Robert','Takeshi','Mary'];
 const directions=['行く','来る','来る','帰る','帰る'];
 const destinations=by.t3dest.items.map((it,i)=>cue('dest',i,it.prompt,it.card[2]));
 // Keep dictionary-form prompts, and replace the direct-object and location
 // translations with picture cues. Preserve the supplied time and place notes.
 by.t3verb.items.forEach((it,i)=>{it.card=daily[i]});
 for(const id of ['t3obj','t3loc']) by[id].items.forEach((it,i)=>{
   it.card=daily[i];it.displayPrompt=id==='t3obj'?'Add the object · を':'Add the place · で';
 });
 by.t3qa.visualCards=daily.slice(0,7);by.t3qa.hideScene=true;by.t3qa.visualTitle='Mary’s routine · action cues';
 for(const id of ['t3dest','t3destqa']) by[id].items.forEach((it,i)=>{
   it.card=destinations[i];it.displayPrompt=people[i]+' · '+directions[i];
 });
 by.t3timeadd.items.forEach((it,i)=>{
   it.card=i<7?daily[i]:destinations[i-7];
   it.displayPrompt=i<7?'Add the time expression':people[i-7]+' · '+directions[i-7];
 });
 const sc=by.t3schedule.visualCards.map(([label,_,time],i)=>cue(i===7?'invite':'dest',i===7?0:i+5,label,time));
 by.t3schedule.visualCards=sc;by.t3schedule.hideChart=true;
 by.t3schedule.items.forEach((it,i)=>{
   const c=sc[i+1];it.card=c;it.displayPrompt=c[2];
 });
 by.t3scheduleB.visualCards=sc;by.t3scheduleB.hideChart=true;
 by.t3scheduleB.items.forEach((it,i)=>{it.card=sc[i+1]});
 // Invitations: use art that depicts the actual activity, not a stock scene.
 by.t3invite.art=null;
 by.t3invite.items.forEach((it,i)=>{
   const [label,_,detail]=it.card;
   it.card=cue('invite',i+1,label,detail);
   it.displayPrompt='Invite your partner';
 });
 by.u3g5.art=null;
 by.u3g5.visualCards=[cue('invite',1,'Coffee at a cafe','',true)];
 by.r3price.visualCards=[];
 by.r3price.items.forEach((it,i)=>{
   it.card=cue('objects',i,it.prompt.split(' · ')[0]);delete it.visual;
 });
 by.r3daily.art=null;
 by.r3daily.visualCards=[cue('objects',10,'Reading in the library','',true)];by.r3daily.visualTitle='Reading scene';
 // All nine listening choices are illustrated without assigning them to times.
 const audioCues=[['invite',8,'Breakfast'],['invite',10,'Dinner'],['daily',10,'Get up'],['invite',0,'Go to bed'],['invite',9,'Lunch'],['invite',7,'Do yoga'],['invite',2,'Play tennis'],['invite',11,'Study'],['invite',3,'Watch a movie']];
 by.audioB.visualCards=audioCues.map(([atlas,i,label])=>cue(atlas,i,label,'',true));
 by.audioB.visualTitle='Listening choices';
 by.u3culture.visualCards=[
   cue('objects',5,'畳 · Tatami','',true),cue('objects',6,'玄関 · Genkan','',true),
   cue('objects',7,'お風呂 · Bath','',true),cue('objects',8,'ふすま · Fusuma','',true),
   cue('objects',9,'しょうじ · Shoji','',true)
 ];by.u3culture.visualTitle='Japanese home · 和室';
})();
