/* Page-aware Suri & Giri guided chat for Digital Mana Badi. */
(function(){
 if(document.getElementById('sg-help-fab'))return;
 const VOICE_KEY='dmb.help.voice',LANG_KEY='dmb.language';
 const te=()=>((window.__DMB_LANG||localStorage.getItem(LANG_KEY)||'te')==='te'),L=(t,e)=>te()?t:e;
 const cls=()=>Number(new URLSearchParams(location.search).get('class')||localStorage.getItem('dmb.selectedClass')||0);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const assets=()=>{let a={};try{if(typeof IMG!=='undefined')a=IMG||{};}catch(e){}return{s:a.suri||document.querySelector('#su,#wel-suri')?.getAttribute('src')||'',g:a.giri||document.querySelector('#gi,#wel-giri')?.getAttribute('src')||''};};
 const im=assets();let voiceOn=localStorage.getItem(VOICE_KEY)!=='0',lastText='',lastSpeaker='suri';
 const style=document.createElement('style');style.id='sg-help-styles';
 style.textContent=[
 '#sg-help-fab{position:fixed;right:14px;bottom:92px;z-index:80;display:flex;align-items:center;gap:8px;padding:7px 14px 7px 8px;border:2px solid #1b6b3a;border-radius:32px;background:linear-gradient(135deg,#fff,#e8f6ed);box-shadow:0 7px 22px rgba(23,75,53,.22);color:#174b35;font-family:inherit;font-size:13px;font-weight:800;cursor:pointer}',
 '#sg-help-fab .sg-avatars{display:flex;align-items:center}#sg-help-fab img{width:34px;height:38px;object-fit:contain}#sg-help-fab img+img{margin-left:-7px}',
 '#sg-help-modal{position:fixed;inset:0;z-index:120;background:rgba(13,39,26,.56);backdrop-filter:blur(5px);display:none;align-items:center;justify-content:center;padding:16px}',
 '#sg-help-modal.on{display:flex}#sg-help-modal .panel{position:relative;width:min(100%,420px);max-height:84vh;overflow:auto;background:linear-gradient(180deg,#f7fff9,#fff 42%);border:1px solid #cfe6d5;border-radius:25px;padding:18px 17px 16px;text-align:center;box-shadow:0 22px 65px #0004}',
 '#sg-help-modal .close{position:absolute;right:11px;top:11px;width:32px;height:32px;border:0;border-radius:50%;background:#eaf5ed;color:#245d3b;font-size:18px;font-weight:900;cursor:pointer}',
 '#sg-help-modal .mascots{display:flex;align-items:flex-end;justify-content:center;gap:12px;min-height:108px;padding:5px 32px}#sg-help-modal .mascots img{height:104px;max-width:43%;object-fit:contain;filter:drop-shadow(0 5px 8px #19533024)}',
 '#sg-help-modal .help-heading{margin:3px 0 4px;color:#174b35;font-size:18px;font-weight:900}#sg-help-modal .page-label{font-size:11px;color:#65816d;font-weight:800;margin:0 0 10px}',
 '#sg-help-modal .chat-log{display:flex;flex-direction:column;gap:8px;max-height:34vh;overflow:auto;text-align:left;padding:2px 1px 8px}',
 '#sg-help-modal .chat-msg{max-width:94%;padding:10px 12px;border-radius:15px;font-size:13px;line-height:1.55;font-weight:700;white-space:pre-wrap}#sg-help-modal .chat-msg.bot{align-self:flex-start;background:#eff8f1;border:1px solid #d8eadc;color:#244b34;border-bottom-left-radius:5px}#sg-help-modal .chat-msg.user{align-self:flex-end;background:#1b6b3a;color:#fff;border-bottom-right-radius:5px}',
 '#sg-help-modal .chat-form{display:flex;gap:7px;margin-top:7px}#sg-help-modal .chat-form input{min-width:0;flex:1;border:1.5px solid #cfe3d4;border-radius:13px;padding:11px 12px;font:inherit;font-size:13px;outline:none}#sg-help-modal .chat-form input:focus{border-color:#279654;box-shadow:0 0 0 3px #27965420}#sg-help-modal .chat-form button{border:0;border-radius:13px;padding:0 15px;background:linear-gradient(135deg,#279654,#1b6b3a);color:#fff;font:inherit;font-size:13px;font-weight:900;cursor:pointer}',
 '#sg-help-modal .chat-actions{display:flex;gap:8px;margin-top:9px}#sg-help-modal .chat-actions button{flex:1;min-height:40px;border:1px solid #d4e7d9;border-radius:12px;background:#f5fbf6;color:#205b39;font:inherit;font-size:12px;font-weight:900;cursor:pointer}',
 '#sg-help-modal button:focus-visible,#sg-help-fab:focus-visible{outline:3px solid #e8ad32;outline-offset:3px}',
 '@media(max-width:430px){#sg-help-fab{right:10px;bottom:88px;padding:6px 9px;gap:6px}#sg-help-fab img{width:29px;height:33px}#sg-help-modal{padding:12px}#sg-help-modal .panel{padding:16px 13px 13px;border-radius:22px}#sg-help-modal .mascots{min-height:96px}#sg-help-modal .mascots img{height:92px}}'
 ].join('');
 document.head.appendChild(style);
 const fab=document.createElement('button');fab.id='sg-help-fab';fab.type='button';fab.setAttribute('aria-label','Ask Suri and Giri for help');fab.setAttribute('aria-haspopup','dialog');
 const modal=document.createElement('div');modal.id='sg-help-modal';
 function context(){
  const parts=(location.hash.replace(/^#/,'')||'home').split('/'),page=parts[0],a=parts[1]||'',b=parts[2]||'',c=cls(),path=location.pathname.toLowerCase();
  const subjects={en:L('ఇంగ్లీష్','English'),ma:L('గణితం','Maths'),te:L('తెలుగు','Telugu'),evs:'EVS'};
  const subject=subjects[b]||b,title=document.querySelector('#app .top b, #app h2, #app h3')?.textContent?.trim()||'';
  const names={home:L('హోమ్ పేజీ','Home page'),days:L('రోజుల కార్యాచరణ','Learning days'),day:L('రోజు '+a+' · '+(subject||'పాఠం'),'Day '+a+' · '+(subject||'Lesson')),daily:L('రోజువారీ ప్రశ్నలు','Daily questions'),rewards:'Stars & Rewards',garden:'Learning Garden',tgarden:L('తెలుగు తోట','Telugu Garden'),letters:'Capital Letters',smallletters:'Small Letters',numbers:'Numbers 1–100',letter:L('అక్షర రాత అభ్యాసం','Letter tracing'),small:L('చిన్న అక్షరాల అభ్యాసం','Small-letter practice'),number:L('సంఖ్యల అభ్యాసం','Number practice'),quest:'Skill Arena',gifts:L('ప్రేరణ బ్యాడ్జీలు','Inspiration badges')};
  let label=names[page]||title||L('అభ్యాస పేజీ','Learning page');if(page==='home'&&/class1-2|class3-5/.test(path))label=L('తరగతి '+(c||'')+' హోమ్','Class '+(c||'')+' Home');
  return{page,a,b,c,label,subject,title};
 }
 function guide(){
  const x=context(),p=x.page,map={
   home:L('స్వాగతం! ఈ హోమ్ పేజీ నుంచి ఈరోజు పాఠాన్ని లేదా Learning Garden‌ను ప్రారంభించవచ్చు.','Welcome! From this Home page, start today’s lesson or open the Learning Garden.'),
   days:L('మీకు కావలసిన రోజును తెరవండి. ఆ రోజు ఇచ్చిన అంశాలను క్రమంగా పూర్తి చేయండి.','Open the day you want and complete its learning sections in order.'),
   day:L('ఇది రోజు '+x.a+'. '+(x.subject||'ఈ')+' పాఠాన్ని చదివి, కనిపించే activity పూర్తి చేయండి. పూర్తయ్యాక Continue నొక్కండి.','You are on Day '+x.a+'. Read the '+(x.subject||'lesson')+' section, complete the activity shown, then tap Continue.'),
   daily:L('ప్రశ్నను చదివి సమాధానం ఎంచుకోండి. అవసరమైతే Hint ఉపయోగించి మళ్లీ ప్రయత్నించండి.','Read each question and choose an answer. Use the hint if you need help.'),
   rewards:L('ఇక్కడ మీ Stars, Reward Coins, Learning Streak, progress మరియు Inspiration Badges కనిపిస్తాయి. Badge పై నొక్కితే ఆ వ్యక్తి వివరాలు తెలుసుకోవచ్చు.','This page shows your Stars, Reward Coins, Learning Streak, progress and Inspiration Badges. Tap a badge to learn about that person.'),
   garden:L('Learning Garden‌లో అక్షరం లేదా సంఖ్యను ఎంచుకుని దాని శబ్దాన్ని వినండి.','In the Learning Garden, choose a letter or number and listen to its sound.'),
   tgarden:L('తెలుగు అక్షరాన్ని ఎంచుకుని దాని శబ్దాన్ని విని, చూపించిన విధంగా అభ్యాసం చేయండి.','Choose a Telugu letter, listen to it and practise using the guide shown.'),
   letters:L('పెద్ద English అక్షరాన్ని ఎంచుకుని దాని శబ్దం, పదాన్ని గుర్తించండి.','Choose a capital English letter and learn its sound and example word.'),
   smallletters:L('చిన్న English అక్షరాన్ని ఎంచుకుని దాని శబ్దం, పదాన్ని గుర్తించండి.','Choose a small English letter and learn its sound and example word.'),
   numbers:L('1 నుంచి 100 వరకు సంఖ్యను ఎంచుకుని గుర్తించండి.','Choose and recognise numbers from 1 to 100.'),
   letter:L('చుక్కల గీతను అనుసరించి అక్షరాన్ని రాయండి. పూర్తయ్యాక Check నొక్కండి.','Trace the letter along the dotted guide, then tap Check.'),
   small:L('చిన్న అక్షరాన్ని చూపించిన గీతపై అభ్యాసం చేయండి.','Practise the small letter along the guide shown.'),
   number:L('సంఖ్యను చూపించిన గీతపై అభ్యాసం చేయండి.','Practise the number using the guide shown.'),
   quest:L('Skill Arenaలో కథలు, పఠనం, గణిత ఆటలు, చార్ట్ కార్యకలాపాలు ఉన్నాయి. మీకు కావలసిన activity ప్రారంభించండి.','Skill Arena includes stories, reading, maths games and chart activities. Open an activity to begin.'),
   gifts:L('Inspiration Badge పై నొక్కితే ఆ వ్యక్తి గురించి వివరాలు చదవచ్చు, వినవచ్చు.','Tap an Inspiration Badge to read and listen to that person’s profile.')
  };
  let answer=map[p]||L('ఈ పేజీలో కనిపించే సూచనలను అనుసరించండి. ఏ activity గురించి సందేహం ఉన్నా ఇక్కడ అడగండి.','Follow the instructions visible on this page. Ask me about any activity you are working on.');
  if(x.c)answer+=L(' మీరు '+x.c+'వ తరగతిలో ఉన్నారు.',' You are in Class '+x.c+'.');
  if(x.c>=3&&/garden|letter|small|number|tgarden/.test(p))answer=L('3–5 తరగతుల్లో writing-pad tracing లేదు. ఈ తరగతి పాఠంలోని ప్రశ్నలు, చర్చలు, ఆటలు పూర్తి చేయండి.','Classes 3–5 do not use writing-pad tracing. Complete the lesson questions, discussions and games.');
  if(x.title&&p==='day')answer+=' '+L('ప్రస్తుతం తెరిచి ఉన్న అంశం: ','Current activity: ')+x.title+'.';return answer;
 }
 function build(){
  fab.innerHTML='<span class="sg-avatars">'+(im.s?'<img src="'+esc(im.s)+'" alt="Suri">':'')+(im.g?'<img src="'+esc(im.g)+'" alt="Giri">':'')+'</span><span class="sg-fab-title">'+L('సూరి & గిరి సహాయం','Suri & Giri Help')+'</span>';
  modal.innerHTML='<section class="panel" role="dialog" aria-modal="true" aria-label="Suri and Giri help"><button class="close" type="button" aria-label="Close">✕</button><div class="mascots">'+(im.s?'<img src="'+esc(im.s)+'" alt="Suri">':'')+(im.g?'<img src="'+esc(im.g)+'" alt="Giri">':'')+'</div><h3 class="help-heading">'+L('సూరి & గిరి మీకు సహాయం చేస్తారు','Suri & Giri are here to help')+'</h3><div class="page-label" id="sg-help-page"></div><div class="chat-log" id="sg-help-log" aria-live="polite"></div><form class="chat-form" id="sg-help-form"><input id="sg-help-input" type="text" autocomplete="off" maxlength="240" placeholder="'+L('మీ సందేహం ఇక్కడ అడగండి…','Ask your question here…')+'"><button type="submit">'+L('పంపు','Send')+'</button></form><div class="chat-actions"><button type="button" id="sg-help-voice"></button><button type="button" id="sg-help-repeat">'+L('🔁 మళ్లీ వినండి','🔁 Listen again')+'</button></div></section>';
 }
 build();document.body.append(fab,modal);
 const log=modal.querySelector('#sg-help-log'),pageLabel=modal.querySelector('#sg-help-page'),input=modal.querySelector('#sg-help-input');
 function voiceLabel(){modal.querySelector('#sg-help-voice').textContent=voiceOn?L('🔊 Voice On','🔊 Voice On'):L('🔇 Voice Off','🔇 Voice Off');}
 function speak(text,who){lastText=text;lastSpeaker=who||'suri';if(!voiceOn)return;if(typeof window.say==='function')window.say(text,te()?'te-IN':'en-IN',null,lastSpeaker);else if(typeof window.speak==='function')window.speak(text,lastSpeaker);}
 function add(text,kind){const el=document.createElement('div');el.className='chat-msg '+kind;el.textContent=text;log.appendChild(el);while(log.children.length>8)log.removeChild(log.firstChild);log.scrollTop=log.scrollHeight;}
 function answer(text,voice=true){add(text,'bot');lastText=text;lastSpeaker=Math.random()<.5?'suri':'giri';if(voice)speak(text,lastSpeaker);}
 function respond(question){
  const x=context(),q=String(question||'').toLowerCase().trim();if(!q)return guide();
  if(/class|తరగతి|క్లాస్/.test(q))return L('మీరు ప్రస్తుతం '+(x.c||'')+'వ తరగతి పేజీలో ఉన్నారు. తరగతి మార్చాలంటే Home లోని Switch Class / తరగతి మార్చు ఉపయోగించండి.','You are currently in Class '+(x.c||'')+'. To change class, use Switch Class on the Home page.');
  if(/star|reward|coin|బహుమతి|స్టార్|నాణెం/.test(q))return L('మీరు సంపాదించిన Stars, Coins, Learning Streak మరియు Badges అన్నీ Rewards పేజీలో కనిపిస్తాయి.','Your earned Stars, Coins, Learning Streak and Badges are shown on the Rewards page.');
  if(/voice|sound|audio|శబ్దం|వాయిస్|వినిపించ|మాట్లాడు/.test(q))return L('Voice On/Off బటన్‌తో నా మాటల శబ్దాన్ని నియంత్రించవచ్చు. Listen again నొక్కితే చివరి సమాధానం మళ్లీ వినిపిస్తుంది.','Use the Voice On/Off button to control spoken replies. Tap Listen again to replay the latest answer.');
  if(/language|భాష|తెలుగు|english|ఇంగ్లీష్/.test(q))return L('Header లోని తెలుగు ⇄ EN బటన్‌తో యాప్ భాష మార్చవచ్చు.','Use the Telugu ⇄ EN button in the header to switch the app language.');
  if(/hint|wrong|తప్పు|సూచన/.test(q))return L('సమాధానం తెలియకపోతే activity లోని Hint నొక్కండి. సూచన చూసి మరోసారి ప్రయత్నించండి.','If you are unsure, tap Hint in the activity, read the clue and try again.');
  if(/next|continue|తర్వాత|కొనసాగ|ముందుకు/.test(q))return L('ప్రస్తుత activity పూర్తి చేసిన తర్వాత Continue / Next నొక్కండి. ఆట ఆటోమేటిక్‌గా ముందుకు వెళ్తే తదుపరి ప్రశ్నను అనుసరించండి.','After finishing the current activity, tap Continue or Next. If it advances automatically, follow the next question.');
  if(/letter|అక్షర|రాయ|trac|writing|రాత|number|సంఖ్య/.test(q))return x.c>=3?L('3–5 తరగతుల్లో writing-pad tracing లేదు. పాఠ్యాంశంలోని ప్రశ్నలు, చర్చలు, ఆటల ద్వారా అభ్యాసం చేయండి.','Classes 3–5 do not have writing-pad tracing. Practise through lesson questions, discussions and games.'):L('Learning Garden లో అక్షరం లేదా సంఖ్యను ఎంచుకోండి. శబ్దం విని, చూపించిన గైడ్‌ను అనుసరించి Check నొక్కండి.','Choose a letter or number in the Learning Garden, listen to its sound, follow the guide and tap Check.');
  if(/today|day|రోజు|పాఠం|activity|కార్యకలాప/.test(q))return guide();
  return L('నేను ప్రస్తుతం తెరిచి ఉన్న '+x.label+' గురించి సహాయం చేస్తున్నాను. '+guide()+' మీ సందేహాన్ని కొంచెం స్పష్టంగా అడగండి.','I’m helping with the '+x.label+' you currently have open. '+guide()+' Please ask a little more specifically.');
 }
 function refresh(announce){
  const x=context();pageLabel.textContent=L('ప్రస్తుత పేజీ: ','Current page: ')+x.label+(x.c?L(' · తరగతి ',' · Class ')+x.c:'');
  log.innerHTML='';add(L('హాయ్! నేను సూరిని. గిరితో కలిసి ఈ పేజీలో నీకు సహాయం చేస్తాం.','Hi! I’m Suri. Giri and I can help you with this page.'),'bot');answer(guide(),announce);
 }
 function open(){modal.classList.add('on');fab.setAttribute('aria-expanded','true');refresh(true);modal.querySelector('.close').focus();}
 function close(){modal.classList.remove('on');fab.setAttribute('aria-expanded','false');fab.focus();}
 fab.addEventListener('click',open);modal.querySelector('.close').addEventListener('click',close);
 modal.addEventListener('click',e=>{if(e.target===modal)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('on'))close();});
 modal.querySelector('#sg-help-form').addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'user');input.value='';answer(respond(q),true);});
 modal.querySelector('#sg-help-voice').addEventListener('click',()=>{voiceOn=!voiceOn;localStorage.setItem(VOICE_KEY,voiceOn?'1':'0');voiceLabel();if(!voiceOn&&window.speechSynthesis)window.speechSynthesis.cancel();else speak(lastText||guide(),lastSpeaker);});
 modal.querySelector('#sg-help-repeat').addEventListener('click',()=>speak(lastText||guide(),lastSpeaker));
 voiceLabel();refresh(false);
 window.addEventListener('hashchange',()=>{if(modal.classList.contains('on'))refresh(false);});
 document.getElementById('langBtn')?.addEventListener('click',()=>setTimeout(()=>{
  const heading=modal.querySelector('.help-heading'),fabTitle=fab.querySelector('.sg-fab-title'),send=modal.querySelector('.chat-form button'),repeat=modal.querySelector('#sg-help-repeat');
  if(heading)heading.textContent=L('సూరి & గిరి మీకు సహాయం చేస్తారు','Suri & Giri are here to help');
  if(fabTitle)fabTitle.textContent=L('సూరి & గిరి సహాయం','Suri & Giri Help');
  if(input)input.placeholder=L('మీ సందేహం ఇక్కడ అడగండి…','Ask your question here…');
  if(send)send.textContent=L('పంపు','Send');if(repeat)repeat.textContent=L('🔁 మళ్లీ వినండి','🔁 Listen again');voiceLabel();
  if(modal.classList.contains('on'))refresh(false);
 },180));
})();