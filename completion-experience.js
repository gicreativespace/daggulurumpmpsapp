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
const bilingualFacts={
"Dr. A.P.J. Abdul Kalam":{te:"డాక్టర్ ఏ.పి.జె. అబ్దుల్ కలాం భారత శాస్త్రవేత్తగా, రాష్ట్రపతిగా సేవలందించారు. విద్యార్థులు పెద్ద కలలు కనాలని, విజ్ఞానాన్ని నేర్చుకోవాలని ప్రోత్సహించారు.",en:"Dr. A.P.J. Abdul Kalam served as a scientist and President of India. He encouraged students to dream big and learn science."},
"C.V. Raman":{te:"సి.వి. రామన్ కాంతి విక్షేపణపై చేసిన పరిశోధనకు నోబెల్ బహుమతి పొందారు. ఆసక్తిగా పరిశీలించడం ఎంత ముఖ్యమో ఆయన చూపించారు.",en:"C.V. Raman received the Nobel Prize in Physics for his work on light scattering. He showed the value of curiosity and careful observation."},
"Srinivasa Ramanujan":{te:"శ్రీనివాస రామానుజన్ సంఖ్యా సిద్ధాంతంలో గొప్ప కృషి చేసిన భారత గణిత శాస్త్రవేత్త. ఆయన ఆలోచనలు గణిత ప్రపంచానికి స్ఫూర్తినిస్తున్నాయి.",en:"Srinivasa Ramanujan was an Indian mathematician known for his contributions to number theory. His ideas continue to inspire mathematicians."},
"Savitribai Phule":{te:"సావిత్రిబాయి ఫూలే బాలికల విద్యకు మార్గం చూపిన విద్యావేత్త, సంఘ సంస్కర్త. ప్రతి ఒక్కరికీ చదువు అందాలని కృషి చేశారు.",en:"Savitribai Phule was an educator and social reformer who pioneered girls’ education. She worked to make learning accessible to everyone."},
"Major Dhyan Chand":{te:"మేజర్ ధ్యాన్ చంద్ భారత హాకీకి గొప్ప క్రీడాకారుడు. నైపుణ్యం, క్రమశిక్షణ, జట్టు భావనతో యువ క్రీడాకారులకు స్ఫూర్తినిచ్చారు.",en:"Major Dhyan Chand was one of India’s great hockey players. His skill, discipline and teamwork inspired generations of young athletes."}
};
const lessons={
"Dr. A.P.J. Abdul Kalam":T("పెద్ద కలలు కను; నేర్చుకుంటూ కృషి చేయి.","Dream big, keep learning and work with dedication."),
"C.V. Raman":T("ప్రశ్నలు అడుగు; ప్రపంచం ఎలా పనిచేస్తుందో తెలుసుకో.","Ask questions and explore how the world works."),
"Srinivasa Ramanujan":T("ఆసక్తితో ఆలోచించు; ఓర్పుతో సాధన చేయి.","Think with curiosity and practise patiently."),
"Savitribai Phule":T("ప్రతి ఒక్కరికీ విద్య అందాలని కృషి చేయాలి.","Work so everyone can have access to education."),
"Major Dhyan Chand":T("క్రమశిక్షణతో సాధన చేయి; జట్టుతో కలిసి ఆడు.","Practise with discipline and play as a team.")
};
function profile(p,i){const ws=wishes(),w=ws.length?ws[(i*7+3)%ws.length]:null;return{
 fact:bilingualFacts[p.name]?(te()?bilingualFacts[p.name].te:bilingualFacts[p.name].en):(facts[p.name]||T("వారి "+p.field+" రంగంలో చేసిన కృషి ఎంతో మందికి స్ఫూర్తినిచ్చింది.","Their contribution to "+p.field+" has inspired many.")),
 lesson:lessons[p.name]||T("ఆసక్తితో నేర్చుకుంటూ నీ ప్రయత్నాన్ని కొనసాగించు.","Keep learning with curiosity and effort."),
 quote:"",wish:w?(te()?w.te:w.en):T("ప్రతి రోజూ కొత్త విషయం నేర్చుకో. నీ ప్రయత్నాన్ని కొనసాగించు!","Learn something new every day. Keep making an effort.")
};}
function pictures(){const s=document.getElementById("su"),g=document.getElementById("gi");return{s:s?s.src:"",g:g?g.src:""};}
function pair(){const p=pictures();return '<div style="display:flex;justify-content:center;align-items:flex-end;gap:12px;margin:8px auto 12px">'+(p.s?'<img src="'+p.s+'" alt="Suri" style="height:116px;max-width:43%;object-fit:contain">':"")+(p.g?'<img src="'+p.g+'" alt="Giri" style="height:116px;max-width:43%;object-fit:contain">':"")+'</div>';}
function overlay(title,html,s,g,next,delay,extra){
 if(typeof window.openG==="function")window.openG(title);
 const box=document.getElementById("gb");if(!box)return;box.innerHTML=html;let done=false;
 const go=()=>{if(done)return;done=true;clearTimeout(window._dmbAdvanceTimer);if(window.closeG)window.closeG();if(next)next();};
 const b=box.querySelector("[data-dmb-continue]");if(b)b.addEventListener("click",go);
 const locale=te()?"te-IN":"en-IN";
 if(typeof window.dmbPickMascotDialogue==="function"){
   s=window.dmbPickMascotDialogue("completion",locale,"suri");
   g=window.dmbPickMascotDialogue("completion",locale,"giri");
 }
 const afterG=()=>{window._dmbAdvanceTimer=setTimeout(go,750);};
 const speakG=()=>{if(typeof window.say==="function")window.say(g,locale,afterG,"giri");else afterG();};
 if(typeof window.say==="function")window.say(s,locale,()=>{if(extra)window.say(extra,locale,speakG,"suri");else speakG();},"suri");
 else window._dmbAdvanceTimer=setTimeout(go,1800);
 // Safety watchdog only; normal advancement waits for the complete praise narration.
 if(delay!==0)window._dmbAdvanceTimer=setTimeout(go,60000);
}
window.dmbPersonProfile=function(i){const p=people()[Number(i)];if(!p)return;const x=profile(p,Number(i));let m=document.getElementById("dmb-person-modal");if(!m){m=document.createElement("div");m.id="dmb-person-modal";m.style.cssText="position:fixed;inset:0;z-index:1000;background:#143c2dcc;display:none;align-items:center;justify-content:center;padding:16px";document.body.appendChild(m);}
const portrait=p.image?'<div style="position:relative;width:112px;height:128px;margin:10px auto 5px;border-radius:15px;background:#eef8f1;display:flex;align-items:center;justify-content:center"><span style="font-size:42px">'+esc(p.icon||"🏅")+'</span><img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" crossorigin="anonymous" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:15px" onerror="this.style.display=&quot;none&quot;"></div>':'<div style="font-size:42px;margin-top:12px">'+esc(p.icon||"🏅")+'</div>';
m.innerHTML='<section style="width:min(430px,100%);max-height:82vh;overflow:auto;background:#fff;border:2px solid #d8bd66;border-radius:22px;padding:18px;color:#234b32;text-align:center"><button type="button" data-close style="float:right;border:0;border-radius:50%;width:32px;height:32px;background:#e8f6ed;color:#174b35;font-weight:900">✕</button>'+portrait+'<h2>'+esc(p.name)+'</h2><b style="color:#8a6a12">'+esc(p.field)+'</b><p style="text-align:left;line-height:1.6">'+esc(x.fact)+'</p><div style="background:#eef8f1;border-radius:12px;padding:12px;text-align:left"><b>'+esc(T("వారి నుంచి నేర్చుకోవాల్సింది","What we can learn"))+'</b><p>'+esc(x.lesson)+'</p><b>'+esc(T("మనకు లభించే ప్రేరణ","A thought for us"))+'</b><p>'+esc(x.wish)+'</p><small>'+esc(p.imageCredit||"")+'</small><small style="display:block">'+esc(T("ఇది యాప్ రూపొందించిన ప్రోత్సాహక సందేశం; ప్రముఖుల quote కాదు.","This is an original app message, not a quotation attributed to this person."))+'</small></div></section>';
m.style.display="flex";m.querySelector("[data-close]").onclick=()=>m.style.display="none";m.onclick=e=>{if(e.target===m)m.style.display="none";};};
window.dmbShowDailyMedal=function(key,score){
 key=String(key||"");S.dailyMedals=S.dailyMedals||{};if(!key||S.dailyMedals[key])return false;clearTimeout(window._dailyAdvanceTimer);setTimeout(()=>clearTimeout(window._dailyAdvanceTimer),0);
 const list=people(),featured=list.map((p,index)=>({p,index})).filter(x=>x.p.image),seed=Number(key.replace(/\D/g,""))||1;
 const selected=featured.length?featured[seed%featured.length]:{p:list[seed%Math.max(1,list.length)],index:seed%Math.max(1,list.length)};
 const p=selected.p||{name:"Learning Champion",field:"Learning",icon:"🏅"},i=selected.index||0,x=profile(p,i);
 S.dailyMedals[key]={earned:true,personIndex:i,score:Number(score)||0,date:key};S.inspirationBadges=S.inspirationBadges||{};S.inspirationBadges[i]=1;save();
 let m=document.getElementById("dmb-daily-medal-modal");if(!m){m=document.createElement("div");m.id="dmb-daily-medal-modal";m.style.cssText="position:fixed;inset:0;z-index:1100;background:#143c2ddd;display:none;align-items:center;justify-content:center;padding:14px";document.body.appendChild(m);}
 const portrait=p.image?'<div style="position:relative;width:104px;height:118px;margin:8px auto;border-radius:15px;background:#eef8f1;display:flex;align-items:center;justify-content:center"><span style="font-size:44px">'+esc(p.icon||"🏅")+'</span><img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" crossorigin="anonymous" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:15px" onerror="this.style.display=&quot;none&quot;"></div>':'<div style="font-size:44px">'+esc(p.icon||"🏅")+'</div>';
 const t=T("అభినందనలు!","Congratulations!"),subtitle=T("ఈరోజు నీ విజయ పతకం నీదే!","Your medal for today is yours!");
 m.innerHTML='<section style="width:min(430px,100%);max-height:88vh;overflow:auto;background:#fff;border:2px solid #d8bd66;border-radius:24px;padding:17px;color:#234b32;text-align:center"><button type="button" data-close style="float:right;border:0;border-radius:50%;width:32px;height:32px;background:#e8f6ed;color:#174b35;font-weight:900">✕</button><div style="font-size:38px;margin:8px auto 3px">🏅</div><div style="font-size:24px;font-weight:1000;color:#176b3a">100%</div><h2>'+esc(t)+'</h2><b>'+esc(subtitle)+'</b>'+portrait+'<h3>'+esc(p.name)+'</h3><small>'+esc(p.field)+'</small><p style="text-align:left;line-height:1.55">'+esc(x.fact)+'</p><div style="background:#eef8f1;border-radius:12px;padding:12px;text-align:left"><b>'+esc(T("వారి నుంచి నేర్చుకోవాల్సింది","What we can learn"))+'</b><p>'+esc(x.lesson)+'</p><b>'+esc(T("ఈరోజు నీ ప్రేరణ","Your thought for today"))+'</b><p>'+esc(x.wish)+'</p><small>'+esc(p.imageCredit||"")+'</small></div><button type="button" data-close style="margin-top:13px;width:100%;padding:12px;border:0;border-radius:12px;background:#176b3a;color:#fff;font-weight:900">'+esc(T("సరే","Continue"))+'</button></section>';
 m.style.display="flex";m.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>m.style.display="none");m.onclick=e=>{if(e.target===m)m.style.display="none";};const status=document.getElementById("daily-medal-status");if(status)status.textContent=T("ఈరోజు విజయ పతకం పొందారు!","Today’s medal earned!");
 const voice=typeof window.dmbPickMascotDialogue==="function"?window.dmbPickMascotDialogue("medal",te()?"te-IN":"en-IN","suri"):(te()?"అభినందనలు! ఈరోజు నీ విజయ పతకం నీదే!":"Congratulations! You earned today's medal!");if(typeof window.say==="function")window.say(voice,te()?"te-IN":"en-IN",null,"suri");return true;
};

window.dmbShowSectionCelebration=function(label,next,key){key=key||("section_"+(window._activeDay||1)+"_"+(window._activeSub||"en"));S.sectionRewards=S.sectionRewards||{};let reward=T("నీ అభ్యాసం కొనసాగుతోంది!","Keep up your learning!");if(!S.sectionRewards[key]){S.sectionRewards[key]=1;S.stars=(S.stars||0)+2;S.coins=(S.coins||0)+3;save();reward=T("⭐ +2 స్టార్లు · 🪙 +3 నాణేలు","⭐ +2 stars · 🪙 +3 coins");}
const s=T("శభాష్! చాలా బాగా చేశావు!","Well done! Great work!"),g=T("సూపర్! ఇంకో విషయం నేర్చుకుందాం!","Super! Let’s learn one more thing!");
overlay(T("విభాగం పూర్తి!","Section completed!"),'<div style="text-align:center"><div style="font-size:42px">🏅🎉</div>'+pair()+'<h3>'+esc(label)+'</h3><b>'+esc(s)+'</b><p>'+esc(reward)+'</p><button class="btn" data-dmb-continue>'+esc(T("కొనసాగించు ➜","Continue ➜"))+'</button></div>',s,g,next,10000);};
window.dmbShowDayCelebration=function(day,next){day=Number(day)||1;const list=people();S.inspirationBadges=S.inspirationBadges||{};S.dayPerson=S.dayPerson||{};let i=Number(S.dayPerson[day]);if(!Number.isInteger(i)||!list[i]){const available=list.map((_,n)=>n).filter(n=>!S.inspirationBadges[n]);i=available.length?available[Math.floor(Math.random()*available.length)]:Math.floor(Math.random()*Math.max(1,list.length));S.dayPerson[day]=i;}const p=list[i]||{name:"Indian Inspiration",field:"Learning",icon:"🌟"},x=profile(p,i);S.inspirationBadges[i]=1;if(!S.days[day])S.days[day]=1;if(!S.dayRewards[day]){S.dayRewards[day]=1;S.stars=(S.stars||0)+3;S.coins=(S.coins||0)+10;}save();
const s=T("అభినందనలు! ఈరోజు పనులు పూర్తయ్యాయి!","Congratulations! Today’s work is complete!"),g=T("భలే చేశావు! రేపు మళ్లీ కలుద్దాం!","Great work! See you tomorrow!");
const html='<div style="text-align:center"><div style="font-size:42px">🎁🏆</div>'+pair()+'<h3>'+esc(T("రోజు పూర్తి!","Day completed!"))+' · '+day+'</h3><b>'+esc(T("ఈరోజు నీ కృషి అద్భుతం!","Your effort today was wonderful!"))+'</b><p>'+esc(T("రోజు బహుమతి:","Day gift:"))+' ⭐ +3 · 🪙 +10</p><div style="padding:13px;border:1px solid #e2cc7c;border-radius:15px;background:#fff9e8"><div style="font-size:32px">'+esc(p.icon||"🏅")+'</div><b>'+esc(p.name)+'</b><small style="display:block">'+esc(p.field)+'</small><p style="text-align:left">'+esc(x.fact)+'</p>'+(x.quote?'<blockquote>“'+esc(x.quote)+'” — '+esc(p.name)+'</blockquote>':'')+'<p><b>'+esc(x.wish)+'</b></p><small>'+esc(T("ఈరోజు నీ Inspiration Badge.","Your Inspiration Badge for today."))+'</small></div><button class="btn" data-dmb-continue>'+esc(T("కొనసాగించు ➜","Continue ➜"))+'</button></div>';
const badgeVoice=te()?"ఈరోజు నీ విజయ పతకం నీదే!":"You earned today’s medal!";overlay(T("ఈరోజు విజయం!","Today's achievement!"),html,s,g,next,16000,badgeVoice);};

/* Profile narration: read the full verified profile and provide a replay control. */
const originalDmbPersonProfile=window.dmbPersonProfile;
window.dmbPersonProfile=function(i){
  if(typeof originalDmbPersonProfile==="function")originalDmbPersonProfile(i);
  const p=people()[Number(i)];if(!p)return;
  const x=profile(p,Number(i)),modal=document.getElementById("dmb-person-modal");
  const section=modal&&modal.querySelector("section");if(!section)return;
  const who=Math.random()<.5?"suri":"giri";
  const narration=[p.name,x.fact,x.lesson,x.wish].filter(Boolean).join(". ");
  const listen=document.createElement("button");listen.type="button";listen.textContent=T("🔊 పూర్తి వివరాలు వినండి","🔊 Listen to full profile");
  listen.style.cssText="display:block;width:100%;margin-top:12px;padding:12px;border:0;border-radius:12px;background:#174b35;color:#fff;font-weight:900;cursor:pointer";
  const speakProfile=()=>{if(window.GI_MUTE)return;if(typeof window.say==="function")window.say(narration,te()?"te-IN":"en-IN",null,who);else if(typeof window.speak==="function")window.speak(narration,who);};
  listen.addEventListener("click",speakProfile);section.appendChild(listen);if(typeof window.say==="function")window.say(T("ఈ వ్యక్తి నుంచి ఒక మంచి విషయం నేర్చుకుందాం!","Let’s learn one good lesson from this person!"),te()?"te-IN":"en-IN",null,who);
};
window.sgDayPraise=function(){window.dmbShowDayCelebration(window._activeDay||1,null);};
window.advanceTask=function(){window._dmbTaskAdvanced=true;clearTimeout(window._dmbAdvanceTimer);if(!window._activeFlow){if(window.closeG)window.closeG();return;}const games=window._games||[],i=Number(window._activeGameIndex),day=Number(window._activeDay)||1,sub=window._activeSub||"en";if(Number.isInteger(i)&&i>=0&&i+1<games.length){window.closeG();setTimeout(()=>startG(i+1),260);return;}const subs=Object.keys(SUB||{}),si=subs.indexOf(sub);window.closeG();const next=()=>{if(si>=0&&si<subs.length-1){location.hash="#day/"+day+"/"+subs[si+1];return;}window.dmbShowDayCelebration(day,()=>{window._activeFlow=false;if(day<75)location.hash="#day/"+(day+1)+"/"+(subs[0]||"en");else location.hash="#days";});};window.dmbShowSectionCelebration(SUB[sub]?SUB[sub][0]:sub,next,"day_"+day+"_"+sub);};const translations=[
["Learning Garden 🌳","అభ్యాస తోట 🌳"],["Home","ప్రధాన పేజీ"],["Days","రోజులు"],["Daily","రోజువారీ"],["Choose my class","నా తరగతిని ఎంచుకోండి"],["Start an activity","అభ్యాసాన్ని ప్రారంభించండి"],["Writing practice","రాత అభ్యాసం"],["Language & sound","భాష మరియు ఉచ్చారణ"],["Suri & Giri Help","సూరి, గిరి సహాయం"],["Mark day complete (+3 ⭐)","రోజును పూర్తి చేయండి (+3 ⭐)"],["Day completed","రోజు పూర్తయింది"],["Start Learning","నేర్చుకోవడం ప్రారంభించండి"],["Progress","ప్రగతి"],["Stars & Level","నక్షత్రాలు, స్థాయి"],["Reward Coins","బహుమతి నాణేలు"],["Learning Streak","నిరంతర అభ్యాసం"],["Telugu Garden","తెలుగు తోట"],["English Capital Letters · A–Z","ఆంగ్ల పెద్ద అక్షరాలు · A–Z"],["English Small Letters · a–z","ఆంగ్ల చిన్న అక్షరాలు · a–z"],["Numbers · 1–100","సంఖ్యలు · 1–100"],["75-Day Activities","75 రోజుల అభ్యాసాలు"],["Games & Activities","ఆటలు, అభ్యాసాలు"],["Today's Topics","నేటి అంశాలు"],["Rewards","బహుమతులు"],["Inspiration Badges","ప్రేరణ గుర్తులు"],["Tribute to India's Great Minds","భారత మహనీయులకు వందనం"],["Vowels","అచ్చులు"],["Consonants","హల్లులు"],["Let's Trace Letters","అక్షరాలు దిద్దుదాం"],["Alphabet Chart","వర్ణమాల పట్టిక"],["Guninthalu Chart","గుణింతాల పట్టిక"],
["Choose your class","మీ తరగతిని ఎంచుకోండి"],["Choose your class","మీ తరగతిని ఎంచుకోండి"],["Class","తరగతి"],["Start Learning ▶","నేర్చుకోవడం ప్రారంభించండి ▶"],["Switch Class","తరగతి మార్చండి"],["Listen again","మళ్లీ వినండి"],["Listen again","మళ్లీ వినండి"],["Check","సరిచూడండి"],["Hint","సూచన"],["Next","తర్వాతి"],["Continue","కొనసాగించండి"],["Continue ➜","కొనసాగించండి ➜"],["Back","వెనక్కి"],["Close","మూసివేయండి"],["Correct!","సరైన సమాధానం!"],["Try again","మళ్లీ ప్రయత్నించండి"],["Well done!","చాలా బాగా చేశారు!"],["Practice Tests","అభ్యాస పరీక్షలు"],["English Garden","ఆంగ్ల తోట"],["Small Letters","చిన్న అక్షరాలు"],["Capital Letters","పెద్ద అక్షరాలు"],["Numbers","సంఖ్యలు"],["Maths","గణితం"],["EVS","పరిసరాల విజ్ఞానం"],["Daily Quiz","రోజువారీ ప్రశ్నావళి"],["My Progress","నా ప్రగతి"],["My Rewards","నా బహుమతులు"],["Listen to full profile","పూర్తి వివరాలు వినండి"],["A thought for us","మనకు ఒక మంచి ఆలోచన"],
["Today's achievement!","ఈరోజు సాధన!"],["A little inspiration","చిన్న ప్రేరణ"],["Moving to the next activity…","తర్వాతి అభ్యాసానికి వెళ్తున్నాం…"],["Next activity","తర్వాతి అభ్యాసం"],["Play again","మళ్లీ ఆడండి"],["Read and say the word.","పదాన్ని చదివి పలకండి."],["Read this Telugu word: ","ఈ తెలుగు పదాన్ని చదవండి: "],["Telugu Word of the Day","నేటి తెలుగు పదం"],["English Word of the Day","నేటి ఆంగ్ల పదం"],["Language & Number Skills","భాషా, సంఖ్యా నైపుణ్యాలు"],["Planet Earth","భూమి గ్రహం"],["Hygiene & Health","పరిశుభ్రత, ఆరోగ్యం"],["Wash hands with soap before eating and brush teeth twice daily.","భోజనానికి ముందు సబ్బుతో చేతులు కడుక్కోండి. రోజుకు రెండుసార్లు పళ్లు తోముకోండి."],
["Start 60s Timer","60 సెకన్ల సమయాన్ని ప్రారంభించండి"],["Time Up!","సమయం పూర్తైంది!"],["I have finished","నేను పూర్తి చేశాను"],["Reset","మళ్లీ ప్రారంభించండి"],["Submit","సమర్పించండి"],["Try once more","మరోసారి ప్రయత్నించండి"],["Add more money","మరింత డబ్బు జోడించండి"],["Too much! Try again","ఎక్కువైంది! మళ్లీ ప్రయత్నించండి"],["Correct! ₹","సరైంది! ₹"],["Make rupees ","రూపాయలు తయారు చేయండి: "],["Story","కథ"],["Play Questions ▶","ప్రశ్నలను ప్రారంభించండి ▶"],["Listen to the story","కథ వినండి"],["Read the question carefully.","ప్రశ్నను జాగ్రత్తగా చదవండి."],["Choose the correct answer.","సరైన సమాధానాన్ని ఎంచుకోండి."],["Your answer","మీ సమాధానం"],["Score","పాయింట్లు"],["Level","స్థాయి"],["Day","రోజు"],["Month","నెల"],["Today","ఈరోజు"],["Yesterday","నిన్న"],["Tomorrow","రేపు"],["Completed","పూర్తయింది"],["Pending","ఇంకా పూర్తి కాలేదు"],["Locked","తాళం వేసి ఉంది"],["Unlocked","అందుబాటులోకి వచ్చింది"],["No activities available","ప్రస్తుతం అభ్యాసాలు అందుబాటులో లేవు"],["Select a subject","ఒక విషయాన్ని ఎంచుకోండి"],["Telugu","తెలుగు"],["English","ఆంగ్లం"],["Science","విజ్ఞాన శాస్త్రం"],["Mathematics","గణిత శాస్త్రం"],["Environmental Studies","పరిసరాల అధ్యయనం"],["Reading","చదవడం"],["Writing","రాయడం"],["Listening","వినడం"],["Speaking","మాట్లాడడం"],["Picture Reading","చిత్ర పఠనం"],["Number Practice","సంఖ్యల అభ్యాసం"],["Letter Practice","అక్షరాల అభ్యాసం"],["Daily Questions","రోజువారీ ప్రశ్నలు"],["Today's Fact","నేటి విశేషం"],["Daily Mission","నేటి లక్ష్యం"],["Weekly Mission","ఈ వారం లక్ష్యం"],["Knowledge Card","జ్ఞాన కార్డు"],["Reward","బహుమతి"],["Badge","గుర్తింపు చిహ్నం"],["Streak","వరుస దినాలు"],["Coins","నాణేలు"],["Stars","నక్షత్రాలు"],["Congratulations!","అభినందనలు!"],["Keep trying!","ప్రయత్నం కొనసాగించండి!"],["Great effort!","చక్కని ప్రయత్నం!"],["You can do it!","నీవు చేయగలవు!"],["Let's learn together!","కలిసి నేర్చుకుందాం!"],["Welcome, children!","స్వాగతం పిల్లలూ!"],["Choose a class to continue.","కొనసాగించడానికి ఒక తరగతిని ఎంచుకోండి."],["Your selected class is saved on this device.","మీరు ఎంచుకున్న తరగతి ఈ పరికరంలో భద్రపరచబడుతుంది."],["You can switch it later.","తర్వాత అవసరమైతే తరగతిని మార్చుకోవచ్చు."],["Read the instructions and complete the activity.","సూచనలను చదివి అభ్యాసాన్ని పూర్తి చేయండి."],["Use the hint if you need help.","సహాయం అవసరమైతే సూచనను చూడండి."],["Tap to continue","కొనసాగించడానికి తాకండి"],["Tap to listen","వినేందుకు నొక్కండి"],["Listen","వినండి"],["Got it","అర్థమైంది"],["Home page","ప్రధాన తెర"],["Learning activities","అభ్యాసాలు"],["Skill Arena","నైపుణ్యాల ఆటస్థలం"],["Inspiration","ప్రేరణ"],["Profile","నా వివరాలు"],["Read more","మరింత చదవండి"],["View all","అన్నీ చూడండి"],["Show more","మరిన్ని చూపించండి"],["No data found","సమాచారం లభించలేదు"],["Please try again","దయచేసి మళ్లీ ప్రయత్నించండి"]
];const mixedTranslations=[
["ఆట (Gamification)","ఆటల ద్వారా అభ్యాసం","Gamification"],
["Number Comparison – Jar Poster పరిచయం (0–5)","సంఖ్యలను పోల్చడం – జార్ల ఆట పరిచయం (0–5)","Number Comparison – Jar Game Introduction (0–5)"],
["అక్షరం/పదాన్ని చూసి పలకాలి; tracing లేదా copy చేయాలి.","అక్షరం లేదా పదాన్ని చూసి పలకాలి; గీతపై రాయాలి లేదా నకలు చేయాలి.","Say the letter or word; trace or copy it."],
["అక్షరం/ఒక పదం tracing లేదా copy.","అక్షరం లేదా పదాన్ని గీతపై రాయడం లేదా నకలు చేయడం.","Trace or copy a letter or word."],
["జతలను కనుగొనండి – Find the pairs","జతలను కనుగొనండి","Find the pairs"],
["Moves: ","కదలికలు: ","Moves: "],
["అక్షర కార్డులతో పదం కట్టండి – Build the word","అక్షర కార్డులతో పదాన్ని కట్టండి","Build the word using letter cards"],
["ఈ బొమ్మ ఏ అక్షరంతో మొదలవుతుంది? Which letter?","ఈ బొమ్మ ఏ అక్షరంతో మొదలవుతుంది?","Which letter does this picture begin with?"],
["ఏ సంఖ్య పెద్దది? Which is greater?","ఏ సంఖ్య పెద్దది?","Which number is greater?"],
["ఏ సంఖ్య చిన్నది? Which is smaller?","ఏ సంఖ్య చిన్నది?","Which number is smaller?"],
["తరువాత (After)","తర్వాత","After"],
["ముందు (Before)","ముందు","Before"],
["పదులు ఎన్ని? How many tens?","పదులు ఎన్ని?","How many tens?"],
["ఒకట్లు ఎన్ని? How many ones?","ఒకట్లు ఎన్ని?","How many ones?"],
["నా సంఖ్యను కట్టు (T/O)","నా సంఖ్యను నిర్మించు (పదులు/ఒకట్లు)","Build my number (Tens/Ones)"],
["10 చేయి (Make 10)","పదిని తయారు చేయి","Make 10"],
["Number line","సంఖ్యా రేఖ","Number line"],
["Which has more ones?","ఏ సంఖ్యలో ఒకట్లు ఎక్కువ?","Which number has more ones?"],
["Jar Poster – ఎక్కువ→తక్కువ ☁️","డబ్బాల ఆట – ఎక్కువ నుంచి తక్కువకు ☁️","Jar Game – Highest to Lowest ☁️"],
["Jar Poster – ఏ జార్‌లో ఎక్కువ? ⛰️","ఏ డబ్బాలో ఎక్కువ ఉన్నాయి? ⛰️","Jar Game – Which jar has more? ⛰️"],
["Stream (0–49 ⭐)","సెలయేరు (0–49 ⭐)","Stream (0–49 ⭐)"],
["Mountain (50+ ⭐)","పర్వతం (50+ ⭐)","Mountain (50+ ⭐)"],
["Sky (150+ ⭐)","ఆకాశం (150+ ⭐)","Sky (150+ ⭐)"],
["మీ ప్రస్తుత స్థాయి (Current Level)","మీ ప్రస్తుత స్థాయి","Your Current Level"],
["Skill Arena – ఎప్పుడైనా ఆడండి","నైపుణ్యాల ఆటస్థలం – ఎప్పుడైనా ఆడండి","Skill Arena – Play Anytime"],
["60s English ORF","60 సెకన్ల ఆంగ్ల ధారాళ పఠనం","60-Second English Oral Reading Fluency"],
["వేగంగా చదవడం (WCPM)","నిమిషానికి సరిగ్గా చదివిన పదాలు","Words Correct Per Minute"],
["Tables 2–10 Blitz","2–10 ఎక్కాల వేగపు ఆట","Tables 2–10 Speed Game"],
["కరెన్సీ నోట్ల లెక్కలు","నోట్లను లెక్కించడం","Counting Currency Notes"],
["8 పద్ధతుల రీడింగ్","చదవడానికి 8 పద్ధతులు","8 Reading Modes"],
["Story Quizzes","కథ ఆధారిత ప్రశ్నలు","Story Quizzes"],
["75-Day G-FLN Programme","75 రోజుల జి-ఎఫ్‌ఎల్‌ఎన్ కార్యక్రమం","75-Day G-FLN Programme"],
["Start Day","రోజును ప్రారంభించండి","Start Day"],
["Day","రోజు","Day"],
["Day ","రోజు ","Day "],
    ["added","జోడించబడింది","Added"],
["coins","నాణేలు","Coins"],
["day streak","వరుస అభ్యాస దినాలు","Day Streak"],
["Learning Garden","అభ్యాస తోట","Learning Garden"],
["Capital","పెద్ద అక్షరాలు","Capital Letters"],
["Small","చిన్న అక్షరాలు","Small Letters"],
["English ORF","ఆంగ్ల ధారాళ పఠనం","English Oral Reading Fluency"],
["లెక్కించి సరైన spelling ఎంచుకోండి","లెక్కించి సరైన అక్షరక్రమాన్ని ఎంచుకోండి","Count and choose the correct spelling."],
["🔊 విని సరైన spelling ఎంచుకోండి","🔊 విని సరైన అక్షరక్రమాన్ని ఎంచుకోండి","🔊 Listen and choose the correct spelling."],
["అక్షరాలతో number spelling కట్టండి","అక్షరాలతో సంఖ్య పేరును కట్టండి","Build the number name using letters."],
["ఏది పెద్ద సంఖ్య? Which is greater?","ఏ సంఖ్య పెద్దది?","Which number is greater?"],
["సంఖ్యా రేఖ (Number line","సంఖ్యా రేఖ (","Number line ("],
["సెలయేరు Stream (0–49 ⭐)","సెలయేరు (0–49 ⭐)","Stream (0–49 ⭐)"],
["పర్వతం Mountain (50+ ⭐)","పర్వతం (50+ ⭐)","Mountain (50+ ⭐)"],
["ఆకాశం Sky (150+ ⭐)","ఆకాశం (150+ ⭐)","Sky (150+ ⭐)"],
["60s తెలుగు పఠనం","60 సెకన్ల తెలుగు పఠనం","60-Second Telugu Reading"],
["ORF","ధారాళ పఠనం","Oral Reading Fluency"],
["WCPM","నిమిషానికి సరిగ్గా చదివిన పదాలు","Words Correct Per Minute"],
["Tables 2–10 Blitz","2–10 ఎక్కాల వేగపు ఆట","Tables 2–10 Speed Game"],
["Business Game","వ్యాపార లెక్కల ఆట","Business Game"],
["Currency Shop","కరెన్సీ దుకాణం","Currency Shop"],
["Time up! శభాష్","సమయం పూర్తైంది! చాలా బాగా చేశారు!","Time is up! Well done!"],
["శభాష్! చాలా బాగా చదివావు","చాలా బాగా చదివావు!","You read very well!"],
["శభాష్!","చాలా బాగా చేశారు!","Well done!"],
["Correct!","సరైన సమాధానం!","Correct!"],
["Take away","తీసివేత ఆట","Take Away"],
["Flash add","వేగంగా కూడిక చేయండి","Flash Addition"],
["Picture Addition","బొమ్మలతో కూడిక","Picture Addition"],
["Subtraction","తీసివేత","Subtraction"],
["Vertical sums","నిలువు కూడికలు","Vertical Addition"],
["Place value blocks","స్థాన విలువ బ్లాకులు","Place Value Blocks"],
["Find & Move","కనుగొని కదలండి","Find & Move"],
["ORF","ధారాళ పఠనం","Oral Reading Fluency"]
,
["వర్ణమాల X/Z పద్ధతులు, అక్షరాన్ని పట్టుకోండి","వర్ణమాల అభ్యాస పద్ధతులు – అక్షరాన్ని పట్టుకోండి","Alphabet Practice Modes – Catch the Letter"],
["గుణింతాలు X/Z పద్ధతులు, పదాలతో వాక్యాలు","గుణింతాల అభ్యాస పద్ధతులు – పదాలతో వాక్యాలు","Guninthalu Practice Modes – Words and Sentences"],
["X/Z చార్ట్ రీడింగ్, నా అక్షరాల జోడి","పట్టిక చదవడం – నా అక్షరాల జోడీ","Chart Reading – Match My Letters"],
["X/Z గుణింతాలు, నేను చూశాను","గుణింతాల అభ్యాసం – నేను చూశాను","Guninthalu Practice – I Spotted It"],
["ప్రయాణం & Skill Arena","ప్రయాణం, నైపుణ్యాల ఆటస్థలం","Journey & Skill Arena"],
["🏔️ ప్రయాణం & Skill Arena","🏔️ ప్రయాణం, నైపుణ్యాల ఆటస్థలం","🏔️ Journey & Skill Arena"],
["Practice Paper Set-","అభ్యాస ప్రశ్నాపత్రం -","Practice Paper Set -"],
["అన్ని ఆటలు పూర్తి చేసి +5 ⭐ పొందండి!","అన్ని ఆటలను పూర్తి చేసి +5 ⭐ పొందండి!","Complete all games and earn +5 ⭐!"],
["తాకితే వినిపిస్తుంది","తాకితే శబ్దం వినిపిస్తుంది","Tap to hear"],
["ఏ అక్షరం తాకినా వినిపిస్తుంది!","ఏ అక్షరాన్ని తాకినా దాని ఉచ్చారణ వినిపిస్తుంది!","Tap any letter to hear its pronunciation!"],
["ఎడమ–కుడి","ఎడమ నుంచి కుడికి","Left to Right"],
["కుడి–ఎడమ","కుడి నుంచి ఎడమకు","Right to Left"],
["విడిచి విడిచి","విరామాలతో","In Gaps"],
["అక్కడక్కడ","వేర్వేరు స్థానాల్లో","Random Positions"],
["T/O","పదులు, ఒకట్లు","Tens and Ones"],
["Gamification","ఆటల ద్వారా అభ్యాసం","Gamification"],
["WCPM","నిమిషానికి సరిగ్గా చదివిన పదాలు","Words Correct Per Minute"],
["FLN","ప్రాథమిక అక్షరాస్యత, సంఖ్యా పరిజ్ఞానం","Foundational Literacy and Numeracy"],
["G-FLN","గోదావరి ప్రాథమిక అక్షరాస్యత, సంఖ్యా పరిజ్ఞానం","Godavari Foundational Literacy and Numeracy"],
["Suri & Giri","సూరి, గిరి","Suri & Giri"],
["English word","ఆంగ్ల పదం","English word"],
["English letters","ఆంగ్ల అక్షరాలు","English letters"],
["number spelling","సంఖ్య పేరు","number name"],
["spelling","అక్షరక్రమం","spelling"],
["copy","నకలు రాయడం","copy"],
["tracing","గీతపై రాయడం","tracing"],
["బిజినెస్ గేమ్","వ్యాపార లెక్కల ఆట","Business Game"],
["ఎక్కాల వేగం","2–10 ఎక్కాల వేగపు ఆట","Tables 2–10 Speed Game"],
["ధారాళ పఠన సాధన","ధారాళ పఠన సాధన","Oral Reading Fluency Practice"],
["8 పద్ధతుల రీడింగ్","చదవడానికి 8 పద్ధతులు","8 Reading Modes"],
["వర్ణమాల చార్ట్","వర్ణమాల పట్టిక","Alphabet Chart"],
["గుణింతాల చార్ట్","గుణింతాల పట్టిక","Guninthalu Chart"],
["📚 కథల పెట్టె (Story Quizzes)","📚 కథల పెట్టె","📚 Story Quizzes"],
["👆 ఏ అక్షరం తాకినా వినిపిస్తుంది!","👆 ఏ అక్షరాన్ని తాకినా దాని ఉచ్చారణ వినిపిస్తుంది!","👆 Tap any letter to hear its pronunciation!"],
["Sky: క్క / చ్చ / జ్జ","ఆకాశం: క్క / చ్చ / జ్జ","Sky: క్క / చ్చ / జ్జ"],
["Practice Paper Set-","అభ్యాస ప్రశ్నాపత్రం -","Practice Paper Set -"],
["Jar Poster 0–5 – తాకుతూ లెక్కిద్దాం","డబ్బాల ఆట 0–5 – తాకుతూ లెక్కిద్దాం","Jar Game 0–5 – Tap and Count"],

["All the best!","శుభాకాంక్షలు!","All the best!"],
["learning activities","అభ్యాసాలు","learning activities"],
["activity ","అభ్యాసం ","activity "],
["challenges","సవాళ్లు","challenges"],
["Class ","తరగతి ","Class "],

];
function buildLanguageMap(){
 const englishMode=!te(),map=new Map();
 translations.forEach(pair=>{
  const from=englishMode?pair[1]:pair[0],to=englishMode?pair[0]:pair[1];
  if(from&&to)map.set(from,to);
 });
 mixedTranslations.forEach(pair=>{
  if(pair[0])map.set(pair[0],englishMode?pair[2]:pair[1]);
  const from=englishMode?pair[1]:pair[2],to=englishMode?pair[2]:pair[1];
  if(from&&to)map.set(from,to);
 });
 return [...map.entries()].sort((a,b)=>b[0].length-a[0].length);
}
function translateUiValue(value,pairs){
 const raw=String(value??"");
 const leading=raw.match(/^\\s*/)?.[0]||"",trailing=raw.match(/\\s*$/)?.[0]||"";
 const core=raw.slice(leading.length,raw.length-trailing.length);
 for(const [from,to] of pairs){
  if(core===from)return leading+to+trailing;
  // Only explicitly marked prefix entries (ending in a space) may translate dynamic values.
  if(from.endsWith(" ")&&core.startsWith(from))return leading+to+core.slice(from.length)+trailing;
 }
 return raw;
}
function applyLanguage(){
 const root=document.body;if(!root)return;
 const englishMode=!te();
 document.documentElement.lang=englishMode?"en":"te";
 const pairs=buildLanguageMap();
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
  acceptNode(node){
   const parent=node.parentElement;
   if(!parent||parent.closest("script,style,noscript,textarea,code,pre,[data-no-translate]"))return NodeFilter.FILTER_REJECT;
   return NodeFilter.FILTER_ACCEPT;
  }
 });
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{
  const next=translateUiValue(node.nodeValue,pairs);
  if(next!==node.nodeValue)node.nodeValue=next;
 });
 const attrs=["placeholder","title","aria-label","alt"];
 root.querySelectorAll("*").forEach(el=>attrs.forEach(attr=>{
  if(el.hasAttribute(attr)){
   const oldValue=el.getAttribute(attr),next=translateUiValue(oldValue,pairs);
   if(next!==oldValue)el.setAttribute(attr,next);
  }
 }));
}
window.dmbTranslatePhrase=function(value){
 return translateUiValue(value,buildLanguageMap());
};
window.dmbApplyUiLanguage=applyLanguage;
let languageApplyQueued=false;
const languageObserver=new MutationObserver(()=>{
 if(languageApplyQueued)return;
 languageApplyQueued=true;
 queueMicrotask(()=>{languageApplyQueued=false;applyLanguage();});
});
languageObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
window.addEventListener("hashchange",()=>setTimeout(applyLanguage,0));
window.addEventListener("storage",e=>{if(e.key==="dmb.language"){window.__DMB_LANG=e.newValue||"te";applyLanguage();}});
setTimeout(applyLanguage,0);
if(location.hash==="#daily"&&typeof S!=="undefined"&&typeof dk==="function"&&S.daily&&S.daily[dk()]&&!S.dailyMedals[dk()])setTimeout(()=>window.dmbShowDailyMedal(dk(),Number(S.daily[dk()].sc)||0),0);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-person]");if(b)window.dmbPersonProfile(b.getAttribute("data-person"));});document.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const b=e.target.closest&&e.target.closest("[data-person]");if(b){e.preventDefault();window.dmbPersonProfile(b.getAttribute("data-person"));}}});
})();