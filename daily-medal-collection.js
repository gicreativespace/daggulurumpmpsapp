/* Shared 75-day medal calendar mounted inside the rewards page. */
(function(){
'use strict';
function render(){
 const app=document.getElementById('app');
 if(!app||!location.hash.startsWith('#rewards'))return;
 const old=app.querySelector('#dmb-daily-medal-awards');if(old)old.remove();
 const host=app.querySelector('#dmb-rewards-medal-panel');
 if(host&&typeof window.dmbRenderMedalCalendar==='function')window.dmbRenderMedalCalendar(host);
}
let queued=false;
const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})};
const app=document.getElementById('app');
if(app)new MutationObserver(()=>schedule()).observe(app,{childList:true,subtree:false});
addEventListener('hashchange',schedule);
addEventListener('storage',e=>{
 const k=e.key||'';
 if(k==='dmb_moral_story_progress_v1'||k.startsWith('gi.v1.class')||k.startsWith('gi35.v1.class'))schedule();
});
schedule();
})();