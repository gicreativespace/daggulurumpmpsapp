/* Premium medal story board: additive UI enhancement; existing progress records remain untouched. */
(function(){
'use strict';
if(window.__DMB_PREMIUM_MEDALS__)return;window.__DMB_PREMIUM_MEDALS__=true;
const T=(te,en)=>(window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te'?te:en;
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cls=()=>Math.min(5,Math.max(1,Number(new URLSearchParams(location.search).get('class'))||Number(localStorage.getItem('dmb.selectedClass'))||1));
const key=()=> (cls()>=3?'gi35.v1.class':'gi.v1.class')+cls();
const state=()=>{try{return JSON.parse(localStorage.getItem(key())||'{}')||{}}catch(e){return{}}};
const people=()=>window.DMB_INSPIRATION||[];
let mascots=null;
async function getMascots(){
 const s=document.getElementById('su'),g=document.getElementById('gi');
 if(s&&g)return{s:s.currentSrc||s.src,g:g.currentSrc||g.src};
 if(mascots)return mascots;
 try{const r=await fetch('https://raw.githubusercontent.com/gicreativespace/mpmpsdaggulurudigital-manabadi/main/index.html');if(!r.ok)throw 0;const d=new DOMParser().parseFromString(await r.text(),'text/html');mascots={s:d.querySelector('#wel-suri')?.getAttribute('src')||'',g:d.querySelector('#wel-giri')?.getAttribute('src')||''};}catch(e){mascots={s:'',g:''};}
 return mascots;
}
function field(p,keys){for(const k of keys)if(p&&p[k])return p[k];return'';}
function localized(p,te,en){const isTe=(window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te';return field(p,isTe?te:en)||field(p,isTe?en:te)||'';}
function modal(){
 let m=document.getElementById('dmb-premium-story');if(m)return m;
 m=document.createElement('div');m.id='dmb-premium-story';m.innerHTML='<div class="dmb-story-card" role="dialog" aria-modal="true"><button class="dmb-story-close" type="button">×</button><div class="dmb-story-body"></div></div>';document.body.appendChild(m);
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.dmb-story-close'))m.classList.remove('on')});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('on')});return m;
}
async function openStory(i,label){
 const p=people()[Number(i)];if(!p){if(window.dmbPersonProfile)window.dmbPersonProfile(Number(i));return;}
 const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const source=window.DMB_GREAT_PERSONALITIES||[],pn=norm(p.name),bio=source.find(x=>norm(x.name)===pn)||source.find(x=>norm(x.name).includes(pn)||pn.includes(norm(x.name)))||null;
 const m=modal(),b=m.querySelector('.dmb-story-body'),name=(bio&&((window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te'?bio.nameTe:bio.name))||localized(p,['nameTe','teluguName','name_te'],['name','englishName','nameEn'])||p.name||T('మహనీయుడు','Great Personality');
 const category=localized(p,['fieldTe','field_te','categoryTe'],['field','category','fieldEn']);
 const story=bio?localized(bio,['storyTe'],['story']):localized(p,['storyTe','teluguStory','story_te','biographyTe','bioTe'],['story','biography','bio','storyEn']);
 const achievements=localized(p,['achievementsTe','teluguAchievements','achievements_te'],['achievements','majorAchievements','achievementsEn']);
 const lesson=bio?localized(bio,['moralTe'],['moral']):localized(p,['moralTe','lessonTe','teluguMoral'],['moral','lesson','moralEn']);
 const quote=bio?localized(bio,['quoteTe'],['quote']):localized(p,['quoteTe','teluguQuote'],['quote','quoteEn','verifiedQuote']),credit=p.quoteSource||p.quoteCredit||p.quoteAttribution||'',imgs=await getMascots();
 b.innerHTML='<div class="dmb-story-mascots">'+(imgs.s?'<img src="'+esc(imgs.s)+'" alt="Suri">':'')+(imgs.g?'<img src="'+esc(imgs.g)+'" alt="Giri">':'')+'</div><div class="dmb-story-kicker">'+esc(label||T('విజయ పతకం','Achievement Medal'))+'</div>'+(p.image?'<img class="dmb-story-portrait" src="'+esc(p.image)+'" alt="'+esc(name)+'">':'<div class="dmb-story-portrait-fallback">🏅</div>')+'<h2>'+esc(name)+'</h2>'+(category?'<div class="dmb-story-field">'+esc(category)+'</div>':'')+(story?'<section><h3>'+esc(T('జీవిత కథ','Life Story'))+'</h3><p>'+esc(story)+'</p></section>':'')+(achievements?'<section><h3>'+esc(T('ముఖ్య విజయాలు, సేవలు','Achievements & Contributions'))+'</h3><p>'+esc(achievements)+'</p></section>':'')+(lesson?'<section class="dmb-story-highlight"><h3>'+esc(T('మనకు నేర్పే పాఠం','Life Lesson'))+'</h3><p>'+esc(lesson)+'</p></section>':'')+(quote?'<blockquote>“'+esc(quote)+'”'+(credit?'<small>— '+esc(credit)+'</small>':'')+'</blockquote>':'')+'<p class="dmb-story-note">'+esc(quote?T('ఈ సూక్తి అందించిన మూల జాబితా నుంచి తీసుకోబడింది; ప్రచురణకు ముందు మూలాన్ని ధృవీకరించాలి.','This quotation is from the supplied source list and should be independently verified before publication.'):T('ధృవీకరించిన సూక్తి అందుబాటులో లేకపోవడంతో ఇక్కడ చూపించలేదు.','No verified quotation is available to display.'))+'</p><div class="dmb-story-actions"><button type="button" class="dmb-story-share">'+esc(T('WhatsApp ద్వారా పంచుకోండి','Share on WhatsApp'))+'</button><button type="button" class="dmb-story-done">'+esc(T('మూసివేయండి','Close'))+'</button></div>';
 b.querySelector('.dmb-story-share').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent([name,category,story,achievements,lesson,quote].filter(Boolean).join('\n\n')),'_blank','noopener');
 b.querySelector('.dmb-story-done').onclick=()=>m.classList.remove('on');m.classList.add('on');
}
window.dmbOpenMedalStory=openStory;
function wrapAward(){
 const original=window.dmbShowDailyMedal;if(typeof original!=='function'||original.__premiumWrapped)return false;
 const wrapped=function(k,score){const result=original.apply(this,arguments);if(result)setTimeout(async()=>{
 const box=document.querySelector('#dmb-daily-medal-modal section');if(!box||box.querySelector('[data-premium-story]'))return;
 const st=state(),rec=(st.dailyMedals||{})[k]||(st.dailyMedals||{})['day-'+k]||{},idx=Number(rec.personIndex)||0,imgs=await getMascots(),close=box.querySelector('[data-close]'),pair=document.createElement('div');
 pair.className='dmb-award-mascots';pair.innerHTML=(imgs.s?'<img src="'+esc(imgs.s)+'" alt="Suri">':'')+(imgs.g?'<img src="'+esc(imgs.g)+'" alt="Giri">':'');if(close)close.insertAdjacentElement('afterend',pair);else box.prepend(pair);
 const btn=document.createElement('button');btn.type='button';btn.dataset.premiumStory='1';btn.className='dmb-award-story';btn.textContent=T('📖 మహనీయుని కథ చదవండి','📖 Read the personality story');btn.onclick=()=>openStory(idx,T('ఈరోజు సాధించిన పతకం','Today’s Medal'));box.appendChild(btn);
 },100);return result;};
 wrapped.__premiumWrapped=true;window.dmbShowDailyMedal=wrapped;return true;
}
wrapAward();let attempts=0;const hook=setInterval(()=>{if(wrapAward()||++attempts>30)clearInterval(hook)},250);
function renderGifts(){
 const host=document.getElementById('gifts');if(!host||host.dataset.premiumMedals)return;host.dataset.premiumMedals='1';
 const medals=state().dailyMedals||{},entries=Object.keys(medals).map(k=>({key:k,value:medals[k]})).filter(x=>x.value&&x.value.earned!==false);
 const note=host.querySelector('#profileMedalNote');if(note)note.textContent=entries.length?T('సాధించిన మెడల్స్ ఇక్కడ భద్రంగా ఉన్నాయి. మెడల్‌ను తాకి మహనీయుని కథ చదవండి.','Your medals and recognitions are saved here. Select a medal to read its story.'):T('రోజువారీ పనులు పూర్తిచేసినప్పుడు మీ మెడల్స్ ఇక్కడ కనిపిస్తాయి.','Your medals will appear here after completing daily tasks.');
 const list=document.createElement('div');list.className='dmb-medal-collection';
 list.innerHTML=entries.length?entries.map(x=>{const i=Number(x.value.personIndex)||0,p=people()[i]||{};return'<button class="dmb-medal-item" type="button" data-index="'+i+'" data-key="'+esc(x.key)+'"><span class="dmb-medal-symbol">🏅</span><span><strong>'+esc(p.name||T('మహనీయుని పతకం','Personality Medal'))+'</strong><small>'+esc(x.key)+' · '+esc(x.value.date||'')+'</small><em>'+esc(T('కథ చదవండి →','Read story →'))+'</em></span></button>'}).join(''):'<div class="dmb-medal-empty">'+esc(T('ఇంకా మెడల్స్ లేవు. మొదటి మెడల్ కోసం ఈరోజు పనులను పూర్తి చేయండి!','No medals yet. Complete today’s tasks to earn your first medal!'))+'</div>';
 list.onclick=e=>{const btn=e.target.closest('[data-index]');if(btn)openStory(btn.dataset.index,btn.dataset.key)};host.appendChild(list);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',renderGifts);else renderGifts();
const css='#dmb-premium-story{position:fixed;inset:0;z-index:1500;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(13,48,29,.8);backdrop-filter:blur(5px)}#dmb-premium-story.on{display:flex}#dmb-premium-story .dmb-story-card{position:relative;width:min(520px,100%);max-height:91vh;overflow:auto;border:1px solid #d8bd66;border-radius:24px;background:linear-gradient(155deg,#fff,#f8fcf8);padding:18px;color:#203b2b;box-shadow:0 22px 70px #071e1266}.dmb-story-close{position:sticky;top:0;float:right;width:34px;height:34px;border:0;border-radius:50%;background:#e9f5ec;color:#175c32;font-size:23px}.dmb-story-mascots,.dmb-award-mascots{display:flex;justify-content:center;align-items:flex-end;gap:14px;margin:5px auto 12px}.dmb-story-mascots img,.dmb-award-mascots img{height:84px;max-width:42%;object-fit:contain}.dmb-story-kicker{text-align:center;color:#9b782f;font-size:11px;font-weight:900}.dmb-story-portrait{display:block;width:112px;height:126px;margin:10px auto 6px;object-fit:cover;border-radius:16px;border:2px solid #d7bd72}.dmb-story-portrait-fallback{display:grid;place-items:center;width:112px;height:126px;margin:10px auto 6px;border-radius:16px;background:#f8efd8;font-size:44px}#dmb-premium-story h2{text-align:center;color:#14552e;font-size:22px}#dmb-premium-story .dmb-story-field{text-align:center;color:#98752d;font-weight:800;font-size:12px}#dmb-premium-story section{margin:12px 0;padding:12px;border:1px solid #e0ebe2;border-radius:15px;background:#fff}#dmb-premium-story h3{margin:0 0 6px;color:#17643a;font-size:14px}#dmb-premium-story p{margin:0;line-height:1.7;font-size:14px;white-space:pre-line}#dmb-premium-story .dmb-story-highlight{background:#f1f8f1}#dmb-premium-story blockquote{margin:12px 0;padding:13px;border-left:3px solid #c9a34d;border-radius:10px;background:#fff9e9;font-weight:800;line-height:1.6}#dmb-premium-story blockquote small{display:block;margin-top:6px}.dmb-story-note{text-align:center;color:#728075;font-size:11px!important}.dmb-story-actions{display:flex;gap:8px;margin-top:12px}.dmb-story-actions button,.dmb-award-story{flex:1;border:0;border-radius:12px;padding:12px;background:#176b3a;color:#fff;font:inherit;font-size:12px;font-weight:900;cursor:pointer}.dmb-story-actions .dmb-story-done{background:#edf5ef;color:#175c32}.dmb-award-story{display:block;width:100%;margin-top:12px}.dmb-medal-collection{display:grid;gap:8px;margin-top:12px}.dmb-medal-item{display:flex;align-items:center;gap:12px;width:100%;padding:12px;text-align:left;border:1px solid #e5d5aa;border-radius:15px;background:linear-gradient(110deg,#fffaf0,#fff);color:#264331;font:inherit;cursor:pointer}.dmb-medal-symbol{display:grid;place-items:center;flex:none;width:48px;height:48px;border-radius:50%;background:#f8edcf;font-size:26px}.dmb-medal-item strong,.dmb-medal-item small,.dmb-medal-item em{display:block}.dmb-medal-item small{margin-top:2px;color:#718075;font-size:10px}.dmb-medal-item em{margin-top:4px;color:#176b3a;font-size:11px;font-style:normal;font-weight:900}.dmb-medal-empty{padding:15px;border:1px dashed #cbdccc;border-radius:14px;background:#f8fcf8;color:#64756a;text-align:center;font-size:12px}@media(max-width:420px){#dmb-premium-story .dmb-story-card{padding:14px}.dmb-story-actions{flex-direction:column}}';
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
window.addEventListener('storage',e=>{if(e.key===key()){const host=document.getElementById('gifts');if(host){host.dataset.premiumMedals='';const old=host.querySelector('.dmb-medal-collection');if(old)old.remove();renderGifts()}}});
})();