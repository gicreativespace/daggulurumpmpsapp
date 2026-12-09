/* Digital Mana Badi shared voice engine — Suri & Giri male; general narration female. */
(function(){
  'use strict';
  const synth=window.speechSynthesis||null;
  let sequence=0;
  const maleHints=/\bmale\b|\bman\b|\bboy\b|ravi|prabhat|madhur|aarav|arjun|amit|rahul|veer|daniel|george|david|mark/i;
  const femaleHints=/\bfemale\b|\bwoman\b|\bgirl\b|priya|neha|aditi|swara|rhea|samantha|susan|zira|heera/i;
  const negativeFemale=/female|woman|girl/i;
  const negativeMale=/\bmale\b|\bman\b|\bboy\b/i;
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
  function chooseVoice(voices,locale,character){
    const prefix=locale.slice(0,2).toLowerCase();
    const local=voices.filter(v=>v&&v.lang&&v.lang.replace('_','-').toLowerCase().startsWith(prefix));
    if(!local.length)return null;
    const exact=local.filter(v=>v.lang.replace('_','-').toLowerCase()===locale.toLowerCase());
    const pool=exact.length?exact:local;
    const mascot=character==='suri'||character==='giri';
    if(mascot){
      // Both mascots use one shared voice. Prefer voices whose names identify a male speaker.
      const explicitMale=pool.find(v=>maleHints.test(v.name||'')&&!negativeFemale.test(v.name||''));
      if(explicitMale)return explicitMale;
      // If the platform does not label gender, use a neutral locale voice rather than
      // explicitly selecting a voice labelled female. Browser voices vary by device.
      return pool.find(v=>!negativeFemale.test(v.name||''))||null;
    }
    return pool.find(v=>femaleHints.test(v.name||'')&&!negativeMale.test(v.name||''))||
      pool.find(v=>!negativeMale.test(v.name||''))||pool[0];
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
    utterance.rate=who==='other'?1.0:0.94;
    // Keep Suri and Giri on the same male voice profile and pitch.
    utterance.pitch=who==='other'?1.04:0.98;
    const timeout=Math.min(60000,Math.max(6000,text.length*300));
    let started=false;
    const finishTimer=setTimeout(done,timeout);
    utterance.onend=()=>{clearTimeout(finishTimer);setTimeout(done,100);};
    utterance.onerror=()=>{clearTimeout(finishTimer);setTimeout(done,250);};
    function start(attempt){
      if(id!==sequence||started)return;
      const voices=synth.getVoices?synth.getVoices():[];
      if(!voices.length&&attempt<4){setTimeout(()=>start(attempt+1),150);return;}
      const selected=chooseVoice(voices,locale,who);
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
  const style=document.createElement('style');
  style.id='dmb-premium-controls';
  style.textContent=
    '@keyframes dmb-install-drop{0%{opacity:0;transform:translateY(-13px) scale(.94)}70%{opacity:1;transform:translateY(2px) scale(1.02)}100%{opacity:1;transform:translateY(0) scale(1)}}'+
    '#inst:not(.install-ready){display:none!important}#inst.install-ready{display:inline-flex!important;align-items:center;justify-content:center;gap:5px;padding:7px 11px;border:1px solid #b6dfc4;border-radius:18px;background:linear-gradient(135deg,#23864c,#155d35);color:#fff;font-family:inherit;font-size:11px;font-weight:800;line-height:1.1;white-space:nowrap;box-shadow:0 4px 12px #174b3533;animation:dmb-install-drop .42s cubic-bezier(.2,.8,.25,1) both}#inst.install-ready:active{transform:translateY(1px)}'+
    '.dmb-task-mascots{display:flex;align-items:flex-end;justify-content:center;gap:18px;margin:10px auto 14px;min-height:112px}.dmb-task-mascots img{height:112px;max-width:43%;object-fit:contain;filter:drop-shadow(0 7px 10px #174b3528);animation:dmb-mascot-bob 2.8s ease-in-out infinite}.dmb-task-mascots img+img{animation-delay:.45s}@keyframes dmb-mascot-bob{50%{transform:translateY(-5px)}}'+
    '@media(max-width:520px){#inst.install-ready{font-size:10px;padding:7px 8px;max-width:94px;white-space:normal;text-align:center}.dmb-task-mascots img{height:100px}}@media(prefers-reduced-motion:reduce){#inst.install-ready,.dmb-task-mascots img{animation:none}}';
  document.head.appendChild(style);
})();
