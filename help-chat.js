/* Shared, context-aware Suri & Giri help for the welcome and class pages. */
(function(){
  if(document.getElementById('sg-help-fab'))return;
  const te=()=>((window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te');
  const cls=()=>Number(new URLSearchParams(location.search).get('class')||localStorage.getItem('dmb.selectedClass')||0);
  // IMG is declared by each page before this shared script. Read it directly:
  // the welcome/class mascots are rendered dynamically, so querying their DOM
  // nodes once during startup can return empty image URLs.
  const mascotAssets=()=>{
    let assets={};
    try{if(typeof IMG!=='undefined')assets=IMG||{};}catch(e){}
    const domS=document.querySelector('#su,#wel-suri')?.getAttribute('src')||'';
    const domG=document.querySelector('#gi,#wel-giri')?.getAttribute('src')||'';
    return {s:assets.suri||domS,g:assets.giri||domG};
  };
  const im=mascotAssets();
  const style=document.createElement('style');
  style.id='sg-help-styles';
  style.textContent=`
    #sg-help-fab{position:fixed;right:14px;bottom:92px;z-index:80;display:flex;align-items:center;gap:8px;padding:7px 14px 7px 8px;border:2px solid #1b6b3a;border-radius:32px;background:linear-gradient(135deg,#fff 0%,#e8f6ed 100%);box-shadow:0 7px 22px rgba(23,75,53,.22),inset 0 1px 0 #fff;color:#174b35;font-family:inherit;font-size:13px;font-weight:800;line-height:1.15;cursor:pointer;transition:transform .18s,box-shadow .18s}
    #sg-help-fab:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(23,75,53,.28)}
    #sg-help-fab:focus-visible,#sg-help-modal button:focus-visible{outline:3px solid #e8ad32;outline-offset:3px}
    #sg-help-fab .sg-fab-avatars{display:flex;align-items:center;padding-left:2px}
    #sg-help-fab .sg-fab-avatars img{width:35px;height:39px;object-fit:contain;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.12))}
    #sg-help-fab .sg-fab-avatars img+img{margin-left:-7px}
    #sg-help-fab .sg-fab-label{display:flex;flex-direction:column;gap:2px;white-space:nowrap}
    #sg-help-fab .sg-fab-label small{font-size:10px;letter-spacing:.25px;color:#548269;font-weight:800}
    #sg-help-modal{position:fixed;inset:0;z-index:120;background:rgba(13,39,26,.56);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);display:none;align-items:center;justify-content:center;padding:18px 14px calc(18px + env(safe-area-inset-bottom))}
    #sg-help-modal.on{display:flex}
    #sg-help-modal .panel{position:relative;width:min(100%,410px);max-height:min(82vh,690px);overflow:auto;background:linear-gradient(180deg,#f7fff9 0%,#fff 42%);border:1px solid rgba(27,107,58,.2);border-radius:27px;padding:22px 20px 18px;text-align:center;box-shadow:0 22px 65px rgba(0,0,0,.28);animation:sgHelpIn .22s ease-out}
    @keyframes sgHelpIn{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
    #sg-help-modal .close{position:absolute;right:12px;top:12px;width:34px;height:34px;border:0;border-radius:50%;background:#eaf5ed;color:#245d3b;font-size:18px;font-weight:900;cursor:pointer}
    #sg-help-modal .mascots{display:flex;align-items:flex-end;justify-content:center;gap:15px;min-height:126px;padding:8px 34px 5px}
    #sg-help-modal .mascots img{height:118px;max-width:43%;width:auto;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(25,83,48,.14))}
    #sg-help-modal .mascots img:nth-child(2){height:112px}
    #sg-help-modal .help-heading{margin:3px 0 12px;color:#174b35;font-size:19px;font-weight:900}
    #sg-help-modal .bubble{background:#f0f8f2;border:1px solid #d7eadc;border-radius:17px;padding:14px 15px;margin:0 0 14px;color:#244b34;font-size:14px;line-height:1.65;font-weight:700;text-align:center;min-height:56px}
    #sg-help-modal .topics{display:grid;grid-template-columns:1fr 1fr;gap:9px}
    #sg-help-modal .topics button,#sg-help-modal #sg-help-repeat{min-height:43px;border:1px solid #d6e9dc;border-radius:13px;padding:10px 9px;background:#fff;color:#205b39;font-family:inherit;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 2px 7px rgba(24,79,46,.06)}
    #sg-help-modal .topics button:active,#sg-help-modal #sg-help-repeat:active{transform:scale(.98)}
    #sg-help-modal #sg-help-repeat{width:100%;margin-top:10px;background:linear-gradient(135deg,#e6f4e9,#f6fbf7);border-color:#c6e1ce}
    @media(max-width:430px){#sg-help-fab{right:10px;bottom:88px;padding:6px 10px 6px 6px;gap:6px}#sg-help-fab .sg-fab-avatars img{width:30px;height:34px}#sg-help-fab .sg-fab-label{font-size:12px}#sg-help-modal{padding-bottom:calc(86px + env(safe-area-inset-bottom))}#sg-help-modal .panel{padding:18px 15px 15px;border-radius:23px}#sg-help-modal .mascots{min-height:112px;gap:10px}#sg-help-modal .mascots img{height:104px}#sg-help-modal .mascots img:nth-child(2){height:99px}}
    @media(prefers-reduced-motion:reduce){#sg-help-modal .panel{animation:none}#sg-help-fab{transition:none}}
  `;
  document.head.appendChild(style);
  const fab=document.createElement('button');fab.id='sg-help-fab';fab.type='button';fab.setAttribute('aria-label','Ask Suri and Giri for help');fab.setAttribute('aria-haspopup','dialog');
  const modal=document.createElement('div');modal.id='sg-help-modal';
  const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels=()=>te()?['సూరి & గిరి సహాయం','తరగతి','కార్యకలాపాలు','అభ్యాసం','భాష','మళ్లీ వినండి']:['Suri & Giri Help','My class','Activities','Practice','Language','Listen again'];
  function build(){
    const l=labels();
    fab.innerHTML='<span class="sg-fab-avatars">'+(im.s?'<img src="'+esc(im.s)+'" alt="Suri">':'')+(im.g?'<img src="'+esc(im.g)+'" alt="Giri">':'')+'</span><span class="sg-fab-label"><span>'+l[0]+'</span><small>HELP • సహాయం</small></span>';
    modal.innerHTML='<section class="panel" role="dialog" aria-modal="true" aria-label="Suri and Giri help"><button class="close" type="button" aria-label="Close">✕</button><div class="mascots">'+(im.s?'<img src="'+esc(im.s)+'" alt="Suri">':'')+(im.g?'<img src="'+esc(im.g)+'" alt="Giri">':'')+'</div><h3 class="help-heading">'+(te()?'సూరి & గిరి మీకు సహాయం చేస్తారు':'Suri & Giri are here to help')+'</h3><div class="bubble" id="sg-help-answer" aria-live="polite"></div><div class="topics"><button data-topic="class">📚 '+l[1]+'</button><button data-topic="task">🎮 '+l[2]+'</button><button data-topic="practice">✍️ '+l[3]+'</button><button data-topic="language">🌐 '+l[4]+'</button></div><button type="button" id="sg-help-repeat">🔊 '+l[5]+'</button></section>';
  }
  build();document.body.append(fab,modal);
  const answer=modal.querySelector('#sg-help-answer');
  let lastText='',lastSpeaker='suri',lastRoute='';
  function say(text,who){
    lastText=text;lastSpeaker=who||'suri';
    if(window.GI_MUTE)return;
    if(typeof window.say==='function')window.say(text,te()?'te-IN':'en-IN',null,lastSpeaker);
    else if(typeof window.speak==='function')window.speak(text,lastSpeaker);
  }
  function guide(){
    const h=(location.hash.replace(/^#/,'')||'home').split('/'),page=h[0],a=h[1]||'',b=h[2]||'';
    const c=cls(),isJunior=c===1||c===2,language=te();
    const L=(t,e)=>language?t:e;
    const routes={
      home:L('స్వాగతం! మీ తరగతిని ఎంచుకుని నేర్చుకోవడం ప్రారంభించండి.','Welcome! Choose your class and start learning.'),
      days:L('మీకు కావలసిన రోజును ఎంచుకోండి. ఆ రోజు అంశాలు, ఆటలు వరుసగా పూర్తి చేయండి.','Choose a learning day. Complete its topics and activities in order.'),
      day:L('ఇది రోజు '+a+'. ముందుగా అంశాన్ని చదవండి. తర్వాత కనిపించే కార్యాచరణను ఎంచుకుని పూర్తి చేయండి.','This is Day '+a+'. Read the topic, then choose and complete the activity shown.'),
      daily:L('ఐదు ప్రశ్నలకు సమాధానాలు ఇవ్వండి. తప్పు అయితే సూచనను చూసి మళ్లీ ప్రయత్నించండి.','Answer the five questions. If you get one wrong, use the hint and try again.'),
      rewards:L('మీరు సంపాదించిన స్టార్లు, నాణేలు, ప్రేరణ బ్యాడ్జీలను ఇక్కడ చూడవచ్చు.','You can see your stars, coins and inspiration badges here.'),
      garden:L('తెలుగు లేదా English అక్షరాన్ని ఎంచుకోండి. ముందుగా శబ్దాన్ని వినండి, తర్వాత అభ్యాసం చేయండి.','Choose a Telugu or English letter. Listen to its sound, then practise.'),
      tgarden:L('తెలుగు అక్షరాన్ని ఎంచుకుని శబ్దాన్ని విని, చుక్కల గీతను అనుసరించి రాయండి.','Choose a Telugu letter, listen to it and follow the dotted guide.'),
      letters:L('పెద్ద అక్షరాన్ని ఎంచుకుని దాని శబ్దాన్ని వినండి.','Choose a capital letter and listen to its sound.'),
      smallletters:L('చిన్న అక్షరాన్ని ఎంచుకుని దాని శబ్దాన్ని వినండి.','Choose a small letter and listen to its sound.'),
      numbers:L('1 నుంచి 100 వరకు సంఖ్యను ఎంచుకుని గుర్తించండి.','Choose and recognise a number from 1 to 100.'),
      letter:L('చుక్కల గీతను అనుసరించి అక్షరాన్ని రాయండి. పూర్తయ్యాక Check నొక్కండి.','Trace the letter along the dotted guide. Tap Check when finished.'),
      small:L('చిన్న అక్షరాన్ని చుక్కల గీతపై రాయండి.','Trace the small letter along the dotted guide.'),
      number:L('సంఖ్యను చుక్కల గీతపై రాయండి.','Trace the number along the dotted guide.'),
      quest:L('ప్రశ్నను చదివి సరైన సమాధానాన్ని ఎంచుకోండి. అవసరమైతే Hint ఉపయోగించండి.','Read the question and choose the correct answer. Use a hint if needed.'),
      gifts:L('ప్రేరణ బ్యాడ్జీని ఎంచుకుంటే ఆ వ్యక్తి గురించి పూర్తి వివరాలు తెలుసుకోవచ్చు.','Select an inspiration badge to learn more about that person.')
    };
    let text=routes[page]||L('ఈ పేజీలోని సూచనలను చదివి కార్యాచరణను ప్రారంభించండి.','Read the instructions on this page and begin the activity.');
    if(page==='home'&&/class1-2|class3-5/.test(location.pathname))text=L('తిరిగి స్వాగతం! మీ తరగతి '+(c||'')+'. అభ్యాస తోట లేదా ఈరోజు కార్యాచరణను ఎంచుకోండి.','Welcome back to Class '+(c||'')+'. Choose the Learning Garden or today’s activity.');
    if(page==='day'&&b)text+=L(' ప్రస్తుతం '+b+' విభాగం తెరిచి ఉంది.',' The '+b+' section is currently open.');
    if(c)text+=L(' మీరు '+c+'వ తరగతిలో ఉన్నారు.',' You are in Class '+c+'.');
    if(c>=3&&/garden|letter|small|number/.test(page))text=L('ఈ తరగతిలో రాత అభ్యాసం లేదు. మీ పాఠ్యాంశంలోని ప్రశ్నలు, ఆటలు పూర్తి చేయండి.','Writing-pad practice is not part of Classes 3–5. Complete the questions and games in your lesson.');
    else if(!isJunior&&/letter|small|number/.test(page))text=L('ఈ కార్యాచరణలో అక్షరాన్ని లేదా సంఖ్యను గుర్తించి సరైన ఎంపికను ఎంచుకోండి.','Identify the letter or number and choose the correct option.');
    return text;
  }
  function refresh(speakNow){
    const key=location.hash||'#home';lastRoute=key;
    const text=guide();answer.textContent=text;lastText=text;
    if(speakNow)say(text,Math.random()<.5?'suri':'giri');
  }
  function openHelp(){modal.classList.add('on');fab.setAttribute('aria-expanded','true');refresh(true);modal.querySelector('.close').focus();}
  function closeHelp(){modal.classList.remove('on');fab.setAttribute('aria-expanded','false');fab.focus();}
  fab.addEventListener('click',openHelp);
  modal.querySelector('.close').addEventListener('click',closeHelp);
  modal.addEventListener('click',e=>{if(e.target===modal)closeHelp();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('on'))closeHelp();});
  modal.querySelector('#sg-help-repeat').addEventListener('click',()=>say(lastText||guide(),lastSpeaker));
  modal.querySelectorAll('[data-topic]').forEach(btn=>btn.addEventListener('click',()=>{
    const k=btn.dataset.topic,c=cls(),junior=c===1||c===2,L=(t,e)=>te()?t:e;
    const lines={
      class:L('మీ తరగతిని ఎంచుకుని Start Learning నొక్కండి. తరగతి ఇప్పటికే ఎంచుకుని ఉంటే Home నుంచి మార్చుకోవచ్చు.','Choose your class and tap Start Learning. If a class is already selected, return Home to change it.'),
      task:L('రోజును ఎంచుకుని అందులోని అంశాలను క్రమంగా పూర్తి చేయండి. ప్రతి పని పూర్తయ్యాక తర్వాతి పనికి వెళ్లండి.','Choose a day and complete its activities in order. Move to the next activity after finishing each one.'),
      practice:junior?L('చుక్కల గీతను వేలితో అనుసరించి అక్షరం లేదా సంఖ్య రాయండి. తర్వాత Check నొక్కండి.','Trace the letter or number with your finger, then tap Check.'):L('ప్రశ్నను చదివి సమాధానం ఎంచుకోండి. అవసరమైతే Hint నొక్కండి.','Read the question and choose an answer. Tap Hint if you need help.'),
      language:L('పై భాగంలోని Telugu / English బటన్‌తో యాప్ భాష మార్చండి.','Use the Telugu / English button in the header to change the app language.')
    };
    answer.textContent=lines[k];say(lines[k],Math.random()<.5?'suri':'giri');
  }));
  window.addEventListener('hashchange',()=>{refresh(modal.classList.contains('on'));});
  document.getElementById('langBtn')?.addEventListener('click',()=>setTimeout(()=>{
    const l=labels(),topicLabels=[l[1],l[2],l[3],l[4]],icons=['📚 ','🎮 ','✍️ ','🌐 '];
    const span=fab.querySelector('.sg-fab-label span');if(span)span.textContent=l[0];
    modal.querySelectorAll('[data-topic]').forEach((b,i)=>b.textContent=icons[i]+topicLabels[i]);
    const repeat=modal.querySelector('#sg-help-repeat');if(repeat)repeat.textContent='🔊 '+l[5];
    const heading=modal.querySelector('.help-heading');if(heading)heading.textContent=te()?'సూరి & గిరి మీకు సహాయం చేస్తారు':'Suri & Giri are here to help';
    refresh(modal.classList.contains('on'));
  },180));
  refresh(false);
  try{
    if(!sessionStorage.getItem('dmb.sg.intro')){
      sessionStorage.setItem('dmb.sg.intro','1');
      setTimeout(()=>{
        modal.classList.add('on');
        const a=te()?'హాయ్ పిల్లలూ! నేను సూరిని. Digital Mana Badi కి స్వాగతం. మనం కలిసి కొత్త విషయాలు నేర్చుకుందాం.':'Hello children! I am Suri. Welcome to Digital Mana Badi. Let us learn new things together.';
        const b=te()?'నేను గిరిని. ముందుగా మీ తరగతిని ఎంచుకోండి. ఏ పేజీలోనైనా Help నొక్కితే మేము సహాయం చేస్తాం.':'I am Giri. First choose your class. Tap Help on any page whenever you need us.';
        answer.textContent=a+' '+b;say(a,'suri');
        setTimeout(()=>{if(modal.classList.contains('on'))say(b,'giri');},2600);
        setTimeout(()=>{modal.classList.remove('on');fab.setAttribute('aria-expanded','false');refresh(false);},6500);
      },1400);
    }
  }catch(e){}
})();