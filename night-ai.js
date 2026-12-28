// Night Express private Gemini client. The API key never lives in the browser.
const nightAI=(()=>{
 const E='genki.ai.endpoint.v1',T='genki.ai.session.v1';
 let endpoint='',token='';
 try{endpoint=localStorage.getItem(E)||''}catch{}try{token=sessionStorage.getItem(T)||''}catch{}
 const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const html=x=>safe(x).replace(/\n/g,'<br>');
 const clean=x=>{try{const u=new URL(String(x).trim());if(u.protocol!=='https:'||!u.hostname.endsWith('.workers.dev')||u.username||u.password||u.port||u.search||u.hash||!['','/','/v1/tutor','/v1/tutor/'].includes(u.pathname))return '';return u.origin}catch{return ''}};
 endpoint=clean(endpoint);
 const config=()=>({endpoint,connected:!!(endpoint&&token)});
 function set(url,access){
  const e=clean(url);if(!e)throw Error('Enter your HTTPS Worker URL ending in .workers.dev.');
  const t=String(access||((endpoint===e)?token:'')).trim();if(t.length<24||t.length>256)throw Error('Enter the separate Night Express access token (at least 24 characters).');
  endpoint=e;token=t;try{localStorage.setItem(E,e)}catch{}try{sessionStorage.setItem(T,t)}catch{}
 }
 function forget(){endpoint='';token='';try{localStorage.removeItem(E)}catch{}try{sessionStorage.removeItem(T)}catch{}}
 let busy=false;
 async function call(body){
  if(!config().connected)throw Error('Connect your personal AI Worker first.');
  if(busy)throw Error('Wait for the current Gemini request.');
  busy=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),32000);
  try{
   const response=await fetch(endpoint+'/v1/tutor',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(body),signal:controller.signal,redirect:'error',cache:'no-store',credentials:'omit'});
   let data;try{data=await response.json()}catch{throw Error('Worker did not return JSON. Check that the supplied Worker code is deployed.')}
   if(!response.ok||!data.ok)throw Error(data.error||'AI request failed.');
   const r=data.result;if(!r||!['correct','revise','partial','unassessable','not_applicable'].includes(r.verdict)||typeof r.complete!=='boolean')throw Error('Gemini returned an invalid result.');
   for(const k of ['corrected','explanation','hint','reply','translation'])if(typeof r[k]!=='string')throw Error('Gemini returned an invalid result.');
   return r;
  }catch(e){if(e.name==='AbortError')throw Error('Gemini took too long. Try again.');if(e instanceof TypeError)throw Error('Cannot connect to your Worker. Check internet, URL and deployment.');throw e}
  finally{clearTimeout(timer);busy=false}
 }
 // Eligibility follows the worksheet's input format, not whether it has an answer key.
 // Unkeyed listening items cannot be evaluated without the original recording.
 const openCheck=it=>!!it&&!it.draw&&!it.read&&!it.game&&!it.opts&&!it.pictureChoices&&!it.sceneChoices&&(!it.audio||it.answer!=null||Array.isArray(it.answers));
 const roles={
t5presentD:["Classmate","Make an affirmative and negative statement using the adjective; ask the learner to do the same.","こんにちは。"],
t5presentE:["Classmate","Ask the learner to describe the current item using an adjective.","こんにちは。"],
t5pastD:["Classmate","Ask how the given activity was using past adjectives.","どうでしたか。"],
t5nounC:["Classmate","Ask and answer what kind of person or place is indicated.","こんにちは。"],
t5preferences:["Classmate","Give a consistent fictional preference for the current thing with 好き, 大好き, きらい or 大きらい.","こんにちは。"],
t5donna:["Classmate","Answer the indicated preference question with a fictional preference and ask it back.","こんにちは。"],
t5offer:["Friend","Respond to the learner’s follow-up suggestion using そうしましょう or propose an alternative.","こんにちは。"],
t5rolesA:["Friend","Answer what kind of activity you like and respond to a joint invitation.","こんにちは。"],
t5rolesB:["Shop attendant","Sell learner T-shirts; use 1,800 yen per shirt, ask size and number.","いらっしゃいませ。","Customer","Ask the learner, the shop attendant, about price, size and quantity, then buy T-shirts.","すみません、このTシャツはいくらですか。"],
t5rolesC:["Classmate","Ask learner the current question about their trip and one relevant follow-up.","旅行はどうでしたか。"],
t5nounB:["Classmate","Ask what the person is like using どんな; accept adjective plus noun consistent with cue.","こんにちは。"],
t6reqC:["Classmate","Respond to polite request and describe the action you pretend to perform.","はい。"],
t6joinC:["Classmate","Ask and answer what you did or will do at indicated time; use ～て to connect two actions, with appropriate tense.","こんにちは。"],
t6permB:["Temple attendant or host","Play the person depicted. Respond to permission request with いいですよ or すみません、ちょっと…….","こんにちは。"],
t6permC:["Teacher or friend","Play teacher or friend as specified. Respond naturally to permission request.","はい。"],
t6banB:["Classmate","Answer the permission question with てもいいです or てはいけません; use a fictional policy where rules depend on location.","こんにちは。"],
t6reasonB:["Classmate","Ask どうしてですか after learner states situation; respond to the reason and give your own reason if asked.","こんにちは。"],
t6offerA:["Person needing help","Respond to offer with お願いします or 大丈夫です; interpret cue.","はい。"],
t6offerB:["Friend","Play the person described in scenario; respond to suitable offer.","こんにちは。"],
t6reviewA:["Student B","Follow role B in visual scenario. You cannot lend new car or textbook or share birthday cake; explain with から.","こんにちは。","Student A","Play student A according to prompt; ask learner for permission; respond to refusal and ask why.","こんにちは。"],
u6directions:["Station attendant","Give beginner directions using source expressions and fictional route.","はい、どうぞ。"],
u6g4:["Friend","Respond to permission request naturally.","はい。"],
u6g7:["Friend","Respond to an offer of help.","はい。"],

 tintro:['Classmate','Listen to the learner’s introduction and ask brief follow-up questions about name, nationality, school year and age.','こんにちは。'],
 t1iiiD:['Classmate','Answer questions about a fictional school and major.','こんにちは。'],
 t1ivB:['Classmate','Answer a telephone-number interview with a clearly fictional number.','こんにちは。'],
 t1vB:['Classmate','Answer the time question using the specific source exercise clock.','こんにちは。'],
 t1viA:['Classmate','Answer fictional profile interview questions; the student records the requested details.','こんにちは。'],
 t1viB:['New classmate','Meet the learner for the first time and introduce yourself following Unit 1.','はじめまして。'],
 w4ii:['Classmate','Give a clearly fictional phone number only when asked.','こんにちは。'],
 t2gapA:['Student with Card B','Use the exact fixed price when asked for the corresponding item.','どうぞ。'],
 t2gapB:['Student with Card A','Use the exact fixed price when asked for the corresponding item.','どうぞ。'],
 t2class:['Classmate','Answer what a classroom object is using これ、それ、あれ.','はい。'],
 t2fleaA:['Student with Card B','Respond with the fixed price, or finish the purchase if that is the task.','いらっしゃいませ。'],
 t2fleaB:['Student with Card A','Respond with the fixed price, or finish the purchase if that is the task.','いらっしゃいませ。'],
 t2partner:['Classmate','Answer prices of fictional possessions.','はい。'],
 t2own1:['Classmate with owner chart','Provide the exact fixed owner response only after the learner asks whose item it is.','はい。'],
 t2box:['Classmate','Play a fictional owner and respond using だれの or じゃないです.','はい。'],
 t2yesno:['Classmate','Respond to yes/no questions with an imaginary beginner-level profile.','こんにちは。'],
 t2shop:['Shop attendant','Respond to the learner as customer; answer prices and finish the purchase.','いらっしゃいませ。','Customer','Ask the learner as shop attendant about prices and purchase an item.','すみません。これは いくらですか。'],
 t2menu:['Waiter','Take the learner’s order from the supplied menu and respond politely.','いらっしゃいませ。','Customer','Ask the learner as waiter about the menu and order food.','すみません。これは なんですか。'],
 t2photos:['Classmate','Answer questions about a fictional photo: identity, nationality, occupation or school.','はい。'],
 u3g5:['Classmate','Respond to a weekend invitation in beginner Japanese. Accept or suggest another day.','こんにちは。'],
 u3expr:['Classmate','Invite the learner to do something Saturday. Respond to a polite refusal and alternative suggestion.','土曜日に映画を見ませんか。'],
 t3qa:['Classmate','Ask or answer the worksheet question using the pictured daily activity. Use the reference answer.','こんにちは。'],
 t3pair:['Classmate','Answer questions about daily activities. Give a fictional routine, then ask a simple follow-up question.','こんにちは。'],
 t3guess:['Classmate','Secretly choose exactly one option in the current row. Respond to yes/no guesses consistently. After at most two guesses, reveal the choice and end.','どうぞ。'],
 t3destqa:['Classmate','Answer the destination question based on the person and destination in the current item. Use the fixed model.','はい。'],
 t3partnerschedule:['Classmate','Answer a question about the time of the current activity with a fictional time. Ask the learner the same question.','こんにちは。'],
 t3invite:['Friend','Respond to a Japanese invitation about the pictured activity; accept or politely propose another time.','こんにちは。'],
 t3alternate:['Friend','Decline the first option politely, then suggest the other option from the current prompt.','こんにちは。'],
 t3survey:['Classmate','Answer the survey question using an imaginary routine and a fictional name.','こんにちは。'],
 t3weekend:['Friend','Arrange a weekend activity together; agree on an activity, day, time or place. Use Unit 3 polite invitations.','こんにちは。'],
 w3suggest2:['Friend','Respond to the learner’s invitation. Negotiate time and activity in short beginner Japanese.','こんにちは。'],
 t4iD:['Classmate','Answer the question about next week with a fictional class, event or plan; ask the learner about their plan.','こんにちは。'],
 t4iiB:['Classmate','Answer where the current object is using the exact fixed model response, after the learner asks.','はい。'],
 t4iiC:['Classmate with map','Answer the current location question using the fixed model from the map. Ask the learner another question only if appropriate.','はい。'],
 t4iiiB:['Classmate','Choose one of the four prices in the current row in secret. Answer the learner’s Japanese yes/no guesses consistently. End after at most two guesses.','どうぞ。'],
 t4iiiC:['Classmate','Choose a fictional meal from the picture cues; answer the learner’s yes/no guesses about the current meal.','はい。'],
 t4ivE:['Classmate','Answer the question about last week with a short past-tense fictional activity; ask the learner what they did.','こんにちは。'],
 t4viB:['Classmate','Answer the question about yesterday with a fictional duration in hours, then ask the learner.','こんにちは。'],
 t4viiA:['Classmate','Answer how frequently you performed the given activity as a child or in high school using past tense and frequency adverbs.','こんにちは。'],
 t4viiC:['Student B','Use Student B’s fixed schedule in the reference table. Negotiate a day and time to play badminton that fits both calendars. Do not invent availability contrary to the table.','バドミントンをしませんか。','Student A','Use Student A’s fixed schedule. Negotiate a time that both calendars permit.','バドミントンをしませんか。'],
 u4expr:['Friend','Respond to the learner’s apology for a missed meeting, using simple polite Japanese.','きのう来ませんでしたね。'],
 t2survey:['Classmate','Answer with a fictional profile; the learner should report a shared characteristic using も.','こんにちは。']
 };
 function role(g,it,swap=false){
  if(!g||!it||it.audio||it.draw||it.read||((it.opts||it.game)&&!roles[g.id]))return null;
  if(g.id==='w4ii'&&g.name.includes('Answer in Japanese'))return null;
  const x=roles[g.id];if(x){const k=(swap!==((g.id==='t5rolesB')&&it.prompt.startsWith('Shop clerk')))&&x.length>=6?3:0;return {title:x[k],objective:x[k+1],opener:x[k+2],swappable:x.length>=6}}
  if(it.reply)return {title:'Study partner',objective:'Use the fixed partner reply only after the appropriate question.',opener:'はい。',swappable:false};
  return null
 }
 const answer=(it,r)=>it.fields?it.fields.map((f,j)=>[f,String(r.values?.[j]||'').trim()]).filter(([,v])=>v).map(([f,v])=>f+': '+v).join('\n'):String(r.value||'').trim();
 function context(g,it,rol){
  const ref={},cue={};
  for(const k of ['example','chart','table','tables','scene','board','positions','diagram','world','clockBoard','foodLabels','layout','visualCards','noticeboard','stationMap','cueBoard','directions'])if(g[k])ref[k]=g[k];
  for(const k of ['clock','digital','visual','scene','positions','pictures','fields','hint','help','ask','reply','card','itemLayout','opts','cue'])if(it[k])cue[k]=it[k];
  const gradeNote=rol?'':' Assess only this individual worksheet item, not the entire activity. Use the reference answer when provided; accept natural equivalent responses unless the item requires exact spelling, script or format. Do not require extra sentences from other numbered items. For labeled fields, identify any missing required responses.'+(it.strict||it.exact?' This item requires the specified spelling, script or format.':'')+(it.fixedModel?' The model response is the fixed source-reference answer; accept equivalent correct phrasing.':it.free&&!it.answers?' The model response is an example, not a mandatory answer; do not judge personal facts.':'')+(it.audio?' Assess only against the provided reference answer; you cannot hear the recording.':'');
  return {title:g.name,prompt:String(it.prompt||g.name),instructions:(g.note||'').slice(0,480)+gradeNote,sourceContext:JSON.stringify({cue,reference:ref}).slice(0,3000),expected:JSON.stringify({answer:it.answer,answers:it.answers,alternatives:it.alts,model:it.model,partnerReply:it.reply,strict:!!it.strict,exact:!!it.exact,free:!!it.free,fixedModel:!!it.fixedModel}).slice(0,900),role:rol?.title||'',objective:rol?.objective||''};
 }
 function feedback(r){
  if(!r||r.verdict==='not_applicable')return '';
  const names={correct:'Correct',revise:'Needs revision',partial:'Partly correct',unassessable:'Not enough information'};
  return '<section class="aiFeedback '+safe(r.verdict)+'"><strong>AI teacher · '+safe(names[r.verdict]||'Review')+'</strong>'+(r.corrected?'<div class=aiCorrected lang=ja>'+html(r.corrected)+'</div>':'')+(r.explanation?'<p>'+html(r.explanation)+'</p>':'')+(r.hint?'<p><b>Hint:</b> '+html(r.hint)+'</p>':'')+'<small>Gemini feedback · check your textbook if unsure.</small></section>';
 }
 function buttons(g,it,i,r,btn){
  const grade=openCheck(it),partner=role(g,it);if(!grade&&!partner)return '';
  const current=answer(it,r);return '<div class=aiItemTools>'+(grade?btn('aiGrade:'+i,'AI check · 先生','aiButton'):'')+(partner?btn('aiRole:'+i,'Practise with AI · 会話','aiButton aiPartnerButton'):'')+'</div>'+(grade&&r.aiGrade?.answer===current?'<div data-ai-grade-result>'+feedback(r.aiGrade.result)+'</div>':'');
 }
 function settingsMarkup(btn,notice=''){
  return '<div class=aiConnection><p>Connect your private Cloudflare Worker. Your Gemini API key stays in Cloudflare, never in this app.</p><label class=sourceField><span>Worker URL</span><input id=aiWorkerURL type=url autocomplete=off placeholder="https://genki-night-express-ai.example.workers.dev" value="'+safe(endpoint)+'"></label><label class=sourceField><span>Night Express access token (not the Gemini API key)</span><input id=aiAccessToken type=password autocomplete=off placeholder="'+(token?'Token saved for this tab':'Your separate private access token')+'"></label><div class=aiNotice>'+html(notice||(config().connected?'Connection details saved for this tab. Test to verify.':'Not connected. Regular exercises work without AI.'))+'</div><div class=aiItemTools>'+btn('aiConnect','Save & test connection','primary')+btn('aiForget','Disconnect','secondary')+'</div><small>Only the selected exercise and responses are sent to Gemini. The free tier may use submitted content to improve Google products. Use fictional names and phone numbers. AI requires internet.</small></div>';
 }
 return {config,set,forget,call,openCheck,role,answer,context,feedback,buttons,settingsMarkup,safe,html};
})();
