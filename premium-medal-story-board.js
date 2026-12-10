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
 try{
  const r=await fetch('https://raw.githubusercontent.com/gicreativespace/mpmpsdaggulurudigital-manabadi/main/index.html');
  if(!r.ok)throw 0;
  const d=new DOMParser().parseFromString(await r.text(),'text/html');
  mascots={s:d.querySelector('#wel-suri')?.getAttribute('src')||'',g:d.querySelector('#wel-giri')?.getAttribute('src')||''};
 }catch(e){mascots={s:'',g:''};}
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
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.dmb-story-close'))m.classList.remove('on')});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('on')});
 return m;
}
async function openStory(i,label){
 // Opening a medal or story must stay silent; narration starts only from the explicit listen button.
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
 const spokenDetails=[name,category,story,achievements,lesson,quote].filter(Boolean).join('. ');
 const imgs=await getMascots();
 b.innerHTML='<div class="dmb-story-mascots">'+(imgs.s?'<img src="'+esc(imgs.s)+'" alt="Suri">':'')+(imgs.g?'<img src="'+esc(imgs.g)+'" alt="Giri">':'')+'</div><div class="dmb-story-kicker">'+esc(label||T('ఈరోజు మహనీయుడు','Today’s personality'))+'</div>'+(meta&&meta.image?'<img class="dmb-story-portrait" src="'+esc(meta.image)+'" alt="'+esc(name)+'" loading="lazy">':'<div class="dmb-story-portrait-fallback">🏅</div>')+'<h2>'+esc(name)+'</h2>'+(category?'<div class="dmb-story-field">'+esc(category)+'</div>':'')+(story?'<section><h3>'+esc(T('జీవిత కథ','Life Story'))+'</h3><p>'+esc(story)+'</p></section>':'')+(achievements?'<section><h3>'+esc(T('ముఖ్య విజయాలు, సేవలు','Achievements & Contributions'))+'</h3><p>'+esc(achievements)+'</p></section>':'')+(lesson?'<section class="dmb-story-highlight"><h3>'+esc(T('మనకు నేర్పే పాఠం','Life Lesson'))+'</h3><p>'+esc(lesson)+'</p></section>':'')+(quote?'<blockquote>“'+esc(quote)+'”'+(credit?'<small>— '+esc(credit)+'</small>':'')+'</blockquote>':'')+'<p class="dmb-story-note">'+esc(quote?T('ఈ సూక్తి అందించిన మూల జాబితా నుంచి తీసుకోబడింది; ప్రచురణకు ముందు మూలాన్ని ధృవీకరించాలి.','This quotation is from the supplied source list and should be independently verified before publication.'):T('ధృవీకరించిన సూక్తి అందుబాటులో లేకపోవడంతో ఇక్కడ చూపించలేదు.','No verified quotation is available to display.'))+'</p><div class="dmb-story-actions"><button type="button" class="dmb-story-listen">🔊 '+esc(T('పూర్తి వివరాలు వినండి','Listen to full details'))+'</button><button type="button" class="dmb-story-share">'+esc(T('WhatsApp ద్వారా పంచుకోండి','Share on WhatsApp'))+'</button><button type="button" class="dmb-story-done">'+esc(T('మూసివేయండి','Close'))+'</button></div>';
 b.querySelector('.dmb-story-listen').onclick=()=>{if(spokenDetails&&typeof window.dmbSpeak==='function')window.dmbSpeak(spokenDetails,isTe?'te-IN':'en-IN',null,'suri');};
 b.querySelector('.dmb-story-share').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent([name,category,story,achievements,lesson,quote].filter(Boolean).join('\n\n')),'_blank','noopener');
 b.querySelector('.dmb-story-done').onclick=()=>m.classList.remove('on');
 m.classList.add('on');
}
window.dmbOpenMedalStory=openStory;
window.dmbOpenMedalDay=async function(day){if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();const pair=pairForDay(day);let m=document.getElementById('dmb-daily-medal-modal');if(!m){m=document.createElement('div');m.id='dmb-daily-medal-modal';m.style.cssText='position:fixed;inset:0;z-index:1100;background:#143c2ddd;display:none;align-items:center;justify-content:center;padding:14px';document.body.appendChild(m);}if(!m.querySelector('section'))m.innerHTML='<section style="position:relative;width:min(440px,100%);max-height:88vh;overflow:auto;background:#fff;border:2px solid #d8bd66;border-radius:24px;padding:18px;color:#234b32"></section>';await renderAward('day-'+pair.day,pair);m.style.display='flex';return pair.items.length;};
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
 return '<button type="button" class="dmb-award-person" data-premium-index="'+item.index+'">'+(meta&&meta.image?'<img src="'+esc(meta.image)+'" alt="" loading="lazy">':'<span class="dmb-award-person-icon">🏅</span>')+'<span class="dmb-award-person-copy"><small>'+esc(T('మహనీయుడు','PERSONALITY'))+' '+n+'</small><strong>'+esc(name)+'</strong>'+(fieldName?'<em>'+esc(fieldName)+'</em>':'')+'<b>'+esc(T('పూర్తి కథ చదవండి','Read full story'))+' →</b></span></button>';
}
async function renderAward(k,pair){
 const m=document.getElementById('dmb-daily-medal-modal'),box=m&&m.querySelector('section');
 if(!box)return;
 box.style.position='relative';
 const imgs=await getMascots();
 const mascotMarkup='<div class="dmb-award-mascots">'+(imgs.s?'<img src="'+esc(imgs.s)+'" alt="Suri">':'')+(imgs.g?'<img src="'+esc(imgs.g)+'" alt="Giri">':'')+'</div>';
 box.innerHTML='<button type="button" data-close class="dmb-award-close" aria-label="Close">×</button>'+mascotMarkup+'<div class="dmb-award-medal">🏅</div><div class="dmb-award-kicker">'+esc(T('75 రోజుల మహనీయుల ప్రయాణం','75-DAY PERSONALITY JOURNEY'))+'</div><h2>'+esc(T('అభినందనలు!','Congratulations!'))+'</h2><p class="dmb-award-subtitle">'+esc(T('ఈరోజు నీ విజయ పతకం నీదే!','Your medal for today is yours!'))+'</p><div class="dmb-award-day">'+esc(T('రోజు','DAY'))+' '+pair.day+(pair.date?' · '+esc(pair.date):'')+'</div><p class="dmb-award-intro">'+esc(T('ఈరోజు నీకు స్ఫూర్తినిచ్చే ఇద్దరు మహనీయులు','Meet the two personalities assigned to this learning day'))+'</p><div class="dmb-award-people">'+pair.items.map(awardCard).join('')+'</div><button type="button" data-close class="dmb-award-continue">'+esc(T('కొనసాగించు','Continue'))+'</button>';
 box.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{m.style.display='none';});
 box.querySelectorAll('[data-premium-index]').forEach(b=>b.onclick=()=>openStory(Number(b.dataset.premiumIndex),T('ఈరోజు మహనీయుడు','Today’s personality')));
}
function wrapAward(){
 const original=window.dmbShowDailyMedal;
 if(typeof original!=='function'||original.__premiumWrapped)return false;
 const wrapped=function(k,score){
  const result=original.apply(this,arguments);
  if(result){
   const pair=pairForKey(k);
   if(pair.items.length===2){
    persistAssignment(String(k),pair);
    renderAward(String(k),pair);
   }
  }
  return result;
 };
 wrapped.__premiumWrapped=true;window.dmbShowDailyMedal=wrapped;return true;
}
wrapAward();let attempts=0;const hook=setInterval(()=>{if(wrapAward()||++attempts>30)clearInterval(hook)},250);
function renderGifts(){
 const host=document.getElementById('gifts');
 if(!host||host.dataset.premiumMedals)return;
 host.dataset.premiumMedals='1';
 const medals=state().dailyMedals||{};
 const entries=Object.keys(medals).map(k=>({key:k,value:medals[k]})).filter(x=>x.value&&x.value.earned!==false);
 const note=host.querySelector('#profileMedalNote');
 if(note)note.textContent=entries.length?T('సాధించిన మెడల్స్ ఇక్కడ భద్రంగా ఉన్నాయి. ప్రతి మెడల్‌లో ఆ రోజుకు కేటాయించిన ఇద్దరు మహనీయుల కథలు చదవండి.','Your medals are saved here. Each medal opens the two personalities assigned to that learning day.'):T('రోజువారీ పనులు పూర్తిచేసినప్పుడు మీ మెడల్స్ ఇక్కడ కనిపిస్తాయి.','Your medals will appear here after completing daily tasks.');
 const list=document.createElement('div');list.className='dmb-medal-collection';
 list.innerHTML=entries.length?entries.map(x=>{
  const pair=pairForRecord(x.key,x.value),date=pair.date||x.value.date||x.key;
  return '<section class="dmb-medal-group"><div class="dmb-medal-group-head"><span class="dmb-medal-symbol">🏅</span><span><strong>'+esc(T('రోజు','DAY')+' '+pair.day)+'</strong><small>'+esc(date)+'</small></span><em>'+esc(T('ఇద్దరు మహనీయులు','TWO PERSONALITIES'))+'</em></div><div class="dmb-medal-pair">'+pair.items.map((item,n)=>'<button type="button" data-index="'+item.index+'" data-day="'+pair.day+'"><span>'+esc(T('మహనీయుడు','PERSONALITY')+' '+(n+1))+'</span><strong>'+esc(localized(item.p,['nameTe'],['name'])||item.p.name)+'</strong><small>'+esc(T('కథ చదవండి →','Read story →'))+'</small></button>').join('')+'</div></section>';
 }).join(''):'<div class="dmb-medal-empty">'+esc(T('ఇంకా మెడల్స్ లేవు. మొదటి మెడల్ కోసం ఈరోజు పనులను పూర్తి చేయండి!','No medals yet. Complete today’s tasks to earn your first medal!'))+'</div>';
 list.onclick=e=>{const btn=e.target.closest('[data-index]');if(btn){if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();openStory(btn.dataset.index,T('రోజు '+btn.dataset.day+' · మహనీయుల కథ','Day '+btn.dataset.day+' · Personality story'));}};
 host.appendChild(list);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',renderGifts);else renderGifts();
const css='#dmb-premium-story{position:fixed;inset:0;z-index:1500;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(13,48,29,.8);backdrop-filter:blur(5px)}#dmb-premium-story.on{display:flex}#dmb-premium-story .dmb-story-card{position:relative;width:min(520px,100%);max-height:91vh;overflow:auto;border:1px solid #d8bd66;border-radius:24px;background:linear-gradient(155deg,#fff,#f8fcf8);padding:18px;color:#203b2b;box-shadow:0 22px 70px #071e1266}.dmb-story-close{position:sticky;top:0;float:right;width:34px;height:34px;border:0;border-radius:50%;background:#e9f5ec;color:#175c32;font-size:23px}.dmb-story-mascots,.dmb-award-mascots{display:flex;justify-content:center;align-items:flex-end;gap:14px;margin:5px auto 12px}.dmb-story-mascots img,.dmb-award-mascots img{height:84px;max-width:42%;object-fit:contain}.dmb-story-kicker{text-align:center;color:#9b782f;font-size:11px;font-weight:900}.dmb-story-portrait{display:block;width:112px;height:126px;margin:10px auto 6px;object-fit:cover;border-radius:16px;border:2px solid #d7bd72}.dmb-story-portrait-fallback{display:grid;place-items:center;width:112px;height:126px;margin:10px auto 6px;border-radius:16px;background:#f8efd8;font-size:44px}#dmb-premium-story h2{text-align:center;color:#14552e;font-size:22px}#dmb-premium-story .dmb-story-field{text-align:center;color:#98752d;font-weight:800;font-size:12px}#dmb-premium-story section{margin:12px 0;padding:12px;border:1px solid #e0ebe2;border-radius:15px;background:#fff}#dmb-premium-story h3{margin:0 0 6px;color:#17643a;font-size:14px}#dmb-premium-story p{margin:0;line-height:1.7;font-size:14px;white-space:pre-line}#dmb-premium-story .dmb-story-highlight{background:#f1f8f1}#dmb-premium-story blockquote{margin:12px 0;padding:13px;border-left:3px solid #c9a34d;border-radius:10px;background:#fff9e9;font-weight:800;line-height:1.6}#dmb-premium-story blockquote small{display:block;margin-top:6px}.dmb-story-note{text-align:center;color:#728075;font-size:11px!important}.dmb-story-actions{display:flex;gap:8px;margin-top:12px}.dmb-story-actions button,.dmb-award-continue{flex:1;border:0;border-radius:12px;padding:12px;background:#176b3a;color:#fff;font:inherit;font-size:12px;font-weight:900;cursor:pointer}.dmb-story-actions .dmb-story-done{background:#edf5ef;color:#175c32}.dmb-award-close{float:right;width:32px;height:32px;border:0;border-radius:50%;background:#e8f6ed;color:#175c32;font-size:22px}.dmb-award-medal{text-align:center;font-size:38px;margin:5px auto}.dmb-award-kicker{text-align:center;color:#9b782f;font-size:10px;font-weight:900;letter-spacing:1px}.dmb-award-subtitle{text-align:center;font-weight:800}.dmb-award-day{text-align:center;color:#98752d;font-size:12px;font-weight:900}.dmb-award-intro{text-align:center;color:#5f7466;font-size:12px}.dmb-award-people{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0}.dmb-award-person{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0;padding:12px 8px;border:1px solid #e4d5aa;border-radius:16px;background:linear-gradient(150deg,#fffaf0,#fff);color:#234b32;text-align:center;font:inherit;cursor:pointer}.dmb-award-person img,.dmb-award-person-icon{width:76px;height:82px;object-fit:cover;border-radius:13px;border:1px solid #e4d5aa;background:#f8efd8}.dmb-award-person-icon{display:grid;place-items:center;font-size:34px}.dmb-award-person-copy{display:flex;flex-direction:column;align-items:center;gap:4px}.dmb-award-person-copy small{color:#98752d;font-size:9px;font-weight:900}.dmb-award-person-copy strong{font-size:12px;line-height:1.4}.dmb-award-person-copy em{color:#718075;font-size:10px;font-style:normal}.dmb-award-person-copy b{color:#176b3a;font-size:10px}.dmb-award-continue{display:block;width:100%;margin-top:8px}.dmb-medal-collection{display:grid;gap:10px;margin-top:12px}.dmb-medal-group{padding:12px;border:1px solid #e5d5aa;border-radius:16px;background:linear-gradient(145deg,#fffaf0,#fff)}.dmb-medal-group-head{display:flex;align-items:center;gap:10px}.dmb-medal-symbol{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:50%;background:#f8edcf;font-size:25px}.dmb-medal-group-head strong,.dmb-medal-group-head small{display:block}.dmb-medal-group-head strong{color:#264331;font-size:13px}.dmb-medal-group-head small{color:#718075;font-size:10px}.dmb-medal-group-head em{margin-left:auto;color:#98752d;font-size:9px;font-style:normal;font-weight:900;text-align:right}.dmb-medal-pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.dmb-medal-pair button{min-width:0;padding:10px 7px;border:1px solid #dce9df;border-radius:12px;background:#f8fcf8;color:#264331;font:inherit;text-align:center;cursor:pointer}.dmb-medal-pair button span,.dmb-medal-pair button strong,.dmb-medal-pair button small{display:block}.dmb-medal-pair button span{color:#98752d;font-size:9px;font-weight:900}.dmb-medal-pair button strong{margin:4px 0;font-size:11px;line-height:1.35}.dmb-medal-pair button small{color:#176b3a;font-size:10px;font-weight:900}.dmb-medal-empty{padding:15px;border:1px dashed #cbdccc;border-radius:14px;background:#f8fcf8;color:#64756a;text-align:center;font-size:12px}#dmb-daily-medal-modal .dmb-award-close{position:absolute;top:12px;right:12px}@media(max-width:420px){#dmb-premium-story .dmb-story-card{padding:14px}.dmb-story-actions{flex-direction:column}.dmb-award-people,.dmb-medal-pair{gap:6px}.dmb-award-person{padding:9px 5px}.dmb-award-person img,.dmb-award-person-icon{width:64px;height:70px}}';
if(!document.getElementById('dmb-premium-medal-style')){const style=document.createElement('style');style.id='dmb-premium-medal-style';style.textContent=css;document.head.appendChild(style);}
window.addEventListener('storage',e=>{if(e.key===key()){const host=document.getElementById('gifts');if(host){host.dataset.premiumMedals='';const old=host.querySelector('.dmb-medal-collection');if(old)old.remove();renderGifts();}}});
})();