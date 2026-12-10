/* Digital Mana Badi shared voice engine — one shared male voice profile across the app. */
(function(){
  'use strict';
  const synth=window.speechSynthesis||null;
  let sequence=0;
  const maleHints=/\bmale\b|\bman\b|\bboy\b|ravi|prabhat|madhur|aarav|arjun|amit|rahul|veer|daniel|george|david|mark/i;
  const negativeFemale=/female|woman|girl/i;
  const selectedVoiceByLocale=new Map();
  function cleanSpeechText(value){
    let text=String(value==null?'':value).normalize('NFC');
    text=text.replace(/https?:\/\/\S+/gi,' ');
    text=text.replace(/(?:[#*0-9]\uFE0F?\u20E3)/g,' ');
    try{text=text.replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\p{Regional_Indicator}\p{Emoji_Modifier}]/gu,' ');}
    catch(e){text=text.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,' ');}
    text=text.replace(/[\uFE0E\uFE0F\u200D\u20E3]/g,' ');
    text=text.replace(/[⭐🌟🏆🪙🎉🎁🔊🔇➡⬅▶◀✓✔✕❓❗💡📚🎯🌱🌼🍎📝]/g,' ');
    text=text.replace(/[•·▪▫◆◇★☆→←↑↓➜➤]/g,' ');
    text=text.replace(/\s*([,;:])\s*/g,'$1 ');
    text=text.replace(/\s*([.!?])\s*/g,'$1 ');
    text=text.replace(/…+/g,'. ');
    text=text.replace(/\s+/g,' ').trim();
    return text;
  }
  function localeFor(text,requested){
    if(/[ఀ-౿]/.test(text))return 'te-IN';
    if(/[A-Za-z]/.test(text))return 'en-IN';
    const raw=String(requested||'').replace('_','-');
    if(/^te/i.test(raw))return 'te-IN';
    if(/^en/i.test(raw))return 'en-IN';
    return (window.__DMB_LANG||'te')==='te'?'te-IN':'en-IN';
  }
  function chooseVoice(voices,locale){
    const cached=selectedVoiceByLocale.get(locale);
    if(cached&&voices.includes(cached))return cached;
    const prefix=locale.slice(0,2).toLowerCase();
    const local=voices.filter(v=>v&&v.lang&&v.lang.replace('_','-').toLowerCase().startsWith(prefix));
    if(!local.length)return null;
    const exact=local.filter(v=>v.lang.replace('_','-').toLowerCase()===locale.toLowerCase());
    const pool=exact.length?exact:local;
    // One male-labelled voice per language is reused by Suri, Giri and narration.
    const selected=pool.find(v=>maleHints.test(v.name||'')&&!negativeFemale.test(v.name||''))||
      pool.find(v=>!negativeFemale.test(v.name||''))||null;
    if(selected)selectedVoiceByLocale.set(locale,selected);
    return selected;
  }
  function speak(value,requested,callback,character){
    let who=(character==='suri'||character==='giri')?character:'other';
    let text=String(value==null?'':value);
    if(typeof window.dmbTranslatePhrase==='function'){
      const translated=window.dmbTranslatePhrase(text);
      if(translated!==text){text=translated;requested=localeFor(text,requested);}
    }
    text=cleanSpeechText(text);
    // Short praise, retry and encouragement messages belong to Suri or Giri.
    if(who==='other'&&/(?:try again|count again|not quite|well done|great work|excellent|very good|brilliant|amazing|wonderful|keep going|correct!|శభాష్|భలే చేశావు|మళ్లీ ప్రయత్నించు|మరోసారి ప్రయత్నించు|పర్లేదు|చాలా బాగుంది|అద్భుతం|సూపర్)/i.test(text)) who=Math.random()<0.5?'suri':'giri';
    const id=++sequence;
    let finished=false;
    const done=()=>{if(finished||id!==sequence)return;finished=true;if(typeof callback==='function')callback();};
    window.__DMB_LAST_SAY=[text,requested,who];
    if(!text){if(callback)setTimeout(done,0);return;}
    if(!synth||window.GI_MUTE||typeof SpeechSynthesisUtterance==='undefined'){
      if(callback)setTimeout(done,550);
      return;
    }
    try{synth.cancel();}catch(e){}
    const locale=localeFor(text,requested);
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=locale;
    utterance.volume=1;
    // Same speaking profile for Suri, Giri and all narration.
    utterance.rate=0.95;
    utterance.pitch=0.94;
    const timeout=Math.min(60000,Math.max(6000,text.length*300));
    let started=false;
    const finishTimer=setTimeout(done,timeout);
    utterance.onend=()=>{clearTimeout(finishTimer);setTimeout(done,100);};
    utterance.onerror=()=>{clearTimeout(finishTimer);setTimeout(done,250);};
    function start(attempt){
      if(id!==sequence||started)return;
      const voices=synth.getVoices?synth.getVoices():[];
      if(!voices.length&&attempt<4){setTimeout(()=>start(attempt+1),150);return;}
      const selected=chooseVoice(voices,locale);
      if(selected)utterance.voice=selected;
      started=true;
      try{synth.speak(utterance);}catch(e){clearTimeout(finishTimer);done();}
    }
    setTimeout(()=>start(0),100);
  }
  window.dmbCleanSpeechText=cleanSpeechText;
  window.dmbSpeak=speak;
  window.say=speak;
  window.speak=(text,character)=>speak(text,(window.__DMB_LANG||'te')==='te'?'te-IN':'en-IN',null,character);
  window.repeatSay=function(){
    const last=window.__DMB_LAST_SAY;
    if(last)speak(last[0],last[1],null,last[2]);
  };
  window.dmbCancelSpeech=function(){sequence++;try{synth&&synth.cancel();}catch(e){}};

  let lastQuestionText='';
  function questionLocale(){return (window.__DMB_LANG||'te')==='te'?'te-IN':'en-IN';}
  window.dmbReadQuestion=function(prompt,options,big,root){
    const parts=[prompt,big].filter(Boolean).map(x=>String(x).replace(/<[^>]*>/g,' ').trim());
    if(Array.isArray(options)&&options.length){
      parts.push((window.__DMB_LANG||'te')==='te'?'ఎంపికలు:':'Answer options:');
      options.forEach((x,i)=>parts.push(((window.__DMB_LANG||'te')==='te'?'ఎంపిక ':'Option ')+(i+1)+'. '+String(x).replace(/<[^>]*>/g,' ').trim()));
    }
    lastQuestionText=parts.filter(Boolean).join('. ');
    root=root||document.querySelector('#gb')||document.querySelector('#app');
    const promptEl=root&&root.querySelector('.prompt,.q');
    if(promptEl)promptEl.dataset.dmbReadKey=String(promptEl.textContent||'').trim()+'|'+(Array.isArray(options)?options.join('|'):'');
    if(promptEl&&!promptEl.querySelector('#dmb-question-audio')){
      const controls=document.createElement('div');controls.id='dmb-question-audio';controls.style.cssText='display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:9px auto 12px';
      const replay=document.createElement('button');replay.type='button';replay.textContent=(window.__DMB_LANG||'te')==='te'?'🔊 మళ్లీ వినండి':'🔊 Replay';
      replay.style.cssText='border:1px solid #9bc9aa;background:#f1faf3;color:#175b36;border-radius:18px;padding:7px 13px;font:inherit;font-size:13px;font-weight:800';
      replay.onclick=()=>{if(lastQuestionText)speak(lastQuestionText,questionLocale(),null,'suri');};
      const mute=document.createElement('button');mute.type='button';mute.style.cssText=replay.style.cssText;
      const update=()=>{mute.textContent=window.GI_MUTE?((window.__DMB_LANG||'te')==='te'?'🔇 వాయిస్ ఆఫ్':'🔇 Muted'):((window.__DMB_LANG||'te')==='te'?'🔊 మ్యూట్':'🔊 Mute');};update();
      mute.onclick=()=>{window.GI_MUTE=!window.GI_MUTE;try{localStorage.setItem('dmb.speakerMuted',window.GI_MUTE?'1':'0');}catch(e){}if(window.GI_MUTE&&synth)try{synth.cancel();}catch(e){}const top=document.getElementById('mu');if(top)top.textContent=window.GI_MUTE?'🔇':'🔊';update();};
      controls.append(replay,mute);promptEl.insertAdjacentElement('afterend',controls);
    }
    if(!window.GI_MUTE&&lastQuestionText)speak(lastQuestionText,questionLocale(),null,'suri');
  };
  window.dmbQuestionCelebration=function(next){
    const lang=(window.__DMB_LANG||'te')==='te'?'te':'en',who=Math.random()<0.5?'suri':'giri';
    const line=window.dmbPickMascotDialogue?window.dmbPickMascotDialogue('correct',lang,who):(lang==='te'?'భలే చేశావు! చాలా బాగుంది!':'Wow! You did great!');
    const suri=document.getElementById('su'),giri=document.getElementById('gi'),wrap=document.createElement('div');
    wrap.id='dmb-question-celebration';wrap.style.cssText='position:fixed;inset:0;z-index:2500;background:#123b2dcc;display:flex;align-items:center;justify-content:center;padding:18px';
    const card=document.createElement('div');card.style.cssText='width:min(390px,100%);background:#fff;border:2px solid #b6d9bf;border-radius:24px;padding:18px 14px;text-align:center;box-shadow:0 18px 50px #0004;color:#174b35';
    const images=document.createElement('div');images.style.cssText='display:flex;justify-content:center;align-items:flex-end;gap:16px;min-height:125px';
    [suri,giri].forEach((img,i)=>{if(img&&img.src){const copy=document.createElement('img');copy.src=img.src;copy.alt=i===0?'SURI':'GIRI';copy.style.cssText='height:118px;max-width:44%;object-fit:contain';images.appendChild(copy);}});
    const whoEl=document.createElement('div');whoEl.textContent=who==='suri'?'🌟 SURI':'🐘 GIRI';whoEl.style.cssText='font-weight:900;font-size:16px;margin:6px 0';
    const message=document.createElement('div');message.textContent=line;message.style.cssText='font-size:20px;font-weight:900;line-height:1.45;margin:7px 0 12px';
    card.append(images,whoEl,message);wrap.appendChild(card);document.body.appendChild(wrap);
    let done=false;const go=()=>{if(done)return;done=true;wrap.remove();if(typeof next==='function')next();};
    if(!window.GI_MUTE&&typeof window.dmbSpeak==='function'){window.__DMB_CELEBRATION_BYPASS=true;window.dmbSpeak(line,lang==='te'?'te-IN':'en-IN',()=>{window.__DMB_CELEBRATION_BYPASS=false;setTimeout(go,350);},who);}else{window.__DMB_CELEBRATION_BYPASS=false;setTimeout(go,850);}
    window._dmbCloseQuestionCelebration=go;
  };

  // Read prompt-and-option screens in custom games through the same controls.
  if(typeof MutationObserver!=='undefined'&&document.body){
    const questionObserver=new MutationObserver(()=>{
      const overlay=document.getElementById('ov');
      const gameVisible=overlay&&getComputedStyle(overlay).display!=='none';
      const root=gameVisible?document.getElementById('gb'):document.getElementById('app');
      const prompt=root&&root.querySelector(gameVisible?'.prompt':'.q');
      if(!prompt||!window.dmbReadQuestion)return;
      const options=[...root.querySelectorAll('.opt,.opts button')].map(x=>x.textContent.trim()).filter(Boolean);
      const clone=prompt.cloneNode(true);
      const audio=clone.querySelector('#dmb-question-audio');if(audio)audio.remove();
      const question=String(clone.textContent||'').trim();
      const key=question+'|'+options.join('|');
      if(key!=='|'&&prompt.dataset.dmbReadKey!==key)window.dmbReadQuestion(question,options,null,root);
    });
    questionObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  // Custom game answer handlers also call the shared voice function with praise.
  const originalDmbSpeak=window.dmbSpeak;
  window.dmbSpeak=function(value,requested,callback,character){
    const text=String(value==null?'':value);
    const praise=/(?:\bcorrect\b|\bwell done\b|\bgreat work\b|\bexcellent\b|\bvery good\b|\bbrilliant\b|\bamazing\b|\bwonderful\b|\bfantastic\b|\ball pairs found\b|శభాష్|భలే|చాలా బాగుంది|అద్భుతం|సూపర్|అదిరిపోయింది)/i.test(text);
    if(!window.__DMB_CELEBRATION_BYPASS&&document.getElementById('gb')&&praise&&window.dmbQuestionCelebration){
      return window.dmbQuestionCelebration(callback);
    }
    return originalDmbSpeak(value,requested,callback,character);
  };
  const style=document.createElement('style');
  style.id='dmb-premium-controls';
  style.textContent=
    '@keyframes dmb-install-drop{0%{opacity:0;transform:translateY(-13px) scale(.94)}70%{opacity:1;transform:translateY(2px) scale(1.02)}100%{opacity:1;transform:translateY(0) scale(1)}}'+
    '#inst:not(.install-ready){display:none!important}#inst.install-ready{display:inline-flex!important;align-items:center;justify-content:center;gap:5px;padding:7px 11px;border:1px solid #b6dfc4;border-radius:18px;background:linear-gradient(135deg,#23864c,#155d35);color:#fff;font-family:inherit;font-size:11px;font-weight:800;line-height:1.1;white-space:nowrap;box-shadow:0 4px 12px #174b3533;animation:dmb-install-drop .42s cubic-bezier(.2,.8,.25,1) both}#inst.install-ready:active{transform:translateY(1px)}'+
    '.dmb-task-mascots{display:flex;align-items:flex-end;justify-content:center;gap:18px;margin:10px auto 14px;min-height:112px}.dmb-task-mascots img{height:112px;max-width:43%;object-fit:contain;filter:drop-shadow(0 7px 10px #174b3528);animation:dmb-mascot-bob 2.8s ease-in-out infinite}.dmb-task-mascots img+img{animation-delay:.45s}@keyframes dmb-mascot-bob{50%{transform:translateY(-5px)}}'+
    '@media(max-width:520px){#inst.install-ready{font-size:10px;padding:7px 8px;max-width:94px;white-space:normal;text-align:center}.dmb-task-mascots img{height:100px}}@media(prefers-reduced-motion:reduce){#inst.install-ready,.dmb-task-mascots img{animation:none}}';
  style.textContent += '#st,#coin{display:none!important}';
  document.head.appendChild(style);
})();
