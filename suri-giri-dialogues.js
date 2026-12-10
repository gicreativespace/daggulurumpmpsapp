/* SURI & GIRI bilingual conversation library.
   Original child-friendly Telugu and English lines; rotates without immediate repeats. */
(function () {
  'use strict';
  const L = {
    te: {
      suri: {
        welcome: ['హాయ్ పిల్లలూ! ఈరోజు కొత్త విషయాలు నేర్చుకుందామా?', 'మన అభ్యాస సమయం మొదలైంది. ఉత్సాహంగా సిద్ధమా?', 'నమస్కారం చిన్నారులూ! ఈరోజు కలిసి నేర్చుకుందాం.'],
        start: ['సరే! మన మొదటి పనిని ప్రారంభిద్దాం.', 'శ్రద్ధగా చూడు. ఆలోచించి సమాధానం చెప్పు.', 'నెమ్మదిగా, ఒక్కో అడుగు ముందుకు వెళ్దాం.'],
        correct: ['భలే చేశావు! చాలా బాగుంది!','సూపర్! ఇలాగే నేర్చుకుంటూ ఉండు!','అద్భుతం! నీకు నువ్వే చప్పట్లు కొట్టుకో!','చాలా మంచి సమాధానం ఇచ్చావు!','వావ్! నువ్వు చాలా తెలివిగా ఆలోచించావు!','హుర్రే! మరో విజయం సాధించావు!','నీ ప్రయత్నం నాకు చాలా నచ్చింది!','అదిరిపోయింది! ఇలాగే ముందుకు వెళ్దాం!','చాలా బాగా నేర్చుకుంటున్నావు!','యే! మరో ప్రశ్నకు సిద్ధమా?'],
        retry: ['పర్లేదు. మరోసారి ప్రయత్నిద్దాం.', 'తప్పు వచ్చినా బాధపడకు. మళ్లీ ఆలోచించు.', 'నెమ్మదిగా చూడు. నీకు సమాధానం దొరుకుతుంది.', 'ప్రయత్నం ఆపకు. మనం కలిసి నేర్చుకుందాం.'],
        hint: ['ఒక్కసారి ప్రశ్నను జాగ్రత్తగా చూడు.', 'చిన్న సూచన: ముందుగా తెలిసిన విషయాన్ని గుర్తు చేసుకో.', 'తొందరపడకు. ఆలోచించడానికి సమయం తీసుకో.'],
        completion: ['శభాష్! ఈ పని చాలా చక్కగా పూర్తి చేశావు.', 'అభినందనలు! నీ కృషి కనిపిస్తోంది.', 'చాలా మంచి ప్రయత్నం. మరో కొత్త విషయం నేర్చుకుందాం.'],
        daily: ['ఈరోజు నువ్వు కొత్త విషయాలు నేర్చుకున్నావు. చాలా సంతోషం!', 'ప్రతి రోజు చేసే చిన్న ప్రయత్నమే మంచి అభ్యాసంగా మారుతుంది.', 'ఈరోజు అభ్యాసం పూర్తయింది. రేపు మరిన్ని విషయాలు తెలుసుకుందాం.'],
        motivation: ['ప్రతి రోజూ కొంచెం నేర్చుకుంటే, నీ జ్ఞానం పెరుగుతుంది.', 'నీకు నేర్చుకోవాలనే ఆసక్తి ఉంది. దాన్ని కొనసాగించు.', 'నీ ఆలోచనలకు విలువ ఉంది. ధైర్యంగా ప్రయత్నించు.'],
        curiosity: ['ప్రశ్నలు అడుగు. తెలుసుకోవాలనే ఆసక్తి మంచి లక్షణం.', 'చుట్టూ గమనించు. ప్రతి రోజూ కొత్త విషయం కనిపిస్తుంది.', 'ఎందుకు, ఎలా అని ఆలోచించడం వల్ల కొత్త విషయాలు తెలుస్తాయి.'],
        habits: ['శ్రద్ధగా వినడం, క్రమంగా సాధన చేయడం మంచి అలవాట్లు.', 'పుస్తకాలను జాగ్రత్తగా ఉంచు. నేర్చుకున్నది మళ్లీ గుర్తు చేసుకో.', 'స్నేహితులతో జ్ఞానాన్ని పంచుకో. కలిసి నేర్చుకోవడం ఆనందం.'],
        transition: ['బాగా చేశావు! ఇప్పుడు తర్వాతి పనికి వెళ్దాం.', 'మన తదుపరి అభ్యాసం సిద్ధంగా ఉంది. కొనసాగిద్దామా?', 'ఒక పని పూర్తయింది. ఇంకో కొత్త విషయం నేర్చుకుందాం.'],
        medal: ['అభినందనలు! ఈరోజు నీ విజయ పతకం నీదే.', 'నీ పట్టుదలకు ఇది ఒక చిన్న గుర్తింపు. శభాష్!', 'ఈరోజు నువ్వు బాగా కృషి చేశావు. అభినందనలు!']
      },
      giri: {
        welcome: ['యే! నేనూ రెడీ! మనం కలిసి నేర్చుకుందాం!', 'హాయ్! ఈరోజు ఏ కొత్త విషయం తెలుసుకుంటామో చూద్దాం!', 'నేను కూడా వచ్చేశా! సరదాగా నేర్చుకుందాం!'],
        start: ['నేను సిద్ధం! నువ్వు కూడా మొదలుపెడదామా?', 'వావ్! ఈ ఆట చాలా ఆసక్తిగా ఉంది. మొదలెడదాం!', 'చూద్దాం చూద్దాం! నీ సమాధానం ఏమిటో చెప్పు.'],
        correct: ['భలే భలే! అదరగొట్టావు!','వావ్! నీ సమాధానం చాలా బాగుంది!','యురేకా! మనం సాధించాం!','చక్కగా చెప్పావు! నాకు చాలా సంతోషంగా ఉంది!','నీ తెలివికి ఒక పెద్ద హుర్రే!','అబ్బా! నువ్వు చాలా బాగా చేస్తున్నావు!','ఇలాగే ప్రయత్నిస్తే ఇంకా ఎన్నో నేర్చుకోవచ్చు!','సూపర్! మరో ప్రశ్నకు వెళ్దామా?','నీ కృషి చూస్తుంటే నాకు చాలా ఆనందంగా ఉంది!','అదిరిపోయింది! మన ప్రయాణం కొనసాగిద్దాం!'],
        retry: ['అయ్యో, పర్లేదు! ఇంకోసారి ప్రయత్నిద్దాం.', 'నేను నీతోనే ఉన్నాను. మళ్లీ చూద్దాం!', 'చిన్నగా ఆలోచించు. నీకు వచ్చేస్తుంది!', 'ఓటమి కాదు ఇది. నేర్చుకునే మరో అవకాశం!'],
        hint: ['ఒక చిన్న క్లూ కావాలా? ప్రశ్నను మళ్లీ చూడు!', 'హింట్: బొమ్మలోని ముఖ్యమైన విషయాన్ని గమనించు.', 'మనసులో లెక్కించు. తొందరేం లేదు!'],
        completion: ['యే! పని పూర్తయింది. నువ్వు చాలా బాగా చేశావు!', 'భలే భలే! నీకు ఒక పెద్ద చప్పట్లు!', 'సూపర్! ఇంకో ఆట ఆడటానికి సిద్ధమా?'],
        daily: ['ఈరోజు మనం చాలా విషయాలు నేర్చుకున్నాం. యే!', 'నీతో కలిసి నేర్చుకోవడం నాకు చాలా సరదా!', 'రేపు మళ్లీ కలుద్దాం. కొత్త ఆటలు సిద్ధం చేసుకుంటా!'],
        motivation: ['చిన్న చిన్న అడుగులే మనల్ని ముందుకు తీసుకెళ్తాయి!', 'నువ్వు చేయగలవు! నీ మీద నమ్మకం ఉంచు!', 'ప్రయత్నిస్తూనే ఉండు. నేర్చుకోవడం చాలా సరదా!'],
        curiosity: ['అది ఎందుకు జరుగుతుందో తెలుసుకుందామా?', 'చూడు చూడు! మన చుట్టూ ఎన్నో అద్భుతాలు ఉన్నాయి!', 'కొత్త ప్రశ్నా? బాగుంది! కలిసి తెలుసుకుందాం.'],
        habits: ['ఆట ఆడిన తర్వాత వస్తువులను సర్దుదాం. బాగుంటుంది కదా!', 'నీ స్నేహితుడికి కూడా నేర్పించు. ఇద్దరం కలిసి ఆనందిద్దాం!', 'శుభ్రంగా ఉంచుదాం, ఆరోగ్యంగా ఉందాం!'],
        transition: ['యే! తర్వాతి పనికి వెళ్దాం!', 'ఇంకో కొత్త ఛాలెంజ్ ఉందట. వెళ్లి చూద్దామా?', 'రెడీనా? మన ప్రయాణం ఇంకా కొనసాగుతుంది!'],
        medal: ['వావ్! నీ విజయ పతకం వచ్చేసింది!', 'సూపర్! ఈరోజు నువ్వే లెర్నింగ్ ఛాంపియన్!', 'యే! నీ కృషికి అభినందనలు!']
      }
    },
    en: {
      suri: {
        welcome: ['Hello, children! Shall we learn something new today?', 'Our learning time is here. Are you ready?', 'Welcome back! Let us learn together today.'],
        start: ['All right! Let us begin our first activity.', 'Look carefully and think before you answer.', 'Take your time. We will go one step at a time.'],
        correct: ['Wow! You did great!','Super! Keep learning!','Excellent! Give yourself a clap!','What a great answer!','You thought so well!','Hurray! Another success!','I love your effort!','Amazing! Let’s keep going!','You are learning so well!','Yay! Ready for the next question?'],
        retry: ['That is okay. Let us try once more.', 'Do not worry about a mistake. Think again.', 'Take your time. You can find the answer.', 'Keep trying. We are learning together.'],
        hint: ['Look at the question carefully once again.', 'Here is a small hint. Remember what you already know.', 'No need to hurry. Take a moment to think.'],
        completion: ['Well done! You completed this activity nicely.', 'Congratulations! Your effort is showing.', 'That was a good try. Let us learn something new.'],
        daily: ['You learned new things today. I am proud of your effort.', 'Small efforts every day make learning stronger.', 'Today’s learning is complete. Let us discover more tomorrow.'],
        motivation: ['Learn a little every day, and your knowledge will grow.', 'Your curiosity is a strength. Keep it alive.', 'Your ideas matter. Be confident and keep trying.'],
        curiosity: ['Ask questions. Being curious is a wonderful habit.', 'Look around. There is something new to discover every day.', 'Ask why and how. That is how we learn new things.'],
        habits: ['Listening carefully and practising regularly are good habits.', 'Take care of your books and revisit what you learn.', 'Share what you know with friends. Learning together is fun.'],
        transition: ['Great work! Let us move to the next activity.', 'Your next activity is ready. Shall we continue?', 'One task is complete. Let us discover something new.'],
        medal: ['Congratulations! You have earned today’s learning medal.', 'This medal celebrates your effort. Well done!', 'You worked hard today. Congratulations!']
      },
      giri: {
        welcome: ['Yay! I am ready too. Let us learn together!', 'Hello! I wonder what new things we will discover today!', 'I am here! Let us make learning fun!'],
        start: ['I am ready! Shall we get started?', 'Wow! This activity looks exciting. Let us begin!', 'Let us see. What answer can you find?'],
        correct: ['Wow! That was fantastic!','Your answer is wonderful!','Eureka! We did it!','Well done! I am so happy!','A big hooray for your smart thinking!','You are doing really well!','Keep trying and you will learn more!','Super! Shall we try the next question?','I am so happy with your effort!','Amazing! Let’s continue our journey!'],
        retry: ['That is all right! Let us give it another try.', 'I am right here with you. Let us try again!', 'Think about it for a moment. You can do it!', 'This is another chance to learn. Keep going!'],
        hint: ['Would you like a little clue? Look at the question again!', 'Here is a hint. Notice the important part of the picture.', 'Try counting in your mind. There is no hurry!'],
        completion: ['Yay! You finished the activity. Great job!', 'Wonderful! You deserve a big cheer!', 'Super! Are you ready for another activity?'],
        daily: ['We learned so many things today. Yay!', 'Learning with you is so much fun!', 'See you tomorrow. I will be ready with new activities!'],
        motivation: ['Small steps can take us a long way!', 'You can do it! Believe in yourself!', 'Keep practising. Learning is fun!'],
        curiosity: ['Shall we find out why that happens?', 'Look around! Our world is full of wonderful things.', 'A new question? Great! Let us explore it together.'],
        habits: ['Let us put our things away after playing. That is a good habit!', 'Teach your friend too. Learning together is more fun!', 'Let us keep things clean and stay healthy!'],
        transition: ['Yay! Let us go to the next activity!', 'There is another challenge waiting. Shall we see it?', 'Are you ready? Our learning journey continues!'],
        medal: ['Wow! Your learning medal is here!', 'Super! You are today’s learning champion!', 'Yay! Congratulations on your hard work!']
      }
    }
  };
  const last = Object.create(null);
  function langOf(value) {
    const v = String(value || window.__DMB_LANG || 'te').toLowerCase();
    return v.startsWith('te') || /[ఀ-౿]/.test(v) ? 'te' : 'en';
  }
  function pick(category, language, character) {
    const lang = langOf(language);
    const who = character === 'giri' ? 'giri' : 'suri';
    const pool = L[lang][who][category] || L[lang][who].motivation;
    const key = lang + ':' + who + ':' + category;
    let index = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && last[key] === index) index = (index + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length;
    last[key] = index;
    return pool[index];
  }
  window.dmbPickMascotDialogue = pick;
  window.dmbSayMascot = function (category, character, callback) {
    const who = character === 'giri' || character === 'suri' ? character : (Math.random() < 0.5 ? 'suri' : 'giri');
    const lang = langOf(window.__DMB_LANG || 'te');
    const line = pick(category, lang, who);
    if (typeof window.say === 'function') window.say(line, lang === 'te' ? 'te-IN' : 'en-IN', callback, who);
    else if (typeof callback === 'function') callback();
    return line;
  };
  window.sgRandomPraise = function (requestedLanguage) {
    const lang = langOf(requestedLanguage || window.__DMB_LANG || 'te');
    const who = Math.random() < 0.5 ? 'suri' : 'giri';
    return { who: who, line: pick('completion', lang, who) };
  };
  window.sgDayPraise = function () {
    const lang = langOf(window.__DMB_LANG || 'te');
    const first = pick('daily', lang, 'suri');
    const second = pick('daily', lang, 'giri');
    const locale = lang === 'te' ? 'te-IN' : 'en-IN';
    if (typeof window.say === 'function') window.say(first, locale, function () {
      window.say(second, locale, null, 'giri');
    }, 'suri');
  };

  const homeLines = {
    suri: {
      te: ['మనం నేర్చుకునే ప్రతి కొత్త విషయం మనకు ఒక కొత్త శక్తిని ఇస్తుంది!','నీ చుట్టూ ఉన్న ప్రపంచంలో ఎన్నో వింతలు, విశేషాలు ఉన్నాయి తెలుసా?','ఒక మంచి ప్రశ్న అడిగితే ఎన్నో కొత్త విషయాలు తెలుస్తాయి!','తప్పులు వచ్చినా పర్లేదు… వాటి నుంచే మనం కొత్తగా నేర్చుకుంటాం!','పుస్తకాల్లోనే కాదు… మన చుట్టూ కూడా ఎన్నో పాఠాలు ఉన్నాయి!','నీ ఆలోచనలకు రెక్కలు ఇస్తే కొత్త ప్రపంచాలు కనిపిస్తాయి!','ఈరోజు నువ్వు నేర్చుకునే చిన్న విషయం రేపు నీకు ఎంతో ఉపయోగపడుతుంది!'],
      en: ['Every new thing we learn gives us a new strength!','Did you know there are so many amazing things around you?','One good question can help us discover many new things!','It is okay to make mistakes. We learn new things from them!','We can learn many lessons not just from books, but from the world around us!','Let your imagination fly, and you will discover new worlds!','Something small you learn today may help you a lot tomorrow!']
    },
    giri: {
      te: ['అబ్బా! మన మెదడు ఎంత అద్భుతంగా పనిచేస్తుందో తెలుసా?','ఒక చిన్న విత్తనం పెద్ద చెట్టుగా ఎలా మారుతుందో తెలుసుకుందామా?','ఆకాశంలో నక్షత్రాలు ఎందుకు మెరుస్తాయో ఎప్పుడైనా ఆలోచించావా?','లెక్కలు నేర్చుకుంటే రోజువారీ జీవితంలో ఎన్ని పనులు సులభమవుతాయో తెలుసా?','మనం చూసే ప్రతి రంగు వెనుక ఒక అందమైన ప్రపంచం ఉంది!','ప్రకృతిని గమనిస్తే మనకు ఎన్నో కొత్త విషయాలు తెలుస్తాయి!','ఆడుతూ నేర్చుకుంటే విషయాలు ఇంకా బాగా గుర్తుంటాయి కదా!'],
      en: ['Wow! Did you know how amazing our brain is?','Shall we find out how a tiny seed grows into a big tree?','Have you ever wondered why stars sparkle in the sky?','Did you know learning maths makes many everyday tasks easier?','Every colour we see has a beautiful world behind it!','When we observe nature, we discover so many new things!','Learning through play helps us remember things better, does it not?']
    }
  };
  window.dmbPickHomeDialogue=function(character,language){
    const who=character==='giri'?'giri':'suri';
    const lang=String(language||window.__DMB_LANG||'te').toLowerCase().startsWith('en')?'en':'te';
    return homeLines[who][lang][new Date().getDay()];
  };
})();