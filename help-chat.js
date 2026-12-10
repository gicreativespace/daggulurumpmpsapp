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
    '#sg-help-fab{position:fixed;right:13px;bottom:88px;z-index:80;display:flex;align-items:center;justify-content:center;width:52px;height:52px;min-height:52px;padding:3px;border:1.8px solid #24834d;border-radius:50%;background:linear-gradient(145deg,#fff 0%,#e8f6ed 100%);box-shadow:0 6px 18px #174b3533;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;transition:box-shadow .18s}#sg-help-fab.sg-dragging{cursor:grabbing;transition:none}',
    '#sg-help-fab:hover{box-shadow:0 9px 22px #174b3540}#sg-help-fab .avatars{display:flex;align-items:flex-end;justify-content:center;width:100%;height:100%}#sg-help-fab img{width:27px;height:39px;object-fit:contain}#sg-help-fab img+img{margin-left:-8px}',
    '#sg-help-fab:focus-visible{outline:3px solid #e9b63d;outline-offset:3px}',
    '#sg-help-modal{position:fixed;inset:0;z-index:150;display:none;align-items:center;justify-content:center;padding:14px;background:#10291d78;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}#sg-help-modal.open{display:flex}',
    '#sg-help-modal .guide-card{width:min(100%,400px);border:2px solid #29945a;border-radius:25px;background:#fff;padding:17px 17px 16px;box-shadow:0 18px 48px #06190f45;text-align:center;animation:sg-pop .2s ease-out}',
    '#sg-help-modal .guide-mascots{height:125px;display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:0 auto 3px}#sg-help-modal .guide-mascots img{height:116px;max-width:43%;object-fit:contain;filter:drop-shadow(0 4px 5px #173e2820)}',
    '#sg-help-modal h3{margin:3px 0 8px;color:#17633a;font-size:18px;font-weight:900;line-height:1.25}#sg-help-modal .guide-message{margin:0 auto 15px;max-width:340px;color:#25352b;font-size:14px;font-weight:750;line-height:1.55;min-height:43px;text-align:left}#sg-help-modal .guide-line{display:block;padding:8px 10px;margin:7px 0;background:#f3faf5;border:1px solid #d7eade;border-radius:12px}#sg-help-modal .guide-line b{color:#1b6b3a}',
    '#sg-help-modal .guide-actions{display:flex;justify-content:center;gap:8px}#sg-help-modal .guide-actions button{min-height:44px;flex:1;border-radius:15px;padding:8px 10px;font-family:inherit;font-size:14px;font-weight:800;line-height:1.2;cursor:pointer;box-shadow:0 3px 8px #163c2517}',
    '#sg-help-modal .listen{border:1.5px solid #c5ddcc;background:#fff;color:#17633a}#sg-help-modal .gotit{border:1.5px solid #17633a;background:linear-gradient(135deg,#279657,#17683c);color:#fff}',
    '#sg-help-modal .guide-full{display:block;width:100%;margin-top:9px;min-height:42px;border:1px solid #cfe3d4;border-radius:13px;background:#f3faf5;color:#17633a;font:inherit;font-size:13px;font-weight:900;cursor:pointer}',
    '#sg-help-modal button:focus-visible,#sg-help-fab:focus-visible{outline:3px solid #e9b63d;outline-offset:3px}',
    '@keyframes sg-pop{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@media(max-width:420px){#sg-help-fab{right:9px;bottom:84px;min-height:39px;padding:4px 9px 4px 6px;font-size:11px}#sg-help-fab img{width:24px;height:31px}#sg-help-modal .guide-card{padding:14px 13px;border-radius:22px}#sg-help-modal .guide-mascots{height:116px}#sg-help-modal .guide-mascots img{height:108px}#sg-help-modal h3{font-size:17px}#sg-help-modal .guide-message{font-size:13px;margin-bottom:13px}#sg-help-modal .guide-actions button{font-size:13px;min-height:42px}}@media(prefers-reduced-motion:reduce){#sg-help-modal .guide-card{animation:none}#sg-help-fab{transition:none}}'
  ].join('');
  document.head.appendChild(css);
  const fab=document.createElement('button');
  fab.id='sg-help-fab';fab.type='button';fab.setAttribute('aria-haspopup','dialog');fab.setAttribute('aria-expanded','false');
  const modal=document.createElement('div');modal.id='sg-help-modal';
  function pageContext(){
    const parts=(location.hash.replace(/^#/,'')||'home').split('/').filter(Boolean);
    const page=(parts[0]||'home').toLowerCase(),section=(parts[2]||parts[1]||'').toLowerCase(),c=getClass();
    const subjects={te:L('తెలుగు','Telugu'),en:L('ఇంగ్లీష్','English'),ma:L('గణితం','Maths'),math:L('గణితం','Maths'),evs:L('పరిసరాల విజ్ఞానం','EVS')};
    const sectionName=subjects[section]||section;
    const pages={
      home:{title:L('సూరి & గిరి సహాయం 🤝','Suri & Giri Help 🤝'),message:L('తరగతిని ఎంచుకుని నేర్చుకోవడం ప్రారంభించండి.','Choose your class and start learning.')},
      days:{title:L('ఈరోజు నేర్చుకుందాం! 🌟','Let’s Learn Today! 🌟'),message:L('రోజును ఎంచుకుని అభ్యాసాలు పూర్తి చేయండి.','Choose a day and finish its activities.')},
      day:{title:L('ఈరోజు పాఠం 📚','Today’s Lesson 📚'),message:L('ప్రశ్నలు చదివి సమాధానాలు ఎంచుకోండి.','Read each question and choose an answer.')},
      daily:{title:L('రోజువారీ ప్రశ్నలు ⭐','Daily Questions ⭐'),message:L('ప్రశ్న చదివి సరైన సమాధానం ఎంచుకోండి.','Read each question and choose the answer.')},
      rewards:{title:L('నీ విజయాలు! 🏆','Your Achievements! 🏆'),message:L('నీ విజయాలు, బహుమతులు ఇక్కడ చూడొచ్చు.','See your achievements and rewards here.')},
      garden:{title:L('అభ్యాస వనం 🌱','Learning Garden 🌱'),message:L('అక్షరాలు, సంఖ్యలు వింటూ నేర్చుకోండి.','Listen and learn letters and numbers.')},
      tgarden:{title:L('తెలుగు తోట 🌼','Telugu Garden 🌼'),message:L('తెలుగు అక్షరాన్ని ఎంచుకుని సాధన చేయండి.','Choose a Telugu letter and practise.')},
      letters:{title:L('పెద్ద ఆంగ్ల అక్షరాలు 🔤','Capital Letters 🔤'),message:L('పెద్ద అక్షరాలను విని గుర్తించండి.','Listen to and recognise capital letters.')},
      smallletters:{title:L('చిన్న ఆంగ్ల అక్షరాలు 🔡','Small Letters 🔡'),message:L('చిన్న అక్షరాలను విని గుర్తించండి.','Listen to and recognise small letters.')},
      numbers:{title:L('Numbers 1–100 🔢','Numbers 1–100 🔢'),message:L('సంఖ్యను ఎంచుకుని అభ్యాసం చేయండి.','Choose a number and practise.')},
      letter:{title:L('అక్షరాల అభ్యాసం ✍️','Letter Practice ✍️'),message:L('చుక్కల గీతను అనుసరించి రాయండి.','Follow the dotted guide and write.')},
      small:{title:L('చిన్న అక్షరాల అభ్యాసం ✍️','Small Letter Practice ✍️'),message:L('చూపిన గీతను అనుసరించి రాయండి.','Follow the guide and write.')},
      number:{title:L('సంఖ్యల అభ్యాసం 🔢','Number Practice 🔢'),message:L('సంఖ్యను గుర్తించి సాధన చేయండి.','Recognise the number and practise.')},
      quest:{title:L('నైపుణ్యాల ఆటస్థలం 🎯','Skill Arena 🎯'),message:L('ఒక ఆటను ఎంచుకుని ఆడుతూ నేర్చుకోండి.','Choose a game and learn while playing.')},
      gifts:{title:L('ప్రేరణ గుర్తులు 🌟','Inspiration Badges 🌟'),message:L('ఒక వ్యక్తిని ఎంచుకుని వారి గురించి తెలుసుకోండి.','Choose a person and learn about them.')}
    };
    let found=pages[page]||{title:L('సూరి, గిరి సహాయం','Suri & Giri Help'),message:L('ఈ పేజీలోని అభ్యాసాన్ని పూర్తి చేయండి. ప్రతి ప్రయత్నంతో కొత్త విషయం నేర్చుకుంటారు!','Complete the activity on this page. Every effort helps you learn something new!')};
    let msg=found.message,lines=null;
    if(page==='day'&&c>=3){
      lines=isTe()?[
        {who:'సూరి',text:'ముందుగా English, Maths లేదా తెలుగు సబ్జెక్ట్‌లో ఒకదాన్ని ఎంచుకో. 🔊 బటన్ నొక్కితే ప్రశ్న లేదా పదం వినిపిస్తుంది.'},
        {who:'గిరి',text:'సరైన జవాబు ఎంచుకుంటే ఆకుపచ్చ ✅ గుర్తు వస్తుంది. తప్పు జవాబు ఎంచుకుంటే ఎరుపు రంగులో చూపిస్తుంది; మళ్లీ ప్రయత్నించవచ్చు. మొదటి ప్రయత్నంలోనే సరైన జవాబుకు ⭐ స్కోరు వస్తుంది. ప్రతి ఆట పక్కన 🌊 Stream, ⛰️ Mountain, ☁️ Sky గ్రూపు గుర్తు ఉంటుంది. 🌊 Stream పిల్లలు టీచర్‌తో కలిసి ఆడతారు. ⛰️ Mountain, ☁️ Sky పిల్లలు సొంతంగా ఆడవచ్చు.'}
      ]:[
        {who:'Suri',text:'First, choose a subject: English, Maths or Telugu. Press the 🔊 button to hear the question or word.'},
        {who:'Giri',text:'A correct answer is marked with a green ✅. A wrong answer is marked in red, and you can try again. ⭐ Stars are counted only when you get it right on your first attempt. Each game shows its group marker: 🌊 Stream, ⛰️ Mountain or ☁️ Sky. 🌊 Stream students play with their teacher. ⛰️ Mountain and ☁️ Sky students can play independently.'}
      ];
      msg=lines.map(function(x){return x.who+': '+x.text;}).join(' ');
    }
    if(c>=3&&['garden','tgarden','letters','smallletters','numbers','letter','small','number'].includes(page)){
      msg=L('3–5 తరగతుల విద్యార్థుల కోసం ఈ పేజీలోని అభ్యాసాలను పూర్తి చేయండి. పాఠంలోని ప్రశ్నలు, ఆటలు, సవాళ్లను ప్రయత్నించండి.','For Classes 3–5, complete the learning activities on this page. Try the lesson questions, games and challenges.');
    }
    if(c)msg+=L(' నువ్వు '+c+'వ తరగతిలో చదువుతున్నావు. శుభాకాంక్షలు!',' You are studying in Class '+c+'. All the best!');
    return{title:found.title,message:msg,lines:lines};
  }
  function render(){
    const x=pageContext();
    fab.innerHTML='<span class="avatars" aria-hidden="true">'+(suri?'<img src="'+safe(suri)+'" alt="">':'')+(giri?'<img src="'+safe(giri)+'" alt="">':'')+'</span>';
    fab.setAttribute('aria-label',L('సూరి, గిరి సహాయం తెరవండి','Open Suri and Giri help'));fab.title=L('సూరి, గిరి సహాయం','Suri & Giri Help');
    modal.innerHTML='<section class="guide-card" role="dialog" aria-modal="true" aria-labelledby="sg-guide-title" aria-describedby="sg-guide-message"><div class="guide-mascots">'+(suri?'<img src="'+safe(suri)+'" alt="Suri">':'')+(giri?'<img src="'+safe(giri)+'" alt="Giri">':'')+'</div><h3 id="sg-guide-title">'+x.title+'</h3><p class="guide-message" id="sg-guide-message">'+(x.lines?x.lines.map(function(line){return '<span class="guide-line"><b>'+line.who+':</b> '+line.text+'</span>';}).join(''):x.message)+'</p><div class="guide-actions"><button class="listen" type="button" id="sg-guide-suri">'+L('🔊 సూరి','🔊 Suri')+'</button><button class="listen" type="button" id="sg-guide-giri">'+L('🔊 గిరి','🔊 Giri')+'</button><button class="gotit" type="button" id="sg-guide-close">'+L('సరే ✓','Got it ✓')+'</button></div><button class="guide-full" type="button" id="sg-guide-full">'+L('పూర్తి మార్గదర్శకం చూడండి','Open full guide')+'</button></section>';
    currentMessage=x.title+'. '+x.message;
    modal.querySelector('#sg-guide-suri').addEventListener('click',()=>speakCharacter('suri'));
    modal.querySelector('#sg-guide-giri').addEventListener('click',()=>speakCharacter('giri'));
    modal.querySelector('#sg-guide-close').addEventListener('click',close);
    modal.querySelector('#sg-guide-full').addEventListener('click',openGuidePage);
  }
  function speakCharacter(who){
    const x=pageContext(),locale=isTe()?'te-IN':'en-IN';
    const line=x.lines&&x.lines.find(item=>(who==='suri'?item.who==='సూరి'||item.who==='Suri':item.who==='గిరి'||item.who==='Giri'));
    const message=line?line.text:(who==='suri'?x.message:L('చాలా బాగుంది మిత్రమా! ధైర్యంగా ముందుకు సాగు. నువ్వు తప్పకుండా నేర్చుకోగలవు!','Well done, friend! Keep going. You can do it!'));
    if(typeof window.dmbSpeak==='function')window.dmbSpeak(message,locale,null,who);
    else if(typeof window.say==='function')window.say(message,locale,null,who);
  }
  function openGuidePage(){
    const x=pageContext(),parts=(location.hash.replace(/^#/,'')||'home').split('/').filter(Boolean);
    const dayMatch=String(location.hash||'').match(/#day\/(\d+)/);
    const context={page:(parts[0]||'home').toLowerCase(),title:x.title,classNo:getClass(),dayNo:dayMatch?Number(dayMatch[1]):0,route:location.hash||'home',pageText:(document.getElementById('app')?.innerText||'').replace(/\s+/g,' ').trim().slice(0,360),returnTo:location.href};
    try{sessionStorage.setItem('dmb.sg.guide.context',JSON.stringify(context));}catch(e){}
    if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();
    location.href='./suri-giri-guide.html';
  }
  function open(){render();modal.classList.add('open');fab.setAttribute('aria-expanded','true');modal.querySelector('#sg-guide-close').focus();}
  function close(){modal.classList.remove('open');fab.setAttribute('aria-expanded','false');if(typeof window.dmbCancelSpeech==='function')window.dmbCancelSpeech();else if('speechSynthesis'in window)window.speechSynthesis.cancel();fab.focus();}
  const POSITION_KEY='dmb.sg.floating.position';
  let dragged=false,pointerStart=null;
  function clampPosition(left,top){const r=fab.getBoundingClientRect();return{left:Math.max(0,Math.min(innerWidth-r.width,left)),top:Math.max(0,Math.min(innerHeight-r.height,top))};}
  function savePosition(left,top){const p=clampPosition(left,top);fab.style.left=p.left+'px';fab.style.top=p.top+'px';fab.style.right='auto';fab.style.bottom='auto';try{localStorage.setItem(POSITION_KEY,JSON.stringify(p));}catch(e){}}
  try{const p=JSON.parse(localStorage.getItem(POSITION_KEY)||'null');if(p&&Number.isFinite(p.left)&&Number.isFinite(p.top)){fab.style.left=p.left+'px';fab.style.top=p.top+'px';fab.style.right='auto';fab.style.bottom='auto';}}catch(e){}
  fab.addEventListener('pointerdown',e=>{if(e.button!==undefined&&e.button!==0)return;const r=fab.getBoundingClientRect();pointerStart={x:e.clientX,y:e.clientY,left:r.left,top:r.top,id:e.pointerId};dragged=false;try{fab.setPointerCapture(e.pointerId);}catch(err){}});
  fab.addEventListener('pointermove',e=>{if(!pointerStart||pointerStart.id!==e.pointerId)return;const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;if(Math.abs(dx)>5||Math.abs(dy)>5){dragged=true;fab.classList.add('sg-dragging');}if(dragged)savePosition(pointerStart.left+dx,pointerStart.top+dy);});
  function endDrag(e){if(pointerStart&&(!e||pointerStart.id===e.pointerId)){if(dragged){const r=fab.getBoundingClientRect();savePosition(r.left,r.top);}pointerStart=null;fab.classList.remove('sg-dragging');}}
  fab.addEventListener('pointerup',endDrag);fab.addEventListener('pointercancel',endDrag);
  fab.addEventListener('click',e=>{if(dragged){e.preventDefault();e.stopImmediatePropagation();dragged=false;return;}open();});
  window.addEventListener('resize',()=>{if(fab.style.left){const r=fab.getBoundingClientRect();savePosition(r.left,r.top);}});
  modal.addEventListener('click',e=>{if(e.target===modal)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close();});
  document.body.append(fab,modal);
  render();
  window.addEventListener('hashchange',()=>{render();});
  const langButton=document.getElementById('langBtn');
  langButton?.addEventListener('click',()=>setTimeout(()=>{render();},80));
  window.addEventListener('storage',e=>{if(e.key===LANG_KEY)render();});
})();