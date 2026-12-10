/* Shared 75-day medal calendar used by rewards and profile pages. */
(function(){
'use strict';
function render(){
 const app=document.getElementById('app');if(!app||!location.hash.startsWith('#rewards'))return;
 const old=app.querySelector('#dmb-daily-medal-awards');if(old)old.remove();
 const section=document.createElement('section');section.id='dmb-daily-medal-awards';section.className='dmb-daily-awards';
 section.innerHTML='<div class="dmb-daily-awards-head"><span>🏅</span><div><h3>'+(window.__DMB_LANG==='te'?'75 రోజుల పతకాల క్యాలెండర్':'75-Day Medal Calendar')+'</h3><p>'+(window.__DMB_LANG==='te'?'ప్రతి రోజుకు రెండు పతకాలు. ఏ రోజునైనా నొక్కి వివరాలు, మహనీయుల కథలు చూడండి.':'Two medals every day. Select any day to view medal status and personality stories.')+'</p></div></div>';
 if(typeof window.dmbRenderMedalCalendar==='function')window.dmbRenderMedalCalendar(section);
 app.appendChild(section);
}
let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})};
const app=document.getElementById('app');if(app)new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.id!=='dmb-daily-medal-awards')))schedule()}).observe(app,{childList:true,subtree:false});
addEventListener('hashchange',schedule);addEventListener('storage',e=>{if(e.key==='dmb_moral_story_progress_v1'||(e.key||'').startsWith('gi.v1.class')||(e.key||'').startsWith('gi35.v1.class'))schedule()});schedule();
})();
