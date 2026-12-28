// Unit 4: dedicated educational artwork. Existing prompt/answer/audio fields stay unchanged.
// Atlas metadata is supplied by the checked generated PNG dimensions.
const unit4AtlasMeta=Object.freeze({"week":{"cols":4,"rows":3,"ratio":1},"weekend":{"cols":4,"rows":3,"ratio":1},"town":{"cols":4,"rows":4,"ratio":1.3333333333333333},"food":{"cols":4,"rows":4,"ratio":1.3333333333333333},"mo":{"cols":4,"rows":3,"ratio":1},"spatial":{"cols":2,"rows":2,"ratio":1.5}});
(()=>{
 const u=canonicalActivities[4],by=Object.fromEntries(Object.values(u).flat().map(g=>[g.id,g]));
 const cue=(sheet,index,label,detail='',showLabel=false)=>[label,'u4-'+sheet,detail,{index,showLabel}];
 const refs=(id,visualCards,visualTitle)=>Object.assign(by[id],{visualCards,visualTitle});
 const stripEmoji=s=>s.replace(/[\p{Extended_Pictographic}\p{Variation_Selector}]/gu,'').trim();
 const places={
 '病院':[0,'病院'], 'カフェ':[1,'カフェ'], '銀行':[2,'銀行'], '図書館':[3,'図書館'],
 'レストラン':[4,'レストラン'], 'スーパー':[5,'スーパー'], '公園':[6,'公園'],
 'ホテル':[7,'ホテル'], '郵便局':[8,'郵便局'], 'バス':[9,'バス'],
 '自転車':[10,'自転車'], 'コンビニ':[11,'コンビニ'], '犬':[12,'犬'], '猫':[13,'猫'],
 '人':[14,'人'], '大学':[15,'大学']
 };
 const place=n=>cue('town',places[n][0],n,'',true);
 // Checked textbook pp. 114–117: restore the source examples beside the visual references.
 by.t4iC.example='Q：月曜日に中国語のクラスがありますか。　A：はい、あります。';
 by.t4iD.example='A：月曜日に何がありますか。　B：日本語のクラスがあります。';
 by.t4iiA.example='図書館：図書館は大学の後ろです。図書館はスーパーのとなりです。';
 by.t4iiB.example='A：本はどこですか。　B：本はつくえの上です。';
 const holidayEnglish=['New Year’s Day','Coming-of-Age Day','National Foundation Day','Emperor’s Birthday','Vernal Equinox Day','Showa Day','Constitution Day','Greenery Day','Children’s Day','Marine Day','Mountain Day','Respect-for-the-Aged Day','Autumnal Equinox Day','Health and Sports Day','Culture Day','Labor Thanksgiving Day'];
 by.u4culture.table={...by.u4culture.table,headers:['When','Holiday','English'],rows:by.u4culture.table.rows.map((r,i)=>[...r,holidayEnglish[i]])};
 by.u4culture.note+=' The reference also introduces ゴールデンウィーク (Golden Week), the holiday period around April 29 through May 5.';
 const townOrder=['病院','カフェ','銀行','図書館','レストラン','スーパー','公園','ホテル','郵便局','バス','自転車','犬','猫','人'];
 by.t4iA.layout='u4town';
 by.t4iA.visualCards=townOrder.map(place);by.t4iA.visualTitle='Town objects · まち';
 by.t4iA.bannerCue=cue('spatial',3,'Illustrated Japanese town');
 by.t4iA.items.forEach(it=>{it.displayPrompt=stripEmoji(it.prompt)});
 // Preserve the precise native map: artwork must never determine adjacency.
 for(const id of ['t4iiA','t4iiC','w4loc2'])by[id].illustratedMap=true;
 by.t4iiC.hideChart=true;
 by.t4iiB.roomArt=cue('spatial',0,'Room: jeans on the TV; clock in front of the TV; flowers on the chair; cat in the bag, hat on the bag; umbrella and book on the desk, dog and shoes under the desk');
 by.u4g2.roomArt=by.t4iiB.roomArt;
 refs('t4iiiA',[cue('week',10,'Professor Yamashita, 25 years ago')],'Portrait');
 const price=['傘','帽子','Tシャツ','時計'];
 by.t4iiiB.items.forEach((it,i)=>{it.card=cue('food',i,price[i]);});
 const meal=['ピザ','シリアル','おにぎり','パン','サラダ','ラーメン','すし','とんかつ','パスタ','ハンバーガー','魚'];
 refs('t4iiiC',meal.map((n,i)=>cue('food',i+4,n,'',true)),'Food choices · たべもの');
 by.t4iiiC.boardHidden=true;by.t4iiiC.hideScene=true;by.t4iiiC.hideFoodLabels=true;
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const scenes=['write a report at home','study at the library','play tennis at school','meet Takeshi at a cafe','eat dinner at a friend’s home','watch a movie in Kyoto','shop at a supermarket'];
 const locations=['Home','Library','School','Cafe','Friend’s house','Kyoto','Supermarket'];
 const week=days.map((d,i)=>cue('week',i,scenes[i],d+' · '+locations[i]));
 refs('t4ivB',[week[0]],'Monday · model scene');by.t4ivB.hideChart=true;
 by.t4ivB.items.forEach((it,i)=>{it.card=week[i+1];it.displayPrompt=days[i+1]+' · '+locations[i+1]});
 for(const id of ['t4ivC','t4ivD']){refs(id,week,'Mary’s last week');by[id].hideChart=true;}
 const moLabels=['Two people going to a hospital','Rice and bread','Coffee and tea','English and Spanish','Taking photos at park and temple','Studying at home and library','Weekend dates','Tests','Tokyo and Hiroshima'];
 by.t4vB.items.forEach((it,i)=>{it.card=cue('mo',i,moLabels[i]);it.displayPrompt=stripEmoji(it.prompt)});
 const act=['Tennis','Studying','Listening to music','Waiting for Takeshi','Watching TV'];
 const idx=[2,1,7,8,9];by.t4viA.items.forEach((it,i)=>{const d=it.card[2];it.card=cue('week',idx[i],act[i],d);it.displayPrompt=d});
 refs('t4viiC',[cue('week',11,'Playing badminton')],'Invitation');
 const weekend=['Write a report at home','Work at the supermarket','Watch a movie in town with Mary'];
 refs('w4past1',weekend.map((n,i)=>cue('weekend',i,n,['Friday · Home','Saturday · Supermarket','Sunday · Town'][i])),'Takeshi’s weekend');
 by.w4past1.hideChart=true;
 // Do not pre-draw the answer to the workbook's drawing activity.
 ['paper','umbrella','bag'].forEach((kind,i)=>{by.w4loc2.items[i].card=cue('weekend',7+i,['Magazine and newspaper','Umbrella and desk','Japanese textbook and school bag'][i]);by.w4loc2.items[i].artDiagram=true});
 for(const it of by.w4loc2.items.slice(3))it.hideVisual=true;
 by.w4listenA.partyArt=cue('spatial',1,'Adapted party illustration: a is upper left with glasses; b is upper middle; d is upper right; c is lower left; f is lower middle; e is lower right');by.w4listenA.hideChart=true;
 refs('w4listenB',[cue('weekend',10,'Mary and her homestay father')],'Listening scene');
 refs('w4listenC',[cue('weekend',11,'University classroom')],'Listening scene');
 by.r4kanjiB.buildingArt=cue('spatial',2,'Three-floor commercial building');
 by.r4memo.art=null;by.r4memo.memoNote=true;by.r4memo.hideChart=true;refs('r4memo',[cue('weekend',3,'Mary leaves a note for her host mother')],'Reading scene');
 refs('r4weekend',[cue('weekend',4,'Friday · park and restaurant','Friday'),cue('weekend',5,'Saturday · temple and shopping','Saturday'),cue('weekend',6,'Sunday · study at home','Sunday')],'Weekend reading');
 refs('u4g1',[cue('town',7,'あそこにホテルがあります。','',true),cue('town',14,'人がいます。','',true)],'あります と います');
 refs('u4culture',[cue('mo',9,'元日（がんじつ）','',true),cue('mo',10,'文化の日（ぶんかのひ）','',true)],'Japanese holidays');
})();
