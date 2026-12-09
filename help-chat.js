/* Shared, context-aware Suri & Giri help for the welcome and class pages. */
(function(){
  if(document.getElementById('sg-help-fab'))return;
  const te=()=>((window.__DMB_LANG||localStorage.getItem('dmb.language')||'te')==='te');
  const cls=()=>Number(new URLSearchParams(location.search).get('class')||localStorage.getItem('dmb.selectedClass')||0);
  const images=()=>({s:document.querySelector('#su,#wel-suri')?.src||'',g:document.querySelector('#gi,#wel-giri')?.src||''});
  const im=images();
  const fab=document.createElement('button');fab.id='sg-help-fab';fab.type='button';
  const modal=document.createElement('div');modal.id='sg-help-modal';
  const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels=()=>te()?['💬 సూరి & గిరి సహాయం','తరగతి','కార్యకలాపాలు','అభ్యాసం','భాష','మళ్లీ వినండి']:['💬 Suri & Giri Help','My class','Activities','Practice','Language','Listen again'];
  function build(){
    const l=labels();
    fab.innerHTML=(im.s?'<img src="'+esc(im.s)+'" alt="Suri">':'')+'<span>'+l[0]+'</span>';
    modal.innerHTML='<section class="panel" role="dialog" aria-modal="true" aria-label="Suri and Giri help"><button class="close" type="button" aria-label="Close">✕</button><div class="mascots">'+(im.s?'<img src="'+esc(im.s)+'" alt="Suri">':'')+(im.g?'<img src="'+esc(im.g)+'" alt="Giri">':'')+'</div><div class="bubble" id="sg-help-answer" aria-live="polite"></div><div class="topics"><button data-topic="class">📚 '+l[1]+'</button><button data-topic="task">🎮 '+l[2]+'</button><button data-topic="practice">✍️ '+l[3]+'</button><button data-topic="language">🔊 '+l[4]+'</button></div><button type="button" id="sg-help-repeat" style="width:100%;margin-top:9px;border:0;border-radius:12px;padding:10px;background:#e7f4eb;color:#174b35;font-weight:900">🔊 '+l[5]+'</button></section>';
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
    let text=routes[page]||L('ఈ పేజీలోని సూచనలను చదివి కార్యాచరణను ప్రారంభించండి.','Read the instructions on this page and begin the activity.');\n    if(page==='home'&&/class1-2|class3-5/.test(location.pathname))text=L('తిరిగి స్వాగతం! మీ తరగతి '+(c||'')+'. అభ్యాస తోట లేదా ఈరోజు కార్యాచరణను ఎంచుకోండి.','Welcome back to Class '+(c||'')+'. Choose the Learning Garden or today’s activity.');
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
  fab.addEventListener('click',()=>{modal.classList.add('on');refresh(true);});
  modal.querySelector('.close').addEventListener('click',()=>modal.classList.remove('on'));
  modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('on');});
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
    const l=labels(),topicLabels=[l[1],l[2],l[3],l[4]],icons=['📚 ','🎮 ','✍️ ','🔊 '];
    const span=fab.querySelector('span');if(span)span.textContent=l[0];
    modal.querySelectorAll('[data-topic]').forEach((b,i)=>b.textContent=icons[i]+topicLabels[i]);
    const repeat=modal.querySelector('#sg-help-repeat');if(repeat)repeat.textContent='🔊 '+l[5];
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
        setTimeout(()=>{modal.classList.remove('on');refresh(false);},6500);
      },1400);
    }
  }catch(e){}
})();