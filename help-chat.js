/* Compact page-aware Suri & Giri help card. No chat UI and no automatic speech. */
(function(){
  if(document.getElementById('sg-help-fab'))return;
  const LANG_KEY='dmb.language';
  const isTe=()=>((window.__DMB_LANG||localStorage.getItem(LANG_KEY)||'te')==='te');
  const L=(te,en)=>isTe()?te:en;
  const getClass=()=>Number(window.SELECTED_CLASS||localStorage.getItem('dmb.selectedClass')||new URLSearchParams(location.search).get('class')||0);
  const safe=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let IMGSET={};
  try{if(typeof IMG!=='undefined')IMGSET=IMG||{};}catch(e){}
  const suri=IMGSET.suri||document.querySelector('#su')?.src||'';
  const giri=IMGSET.giri||document.querySelector('#gi')?.src||'';
  let currentMessage='',utterance=null;
  const css=document.createElement('style');
  css.id='sg-help-card-css';
  css.textContent=[
    '#sg-help-fab{position:fixed;right:13px;bottom:88px;z-index:80;display:flex;align-items:center;gap:5px;padding:4px 9px 4px 6px;min-height:36px;border:1.7px solid #24834d;border-radius:28px;background:linear-gradient(135deg,#fff 0%,#f0faf3 100%);box-shadow:0 4px 13px #174b3526;color:#17633a;font-family:inherit;font-size:12px;font-weight:800;line-height:1.1;cursor:pointer;transition:transform .18s,box-shadow .18s}',
    '#sg-help-fab:hover{transform:translateY(-2px);box-shadow:0 7px 18px #174b3533}#sg-help-fab .avatars{display:flex;align-items:center}#sg-help-fab img{width:21px;height:25px;object-fit:contain}#sg-help-fab img+img{margin-left:-4px}#sg-help-fab span:last-child{max-width:72px;text-align:center}',
    '#sg-help-modal{position:fixed;inset:0;z-index:150;display:none;align-items:center;justify-content:center;padding:14px;background:#10291d78;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}#sg-help-modal.open{display:flex}',
    '#sg-help-modal .guide-card{width:min(100%,400px);border:2px solid #29945a;border-radius:25px;background:#fff;padding:17px 17px 16px;box-shadow:0 18px 48px #06190f45;text-align:center;animation:sg-pop .2s ease-out}',
    '#sg-help-modal .guide-mascots{height:125px;display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:0 auto 3px}#sg-help-modal .guide-mascots img{height:116px;max-width:43%;object-fit:contain;filter:drop-shadow(0 4px 5px #173e2820)}',
    '#sg-help-modal h3{margin:3px 0 8px;color:#17633a;font-size:18px;font-weight:900;line-height:1.25}#sg-help-modal .guide-message{margin:0 auto 15px;max-width:340px;color:#25352b;font-size:14px;font-weight:750;line-height:1.55;min-height:43px}',
    '#sg-help-modal .guide-actions{display:flex;justify-content:center;gap:8px}#sg-help-modal .guide-actions button{min-height:44px;flex:1;border-radius:15px;padding:8px 10px;font-family:inherit;font-size:14px;font-weight:800;line-height:1.2;cursor:pointer;box-shadow:0 3px 8px #163c2517}',
    '#sg-help-modal .listen{border:1.5px solid #c5ddcc;background:#fff;color:#17633a}#sg-help-modal .gotit{border:1.5px solid #17633a;background:linear-gradient(135deg,#279657,#17683c);color:#fff}',
    '#sg-help-modal button:focus-visible,#sg-help-fab:focus-visible{outline:3px solid #e9b63d;outline-offset:3px}',
    '@keyframes sg-pop{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@media(max-width:420px){#sg-help-fab{right:9px;bottom:84px;min-height:39px;padding:4px 9px 4px 6px;font-size:11px}#sg-help-fab img{width:19px;height:23px}#sg-help-modal .guide-card{padding:14px 13px;border-radius:22px}#sg-help-modal .guide-mascots{height:116px}#sg-help-modal .guide-mascots img{height:108px}#sg-help-modal h3{font-size:17px}#sg-help-modal .guide-message{font-size:13px;margin-bottom:13px}#sg-help-modal .guide-actions button{font-size:13px;min-height:42px}}@media(prefers-reduced-motion:reduce){#sg-help-modal .guide-card{animation:none}#sg-help-fab{transition:none}}'
  ].join('');
  document.head.appendChild(css);
  const fab=document.createElement('button');
  fab.id='sg-help-fab';fab.type='button';fab.setAttribute('aria-haspopup','dialog');fab.setAttribute('aria-expanded','false');
  const modal=document.createElement('div');modal.id='sg-help-modal';
  function pageContext(){
    const parts=(location.hash.replace(/^#/,'')||'home').split('/').filter(Boolean);
    const page=(parts[0]||'home').toLowerCase(),section=(parts[2]||parts[1]||'').toLowerCase(),c=getClass();
    const subjects={te:L('తెలుగు','Telugu'),en:L('ఇంగ్లీష్','English'),ma:L('గణితం','Maths'),math:L('గణితం','Maths'),evs:'EVS'};
    const sectionName=subjects[section]||section;
    const pages={
      home:{title:L('సూరి & గిరి సహాయం 🤝','Suri & Giri Help 🤝'),message:L('స్వాగతం! మీ తరగతిని (1–5) ఎంచుకుని, ఈరోజు పాఠాన్ని ప్రారంభించండి.','Welcome Home! Choose your Class (1–5), then pick any subject to play today.')},
      days:{title:L('ఈరోజు నేర్చుకుందాం! 🌟','Let’s Learn Today! 🌟'),message:L('మీకు కావలసిన రోజును ఎంచుకుని, ఆ రోజుకు సంబంధించిన అభ్యాసాలను ఒక్కొక్కటిగా పూర్తి చేయండి.','Choose a learning day and complete its activities one by one.')},
      day:{title:L('ఈరోజు పాఠం 📚','Today’s Lesson 📚'),message:L('ఇది '+(parts[1]||'')+'వ రోజు. '+(sectionName||'పాఠం')+'లోని ప్రశ్నలను చదివి, అభ్యాసాన్ని పూర్తి చేయండి. అవసరమైతే సూచనను చూడండి.','You are on Day '+(parts[1]||'')+' '+(sectionName||'lesson')+'. Read the questions and complete the activity. Use Hint if needed.')},
      daily:{title:L('రోజువారీ ప్రశ్నలు ⭐','Daily Questions ⭐'),message:L('ప్రశ్నను జాగ్రత్తగా చదివి సరైన సమాధానాన్ని ఎంచుకోండి. సమాధానం తెలియకపోతే సూచనను చూసి మరోసారి ప్రయత్నించండి.','Read each question carefully and choose the answer. If you get stuck, use the hint and try again.')},
      rewards:{title:L('నీ విజయాలు! 🏆','Your Achievements! 🏆'),message:L('చాలా బాగుంది! ఇక్కడ నీవు సంపాదించిన నక్షత్రాలు, నాణేలు, వరుస అభ్యాస దినాలు, బహుమతులను చూడవచ్చు. మరిన్ని గుర్తింపు చిహ్నాలు పొందడానికి అభ్యాసాలను పూర్తి చేయి.','Well done! Here you can see your Stars, Coins, Learning Streak and Rewards. Complete activities to earn more badges.')},
      garden:{title:L('అభ్యాస వనం 🌱','Learning Garden 🌱'),message:L('అక్షరాలు, చిన్న అక్షరాలు, సంఖ్యలను ఎంచుకుని వాటి ఉచ్చారణ వింటూ ఆనందంగా నేర్చుకోండి.','Choose letters, small letters and numbers. Listen to their sounds and enjoy learning.')},
      tgarden:{title:L('తెలుగు తోట 🌼','Telugu Garden 🌼'),message:L('ఒక తెలుగు అక్షరాన్ని ఎంచుకోండి. దాని ఉచ్చారణ విని, తెరపై చూపిన అభ్యాసాన్ని పూర్తి చేయండి.','Choose a Telugu letter, listen to its pronunciation and complete the activity.')},
      letters:{title:L('పెద్ద ఆంగ్ల అక్షరాలు 🔤','Capital Letters 🔤'),message:L('పెద్ద ఆంగ్ల అక్షరాన్ని ఎంచుకుని దాని ఉచ్చారణ, పదం, అభ్యాసాన్ని నేర్చుకోండి.','Choose a capital English letter and learn its sound, word and activity.')},
      smallletters:{title:L('చిన్న ఆంగ్ల అక్షరాలు 🔡','Small Letters 🔡'),message:L('చిన్న ఆంగ్ల అక్షరాన్ని ఎంచుకుని దాని ఉచ్చారణ, ఉదాహరణ పదాన్ని నేర్చుకోండి.','Choose a small English letter and learn its sound and example word.')},
      numbers:{title:L('Numbers 1–100 🔢','Numbers 1–100 🔢'),message:L('1 నుంచి 100 వరకు సంఖ్యలను గుర్తించండి. ఒక సంఖ్యను ఎంచుకుని అభ్యాసాన్ని పూర్తి చేయండి.','Recognise numbers from 1 to 100. Choose a number and complete the activity.')},
      letter:{title:L('అక్షరాల అభ్యాసం ✍️','Letter Practice ✍️'),message:L('చుక్కల గీతను అనుసరించి అక్షరాన్ని రాయండి. పూర్తయ్యాక సరైందో లేదో చూడండి.','Follow the dotted guide to practise the letter. Tap Check when you finish.')},
      small:{title:L('చిన్న అక్షరాల అభ్యాసం ✍️','Small Letter Practice ✍️'),message:L('చూపించిన గీతను అనుసరించి చిన్న అక్షరాన్ని రాయండి.','Follow the guide shown to practise the small letter.')},
      number:{title:L('సంఖ్యల అభ్యాసం 🔢','Number Practice 🔢'),message:L('సంఖ్యను గుర్తించి, తెరపై చూపిన విధంగా అభ్యాసాన్ని పూర్తి చేయండి.','Recognise the number and complete the activity as shown.')},
      quest:{title:L('నైపుణ్యాల ఆటస్థలం 🎯','Skill Arena 🎯'),message:L('కథలు, పఠనం, గణిత ఆటలు, ఇతర అభ్యాసాల్లో ఒకదాన్ని ఎంచుకుని ఆడుతూ నేర్చుకోండి.','Choose a story, reading activity, maths game or another challenge to learn while playing.')},
      gifts:{title:L('ప్రేరణ గుర్తులు 🌟','Inspiration Badges 🌟'),message:L('ఒక గుర్తింపు చిహ్నాన్ని ఎంచుకుని ఆ వ్యక్తి గురించి చదవండి. వారి జీవిత కథ నుంచి కొత్త విషయం తెలుసుకోండి.','Choose a badge and read about that person. Discover something new from their story.')}
    };
    let found=pages[page]||{title:L('సూరి & గిరి సహాయం 🤝','Suri & Giri Help 🤝'),message:L('ఈ పేజీలో ఉన్న activity‌ను పూర్తి చేయండి. ప్రతి చిన్న ప్రయత్నం ఒక కొత్త నేర్చుకోవడం!','Complete the activity on this page. Every small effort is a new learning step!')};
    let msg=found.message;
    if(c>=3&&['garden','tgarden','letters','smallletters','numbers','letter','small','number'].includes(page)){
      msg=L('3–5 తరగతుల కోసం ఈ పేజీలోని learning activities‌ను పూర్తి చేయండి. మీ పాఠంలోని ప్రశ్నలు, ఆటలు మరియు challenges ప్రయత్నించండి.','For Classes 3–5, complete the learning activities on this page. Try the lesson questions, games and challenges.');
    }
    if(c)msg+=L(' నువ్వు '+c+'వ తరగతిలో ఉన్నావు. All the best!',' You are in Class '+c+'. All the best!');
    return{title:found.title,message:msg};
  }
  function render(){
    const x=pageContext();
    fab.innerHTML='<span class="avatars">'+(suri?'<img src="'+safe(suri)+'" alt="Suri">':'')+(giri?'<img src="'+safe(giri)+'" alt="Giri">':'')+'</span><span>'+L('సూరి, గిరి సహాయం','Suri & Giri Help')+'</span>';
    modal.innerHTML='<section class="guide-card" role="dialog" aria-modal="true" aria-labelledby="sg-guide-title" aria-describedby="sg-guide-message"><div class="guide-mascots">'+(suri?'<img src="'+safe(suri)+'" alt="Suri">':'')+(giri?'<img src="'+safe(giri)+'" alt="Giri">':'')+'</div><h3 id="sg-guide-title">'+x.title+'</h3><p class="guide-message" id="sg-guide-message">'+x.message+'</p><div class="guide-actions"><button class="listen" type="button" id="sg-guide-listen">'+L('🔊 వినండి','🔊 Listen')+'</button><button class="gotit" type="button" id="sg-guide-close">'+L('సరే ✓','Got it ✓')+'</button></div></section>';
    currentMessage=x.title+'. '+x.message;
    modal.querySelector('#sg-guide-listen').addEventListener('click',speakMessage);
    modal.querySelector('#sg-guide-close').addEventListener('click',close);
  }
  function speakMessage(){
    if(!('speechSynthesis' in window))return;
    window.speechSynthesis.cancel();
    const text=currentMessage;
    utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=isTe()?'te-IN':'en-IN';
    utterance.rate=.88;utterance.pitch=1.02;
    const voices=window.speechSynthesis.getVoices();
    const prefix=isTe()?'te':'en';
    const voice=voices.find(v=>v.lang.toLowerCase().startsWith(prefix));
    if(voice)utterance.voice=voice;
    window.speechSynthesis.speak(utterance);
  }
  function open(){render();modal.classList.add('open');fab.setAttribute('aria-expanded','true');modal.querySelector('#sg-guide-close').focus();}
  function close(){modal.classList.remove('open');fab.setAttribute('aria-expanded','false');if('speechSynthesis'in window)window.speechSynthesis.cancel();fab.focus();}
  fab.addEventListener('click',open);
  modal.addEventListener('click',e=>{if(e.target===modal)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close();});
  document.body.append(fab,modal);
  render();
  window.addEventListener('hashchange',()=>{render();});
  const langButton=document.getElementById('langBtn');
  langButton?.addEventListener('click',()=>setTimeout(()=>{render();},80));
  window.addEventListener('storage',e=>{if(e.key===LANG_KEY)render();});
})();