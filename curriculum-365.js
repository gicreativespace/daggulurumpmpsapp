/* ManaBadi 365 daily curriculum presentation helpers.
   Content is selected deterministically by class + learning day and works offline. */
(function(){
  const themes=[
    ["పునాది & ప్రాథమికాలు","Foundations & Basics"],
    ["గుర్తింపు & అవగాహన","Recognition & Understanding"],
    ["సాధన & అన్వయం","Practice & Application"],
    ["భాషా & సంఖ్యా నైపుణ్యాలు","Language & Number Skills"],
    ["ఆలోచన & తర్కం","Thinking & Reasoning"],
    ["చదవడం & అర్థం చేసుకోవడం","Reading & Comprehension"],
    ["సమస్య పరిష్కారం","Problem Solving"],
    ["జ్ఞాన విస్తరణ","Knowledge Expansion"],
    ["నైపుణ్యాల అభివృద్ధి","Skill Development"],
    ["సృజనాత్మక అభ్యాసం","Creative Learning"],
    ["పునశ్చరణ & పట్టు","Revision & Mastery"],
    ["సంవత్సరాంత సవాళ్లు","Year-end Challenges"]
  ];
  const monthRanges=[[1,31],[32,59],[60,90],[91,120],[121,151],[152,181],[182,212],[213,243],[244,273],[274,304],[305,334],[335,365]];
  function monthIndex(day){return monthRanges.findIndex(r=>day>=r[0]&&day<=r[1]);}
  function itemAt(list,day,cls,offset){return list.length?list[((day-1)*3+cls*5+offset)%list.length]:null;}
  function card(subject,cls,day){
    const m=monthIndex(day),theme=themes[Math.max(0,m)];
    if(subject==="ma"){
      const examples=[
        ["లెక్కింపు & సంఖ్యలు","Counting & Numbers","వస్తువులను ఒక్కొక్కటిగా లెక్కించి సంఖ్యతో జత చేయండి.","Count objects one by one and match them with numerals.","🔢"],
        ["కూడిక & తీసివేత","Addition & Subtraction","సంఖ్యలను కలిపి, తీసివేసి సమాధానాన్ని తనిఖీ చేయండి.","Combine and take away numbers, then check the result.","➕"],
        ["గుణకారం","Multiplication","సమాన సమూహాలను కలిపి గుణకారంగా ఆలోచించండి.","Think of multiplication as equal groups.","✖️"],
        ["భాగాహారం & కొలతలు","Division & Measurement","సమానంగా పంచడం, పొడవు మరియు బరువును పోల్చడం నేర్చుకోండి.","Learn equal sharing and compare length and weight.","📏"],
        ["భిన్నాలు & దశాంశాలు","Fractions & Decimals","ఒక సంపూర్ణాన్ని సమాన భాగాలుగా విభజించి చూడండి.","Explore how a whole can be divided into equal parts.","🧩"]
      ];
      const x=examples[cls-1];return {icon:x[4],titleTe:x[0],titleEn:x[1],descTe:x[2],descEn:x[3],themeTe:theme[0],themeEn:theme[1]};
    }
    if(subject==="te"){
      const words=(window.DMB_DATA?.telugu?.words||[]).filter(x=>(x.c||1)<=cls);
      const x=itemAt(words,day,cls,1)||{w:"అమ్మ",e:"👩"};
      return {icon:x.e||"అ",titleTe:"ఈరోజు తెలుగు పదం",titleEn:"Telugu Word of the Day",descTe:"పదాన్ని చదవండి: "+x.w,descEn:"Read this Telugu word: "+x.w,themeTe:theme[0],themeEn:theme[1]};
    }
    if(subject==="en"){
      const words=(window.DMB_DATA?.english?.words||[]).filter(x=>(x.c||1)<=cls);
      const x=itemAt(words,day,cls,2)||{w:"SUN",e:"☀️"};
      return {icon:x.e||"🔤",titleTe:"ఈరోజు English పదం",titleEn:"English Word of the Day",descTe:x.w+" — "+(x.hint||"పదాన్ని చదివి పలకండి."),descEn:x.w+" — "+(x.hint||"Read and say the word."),themeTe:theme[0],themeEn:theme[1]};
    }
    const topics=(window.DMB_DATA?.evs?.topics||[]).filter(x=>(x.minClass||1)<=cls);
    const topic=itemAt(topics,day,cls,3)||topics[0];
    const c=topic?.cards?.[((day+cls)%Math.max(1,topic.cards.length))]||topic?.cards?.[0];
    return {icon:c?.e||topic?.icon||"🌍",titleTe:c?.te||topic?.te||"ప్రకృతి",titleEn:c?.en||topic?.en||"Nature",descTe:c?.descTe||"మన చుట్టూ ఉన్న ప్రపంచాన్ని గమనించి తెలుసుకుందాం.",descEn:c?.descEn||"Observe and learn about the world around us.",themeTe:theme[0],themeEn:theme[1]};
  }
  window.DMB365={theme(day){const t=themes[Math.max(0,monthIndex(Math.max(1,Math.min(365,day))))];return {te:t[0],en:t[1]};},card};
})();