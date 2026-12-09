(function(){
const te=()=>((window.__DMB_LANG||"te")==="te"), T=(a,b)=>te()?a:b;
const people=()=>window.DMB_INSPIRATION||[], wishes=()=>window.DMB_INSPIRATION_WISHES||[];
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const facts={
"Dr. A.P.J. Abdul Kalam":"An aerospace scientist who inspired young people to dream, learn science and work with dedication.",
"C.V. Raman":"Won the Nobel Prize in Physics for discovering the Raman Effect.",
"Srinivasa Ramanujan":"A remarkable mathematician known for original contributions to number theory.",
"Homi J. Bhabha":"Helped build modern scientific research in India and advanced nuclear science.",
"Vikram Sarabhai":"Helped establish India's space programme and encouraged science for society.",
"Jagadish Chandra Bose":"A pioneering scientist who studied radio waves and plant responses.",
"M. Visvesvaraya":"An engineer known for important work in dams, water systems and infrastructure.",
"M.S. Swaminathan":"An agricultural scientist whose work helped improve food production in India.",
"Savitribai Phule":"A pioneer of girls' education who worked to make learning accessible.",
"Swami Vivekananda":"A thinker and speaker who encouraged confidence, learning and service.",
"Rabindranath Tagore":"A poet, writer and educator who received the Nobel Prize in Literature.",
"Gurajada Apparao":"A Telugu writer whose work spoke about society and human values.",
"Kandukuri Veeresalingam":"A Telugu reformer who supported education, especially for women.",
"Gurram Jashuva":"A Telugu poet whose writing spoke about equality and human dignity.",
"Kalpana Chawla":"An astronaut whose space journey inspired students interested in science.",
"Tessy Thomas":"An Indian aerospace scientist known for work in missile technology.",
"Ritu Karidhal":"A space scientist who played an important role in India's Mars Orbiter Mission.",
"Lata Mangeshkar":"One of India's most celebrated playback singers.",
"M.S. Subbulakshmi":"A renowned Carnatic vocalist admired in India and around the world.",
"Bapu (Sattiraju Lakshminarayana)":"A celebrated Telugu artist and filmmaker known for his distinctive illustrations.",
"Verghese Kurien":"Helped transform India's dairy sector through cooperative development.",
"Baba Amte":"A humanitarian who supported people affected by leprosy and social exclusion.",
"Sindhutai Sapkal":"A social worker remembered for caring for orphaned and vulnerable children.",
"Kailash Satyarthi":"A child-rights campaigner who worked to protect children and support education.",
"Sudha Murty":"An author and philanthropist known for writing for children and supporting education.",
"Ratan Tata":"An industrialist remembered for business leadership and philanthropy.",
"Sachin Tendulkar":"A celebrated cricketer known for discipline and outstanding achievements.",
"P.V. Sindhu":"An Olympic medallist in badminton who inspires young athletes.",
"Neeraj Chopra":"An Olympic champion in javelin throw.",
"Mary Kom":"A champion boxer known for persistence and international achievements.",
"Milkha Singh":"A celebrated Indian sprinter remembered for determination."
};
function profile(p,i){const ws=wishes(),w=ws.length?ws[(i*7+3)%ws.length]:null;return{
fact:facts[p.name]||T("వారి "+p.field+" రంగంలో చేసిన కృషి ఎంతో మందికి స్ఫూర్తినిచ్చింది.","Their contribution to "+p.field+" has inspired many."),
quote:"",wish:w?(te()?w.te:w.en):T("ప్రతి రోజూ కొత్త విషయం నేర్చుకో. నీ ప్రయత్నాన్ని కొనసాగించు!","Learn something new every day. Keep making an effort.")
};}
function pictures(){const s=document.getElementById("su"),g=document.getElementById("gi");return{s:s?s.src:"",g:g?g.src:""};}
function pair(){const p=pictures();return '<div style="display:flex;justify-content:center;align-items:flex-end;gap:12px;margin:8px auto 12px">'+(p.s?'<img src="'+p.s+'" alt="Suri" style="height:116px;max-width:43%;object-fit:contain">':"")+(p.g?'<img src="'+p.g+'" alt="Giri" style="height:116px;max-width:43%;object-fit:contain">':"")+'</div>';}
function overlay(title,html,s,g,next,delay,extra){if(typeof window.openG==="function")window.openG(title);const box=document.getElementById("gb");if(!box)return;box.innerHTML=html;let done=false;const go=()=>{if(done)return;done=true;clearTimeout(window._dmbAdvanceTimer);if(window.closeG)window.closeG();if(next)next();};const b=box.querySelector("[data-dmb-continue]");if(b)b.addEventListener("click",go);if(window.say){const locale=te()?"te-IN":"en-IN";window.say(s,locale,()=>{if(extra)window.say(extra,locale,()=>window.say(g,locale,null,"giri"),"suri");else window.say(g,locale,null,"giri");},"suri");}if(delay!==0)window._dmbAdvanceTimer=setTimeout(go,delay||9500);}
window.dmbPersonProfile=function(i){const p=people()[Number(i)];if(!p)return;const x=profile(p,Number(i));let m=document.getElementById("dmb-person-modal");if(!m){m=document.createElement("div");m.id="dmb-person-modal";m.style.cssText="position:fixed;inset:0;z-index:1000;background:#143c2dcc;display:none;align-items:center;justify-content:center;padding:16px";document.body.appendChild(m);}
m.innerHTML='<section style="width:min(430px,100%);max-height:82vh;overflow:auto;background:#fff;border:2px solid #d8bd66;border-radius:22px;padding:18px;color:#234b32;text-align:center"><button type="button" data-close style="float:right;border:0;border-radius:50%;width:32px;height:32px;background:#e8f6ed;color:#174b35;font-weight:900">✕</button><div style="font-size:42px;margin-top:12px">'+esc(p.icon||"🏅")+'</div><h2>'+esc(p.name)+'</h2><b style="color:#8a6a12">'+esc(p.field)+'</b><p style="text-align:left;line-height:1.6">'+esc(x.fact)+'</p>'+(x.quote?'<blockquote style="background:#fff9e8;padding:12px;border-radius:10px">“'+esc(x.quote)+'”<small> — '+esc(p.name)+'</small></blockquote>':'')+'<div style="background:#eef8f1;border-radius:12px;padding:12px;text-align:left"><b>'+esc(T("మనకు లభించే ప్రేరణ","A thought for us"))+'</b><p>'+esc(x.wish)+'</p><small>'+esc(T("ఇది యాప్ రూపొందించిన సందేశం; ప్రముఖుల quote కాదు.","This is an original app message, not a quotation attributed to this person."))+'</small></div></section>';
m.style.display="flex";m.querySelector("[data-close]").onclick=()=>m.style.display="none";m.onclick=e=>{if(e.target===m)m.style.display="none";};};
window.dmbShowSectionCelebration=function(label,next,key){key=key||("section_"+(window._activeDay||1)+"_"+(window._activeSub||"en"));S.sectionRewards=S.sectionRewards||{};let reward=T("నీ అభ్యాసం కొనసాగుతోంది!","Keep up your learning!");if(!S.sectionRewards[key]){S.sectionRewards[key]=1;S.stars=(S.stars||0)+2;S.coins=(S.coins||0)+3;save();reward=T("⭐ +2 స్టార్లు · 🪙 +3 నాణేలు","⭐ +2 stars · 🪙 +3 coins");}
const s=T("చాలా బాగా పూర్తి చేశావు!","Excellent work! You completed this section!"),g=T("మేమిద్దరం నీకు అభినందనలు చెబుతున్నాం. ఇంకో విషయం నేర్చుకుందాం!","We are both cheering for you. Let us discover something new!");
overlay(T("విభాగం పూర్తి!","Section completed!"),'<div style="text-align:center"><div style="font-size:42px">🏅🎉</div>'+pair()+'<h3>'+esc(label)+'</h3><b>'+esc(s)+'</b><p>'+esc(reward)+'</p><button class="btn" data-dmb-continue>'+esc(T("కొనసాగించు ➜","Continue ➜"))+'</button></div>',s,g,next,10000);};
window.dmbShowDayCelebration=function(day,next){day=Number(day)||1;const list=people();S.inspirationBadges=S.inspirationBadges||{};S.dayPerson=S.dayPerson||{};let i=Number(S.dayPerson[day]);if(!Number.isInteger(i)||!list[i]){const available=list.map((_,n)=>n).filter(n=>!S.inspirationBadges[n]);i=available.length?available[Math.floor(Math.random()*available.length)]:Math.floor(Math.random()*Math.max(1,list.length));S.dayPerson[day]=i;}const p=list[i]||{name:"Indian Inspiration",field:"Learning",icon:"🌟"},x=profile(p,i);S.inspirationBadges[i]=1;if(!S.days[day])S.days[day]=1;if(!S.dayRewards[day]){S.dayRewards[day]=1;S.stars=(S.stars||0)+3;S.coins=(S.coins||0)+10;}save();
const s=T("శభాష్! ఈరోజు పనులన్నీ పూర్తి చేశావు!","Wonderful! You completed all of today's work!"),g=T("ఈరోజు నీకు ఒక ప్రేరణ బహుమతి. రేపు మళ్లీ నేర్చుకుందాం!","Here is your inspiration gift for today. Keep learning!");
const html='<div style="text-align:center"><div style="font-size:42px">🎁🏆</div>'+pair()+'<h3>'+esc(T("రోజు పూర్తి!","Day completed!"))+' · '+day+'</h3><b>'+esc(T("ఈరోజు నీ కృషి అద్భుతం!","Your effort today was wonderful!"))+'</b><p>'+esc(T("రోజు బహుమతి:","Day gift:"))+' ⭐ +3 · 🪙 +10</p><div style="padding:13px;border:1px solid #e2cc7c;border-radius:15px;background:#fff9e8"><div style="font-size:32px">'+esc(p.icon||"🏅")+'</div><b>'+esc(p.name)+'</b><small style="display:block">'+esc(p.field)+'</small><p style="text-align:left">'+esc(x.fact)+'</p>'+(x.quote?'<blockquote>“'+esc(x.quote)+'” — '+esc(p.name)+'</blockquote>':'')+'<p><b>'+esc(x.wish)+'</b></p><small>'+esc(T("ఈరోజు నీ Inspiration Badge.","Your Inspiration Badge for today."))+'</small></div><button class="btn" data-dmb-continue>'+esc(T("కొనసాగించు ➜","Continue ➜"))+'</button></div>';
const badgeVoice=te()?("ఈరోజు నీకు లభించిన బ్యాడ్జ్ "+p.name+". వారి ప్రత్యేకత "+p.field+". "+x.fact):("Your badge for today is "+p.name+". Their speciality is "+p.field+". "+x.fact);overlay(T("ఈరోజు విజయం!","Today's achievement!"),html,s,g,next,16000,badgeVoice);};

/* Profile narration: read the full verified profile and provide a replay control. */
const originalDmbPersonProfile=window.dmbPersonProfile;
window.dmbPersonProfile=function(i){
  if(typeof originalDmbPersonProfile==="function")originalDmbPersonProfile(i);
  const p=people()[Number(i)];if(!p)return;
  const x=profile(p,Number(i)),modal=document.getElementById("dmb-person-modal");
  const section=modal&&modal.querySelector("section");if(!section)return;
  const who=Math.random()<.5?"suri":"giri";
  const narration=[p.name,p.field,x.fact,T("వారి కృషి మనకు నేర్చుకోవడం, పట్టుదల, ఇతరులకు ఉపయోగపడే పనులు చేయడం ఎంత ముఖ్యమో గుర్తు చేస్తుంది.","Their work reminds us that learning, perseverance and helping others matter."),x.wish].filter(Boolean).join(". ");
  const listen=document.createElement("button");listen.type="button";listen.textContent=T("🔊 పూర్తి వివరాలు వినండి","🔊 Listen to full profile");
  listen.style.cssText="display:block;width:100%;margin-top:12px;padding:12px;border:0;border-radius:12px;background:#174b35;color:#fff;font-weight:900;cursor:pointer";
  const speakProfile=()=>{if(window.GI_MUTE)return;if(typeof window.say==="function")window.say(narration,te()?"te-IN":"en-IN",null,who);else if(typeof window.speak==="function")window.speak(narration,who);};
  listen.addEventListener("click",speakProfile);section.appendChild(listen);
  speakProfile();
};
window.sgDayPraise=function(){window.dmbShowDayCelebration(window._activeDay||1,null);};
window.advanceTask=function(){clearTimeout(window._dmbAdvanceTimer);if(!window._activeFlow){if(window.closeG)window.closeG();return;}const games=window._games||[],i=Number(window._activeGameIndex),day=Number(window._activeDay)||1,sub=window._activeSub||"en";if(Number.isInteger(i)&&i>=0&&i+1<games.length){window.closeG();setTimeout(()=>startG(i+1),260);return;}const subs=Object.keys(SUB||{}),si=subs.indexOf(sub);window.closeG();const next=()=>{if(si>=0&&si<subs.length-1){location.hash="#day/"+day+"/"+subs[si+1];return;}window.dmbShowDayCelebration(day,()=>{window._activeFlow=false;if(day<75)location.hash="#day/"+(day+1)+"/"+(subs[0]||"en");else location.hash="#days";});};window.dmbShowSectionCelebration(SUB[sub]?SUB[sub][0]:sub,next,"day_"+day+"_"+sub);};const translations=[["Learning Garden 🌳","అభ్యాస తోట 🌳"],["Home","హోమ్"],["Days","రోజులు"],["Daily","రోజువారీ"],["Choose my class","నా తరగతి ఎంచుకోండి"],["Start an activity","కార్యాచరణ ప్రారంభించండి"],["Writing practice","రాత అభ్యాసం"],["Language & sound","భాష & శబ్దం"],["Suri & Giri Help","సూరి & గిరి సహాయం"],["Mark day complete (+3 ⭐)","రోజు పూర్తి చేయండి (+3 ⭐)"],["Day completed","రోజు పూర్తయింది"],["Start Learning","నేర్చుకోవడం ప్రారంభించండి"],["Progress","ప్రగతి"],["Stars & Level","స్టార్లు & స్థాయి"],["Reward Coins","బహుమతి నాణేలు"],["Learning Streak","అభ్యాస పరంపర"],["తెలుగు తోట","Telugu Garden"],["English Capital Letters · A–Z","ఇంగ్లీష్ పెద్ద అక్షరాలు · A–Z"],["English Small Letters · a–z","ఇంగ్లీష్ చిన్న అక్షరాలు · a–z"],["Numbers · 1–100","సంఖ్యలు · 1–100"],["75 రోజుల కార్యాచరణ","75-Day Activities"],["ఆటలు & కృత్యాలు","Games & Activities"],["నేటి అంశాలు","Today's Topics"],["బహుమతులు","Rewards"],["ప్రేరణ బ్యాడ్జీలు","Inspiration Badges"],["భారత మహనీయులకు మన వందనం","Tribute to India's Great Minds"],["అచ్చులు","Vowels"],["హల్లులు","Consonants"],["అక్షరాలు దిద్దుదాం","Let's Trace Letters"],["వర్ణమాల చార్ట్","Alphabet Chart"],["గుణింతాల చార్ట్","Guninthalu Chart"]];
translations.push(
["Choose your class","మీ తరగతిని ఎంచుకోండి"],["Select Your Class","మీ తరగతిని ఎంచుకోండి"],["Class","తరగతి"],
["Start Learning","నేర్చుకోవడం ప్రారంభించండి"],["Start Learning ▶","నేర్చుకోవడం ప్రారంభించండి ▶"],["Switch Class","తరగతి మార్చండి"],
["Listen again","మళ్లీ వినండి"],["Listen Again","మళ్లీ వినండి"],["Check","సరిచూడండి"],["Hint","సూచన"],
["Next","తర్వాతి"],["Continue","కొనసాగించు"],["Continue ➜","కొనసాగించు ➜"],["Back","వెనక్కి"],["Close","మూసివేయి"],
["Correct!","సరైన సమాధానం!"],["Try again","మళ్లీ ప్రయత్నించండి"],["Well done!","శభాష్!"],
["Today's Topics","నేటి అంశాలు"],["Games & Activities","ఆటలు & కార్యాచరణలు"],["Practice Tests","అభ్యాస పరీక్షలు"],
["English Garden","ఇంగ్లీష్ తోట"],["Small Letters","చిన్న అక్షరాలు"],["Capital Letters","పెద్ద అక్షరాలు"],
["Numbers","సంఖ్యలు"],["Maths","గణితం"],["EVS","పరిసరాల విజ్ఞానం"],["Daily Quiz","రోజువారీ క్విజ్"],
["My Progress","నా ప్రగతి"],["My Rewards","నా బహుమతులు"],["Inspiration Badges","ప్రేరణ బ్యాడ్జీలు"],
["Listen to full profile","పూర్తి వివరాలు వినండి"],["A thought for us","మనకు లభించే ప్రేరణ"]
);
function applyLanguage(){
 const root=document.body;if(!root)return;
 const map=new Map();translations.forEach(p=>{map.set(te()?p[0]:p[1],te()?p[1]:p[0]);});
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(w.nextNode())nodes.push(w.currentNode);
 const pairs=[...map.entries()].sort((a,b)=>b[0].length-a[0].length);
 nodes.forEach(n=>{
  let value=n.nodeValue;
  pairs.forEach(([from,to])=>{if(from&&value.includes(from))value=value.split(from).join(to);});
  if(value!==n.nodeValue)n.nodeValue=value;
 });
}
window.dmbApplyUiLanguage=applyLanguage;window.addEventListener("hashchange",()=>setTimeout(applyLanguage,0));setTimeout(applyLanguage,0);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-person]");if(b)window.dmbPersonProfile(b.getAttribute("data-person"));});document.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const b=e.target.closest&&e.target.closest("[data-person]");if(b){e.preventDefault();window.dmbPersonProfile(b.getAttribute("data-person"));}}});
})();