/* Unified daily medal collection: calendar completion + moral-story completion. */
(function(){
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const te=()=>((window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te');
const T=(a,b)=>te()?a:b;
const cls=()=>Math.min(5,Math.max(1,Number(new URLSearchParams(location.search).get('class'))||Number(localStorage.getItem('dmb.selectedClass'))||1));
const stateKey=()=> (cls()>=3?'gi35.v1.class':'gi.v1.class')+cls();
const read=(k,def)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||def}catch(e){return def}};
function scheduleDate(day){const d=(window.DAYS||[]).find(x=>Number(x.d)===Number(day));return d?d.date:''}
function dayFromDate(k){const days=window.DAYS||[];const s=String(k||'').slice(0,10);const d=days.find(x=>x.date===s||x.date===s.split('-').reverse().join('-'));return d?Number(d.d):null}
function entries(){
 const st=read(stateKey(),{}),daily=st.dailyMedals||{},moral=read('dmb_moral_story_progress_v1',{classes:{}}),md=((moral.classes||{})[String(cls())]||{}).days||{},map=new Map();
 Object.keys(daily).forEach(k=>{const v=daily[k];if(!/^day-\\d+$/.test(k)||!v||v.earned===false)return;const day=Number(v.scheduleDay)||Number(k.slice(4));if(!day)return;const e=map.get(day)||{day,calendar:false,moral:false};e.calendar=true;map.set(day,e)});
 Object.keys(md).forEach(k=>{const v=md[k];if(!v||!v.completed)return;const day=Number(k);if(!day||day>75)return;const e=map.get(day)||{day,calendar:false,moral:false};e.moral=true;map.set(day,e)});
 return [...map.values()].sort((a,b)=>a.day-b.day);
}
function render(){
 const app=document.getElementById('app');if(!app||!location.hash.startsWith('#rewards'))return;
 const old=app.querySelector('#dmb-daily-medal-awards');if(old)old.remove();
 const list=entries(),section=document.createElement('section');section.id='dmb-daily-medal-awards';section.className='dmb-daily-awards';
 section.innerHTML='<div class="dmb-daily-awards-head"><span>🏅</span><div><h3>'+T('రోజువారీ సాధన పతకాలు','Daily Achievement Medals')+'</h3><p>'+T('ప్రతి పతకం ఆ రోజు కేటాయించిన మహనీయుల కథా బోర్డును తెరుస్తుంది.','Each medal opens the personality story board assigned to that day.')+'</p></div></div>'+
 (list.length?list.map(x=>'<article class="dmb-daily-award"><div class="dmb-daily-award-date"><b>'+T('రోజు','DAY')+' '+x.day+'</b><small>'+esc(scheduleDate(x.day))+'</small></div><div class="dmb-daily-award-badges">'+(x.calendar?'<button type="button" data-open-day="'+x.day+'"><span>🏅</span><b>'+T('క్యాలెండర్ టాస్క్','Calendar Task')+'</b><small>'+T('మహనీయుల కథ చూడండి','View personality story')+' →</small></button>':'')+(x.moral?'<button type="button" data-open-day="'+x.day+'"><span>📖</span><b>'+T('నీతి కథ పఠనం','Moral Story Reading')+'</b><small>'+T('మహనీయుల కథ చూడండి','View personality story')+' →</small></button>':'')+'</div></article>').join(''):'<div class="dmb-daily-awards-empty">'+T('ఇంకా రోజువారీ పతకాలు సాధించలేదు. క్యాలెండర్ టాస్క్ పూర్తి చేయండి లేదా నీతి కథ చదివి 5 ప్రశ్నలకు సమాధానాలు ఇవ్వండి.','No daily medals earned yet. Complete the calendar task or read the moral story and answer all 5 questions.')+'</div>');
 section.addEventListener('click',e=>{const b=e.target.closest('[data-open-day]');if(b&&window.dmbOpenMedalDay)window.dmbOpenMedalDay(Number(b.dataset.openDay));});
 app.appendChild(section);
}
const css='.dmb-daily-awards{margin:14px 0 22px;padding:14px;border:1px solid #dce9df;border-radius:19px;background:linear-gradient(145deg,#f8fcf8,#fffaf0)}.dmb-daily-awards-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.dmb-daily-awards-head>span{font-size:30px}.dmb-daily-awards-head h3{margin:0;color:#17623a;font-size:17px}.dmb-daily-awards-head p{margin:3px 0 0;color:#65766a;font-size:11px;line-height:1.5}.dmb-daily-award{padding:11px 0;border-top:1px solid #e4ece5}.dmb-daily-award-date{display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;color:#244632;font-size:12px}.dmb-daily-award-date small{color:#78877c}.dmb-daily-award-badges{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.dmb-daily-award-badges button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:11px 7px;border:1px solid #e3d5ae;border-radius:13px;background:#fff;color:#244632;font:inherit;cursor:pointer;text-align:center}.dmb-daily-award-badges button span{font-size:23px}.dmb-daily-award-badges button b{font-size:11px}.dmb-daily-award-badges button small{font-size:10px;color:#176b3a;font-weight:800}.dmb-daily-awards-empty{padding:14px;border:1px dashed #cbdccc;border-radius:13px;color:#68796d;text-align:center;font-size:12px;line-height:1.6}@media(max-width:360px){.dmb-daily-award-badges{grid-template-columns:1fr}}';
if(!document.getElementById('dmb-daily-awards-css')){const st=document.createElement('style');st.id='dmb-daily-awards-css';st.textContent=css;document.head.appendChild(st)}
let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})};
const app=document.getElementById('app');if(app)new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.id!=='dmb-daily-medal-awards')))schedule()}).observe(app,{childList:true,subtree:false});
addEventListener('hashchange',schedule);addEventListener('storage',e=>{if(e.key===stateKey()||e.key==='dmb_moral_story_progress_v1')schedule()});schedule();
})();