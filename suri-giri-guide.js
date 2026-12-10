(function(){
'use strict';
const $=id=>document.getElementById(id);
const safe=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const te=()=>((localStorage.getItem('dmb.language')||'te')==='te');
const T=(a,b)=>te()?a:b;
let ctx={};try{ctx=JSON.parse(sessionStorage.getItem('dmb.sg.guide.context')||'{}')||{};}catch(e){}
const cls=Math.min(5,Math.max(1,Number(ctx.classNo)||1));
const day=Math.max(0,Math.min(75,Number(ctx.dayNo)||0));
const route=String(ctx.route||'home');
const page=String(ctx.page||route.split('/')[0]||'home').toLowerCase();
const images=window.DMB_SG_GUIDE_IMAGES||{};
const journey=(window.DMB_JOURNEY_INFO&&window.DMB_JOURNEY_INFO.info)||[];
const names={
 home:['హోమ్','Home'],days:['75 రోజుల క్యాలెండర్','75-day calendar'],day:['ఈ రోజు అభ్యాసం','Today’s activity'],daily:['రోజువారీ అభ్యాసం','Daily activity'],moralstory:['నీతి కథ','Moral story'],rewards:['ప్రోత్సాహం & పతకాలు','Rewards & medals'],gifts:['ప్రేరణ కథలు','Inspiration stories'],garden:['అభ్యాస వనం','Learning garden'],tgarden:['తెలుగు తోట','Telugu garden'],letters:['ఆంగ్ల అక్షరాలు','English letters'],smallletters:['చిన్న ఆంగ్ల అక్షరాలు','Small English letters'],numbers:['సంఖ్యలు','Numbers'],letter:['అక్షరాల అభ్యాసం','Letter practice'],small:['చిన్న అక్షరాల అభ్యాసం','Small-letter practice'],number:['సంఖ్యల అభ్యాసం','Number practice'],quest:['నైపుణ్యాల ఆటస్థలం','Skill arena'],profile:['నా ప్రొఫైల్','My profile'],certificates:['సర్టిఫికెట్లు','Certificates'],progress:['నా పురోగతి','My progress']
};
const label=(names[page]||[ctx.title||'అభ్యాస పేజీ',ctx.title||'Learning page'])[te()?0:1];
const dayInfo=cls>=3?journey.find(x=>Number(x[0])===day):null;
const pageDetail=String(ctx.pageText||'').replace(/\s+/g,' ').trim().slice(0,260);
function read(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){return{};}}
function progress(){
 if(!day)return{calendar:false,moral:false,done:0,total:0};
 const group=cls>=3?'gi35.v1.class':'gi.v1.class';
 const state=read(group+cls),medal=((state.dailyMedals||{})['day-'+day]||{});
 const calendar=!!((state.days||{})[day]||medal.calendarEarnedAt||(medal.earned===true&&!medal.moralEarnedAt));
 const moralState=read('dmb_moral_story_progress_v1');
 const moralDay=((((moralState.classes||{})[String(cls)]||{}).days)||{})[String(day)]||{};
 const phaseGroup=cls>=3?'3-5':'1-2';
 const phase=read('dmb.phase2.progress.v1.'+phaseGroup+'.'+cls);
 const phaseDay=(phase.days||{})['day-'+day]||{};
 return{calendar,moral:!!(moralDay.completed||medal.moralEarnedAt),done:Number(phaseDay.done)||Number(phaseDay.journey&&phaseDay.journey.done)||0,total:Number(phaseDay.total)||Number(phaseDay.journey&&phaseDay.journey.total)||0};
}
function medalTotal(){
 const group=cls>=3?'gi35.v1.class':'gi.v1.class',state=read(group+cls),days=state.dailyMedals||{};
 return Object.values(days).reduce((n,m)=>n+(m&&m.calendarEarnedAt?1:0)+(m&&m.moralEarnedAt?1:0),0);
}
const dialogue={
 te:{
 home:['నమస్కారం మిత్రమా! నీ తరగతికి సంబంధించిన అభ్యాసాలను ఎంచుకొని ఈ రోజు ప్రయాణాన్ని ప్రారంభించు.','హాయ్ మిత్రమా! ఏ పని ఎంచుకున్నా నేను నీతోనే ఉంటాను. ఆనందంగా నేర్చుకుందాం!'],
 days:['ఇది నీ 75 రోజుల అభ్యాస ప్రయాణం. కావాల్సిన రోజును ఎంచుకొని ఆ రోజు పనులను పరిశీలించు.','ప్రతి రోజు ఒక కొత్త అవకాశం. నీకు అనుకూలమైన రోజుతో ముందుకు సాగు!'],
 day:['ఈ రోజు అభ్యాసంలో ఉన్న పనులను ఒక్కొక్కటిగా తెరిచి సూచనలను చదువు. ప్రశ్నను అర్థం చేసుకొని సమాధానం ఎంచుకో.','అన్నీ ఒకేసారి చేయాల్సిన అవసరం లేదు. ఒక్కో పనిని శ్రద్ధగా చేద్దాం!'],
 daily:['పనిని తెరిచి ప్రశ్నను జాగ్రత్తగా చదువు. ఆలోచించి సరైన సమాధానాన్ని ఎంచుకో.','తొందరపడకు. ప్రతి ప్రశ్న ఒక కొత్త విషయం నేర్చుకునే అవకాశం!'],
 moralstory:['కథను పూర్తిగా చదివి పాత్రలు, సంఘటనలు, కథలోని మంచి సందేశాన్ని గమనించు. తర్వాత ఐదు ప్రశ్నలకు సమాధానాలు ఇవ్వు.','కథలోని చిన్న విషయాలూ ముఖ్యమే! చదివి ఆలోచించు. నీకు సాధ్యమే!'],
 rewards:['ఇక్కడ నీకు లభించిన పతకాలను చూడవచ్చు. సాధించిన పతకాలు మాత్రమే విజయాలుగా చూపబడతాయి.','ప్రతి పతకం నీ ప్రయత్నానికి గుర్తు. నీ ప్రయాణాన్ని గర్వంగా చూసుకో!'],
 gifts:['ఒక ఆదర్శ వ్యక్తిని ఎంచుకొని వారి జీవితం, సేవలు, సాధించిన విజయాల గురించి చదువు.','వారి జీవితంలో నీకు నచ్చిన మంచి లక్షణాన్ని గుర్తించు. మనమూ నేర్చుకుందాం!'],
 garden:['ఈ పేజీలోని అక్షరాలు, సంఖ్యలు లేదా అభ్యాస అంశాన్ని ఎంచుకో. వినే గుర్తు ఉంటే దాన్ని నొక్కి విని సాధన చేయి.','చూడు, విను, మళ్లీ ప్రయత్నించు. సాధనతో నీకు మరింత సులభమవుతుంది!'],
 tgarden:['తెలుగు అక్షరాన్ని ఎంచుకొని దాని రూపం, శబ్దాన్ని గమనించు. ఆ తర్వాత సాధన చేయి.','అక్షరాలను ఒక్కొక్కటిగా నేర్చుకుందాం. నీ ప్రయత్నం బాగుంది!'],
 letters:['పెద్ద ఆంగ్ల అక్షరాన్ని ఎంచుకొని దాని ఆకారం, పలుకుబడిని గమనించు.','ఒక్కో అక్షరాన్ని గుర్తుపెట్టుకుంటూ ముందుకు సాగు!'],
 smallletters:['చిన్న ఆంగ్ల అక్షరాన్ని గమనించి దాని పెద్ద అక్షరంతో పోల్చి చూడు.','చక్కగా గమనిస్తున్నావు! నెమ్మదిగా సాధన చేయి.'],
 numbers:['సంఖ్యను ఎంచుకొని దాని పేరు, విలువను గుర్తించు. అవసరమైతే లెక్కిస్తూ సాధన చేయి.','సంఖ్యలతో ఆడుతూ నేర్చుకోవడం సరదా కదా!'],
 letter:['చుక్కల గీతను అనుసరించి అక్షరాన్ని జాగ్రత్తగా రాయడానికి ప్రయత్నించు.','పెన్సిల్‌ను నెమ్మదిగా కదుపు. ప్రతి ప్రయత్నం మెరుగవుతుంది!'],
 small:['చూపిన గీతను అనుసరించి చిన్న అక్షరాన్ని రాయడానికి ప్రయత్నించు.','చిన్న అక్షరాలూ నీకు సులభమవుతాయి. సాధన కొనసాగించు!'],
 number:['సంఖ్య ఆకారాన్ని గమనించి గీతలను అనుసరించి రాయడానికి ప్రయత్నించు.','చాలా బాగుంది! ఒక్కో సంఖ్యను శ్రద్ధగా సాధన చేయి.'],
 quest:['ఒక ఆటను ఎంచుకొని దాని నియమాలను చదువు. ఆ తర్వాత ఆటలోని సూచనలను అనుసరించు.','ఆడుతూ నేర్చుకోవడం ఆనందంగా ఉంటుంది. కొత్త ఆటను ప్రయత్నించు!'],
 profile:['నీ పేరు, తరగతి, ఆసక్తులు, లక్ష్యాలను పరిశీలించి అవసరమైతే సరిచేసి భద్రపరచు.','నీ కలలను రాసుకో మిత్రమా! వాటిని సాధించడానికి ప్రతిరోజూ చిన్న ప్రయత్నం చేయి!'],
 progress:['పూర్తి చేసిన అభ్యాసాలు, రోజులు, నీ పురోగతిని ఇక్కడ పరిశీలించవచ్చు.','నిన్నటికంటే ఈ రోజు కొంచెం ఎక్కువ నేర్చుకున్నావంటే అదే గొప్ప విజయం!'],
 certificates:['క్యాలెండర్‌లో పూర్తి చేసిన రోజును ఎంచుకొని, ఆ రోజు సాధించిన పతకాల వివరాలను పరిశీలించి సర్టిఫికెట్ రూపొందించు.','నిజంగా సాధించిన పతకాలకే సర్టిఫికెట్‌లో చోటు ఉంటుంది. నీ కృషికి అభినందనలు!']
 },
 en:{
 home:['Welcome! Choose your class activities and begin today’s learning journey.','Hello! I am here with you. Let us enjoy learning together!'],
 days:['This is your 75-day learning journey. Choose a day and review its activities.','Every day brings a new opportunity. Keep moving at your own pace!'],
 day:['Open each activity and read its instructions. Understand the question before choosing an answer.','You do not need to finish everything at once. Let us take one step at a time!'],
 daily:['Open the activity, read the question carefully and choose your answer.','Take your time. Every question is a chance to learn!'],
 moralstory:['Read the whole story and notice its characters, events and message. Then answer the five questions.','Look for the little details too. Read, think and give it a try!'],
 rewards:['Your earned medals are shown here. Only recorded achievements count as earned medals.','Every medal is a reminder of your effort. Be proud of your progress!'],
 gifts:['Choose an inspiring person and learn about their life, service and achievements.','Notice one good quality you can learn from. Let us grow together!'],
 garden:['Choose a letter, number or activity on this page. Use its listen control if you want to hear it.','Look, listen and practise. It gets easier with practice!'],
 tgarden:['Choose a Telugu letter, notice its shape and sound, and then practise it.','One letter at a time. You are doing well!'],
 letters:['Choose a capital English letter and notice its shape and pronunciation.','Keep recognising one letter at a time. Great effort!'],
 smallletters:['Compare the small English letter with its capital form and practise recognising it.','You are noticing the details. Keep practising!'],
 numbers:['Choose a number and recognise its name and value. Count if it helps.','Learning numbers can be fun. Let us practise!'],
 letter:['Follow the dotted guide and carefully practise writing the letter.','Move your pencil slowly. Each try makes your writing better!'],
 small:['Follow the guide and practise writing the small letter.','You will get more comfortable with practice. Keep going!'],
 number:['Notice the number shape and follow the guide to practise writing it.','One number at a time. You are doing well!'],
 quest:['Choose a game, read its instructions and follow the prompts inside it.','Learning through play is fun. Try a new challenge!'],
 profile:['Review your name, class, interests and goals. Update details if needed and save them.','Write down your dreams and take a small step towards them every day!'],
 progress:['Review the activities and days you have completed. Your recorded progress is shown here.','Learning a little more each day is a real achievement!'],
 certificates:['Choose a completed day in the calendar, review its earned medals and create your certificate.','Only achievements actually recorded for that day will appear on the certificate.']
 }
};
function messages(){
 const lang=te()?'te':'en',pair=dialogue[lang][page]||dialogue[lang].day,p=progress();
 let suri=pair[0],giri=pair[1];
 if(page==='day'&&dayInfo)suri+=T(' ఈ రోజు పాఠం: '+String(dayInfo[3]||'')+'. అందుబాటులో ఉన్న పనులను ఒక్కొక్కటిగా పూర్తి చేయి.',' Today’s lesson: '+String(dayInfo[3]||'')+'. Work through the available activities one at a time.');
 if(page==='day'&&p.total)suri+=T(' ఇప్పటివరకు '+p.done+' / '+p.total+' పనులు పూర్తయ్యాయి.',' '+p.done+' of '+p.total+' activities are recorded as complete.');
 if(page==='rewards')giri+=T(' ఇప్పటివరకు నమోదైన పతకాలు: '+medalTotal()+'.',' Medals recorded so far: '+medalTotal()+'.');
 if(page==='certificates'&&day)suri+=T(' రోజు '+day+' స్థితి: '+(p.calendar?'క్యాలెండర్ పతకం సాధించావు. ':'క్యాలెండర్ పతకం ఇంకా నమోదు కాలేదు. ')+(p.moral?'నీతి కథ పతకం సాధించావు.':'నీతి కథ పతకం ఇంకా నమోదు కాలేదు.'),' Day '+day+' status: '+(p.calendar?'Calendar medal recorded. ':'Calendar medal not recorded yet. ')+(p.moral?'Moral-story medal recorded.':'Moral-story medal not recorded yet.'));
 return[suri,giri];
}
function render(){
 const [suriText,giriText]=messages(),p=progress();
 const status=day?(p.total?T('ఈ రోజు పనుల పురోగతి: '+p.done+' / '+p.total+'.','Today’s task progress: '+p.done+' / '+p.total+'.'):T(p.calendar&&p.moral?'ఈ రోజుకు రెండు పతకాలూ నమోదు అయ్యాయి.':p.calendar?'క్యాలెండర్ పతకం నమోదు అయింది.':p.moral?'నీతి కథ పతకం నమోదు అయింది.':'ఈ రోజుకు పతకాలు ఇంకా నమోదు కాలేదు.','Day status: '+(p.calendar&&p.moral?'Both medals are recorded.':p.calendar?'Calendar medal recorded.':p.moral?'Moral-story medal recorded.':'No medal is recorded yet.'))):T('ప్రస్తుత పేజీ ఆధారంగా సూచనలు చూపిస్తున్నాం.','Guidance is based on the page you were viewing.');
 const detail=dayInfo?T('రోజు '+day+' · '+dayInfo[3]+' · '+dayInfo[4],'Day '+day+' · '+dayInfo[3]+' · '+dayInfo[4]):(day?T('రోజు '+day,'Day '+day):'');
 $('guideApp').innerHTML='<section class="hero"><div class="mascots">'+(images.suri?'<img src="'+safe(images.suri)+'" alt="సూరి">':'')+(images.giri?'<img src="'+safe(images.giri)+'" alt="గిరి">':'')+'</div><h1>'+T('సూరి – గిరి మార్గదర్శకులు','Suri – Giri Guides')+'</h1><p class="sub">'+T('నీ అభ్యాస ప్రయాణానికి స్నేహపూర్వక మార్గదర్శకులు','Friendly guides for your learning journey')+'</p></section><section class="context"><small>'+T('ప్రస్తుతం తెరిచిన పేజీ','Current page')+'</small><strong>'+safe(label)+'</strong><p>'+safe(detail||status)+'</p>'+(pageDetail?'<p>'+safe(pageDetail)+'</p>':'')+'</section><section class="dialogues"><article class="dialogue suri"><div class="dhead"><b>'+T('సూరి · ఎలా చేయాలో వివరిస్తాడు','Suri · Explains what to do')+'</b><button class="listen" type="button" data-speak="suri" aria-label="'+T('సూరి సూచన వినండి','Listen to Suri')+'">🔊</button></div><p>'+safe(suriText)+'</p></article><article class="dialogue giri"><div class="dhead"><b>'+T('గిరి · నిన్ను ప్రోత్సహిస్తాడు','Giri · Encourages you')+'</b><button class="listen" type="button" data-speak="giri" aria-label="'+T('గిరి మాట వినండి','Listen to Giri')+'">🔊</button></div><p>'+safe(giriText)+'</p></article></section><button class="more" id="moreBtn" type="button" aria-expanded="false">'+T('మరిన్ని సూచనలు చూడండి⌄','More guidance⌄')+'</button><section class="extra" id="extraBox" hidden><h2>'+T('ఈ పేజీలో గుర్తుంచుకోవాల్సినవి','Things to remember on this page')+'</h2><ul><li>'+T('పేజీలో కనిపించే సూచనలను చదివి ఒక్కో పనిని పూర్తి చేయి.','Read the instructions on the page and complete one activity at a time.')+'</li><li>'+T('సమాధానం తప్పైతే బాధపడకుండా ప్రశ్నను మళ్లీ పరిశీలించి ప్రయత్నించు.','If an answer is incorrect, review the question and try again.')+'</li><li>'+T('పని పూర్తయినప్పుడు యాప్‌లో నమోదైన స్థితినే పురోగతిగా పరిగణిస్తాం.','Progress is based only on the status saved by the app.')+'</li><li>'+T('పతకం లేదా సర్టిఫికెట్ సాధించినట్లు ఊహించి చూపించము.','We never invent medal or certificate achievements.')+'</li></ul></section><p class="note">'+T('వాయిస్ వినడానికి సూరి లేదా గిరి పక్కన ఉన్న స్పీకర్ గుర్తును నొక్కండి. స్వయంచాలకంగా వాయిస్ ప్రారంభం కాదు.','Tap the speaker beside Suri or Giri to hear the message. Audio never starts automatically.')+'</p>';
 $('guideApp').querySelectorAll('[data-speak]').forEach(btn=>btn.addEventListener('click',()=>speak(btn.dataset.speak,btn.dataset.speak==='suri'?suriText:giriText)));
 $('moreBtn').addEventListener('click',()=>{const box=$('extraBox');box.hidden=!box.hidden;$('moreBtn').setAttribute('aria-expanded',String(!box.hidden));$('moreBtn').textContent=box.hidden?T('మరిన్ని సూచనలు చూడండి⌄','More guidance⌄'):T('సూచనలు మూసివేయి⌃','Hide guidance⌃');});
}
function speak(who,text){
 const locale=te()?'te-IN':'en-IN';
 if(typeof window.dmbSpeak==='function')window.dmbSpeak(text,locale,null,who);
 else if(typeof window.say==='function')window.say(text,locale,null,who);
}
function updateHeader(){
 $('backBtn').textContent=T('← వెనక్కి','← Back');
 $('guideBrand').innerHTML=T('సూరి – గిరి<small>విద్యార్థి మార్గదర్శకులు</small>','Suri – Giri<small>Student guides</small>');
 $('guideLangBtn').textContent=T('English','తెలుగు');
 document.documentElement.lang=te()?'te':'en';
}
$('guideLangBtn').addEventListener('click',()=>{localStorage.setItem('dmb.language',te()?'en':'te');updateHeader();render();});
$('backBtn').addEventListener('click',()=>{if(ctx.returnTo){location.href=ctx.returnTo;return;}if(history.length>1)history.back();else location.href='./index.html';});
updateHeader();render();
})();