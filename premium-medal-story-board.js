/* Premium daily medal stories: 150 source profiles, two assigned to each scheduled learning day.
   Existing student progress keys and learning flows are preserved. */
(function(){
'use strict';
if(window.__DMB_PREMIUM_MEDALS__)return;
window.__DMB_PREMIUM_MEDALS__=true;
const T=(te,en)=>(window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te'?te:en;
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cls=()=>Math.min(5,Math.max(1,Number(new URLSearchParams(location.search).get('class'))||Number(localStorage.getItem('dmb.selectedClass'))||1));
const key=()=> (cls()>=3?'gi35.v1.class':'gi.v1.class')+cls();
const state=()=>{try{return JSON.parse(localStorage.getItem(key())||'{}')||{}}catch(e){return{}}};
const profiles=()=>window.DMB_GREAT_PERSONALITIES||[];
const inspirations=()=>window.DMB_INSPIRATION||[];
const normalize=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function metaFor(bio){
 const n=normalize(bio&&bio.name),list=inspirations();
 const exact=list.find(p=>normalize(p.name)===n);
 if(exact)return exact;
 const close=list.filter(p=>{const q=normalize(p.name);return q&&(n.includes(q)||q.includes(n));});
 return close.length===1?close[0]:null;
}
function dateISO(s){
 const v=String(s||'');
 if(/^\d{4}-\d{2}-\d{2}$/.test(v))return v;
 const m=v.match(/^(\d{2})-(\d{2})-(\d{4})$/);
 return m?m[3]+'-'+m[2]+'-'+m[1]:'';
}
function dayForKey(k){
 const days=window.DAYS||[];
 const raw=String(k||'');
 const dayMatch=raw.match(/^day-(\d+)$/);
 if(dayMatch)return Math.max(1,Math.min(75,Number(dayMatch[1])||1));
 const iso=dateISO(raw.slice(0,10));
 if(!iso||!days.length)return 1;
 const exact=days.find(d=>dateISO(d.date)===iso);
 if(exact)return Number(exact.d)||1;
 const target=Date.parse(iso+'T00:00:00Z');
 const next=days.find(d=>Date.parse(dateISO(d.date)+'T00:00:00Z')>=target);
 return next?Number(next.d)||1:Number(days[days.length-1].d)||75;
}
function pairForDay(day){
 const list=profiles(),d=Math.max(1,Math.min(75,Number(day)||1)),start=(d-1)*2;
 return {day:d,items:list.slice(start,start+2).map((p,n)=>({p,index:start+n})),date:(window.DAYS||[]).find(x=>Number(x.d)===d)?.date||''};
}
function pairForKey(k){return pairForDay(dayForKey(k));}
function pairForRecord(k,record){
 const list=profiles(),stored=record&&Array.isArray(record.personIndexes)?record.personIndexes:null;
 if(stored&&stored.length){
  const items=stored.slice(0,2).map(i=>({p:list[Number(i)],index:Number(i)})).filter(x=>x.p&&Number.isInteger(x.index));
  if(items.length===2)return {day:Number(record.scheduleDay)||dayForKey(k),items,date:(window.DAYS||[]).find(x=>Number(x.d)===Number(record.scheduleDay||dayForKey(k)))?.date||''};
 }
 return pairForKey(k);
}
let mascots=null;
async function getMascots(){
 const s=document.getElementById('su'),g=document.getElementById('gi');
 if(s&&g)return{s:s.currentSrc||s.src,g:g.currentSrc||g.src};
 if(mascots)return mascots;
 // Use the bundled local artwork; never fetch the home page from GitHub.
 const bundled=window.DMB_SG_GUIDE_IMAGES||{};
 mascots={s:bundled.suri||'',g:bundled.giri||''};
 return mascots;
}
function field(p,keys){for(const k of keys)if(p&&p[k])return p[k];return'';}
function localized(p,te,en){
 const isTe=(window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te';
 return field(p,isTe?te:en)||field(p,isTe?en:te)||'';
}
function modal(){
 let m=document.getElementById('dmb-premium-story');
 if(m)return m;
 m=document.createElement('div');m.id='dmb-premium-story';
 m.innerHTML='<div class="dmb-story-card" role="dialog" aria-modal="true"><button class="dmb-story-close" type="button">×</button><div class="dmb-story-body"></div></div>';
 document.body.appendChild(m);
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.dmb-story-close')){if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();m.classList.remove('on')}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('on')});
 return m;
}
async function openStory(i,label){
 if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();
 const bio=profiles()[Number(i)];
 if(!bio){if(window.dmbPersonProfile)window.dmbPersonProfile(Number(i));return;}
 const meta=metaFor(bio),m=modal(),b=m.querySelector('.dmb-story-body');
 const isTe=(window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te';
 const name=(isTe?bio.nameTe:bio.name)||bio.name||T('మహనీయుడు','Great Personality');
 const category=localized(meta,['fieldTe','field_te','categoryTe'],['field','category','fieldEn']);
 const story=localized(bio,['storyTe'],['story']);
 const achievements=localized(meta,['achievementsTe','teluguAchievements','achievements_te'],['achievements','majorAchievements','achievementsEn']);
 const lesson=localized(bio,['moralTe'],['moral']);
 const quote=localized(bio,['quoteTe'],['quote']);
 const credit=(meta&&(meta.quoteSource||meta.quoteCredit||meta.quoteAttribution))||'';
 const imgs=await getMascots();
  const fullDetails=[name,category,story,achievements,lesson,quote].filter(Boolean).join('. ');
 b.innerHTML='<div class="dmb-story-mascots">'+(imgs.s?'<img src="'+esc(imgs.s)+'" alt="Suri">':'')+(imgs.g?'<img src="'+esc(imgs.g)+'" alt="Giri">':'')+'</div><div class="dmb-story-kicker">'+esc(label||T('ఈరోజు మహనీయుడు','Today’s personality'))+'</div>'+(meta&&meta.image?'<img class="dmb-story-portrait" src="'+esc(meta.image)+'" alt="'+esc(name)+'" loading="lazy">':'<div class="dmb-story-portrait-fallback">🏅</div>')+'<h2>'+esc(name)+'</h2>'+(category?'<div class="dmb-story-field">'+esc(category)+'</div>':'')+(story?'<section><h3>'+esc(T('జీవిత కథ','Life Story'))+'</h3><p>'+esc(story)+'</p></section>':'')+(achievements?'<section><h3>'+esc(T('ముఖ్య విజయాలు, సేవలు','Achievements & Contributions'))+'</h3><p>'+esc(achievements)+'</p></section>':'')+(lesson?'<section class="dmb-story-highlight"><h3>'+esc(T('మనకు నేర్పే పాఠం','Life Lesson'))+'</h3><p>'+esc(lesson)+'</p></section>':'')+(quote?'<blockquote>“'+esc(quote)+'”'+(credit?'<small>— '+esc(credit)+'</small>':'')+'</blockquote>':'')+'<p class="dmb-story-note">'+esc(quote?T('ఈ సూక్తి అందించిన మూల జాబితా నుంచి తీసుకోబడింది; ప్రచురణకు ముందు మూలాన్ని ధృవీకరించాలి.','This quotation is from the supplied source list and should be independently verified before publication.'):T('ధృవీకరించిన సూక్తి అందుబాటులో లేకపోవడంతో ఇక్కడ చూపించలేదు.','No verified quotation is available to display.'))+'</p><div class="dmb-story-actions"><button type="button" class="dmb-story-listen">🔊 '+esc(T('పూర్తి వివరాలు వినండి','Listen to full details'))+'</button><button type="button" class="dmb-story-share">'+esc(T('WhatsApp ద్వారా పంచుకోండి','Share on WhatsApp'))+'</button><button type="button" class="dmb-story-done">'+esc(T('వెనక్కి','Back'))+'</button><button type="button" class="dmb-story-home">'+esc(T('హోమ్‌కు వెళ్లండి','Go to Home'))+'</button></div>';
  b.querySelector('.dmb-story-listen').onclick=()=>{if(typeof window.dmbSpeak==='function')window.dmbSpeak(fullDetails,(window.__DMB_LANG||'te')==='te'?'te-IN':'en-IN');};
 b.querySelector('.dmb-story-share').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent([name,category,story,achievements,lesson,quote].filter(Boolean).join('\n\n')),'_blank','noopener');
  b.querySelector('.dmb-story-done').onclick=()=>{if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();m.classList.remove('on');};
 b.querySelector('.dmb-story-home').onclick=()=>{if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();m.classList.remove('on');const medal=document.getElementById('dmb-daily-medal-modal');if(medal)medal.style.display='none';const path=(location.pathname||'').toLowerCase();if(path.endsWith('/class1-2.html')||path.endsWith('/class3-5.html')){if(location.hash!=='#home')location.hash='#home';}else{window.location.href='./index.html';}};
 m.classList.add('on');
}
function medalStatus(day){
 const st=state(),record=(st.dailyMedals||{})['day-'+day]||{};
 let moral={};try{moral=JSON.parse(localStorage.getItem('dmb_moral_story_progress_v1')||'{}')}catch(e){}
 const days=((moral.classes||{})[String(cls())]||{}).days||{};
 return {calendar:!!((st.days||{})[day]||record.calendarEarnedAt||(record.earned===true&&!record.moralEarnedAt)),moral:!!(record.moralEarnedAt||(days[String(day)]&&days[String(day)].completed))};
}
function medalCalendarData(){const rows=[];let won=0;for(let day=1;day<=75;day++){const status=medalStatus(day);if(status.calendar)won++;if(status.moral)won++;rows.push({day,status,date:(window.DAYS||[]).find(x=>Number(x.d)===day)?.date||''});}return {rows,won,total:150};}
function medalModal(){let m=document.getElementById('dmb-daily-medal-modal');if(!m){m=document.createElement('div');m.id='dmb-daily-medal-modal';m.style.cssText='position:fixed;inset:0;z-index:1100;background:#143c2ddd;display:none;align-items:center;justify-content:center;padding:14px';document.body.appendChild(m);}if(!m.querySelector('section'))m.innerHTML='<section style="position:relative;width:min(440px,100%);max-height:88vh;overflow:auto;background:#fff;border:2px solid #d8bd66;border-radius:24px;padding:18px;color:#234b32"></section>';return m;}
function renderMedalCalendar(host){
 if(!host)return;
 const note=host.querySelector('#profileMedalNote');if(note)note.textContent=T('ప్రతి రోజు రెండు పతకాలు. సాధించకపోయినా పతకం వెనుక ఉన్న మహనీయుల కథను చదవవచ్చు.','Two medals for every day. You can read each medal story before earning it.');
 const old=host.querySelector('.dmb-medal-calendar');if(old)old.remove();
 const data=medalCalendarData(),wrap=document.createElement('div');wrap.className='dmb-medal-calendar';
 const pct=Math.round(data.won/150*100);
 wrap.innerHTML='<div class="dmb-medal-calendar-summary"><div><strong>'+data.won+'</strong><small>'+esc(T('సాధించినవి','Earned'))+'</small></div><div><strong>'+(150-data.won)+'</strong><small>'+esc(T('ఇంకా సాధించాలి','To earn'))+'</small></div><div><strong>150</strong><small>'+esc(T('మొత్తం పతకాలు','Total medals'))+'</small></div></div><div class="dmb-medal-calendar-progress"><div><span>'+esc(T('మొత్తం పురోగతి','Overall progress'))+'</span><b>'+pct+'%</b></div><i><span style="width:'+pct+'%"></span></i></div><div class="dmb-medal-calendar-label">'+esc(T('75 రోజుల క్యాలెండర్','75-Day Calendar'))+'</div><div class="dmb-medal-calendar-grid">'+data.rows.map(x=>'<button type="button" class="dmb-medal-day'+(x.status.calendar&&x.status.moral?' has-earned has-both':(x.status.calendar||x.status.moral?' has-earned has-one':''))+'" data-medal-day="'+x.day+'" aria-label="'+esc(T('రోజు '+x.day,'Day '+x.day))+'"><strong>'+x.day+'</strong><span><i class="'+(x.status.calendar?'earned':'pending')+'">🏅</i><i class="'+(x.status.moral?'earned':'pending')+'">📖</i></span></button>').join('')+'</div><div class="dmb-medal-calendar-legend"><span>🏅 '+esc(T('సాధించిన పతకం','Earned medal'))+'</span><span>🔒 '+esc(T('ఇంకా సాధించనిది','Not yet earned'))+'</span></div>';
 wrap.addEventListener('click',e=>{const b=e.target.closest('[data-medal-day]');if(b)window.dmbOpenMedalDay(Number(b.dataset.medalDay));});host.appendChild(wrap);
}
window.dmbRenderMedalCalendar=renderMedalCalendar;
window.dmbOpenMedalStory=openStory;
window.dmbOpenMedalDay=async function(day){
 const pair=pairForDay(day),status=medalStatus(pair.day),m=medalModal(),box=m.querySelector('section');
 const card=(title,desc,earned,kind,icon)=>'<article class="dmb-medal-detail-card"><div class="dmb-medal-detail-top"><span>'+icon+'</span><b>'+esc(title)+'</b><em class="'+(earned?'earned':'pending')+'">'+esc(earned?T('సాధించారు','EARNED'):T('ఇంకా సాధించలేదు','NOT YET EARNED'))+'</em></div><p>'+esc(desc)+'</p><button type="button" data-medal-story="'+kind+'">'+esc(T('పతకం కథ చదవండి','Read medal story'))+' →</button></article>';
 box.innerHTML='<button type="button" data-close class="dmb-award-close" aria-label="Close">×</button><div class="dmb-simple-kicker">'+esc(T('75 రోజుల ప్రయాణం','75-DAY JOURNEY'))+'</div><h2 class="dmb-medal-detail-title">'+esc(T('రోజు '+pair.day,'DAY '+pair.day))+'</h2><p class="dmb-award-intro">'+esc(T('ఈ రోజు పొందే రెండు పతకాలు','Two medals for this day'))+'</p><div class="dmb-medal-detail-list">'+card(T('క్యాలెండర్ పతకం','Calendar Medal'),T('ఆ రోజు క్యాలెండర్ పనిని పూర్తి చేస్తే ఈ పతకం పొందుతారు.','Earn this medal by completing the calendar task.'),status.calendar,'calendar','🏅')+card(T('నీతి కథ పతకం','Moral Story Medal'),T('నీతి కథ చదివి ఐదు ప్రశ్నలకూ సమాధానాలు ఇస్తే ఈ పతకం పొందుతారు.','Earn this medal by reading the moral story and answering all five questions.'),status.moral,'moral','📖')+'</div>';
 box.querySelector('[data-close]').onclick=()=>{m.style.display='none';};
 box.querySelectorAll('[data-medal-story]').forEach(b=>b.onclick=()=>renderAward('day-'+pair.day,pair));
 m.style.display='flex';return pair.items.length;
};
function persistAssignment(k,pair){
 const st=state();st.dailyMedals=st.dailyMedals||{};
 const old=st.dailyMedals[k]||{};
 const record=Object.assign({},old,{personIndexes:pair.items.map(x=>x.index),scheduleDay:pair.day});
 st.dailyMedals[k]=record;
 try{localStorage.setItem(key(),JSON.stringify(st));}catch(e){}
 try{if(typeof S!=='undefined'&&S.dailyMedals)S.dailyMedals[k]=record;}catch(e){}
}
function awardCard(item,n){
 const meta=metaFor(item.p),name=localized(item.p,['nameTe'],['name'])||item.p.name;
 const fieldName=localized(meta,['fieldTe'],['field']);
 return '<button type="button" class="dmb-award-person" data-premium-index="'+item.index+'"><span class="dmb-award-person-icon">🌿</span><span class="dmb-award-person-copy"><small>'+esc(T('ఆదర్శ వ్యక్తి','ROLE'))+' '+n+'</small><strong>'+esc(name)+'</strong>'+(fieldName?'<em>'+esc(fieldName)+'</em>':'')+'<b>'+esc(T('పూర్తి కథ చదవండి','Read full story'))+' →</b></span></button>';
}
async function renderAward(k,pair){
 if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();
 const m=medalModal(),box=m.querySelector('section');
 box.innerHTML='<button type="button" data-close class="dmb-award-close" aria-label="Close">×</button><div class="dmb-simple-kicker">'+esc(T('75 రోజుల ప్రయాణం','75-DAY JOURNEY'))+'</div><h2 class="dmb-medal-detail-title">'+esc(T('ఈ రోజు ఆదర్శ వ్యక్తుల కథలు','Stories of today’s inspiring people'))+'</h2><p class="dmb-award-intro">'+esc(T('రోజు '+pair.day+(pair.date?' · '+pair.date:''),'DAY '+pair.day+(pair.date?' · '+pair.date:'')))+'</p><div class="dmb-medal-detail-list dmb-award-people">'+pair.items.map(awardCard).join('')+'</div>';
 box.querySelector('[data-close]').onclick=()=>window.dmbOpenMedalDay(pair.day);
 box.querySelectorAll('[data-premium-index]').forEach(b=>b.onclick=()=>openStory(Number(b.dataset.premiumIndex),T('ఆదర్శ వ్యక్తి','Inspiring person')));
 m.style.display='flex';
}
async function renderMedalCelebration(k,kind,record){
 const pair=pairForRecord(k,record||{}),m=medalModal(),box=m.querySelector('section'),imgs=await getMascots();
 const isTe=(window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te';
 const title=kind==='moral'?T('నీతి కథ పతకం','Moral Story Medal'):T('క్యాలెండర్ పని పతకం','Calendar Task Medal');
 const dateValue=kind==='moral'?(record&&record.moralEarnedAt):(record&&record.calendarEarnedAt);
 const dateText=dateValue?new Date(dateValue).toLocaleDateString(isTe?'te-IN':'en-IN',{day:'numeric',month:'long',year:'numeric'}):'';
 const selected=pair.items[kind==='moral'?1:0]||pair.items[0];
 const name=selected?(localized(selected.p,['nameTe'],['name'])||selected.p.name||''):'';
 const meta=selected?metaFor(selected.p):null,fieldName=localized(meta,['fieldTe'],['field']);
 const people=selected?'<button type="button" class="dmb-award-person" data-premium-index="'+selected.index+'"><span class="dmb-award-person-icon">🌿</span><span class="dmb-award-person-copy"><small>'+esc(T('ఈ పతకానికి కేటాయించిన ఆదర్శ వ్యక్తి','Inspiring person for this medal'))+'</small><strong>'+esc(name)+'</strong>'+(fieldName?'<em>'+esc(fieldName)+'</em>':'')+'<b>'+esc(T('పూర్తి వివరాలు చదవండి','Read full details'))+' →</b></span></button>':'';
 box.innerHTML='<button type="button" data-close class="dmb-award-close" aria-label="Close">×</button><div class="dmb-award-mascots">'+(imgs.s?'<img src="'+esc(imgs.s)+'" alt="Suri">':'')+(imgs.g?'<img src="'+esc(imgs.g)+'" alt="Giri">':'')+'</div><div class="dmb-simple-kicker">'+esc(T('అభినందనలు!','CONGRATULATIONS!'))+'</div><h2 class="dmb-medal-detail-title">'+esc(title)+'</h2><p class="dmb-award-intro">'+esc(T('రోజు '+pair.day,'DAY '+pair.day))+(dateText?' · '+esc(dateText):'')+'</p><div class="dmb-medal-detail-list dmb-award-people">'+people+'</div><p class="dmb-award-intro">'+esc(T('ఈ పతకం సాధించినందుకు సూరి, గిరి తరఫున అభినందనలు!','Suri and Giri congratulate you on earning this medal!'))+'</p>';
 box.querySelector('[data-close]').onclick=()=>{m.style.display='none';};
 box.querySelectorAll('[data-premium-index]').forEach(b=>b.onclick=()=>openStory(Number(b.dataset.premiumIndex),T('ఈ పతకానికి సంబంధించిన ఆదర్శ వ్యక్తి','Medal inspiration')));
 m.style.display='flex';
}
const legacyShowDailyMedal=window.dmbShowDailyMedal;
window.dmbShowDailyMedal=function(k,score,kind){
 kind=kind==='moral'?'moral':'calendar';
 const pair=pairForKey(k),stamp=kind==='moral'?'moralEarnedAt':'calendarEarnedAt';
 let st=state();st.dailyMedals=st.dailyMedals||{};
 const old=st.dailyMedals[String(k)]||{};
 if(old[stamp])return false;
 if(typeof legacyShowDailyMedal==='function'){
  const sayBefore=window.say;
  try{window.say=function(){};legacyShowDailyMedal.call(this,k,score);}catch(e){}finally{window.say=sayBefore;}
 }
 st=state();st.dailyMedals=st.dailyMedals||{};
 const latest=st.dailyMedals[String(k)]||old;
 const record=Object.assign({},latest,{personIndexes:pair.items.map(x=>x.index),scheduleDay:pair.day});
 record[stamp]=new Date().toISOString();
 st.dailyMedals[String(k)]=record;
 try{localStorage.setItem(key(),JSON.stringify(st));}catch(e){}
 try{if(typeof S!=='undefined'&&S.dailyMedals)S.dailyMedals[String(k)]=record;}catch(e){}
 renderGifts();
 // Preserve legacy award/save logic, but prevent its old modal flashing
 // while the premium celebration content is being prepared.
 const legacyModal=document.getElementById('dmb-daily-medal-modal');
 if(legacyModal)legacyModal.style.display='none';
 renderMedalCelebration(String(k),kind,record);
 return true;
};

function renderGifts(){['gifts','dmb-rewards-medal-panel'].forEach(id=>{const host=document.getElementById(id);if(host)renderMedalCalendar(host);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',renderGifts);else renderGifts();
const css='#dmb-premium-story{position:fixed;inset:0;z-index:1500;display:none;align-items:center;justify-content:center;padding:12px;background:rgba(13,48,29,.82);backdrop-filter:blur(6px)}#dmb-premium-story.on{display:flex}#dmb-premium-story .dmb-story-card{position:relative;width:min(480px,100%);max-height:min(90dvh,850px);overflow:auto;border:2px solid #d8bd66;border-radius:26px;background:linear-gradient(160deg,#fff 0%,#fbfdfb 100%);padding:22px 18px 18px;color:#203b2b;box-shadow:0 24px 72px #071e1266;scrollbar-width:thin;overscroll-behavior:contain}#dmb-premium-story .dmb-story-close{position:absolute;z-index:3;top:12px;right:12px;float:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:1px solid #dcece0;border-radius:50%;background:#eaf5ee;color:#175c32;font-size:24px;line-height:1;box-shadow:0 3px 10px #174b3512;cursor:pointer}#dmb-premium-story .dmb-story-mascots,#dmb-premium-story .dmb-award-mascots{display:flex;justify-content:center;align-items:flex-end;gap:14px;margin:0 auto 8px;padding:0 36px}#dmb-premium-story .dmb-story-mascots img,#dmb-premium-story .dmb-award-mascots img{height:78px;max-width:42%;object-fit:contain}#dmb-premium-story .dmb-story-kicker{text-align:center;color:#9b782f;font-size:11px;font-weight:900;letter-spacing:.2px;margin:2px 0 12px}#dmb-premium-story .dmb-story-portrait{display:block;width:104px;height:112px;margin:8px auto 8px;object-fit:cover;border-radius:17px;border:2px solid #d7bd72;background:#fff}#dmb-premium-story .dmb-story-portrait-fallback{display:grid;place-items:center;width:104px;height:112px;margin:8px auto;border-radius:17px;background:#f8efd8;font-size:42px}#dmb-premium-story h2{text-align:center;color:#14552e;font-size:clamp(21px,5vw,25px);line-height:1.35;margin:8px 36px 5px}#dmb-premium-story .dmb-story-field{text-align:center;color:#98752d;font-weight:800;font-size:12px;margin:0 0 12px}#dmb-premium-story section{margin:11px 0;padding:14px;border:1px solid #e0ebe2;border-radius:16px;background:#fff;box-shadow:0 4px 13px #174b3508}#dmb-premium-story h3{margin:0 0 7px;color:#17643a;font-size:15px}#dmb-premium-story p{margin:0;line-height:1.8;font-size:14px;white-space:pre-line;color:#42594b}#dmb-premium-story .dmb-story-highlight{background:#f1f8f1;border-color:#d9eadc}#dmb-premium-story blockquote{margin:12px 0;padding:15px;border:1px solid #eadfbd;border-left:4px solid #c9a34d;border-radius:13px;background:#fff9e9;color:#465746;font-weight:800;line-height:1.75;font-size:15px}#dmb-premium-story blockquote small{display:block;margin-top:7px;color:#7b7157;font-size:11px}#dmb-premium-story .dmb-story-note{text-align:center;color:#728075;font-size:10px!important;margin:8px 0}#dmb-premium-story .dmb-story-actions{display:grid;grid-template-columns:1fr;gap:9px;margin-top:15px}#dmb-premium-story .dmb-story-actions button{width:100%;min-height:46px;border:0;border-radius:14px;padding:12px 14px;background:#176b3a;color:#fff;font:inherit;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px #176b3a20}#dmb-premium-story .dmb-story-actions .dmb-story-share{background:#edf6ef;color:#175c32;border:1px solid #d6e8da;box-shadow:none}#dmb-premium-story .dmb-story-actions .dmb-story-done{background:#f5f7f5;color:#52665a;border:1px solid #e0e8e1;box-shadow:none}#dmb-daily-medal-modal{padding:12px!important;backdrop-filter:blur(5px)}#dmb-daily-medal-modal>section{position:relative!important;width:min(440px,100%)!important;max-height:min(88dvh,820px)!important;overflow:auto!important;padding:22px 18px 18px!important;border:2px solid #d8bd66!important;border-radius:26px!important;background:linear-gradient(160deg,#fff,#f8fcf8)!important;box-shadow:0 24px 72px #071e1266!important;scrollbar-width:thin;overscroll-behavior:contain}#dmb-daily-medal-modal .dmb-award-close{position:absolute;top:12px;right:12px;z-index:3;float:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:1px solid #dcece0;border-radius:50%;background:#eaf5ee;color:#175c32;font-size:24px;line-height:1;box-shadow:0 3px 10px #174b3512;cursor:pointer}#dmb-daily-medal-modal .dmb-award-mascots{margin:0 auto 8px;padding:0 38px}#dmb-daily-medal-modal .dmb-award-mascots img{height:78px;max-width:42%;object-fit:contain}#dmb-daily-medal-modal .dmb-award-kicker{text-align:center;color:#9b782f;font-size:11px;font-weight:900;letter-spacing:.2px}#dmb-daily-medal-modal .dmb-medal-detail-title{margin:12px 40px 5px;text-align:center;color:#234d3b;font-size:25px}#dmb-daily-medal-modal .dmb-award-intro{text-align:center;color:#718075;font-size:12px;margin:0 0 12px}#dmb-daily-medal-modal .dmb-medal-detail-list{display:grid;gap:12px}#dmb-daily-medal-modal .dmb-medal-detail-card{padding:14px;border:1px solid #e0eae2;border-radius:16px;background:#fff;box-shadow:0 4px 13px #174b3508}#dmb-daily-medal-modal .dmb-medal-detail-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#dmb-daily-medal-modal .dmb-medal-detail-top>span{font-size:20px}#dmb-daily-medal-modal .dmb-medal-detail-top>b{flex:1;color:#234d3b;font-size:14px}#dmb-daily-medal-modal .dmb-medal-detail-top>em{font-size:9px;font-style:normal;font-weight:900;color:#8a7650}#dmb-daily-medal-modal .dmb-medal-detail-top>em.earned{color:#187448}#dmb-daily-medal-modal .dmb-medal-detail-card p{margin:8px 0 12px;color:#52675b;font-size:13px;line-height:1.7}#dmb-daily-medal-modal .dmb-medal-detail-card button{display:block;width:100%;min-height:46px;border:0;border-radius:13px;padding:11px 14px;background:#187448;color:#fff;font:inherit;font-size:14px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px #176b3a20}#dmb-daily-medal-modal .dmb-medal-detail-hint{margin:12px 2px 0;color:#75847a;font-size:11px;line-height:1.65;text-align:center}#dmb-daily-medal-modal .dmb-award-person{transition:transform .15s,border-color .15s,box-shadow .15s}#dmb-daily-medal-modal .dmb-award-person:focus-visible,#dmb-daily-medal-modal button:focus-visible,#dmb-premium-story button:focus-visible{outline:3px solid #8cba97;outline-offset:3px}@media(hover:hover){#dmb-daily-medal-modal .dmb-medal-detail-card button:hover{background:#12643b}#dmb-daily-medal-modal .dmb-award-person:hover{transform:translateY(-2px);border-color:#c9a34d;box-shadow:0 6px 16px #174b3510}}@media(max-width:420px){#dmb-premium-story .dmb-story-card{padding:20px 14px 14px;max-height:90dvh}#dmb-premium-story .dmb-story-mascots img{height:70px}#dmb-premium-story .dmb-story-actions{gap:8px}#dmb-daily-medal-modal>section{padding:20px 14px 14px!important}#dmb-daily-medal-modal .dmb-award-mascots img{height:70px}#dmb-daily-medal-modal .dmb-medal-detail-card{padding:12px}}';
if(!document.getElementById('dmb-premium-medal-style')){const style=document.createElement('style');style.id='dmb-premium-medal-style';style.textContent=css;document.head.appendChild(style);}
const simpleScreenCss='#dmb-daily-medal-modal{background:rgba(25,66,42,.58)!important;backdrop-filter:blur(3px)}#dmb-daily-medal-modal>section{width:min(440px,100%)!important;max-height:88dvh!important;padding:20px 16px 16px!important;border:1px solid #d5e2d6!important;border-radius:22px!important;background:#fff!important;box-shadow:0 12px 36px #163b241f!important;color:#244632!important}#dmb-daily-medal-modal .dmb-award-close{top:12px;right:12px;width:32px;height:32px;border:1px solid #dce9df;background:#f0f7f1;color:#246443;font-size:22px;box-shadow:none}#dmb-daily-medal-modal .dmb-simple-kicker{text-align:center;color:#9a7939;font-size:11px;font-weight:800;margin:2px 38px 8px}#dmb-daily-medal-modal .dmb-medal-detail-title{margin:4px 38px 5px;color:#24563d;font-size:23px;font-weight:800}#dmb-daily-medal-modal .dmb-award-intro{margin:0 0 14px;color:#68796d;font-size:12px;line-height:1.5}#dmb-daily-medal-modal .dmb-medal-detail-list{display:grid;gap:10px}#dmb-daily-medal-modal .dmb-medal-detail-card{padding:13px;border:1px solid #dce9df;border-radius:15px;background:#f3f8f3;box-shadow:none}#dmb-daily-medal-modal .dmb-medal-detail-top{gap:8px}#dmb-daily-medal-modal .dmb-medal-detail-top>b{color:#24563d;font-size:14px}#dmb-daily-medal-modal .dmb-medal-detail-top>em{font-size:9px;font-weight:800}#dmb-daily-medal-modal .dmb-medal-detail-card p{margin:7px 0 11px;color:#68796d;font-size:12px;line-height:1.6}#dmb-daily-medal-modal .dmb-medal-detail-card button{min-height:42px;border-radius:11px;background:#e2efe4;color:#246443;box-shadow:none;font-size:13px;font-weight:800}#dmb-daily-medal-modal .dmb-award-person{display:flex;align-items:center;gap:10px;width:100%;padding:13px;border:1px solid #dce9df;border-radius:15px;background:#f3f8f3;color:#24563d;text-align:left;box-shadow:none;cursor:pointer}#dmb-daily-medal-modal .dmb-award-person-icon{display:grid;place-items:center;flex:0 0 34px;width:34px;height:34px;border-radius:10px;background:#e4f0e5;font-size:18px}#dmb-daily-medal-modal .dmb-award-person-copy{display:flex;min-width:0;flex:1;flex-direction:column;gap:3px}#dmb-daily-medal-modal .dmb-award-person-copy small{color:#8a7747;font-size:10px;font-weight:800}#dmb-daily-medal-modal .dmb-award-person-copy strong{color:#24563d;font-size:14px;line-height:1.4}#dmb-daily-medal-modal .dmb-award-person-copy em{color:#68796d;font-size:11px;font-style:normal}#dmb-daily-medal-modal .dmb-award-person-copy b{margin-top:3px;color:#246443;font-size:12px;font-weight:800}#dmb-daily-medal-modal .dmb-award-people{gap:10px}@media(max-width:420px){#dmb-daily-medal-modal>section{padding:18px 13px 14px!important}#dmb-daily-medal-modal .dmb-medal-detail-title{font-size:21px}}';
if(!document.getElementById('dmb-simple-medal-screen-style')){const simpleStyle=document.createElement('style');simpleStyle.id='dmb-simple-medal-screen-style';simpleStyle.textContent=simpleScreenCss;document.head.appendChild(simpleStyle);}
const calendarCss='.dmb-medal-calendar{margin-top:10px}.dmb-medal-calendar-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 10px}.dmb-medal-calendar-summary>div{padding:12px 5px;border:1px solid #dce9df;border-radius:15px;background:linear-gradient(155deg,#fff,#f5faf6);text-align:center;box-shadow:0 4px 12px #174b3508}.dmb-medal-calendar-summary strong,.dmb-medal-calendar-summary small{display:block}.dmb-medal-calendar-summary strong{font-size:clamp(20px,5vw,25px);line-height:1.15;color:#17643a;font-weight:900}.dmb-medal-calendar-summary small{margin-top:4px;font-size:10px;color:#68796d;font-weight:800}.dmb-medal-calendar-progress{margin:8px 2px 16px}.dmb-medal-calendar-progress>div{display:flex;justify-content:space-between;gap:8px;color:#637568;font-size:10px;font-weight:800}.dmb-medal-calendar-progress b{color:#17643a}.dmb-medal-calendar-progress>i{display:block;height:7px;margin-top:6px;overflow:hidden;border-radius:99px;background:#e8efe9}.dmb-medal-calendar-progress>i span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#5a9b6c,#c6a24e);transition:width .25s}.dmb-medal-calendar-label{margin:0 0 9px;color:#244632;font-size:13px;font-weight:900}.dmb-medal-calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.dmb-medal-day{display:flex;min-width:0;min-height:56px;flex-direction:column;align-items:center;justify-content:center;padding:6px 1px;border:1px solid #dce7df;border-radius:12px;background:linear-gradient(155deg,#fff,#fbfdfb);color:#244632;cursor:pointer;transition:transform .15s,border-color .15s,box-shadow .15s}.dmb-medal-day:active{transform:scale(.96)}.dmb-medal-day:focus-visible{outline:3px solid #8cba97;outline-offset:2px}.dmb-medal-day strong{display:block;font-size:13px;font-weight:900;line-height:1.2}.dmb-medal-day span{display:flex;justify-content:center;gap:3px;margin-top:5px}.dmb-medal-day i{font-size:11px;font-style:normal;opacity:.3;filter:grayscale(1)}.dmb-medal-day i.earned{opacity:1;filter:none}.dmb-medal-day.has-earned{border-color:#b9d9c1;background:linear-gradient(155deg,#f2faf3,#fff);box-shadow:inset 0 0 0 1px #e4f1e6}.dmb-medal-calendar-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin:13px 0 2px;color:#68796d;font-size:10px;font-weight:700}.dmb-rewards-medal-panel{margin:12px 0 16px;padding:14px;border:1px solid #d9e8dc;border-radius:22px;background:linear-gradient(160deg,#fff,#f7fbf8);box-shadow:0 8px 24px #174b3509}.dmb-rewards-medal-panel h2{margin:0 0 5px;color:#175c36;font-size:17px}.dmb-rewards-medal-panel .note{margin:0;color:#65766a;font-size:11px;line-height:1.55}.dmb-rewards-progress-panel{margin:14px 0}.dmb-rewards-progress-panel>h3{margin:0 0 9px;color:#245237;font-size:14px;font-weight:900}.dmb-rewards-progress-panel .card{border-radius:16px}.dmb-medal-calendar-host{border-color:#d9e8dc;background:linear-gradient(160deg,#fff,#f8fcf9)}.dmb-medal-calendar-host>h2{color:#175c36}.dmb-medal-calendar-host>#profileMedalNote{margin:0;color:#65766a;font-size:11px;line-height:1.55}@media(hover:hover){.dmb-medal-day:hover{transform:translateY(-2px);border-color:#9fc9a9;box-shadow:0 5px 12px #174b3512}}@media(max-width:420px){.dmb-medal-calendar-grid{gap:4px}.dmb-medal-day{min-height:51px;border-radius:10px}.dmb-medal-day strong{font-size:12px}.dmb-medal-day i{font-size:10px}.dmb-rewards-medal-panel{padding:11px;border-radius:18px}}@media(max-width:350px){.dmb-medal-calendar-grid{gap:3px}.dmb-medal-day{min-height:47px}}';if(!document.getElementById('dmb-medal-calendar-style')){const s=document.createElement('style');s.id='dmb-medal-calendar-style';s.textContent=calendarCss;document.head.appendChild(s);}if(!document.getElementById('dmb-medal-earned-polish')){const s=document.createElement('style');s.id='dmb-medal-earned-polish';s.textContent='.dmb-medal-day i.earned{opacity:1;filter:none;color:#176b45;text-shadow:0 1px 2px #176b4520}.dmb-medal-day.has-one{border:1.5px solid #72ad84;background:linear-gradient(145deg,#e7f4ea,#fff);box-shadow:inset 0 0 0 1px #d4e9d9,0 3px 10px #176b3a10}.dmb-medal-day.has-both{border:1.5px solid #d2ad59;background:linear-gradient(145deg,#fff3d5,#fffdf7);box-shadow:inset 0 0 0 1px #f1e2bd,0 4px 12px #a77b2818}.dmb-medal-day:not(.has-earned) i{opacity:.25;filter:grayscale(1)}';document.head.appendChild(s);}
window.addEventListener('storage',e=>{if(e.key===key()||e.key==='dmb_moral_story_progress_v1')renderGifts();});window.addEventListener('hashchange',renderGifts);if(typeof MutationObserver!=='undefined'&&document.body){const medalHostObserver=new MutationObserver(()=>{['gifts','dmb-rewards-medal-panel'].forEach(id=>{const host=document.getElementById(id);if(host&&!host.querySelector('.dmb-medal-calendar'))renderMedalCalendar(host);});});medalHostObserver.observe(document.body,{childList:true,subtree:true});}
})();