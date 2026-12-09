/* Digital Mana Badi 365 – Master Offline Curriculum & Question Banks (Classes 1 to 5) */
window.DMB_DATA = {
  classes: [
    { id: 1, te: "1వ తరగతి", en: "Class 1", badge: "🌱" },
    { id: 2, te: "2వ తరగతి", en: "Class 2", badge: "🌿" },
    { id: 3, te: "3వ తరగతి", en: "Class 3", badge: "🌳" },
    { id: 4, te: "4వ తరగతి", en: "Class 4", badge: "🏅" },
    { id: 5, te: "5వ తరగతి", en: "Class 5", badge: "🏆" }
  ],
  levels: [
    { id: 2, te: "ఒకే అభ్యాస స్థాయి · తరగతి వారీగా", en: "One Learning Level · Grade-Based", icon: "🌱", descTe: "ప్రతి తరగతికి తగిన సమగ్ర అభ్యాసం", descEn: "One integrated learning path for each class" }
  ],
  subjects: [
    { id: "ma", te: "గణితం", en: "Maths", icon: "🔢", color: "#1e9be9" },
    { id: "te", te: "తెలుగు", en: "తెలుగు", icon: "అ", color: "#279654" },
    { id: "en", te: "English", en: "English", icon: "🔤", color: "#8a4bff" },
    { id: "ev", te: "పరిసరాల విజ్ఞానం", en: "EVS & Life", icon: "🌍", color: "#d4a238" }
  ],
  months: [
    { m: 1, te: "నెల 1 (రోజులు 1–31)", en: "Month 1 (Days 1–31)", start: 1, end: 31 },
    { m: 2, te: "నెల 2 (రోజులు 32–59)", en: "Month 2 (Days 32–59)", start: 32, end: 59 },
    { m: 3, te: "నెల 3 (రోజులు 60–90)", en: "Month 3 (Days 60–90)", start: 60, end: 90 },
    { m: 4, te: "నెల 4 (రోజులు 91–120)", en: "Month 4 (Days 91–120)", start: 91, end: 120 },
    { m: 5, te: "నెల 5 (రోజులు 121–151)", en: "Month 5 (Days 121–151)", start: 121, end: 151 },
    { m: 6, te: "నెల 6 (రోజులు 152–181)", en: "Month 6 (Days 152–181)", start: 152, end: 181 },
    { m: 7, te: "నెల 7 (రోజులు 182–212)", en: "Month 7 (Days 182–212)", start: 182, end: 212 },
    { m: 8, te: "నెల 8 (రోజులు 213–243)", en: "Month 8 (Days 213–243)", start: 213, end: 243 },
    { m: 9, te: "నెల 9 (రోజులు 244–273)", en: "Month 9 (Days 244–273)", start: 244, end: 273 },
    { m: 10, te: "నెల 10 (రోజులు 274–304)", en: "Month 10 (Days 274–304)", start: 274, end: 304 },
    { m: 11, te: "నెల 11 (రోజులు 305–334)", en: "Month 11 (Days 305–334)", start: 305, end: 334 },
    { m: 12, te: "నెల 12 (రోజులు 335–365)", en: "Month 12 (Days 335–365)", start: 335, end: 365 }
  ],

  /* Telugu Alphabet, Guninthalu, Vatthulu, Words, Opposites, Poems */
  telugu: {
    achulu: ["అ","ఆ","ఇ","ఈ","ఉ","ఊ","ఋ","ఎ","ఏ","ఐ","ఒ","ఓ","ఔ","అం","అః"],
    hallulu: ["క","ఖ","గ","ఘ","చ","ఛ","జ","ఝ","ట","ఠ","డ","ఢ","ణ","త","థ","ద","ధ","న","ప","ఫ","బ","భ","మ","య","ర","ల","వ","శ","ష","స","హ","ళ","క్ష","ఱ"],
    guninthaluSigns: [
      { s: "ా", name: "దీర్ఘం", ex: "కా, గా, చా, తా, పా, మా" },
      { s: "ి", name: "గుడి", ex: "కి, గి, చి, తి, పి, మి" },
      { s: "ీ", name: "గుడి దీర్ఘం", ex: "కీ, గీ, చీ, తీ, పీ, మీ" },
      { s: "ు", name: "కొమ్ము", ex: "కు, గు, చు, తు, పు, ము" },
      { s: "ూ", name: "కొమ్ము దీర్ఘం", ex: "కూ, గూ, చూ, తూ, పూ, మూ" },
      { s: "ృ", name: "ఋత్వం", ex: "కృ, గృ, తృ, నృ, మృ" },
      { s: "ె", name: "ఎత్వం", ex: "కె, గె, చె, తె, పె, మె" },
      { s: "ే", name: "ఏత్వం", ex: "కే, గే, చే, తే, పే, మే" },
      { s: "ై", name: "ఐత్వం", ex: "కై, గై, చై, తై, పై, మై" },
      { s: "ొ", name: "ఒత్వం", ex: "కొ, గొ, చొ, తొ, పొ, మొ" },
      { s: "ో", name: "ఓత్వం", ex: "కో, గో, చో, తో, పో, మో" },
      { s: "ౌ", name: "ఔత్వం", ex: "కౌ, గౌ, చౌ, తౌ, పౌ, మౌ" }
    ],
    vatthulu: [
      { v: "క్క", word: "అక్క", em: "👧", base: "క" },
      { v: "చ్చ", word: "పచ్చడి", em: "🥣", base: "చ" },
      { v: "జ్జ", word: "మజ్జిగ", em: "🥛", base: "జ" },
      { v: "ట్ట", word: "చెట్టు", em: "🌳", base: "ట" },
      { v: "డ్డ", word: "లడ్డు", em: "🟠", base: "డ" },
      { v: "త్త", word: "నత్త", em: "🐌", base: "త" },
      { v: "ద్ద", word: "అద్దం", em: "🪞", base: "ద" },
      { v: "న్న", word: "వెన్న", em: "🧈", base: "న" },
      { v: "ప్ప", word: "కప్ప", em: "🐸", base: "ప" },
      { v: "బ్బ", word: "డబ్బా", em: "📦", base: "బ" },
      { v: "మ్మ", word: "బొమ్మ", em: "🧸", base: "మ" },
      { v: "య్య", word: "ఉయ్యాల", em: "🎠", base: "య" },
      { v: "ర్ర", word: "గుర్రం", em: "🐴", base: "ర" },
      { v: "ల్ల", word: "పిల్లి", em: "🐱", base: "ల" },
      { v: "వ్వ", word: "పువ్వు", em: "🌸", base: "వ" },
      { v: "స్స", word: "బస్సు", em: "🚌", base: "స" }
    ],
    words: [
      { w: "అమ్మ", e: "👩", c: 1 }, { w: "ఆవు", e: "🐄", c: 1 }, { w: "ఇల్లు", e: "🏠", c: 1 },
      { w: "ఈగ", e: "🪰", c: 1 }, { w: "ఉడత", e: "🐿️", c: 1 }, { w: "ఊయల", e: "🎠", c: 1 },
      { w: "ఎలుక", e: "🐁", c: 1 }, { w: "ఏనుగు", e: "🐘", c: 1 }, { w: "ఓడ", e: "🚢", c: 1 },
      { w: "కమలం", e: "🌸", c: 1 }, { w: "గంట", e: "🔔", c: 1 }, { w: "చిలక", e: "🦜", c: 1 },
      { w: "జడ", e: "🎀", c: 1 }, { w: "టమాట", e: "🍅", c: 1 }, { w: "డప్పు", e: "🥁", c: 1 },
      { w: "తబల", e: "🥁", c: 1 }, { w: "నంది", e: "🐂", c: 1 }, { w: "పడవ", e: "⛵", c: 1 },
      { w: "బంతి", e: "⚽", c: 1 }, { w: "మంచం", e: "🛏️", c: 1 }, { w: "రంపం", e: "🪚", c: 2 },
      { w: "లత", e: "🌿", c: 2 }, { w: "వంకాయ", e: "🍆", c: 2 }, { w: "శంఖం", e: "🐚", c: 2 },
      { w: "సంచి", e: "👜", c: 2 }, { w: "హలం", e: "🚜", c: 2 }, { w: "తాళం", e: "🔒", c: 2 },
      { w: "గొడుగు", e: "☂️", c: 2 }, { w: "కోతి", e: "🐒", c: 2 }, { w: "మేక", e: "🐐", c: 2 },
      { w: "పనస", e: "🍈", c: 2 }, { w: "సపోటా", e: "🥝", c: 2 }, { w: "ఖర్జూరం", e: "🌴", c: 3 },
      { w: "ఔషధం", e: "💊", c: 3 }, { w: "ఋషి", e: "🧘", c: 3 }, { w: "భూమి", e: "🌍", c: 3 },
      { w: "సూర్యుడు", e: "☀️", c: 3 }, { w: "చంద్రుడు", e: "🌙", c: 3 }, { w: "నక్షత్రం", e: "⭐", c: 3 },
      { w: "గోదావరి", e: "🏞️", c: 3 }, { w: "విద్యాలయం", e: "🏫", c: 4 }, { w: "గ్రంథాలయం", e: "📚", c: 4 },
      { w: "రైల్వేస్టేషన్", e: "🚉", c: 4 }, { w: "ప్రకృతి", e: "🌄", c: 4 }, { w: "పర్యావరణం", e: "🌱", c: 5 }
    ],
    opposites: [
      ["పగలు", "రాత్రి"], ["పెద్ద", "చిన్న"], ["మంచి", "చెడు"], ["వేడి", "చలి"],
      ["లోపల", "బయట"], ["పైన", "కింద"], ["ముందు", "వెనుక"], ["నవ్వు", "ఏడుపు"],
      ["ఎత్తు", "పల్లం"], ["కొత్త", "పాత"], ["చీకటి", "వెలుతురు"], ["సుఖం", "దుఃఖం"]
    ],
    poems: [
      {
        title: "వేమన పద్యం · ఉప్పు కప్పురంబు",
        verse: "ఉప్పు కప్పురంబు నొక్క పోలిక నుండు\nచూడ చూడ రుచుల జాడ వేరు\nపురుషులందు పుణ్య పురుషులు వేరయా!",
        meaning: "ఉప్పు, కర్పూరం చూడటానికి ఒకేలా తెల్లగా ఉంటాయి కానీ వాటి గుణాలు వేరు. అలాగే మనుషులందరూ ఒకేలా కనిపించినా మంచి గుణాలు ఉన్నవారు గొప్పవారు.",
        q: "ఉప్పు, కర్పూరం చూడటానికి ఎలా ఉంటాయి?",
        opts: ["ఒకేలా తెల్లగా", "నల్లగా", "ఎర్రగా"],
        ans: "ఒకేలా తెల్లగా"
      },
      {
        title: "సుమతీ శతకం · ఎప్పుడు సంపద కలిగిన",
        verse: "ఎప్పుడు సంపద కలిగిన\nఅప్పుడు బంధువులు వత్తు రది యెట్లన్నన్\nతెప్పలుగా చెరువు నిండిన\nకప్పలు పదివేలు చేరు గదరా సుమతీ!",
        meaning: "చెరువు నిండా నీరు ఉన్నప్పుడు వేలకొద్దీ కప్పలు చేరినట్లు, మన దగ్గర సంపద ఉన్నప్పుడు బంధువులు, మిత్రులు చుట్టూ చేరుతారు.",
        q: "చెరువు నిండినప్పుడు ఏవి చేరుతాయి?",
        opts: ["కప్పలు", "సింహాలు", "ఒంటెలు"],
        ans: "కప్పలు"
      }
    ]
  },

  /* English Alphabet, Phonics, Words, Opposites, Conversation */
  english: {
    alphabet: [
      ["A","Apple","🍎"],["B","Ball","⚽"],["C","Cat","🐱"],["D","Dog","🐶"],["E","Elephant","🐘"],
      ["F","Fish","🐟"],["G","Goat","🐐"],["H","House","🏠"],["I","Ice cream","🍦"],["J","Jug","🫖"],
      ["K","Kite","🪁"],["L","Lion","🦁"],["M","Mango","🥭"],["N","Nest","🪺"],["O","Orange","🍊"],
      ["P","Parrot","🦜"],["Q","Queen","👸"],["R","Rabbit","🐇"],["S","Sun","☀️"],["T","Tiger","🐯"],
      ["U","Umbrella","☂️"],["V","Van","🚐"],["W","Watch","⌚"],["X","Xylophone","🎹"],["Y","Yak","🐃"],["Z","Zebra","🦓"]
    ],
    words: [
      { w: "SUN", e: "☀️", hint: "Shines in the sky", c: 1 },
      { w: "MOON", e: "🌙", hint: "Seen at night", c: 1 },
      { w: "TREE", e: "🌳", hint: "Gives us shade and oxygen", c: 1 },
      { w: "BOOK", e: "📖", hint: "We read stories from it", c: 1 },
      { w: "FISH", e: "🐟", hint: "Swims in water", c: 1 },
      { w: "STAR", e: "⭐", hint: "Twinkles at night", c: 1 },
      { w: "APPLE", e: "🍎", hint: "A sweet red fruit", c: 2 },
      { w: "TIGER", e: "🐯", hint: "Our national animal", c: 2 },
      { w: "RIVER", e: "🏞️", hint: "Flows towards the sea", c: 2 },
      { w: "CLOCK", e: "🕰️", hint: "Tells us the time", c: 2 },
      { w: "EARTH", e: "🌍", hint: "Our home planet", c: 3 },
      { w: "PLANT", e: "🌱", hint: "Needs water and sunlight", c: 3 },
      { w: "TRAIN", e: "🚆", hint: "Runs on railway tracks", c: 3 },
      { w: "OCEAN", e: "🌊", hint: "Huge body of salt water", c: 4 },
      { w: "PLANET", e: "🪐", hint: "Orbits around the Sun", c: 4 },
      { w: "LIBRARY", e: "📚", hint: "Place full of books", c: 5 },
      { w: "TRAFFIC", e: "🚦", hint: "Signals keep roads safe", c: 5 }
    ],
    opposites: [
      ["Big", "Small"], ["Hot", "Cold"], ["Day", "Night"], ["Up", "Down"],
      ["Fast", "Slow"], ["Happy", "Sad"], ["Open", "Close"], ["Clean", "Dirty"],
      ["Heavy", "Light"], ["Early", "Late"], ["Strong", "Weak"], ["Full", "Empty"]
    ],
    conversations: [
      { q: "When you wake up in the morning, what do you say?", a: "Good Morning!", o: ["Good Morning!", "Good Night!", "Goodbye!"] },
      { q: "When someone helps you, what polite word do you use?", a: "Thank you!", o: ["Thank you!", "Go away!", "Never mind!"] },
      { q: "When you make a small mistake, what should you say?", a: "I am sorry!", o: ["I am sorry!", "You did it!", "Hurry up!"] },
      { q: "Before entering the Headmaster's room, what do you ask?", a: "May I come in, Sir?", o: ["May I come in, Sir?", "Open the door!", "Give me a pen!"] },
      { q: "When asking for a pencil politely, what word helps?", a: "Please give me a pencil.", o: ["Please give me a pencil.", "Give it now.", "I want that."] }
    ]
  },

  /* EVS & Real-Life General Awareness (Plants, Universe, Continents, Oceans, Countries, Nature, Body, Vegetables + Civic Reels) */
  evs: {
    topics: [
      {
        id: "plants",
        te: "మొక్కలు & చెట్లు",
        en: "Plants & Trees",
        icon: "🌱",
        minClass: 1,
        cards: [
          { e: "🌱", te: "వేర్లు (Roots)", en: "Roots", descTe: "వేర్లు నేల నుండి నీరు, పోషకాలను పీల్చుకుంటాయి.", descEn: "Roots absorb water and nutrients from the soil." },
          { e: "🍃", te: "ఆకులు (Leaves)", en: "Leaves", descTe: "ఆకులు సూర్యరశ్మితో మొక్కకు ఆహారం తయారు చేస్తాయి.", descEn: "Leaves make food for the plant using sunlight." },
          { e: "🌸", te: "పువ్వులు & పండ్లు", en: "Flowers & Fruits", descTe: "పువ్వులు కాయలుగా, పండ్లుగా మారి విత్తనాలను ఇస్తాయి.", descEn: "Flowers grow into fruits that hold seeds." },
          { e: "🌳", te: "చెట్ల ప్రయోజనాలు", en: "Benefits of Trees", descTe: "చెట్లు మనకు ప్రాణవాయువు (ఆక్సిజన్), నీడ, వర్షాన్ని ఇస్తాయి.", descEn: "Trees give us oxygen, shade, fruits, and bring rain." }
        ],
        quiz: [
          { pTe: "మొక్కకు ఆహారం తయారు చేసే భాగం ఏది?", pEn: "Which part of a plant makes food using sunlight?", aTe: "ఆకులు", aEn: "Leaves", oTe: ["ఆకులు", "వేర్లు", "రాయి"], oEn: ["Leaves", "Roots", "Stone"], em: "🍃" },
          { pTe: "నేల లోపల ఉండి నీటిని పీల్చుకునే భాగం?", pEn: "Which part stays underground and absorbs water?", aTe: "వేర్లు", aEn: "Roots", oTe: ["వేర్లు", "పువ్వు", "పండు"], oEn: ["Roots", "Flower", "Fruit"], em: "🌱" },
          { pTe: "మనకు స్వచ్ఛమైన గాలి (ఆక్సిజన్) ఇచ్చేవి ఏవి?", pEn: "What gives us fresh oxygen to breathe?", aTe: "చెట్లు", aEn: "Trees", oTe: ["చెట్లు", "ప్లాస్టిక్", "పొగ"], oEn: ["Trees", "Plastic", "Smoke"], em: "🌳" }
        ]
      },
      {
        id: "universe",
        te: "విశ్వం · సూర్యుడు, చంద్రుడు, భూమి",
        en: "Universe · Sun, Moon & Earth",
        icon: "🪐",
        minClass: 1,
        cards: [
          { e: "☀️", te: "సూర్యుడు (Sun)", en: "The Sun", descTe: "సూర్యుడు ఒక పెద్ద నక్షత్రం. భూమికి వెలుతురు, వేడిని ఇస్తాడు.", descEn: "The Sun is a huge star that gives Earth light and warmth." },
          { e: "🌍", te: "భూమి (Earth)", en: "Planet Earth", descTe: "మనం నివసించే గ్రహం భూమి. దీనిపై నీరు, గాలి, జీవం ఉన్నాయి.", descEn: "Earth is our home planet with water, air, and life." },
          { e: "🌙", te: "చంద్రుడు (Moon)", en: "The Moon", descTe: "చంద్రుడు భూమి చుట్టూ తిరిగే సహజ ఉపగ్రహం.", descEn: "The Moon is Earth's natural satellite that orbits around us." },
          { e: "🪐", te: "సౌర కుటుంబం (Solar System)", en: "Solar System", descTe: "సూర్యుని చుట్టూ 8 గ్రహాలు తిరుగుతున్నాయి.", descEn: "Eight planets orbit around the Sun in our Solar System." }
        ],
        quiz: [
          { pTe: "మనం నివసించే గ్రహం పేరు ఏమిటి?", pEn: "Which planet do we live on?", aTe: "భూమి", aEn: "Earth", oTe: ["భూమి", "సూర్యుడు", "చంద్రుడు"], oEn: ["Earth", "Sun", "Moon"], em: "🌍" },
          { pTe: "భూమికి వెలుతురు, వేడిని ఇచ్చే నక్షత్రం ఏది?", pEn: "Which star gives light and heat to Earth?", aTe: "సూర్యుడు", aEn: "Sun", oTe: ["సూర్యుడు", "చంద్రుడు", "మేఘం"], oEn: ["Sun", "Moon", "Cloud"], em: "☀️" },
          { pTe: "సౌర కుటుంబంలో మొత్తం ఎన్ని గ్రహాలు ఉన్నాయి?", pEn: "How many planets are in our Solar System?", aTe: "8 గ్రహాలు", aEn: "8 Planets", oTe: ["8 గ్రహాలు", "2 గ్రహాలు", "20 గ్రహాలు"], oEn: ["8 Planets", "2 Planets", "20 Planets"], em: "🪐" }
        ]
      },
      {
        id: "earth_geo",
        te: "ఖండాలు, మహాసముద్రాలు, దేశాలు & మ్యాప్స్",
        en: "Continents, Oceans, Countries & Maps",
        icon: "🗺️",
        minClass: 2,
        cards: [
          { e: "🌏", te: "7 ఖండాలు (7 Continents)", en: "7 Continents", descTe: "ఆసియా, ఆఫ్రికా, ఉత్తర అమెరికా, దక్షిణ అమెరికా, అంటార్కిటికా, ఐరోపా, ఆస్ట్రేలియా. మన భారతదేశం ఆసియా ఖండంలో ఉంది.", descEn: "Asia, Africa, North America, South America, Antarctica, Europe, and Australia. India is in Asia." },
          { e: "🌊", te: "5 మహాసముద్రాలు (5 Oceans)", en: "5 Oceans", descTe: "పసిఫిక్, అట్లాంటిక్, హిందూ మహాసముద్రం, దక్షిణ మహాసముద్రం, ఆర్కిటిక్ మహాసముద్రం.", descEn: "Pacific, Atlantic, Indian, Southern, and Arctic Oceans cover most of Earth." },
          { e: "🇮🇳", te: "మన దేశం · భారతదేశం", en: "Our Country · India", descTe: "భారతదేశ రాజధాని న్యూఢిల్లీ. మన రాష్ట్రం ఆంధ్రప్రదేశ్.", descEn: "New Delhi is the capital of India. Our state is Andhra Pradesh." },
          { e: "🧭", te: "మ్యాప్ & దిక్కులు (Directions)", en: "Maps & Directions", descTe: "తూర్పు (సూర్యుడు ఉదయించే దిక్కు), పడమర, ఉత్తరం, దక్షిణం.", descEn: "East (where the Sun rises), West, North, and South help us read maps." }
        ],
        quiz: [
          { pTe: "భూమిపై మొత్తం ఎన్ని ఖండాలు ఉన్నాయి?", pEn: "How many continents are there on Earth?", aTe: "7 ఖండాలు", aEn: "7 Continents", oTe: ["7 ఖండాలు", "3 ఖండాలు", "12 ఖండాలు"], oEn: ["7 Continents", "3 Continents", "12 Continents"], em: "🌏" },
          { pTe: "అతిపెద్ద మహాసముద్రం ఏది?", pEn: "Which is the largest ocean on Earth?", aTe: "పసిఫిక్ మహాసముద్రం", aEn: "Pacific Ocean", oTe: ["పసిఫిక్ మహాసముద్రం", "గోదావరి నది", "చెరువు"], oEn: ["Pacific Ocean", "Godavari River", "Pond"], em: "🌊" },
          { pTe: "మన భారతదేశం ఏ ఖండంలో ఉంది?", pEn: "In which continent is India located?", aTe: "ఆసియా", aEn: "Asia", oTe: ["ఆసియా", "ఐరోపా", "ఆస్ట్రేలియా"], oEn: ["Asia", "Europe", "Australia"], em: "🇮🇳" },
          { pTe: "సూర్యుడు ఏ దిక్కున ఉదయిస్తాడు?", pEn: "In which direction does the Sun rise?", aTe: "తూర్పు", aEn: "East", oTe: ["తూర్పు", "పడమర", "దక్షిణం"], oEn: ["East", "West", "South"], em: "🧭" }
        ]
      },
      {
        id: "body_veg",
        te: "శరీర భాగాలు, కూరగాయలు & ఆరోగ్యం",
        en: "Human Body Parts, Vegetables & Health",
        icon: "🥕",
        minClass: 1,
        cards: [
          { e: "👀", te: "పంచేంద్రియాలు (Sense Organs)", en: "5 Sense Organs", descTe: "కళ్ళు (చూపు), చెవులు (వినడం), ముక్కు (వాసన), నాలుక (రుచి), చర్మం (స్పర్శ).", descEn: "Eyes (see), Ears (hear), Nose (smell), Tongue (taste), and Skin (touch)." },
          { e: "🥕", te: "కూరగాయలు & పండ్లు", en: "Vegetables & Fruits", descTe: "క్యారెట్, టమాట, వంకాయ, బెండకాయ, ఆకుకూరలు మనకు విటమిన్లు, బలాన్ని ఇస్తాయి.", descEn: "Carrots, tomatoes, brinjal, okra, and leafy greens keep us strong and healthy." },
          { e: "🧼", te: "శుభ్రత & ఆరోగ్యం", en: "Hygiene & Health", descTe: "భోజనానికి ముందు సబ్బుతో చేతులు కడుక్కోవాలి. రోజుకు రెండుసార్లు పళ్ళు తోముకోవాలి.", descEn: "Wash hands with soap before eating and brush teeth twice daily." }
        ],
        quiz: [
          { pTe: "మనం దేనితో వాసన చూస్తాము?", pEn: "Which organ helps us smell flowers?", aTe: "ముక్కు", aEn: "Nose", oTe: ["ముక్కు", "చెవి", "కాలు"], oEn: ["Nose", "Ear", "Leg"], em: "👃" },
          { pTe: "కళ్ళకు ఎంతో మేలు చేసే నారింజ రంగు కూరగాయ ఏది?", pEn: "Which orange vegetable is great for our eyes?", aTe: "క్యారెట్", aEn: "Carrot", oTe: ["క్యారెట్", "చాక్లెట్", "ఉప్పు"], oEn: ["Carrot", "Chocolate", "Salt"], em: "🥕" },
          { pTe: "భోజనానికి ముందు ఏమి చేయాలి?", pEn: "What should we do before eating food?", aTe: "చేతులు కడుక్కోవాలి", aEn: "Wash hands", oTe: ["చేతులు కడుక్కోవాలి", "నిద్రపోవాలి", "పరిగెత్తాలి"], oEn: ["Wash hands", "Sleep", "Run"], em: "🧼" }
        ]
      },
      {
        id: "nature_ap",
        te: "మన ప్రకృతి, నదులు & పంటలు",
        en: "Our Nature, Rivers & Crops",
        icon: "🏞️",
        minClass: 2,
        cards: [
          { e: "🏞️", te: "గోదావరి & కృష్ణా నదులు", en: "Godavari & Krishna Rivers", descTe: "గోదావరి, కృష్ణా నదులు మన రాష్ట్రాన్ని సస్యశ్యామలం చేస్తున్నాయి. నీటిని వృథా చేయకూడదు.", descEn: "Rivers like Godavari and Krishna give water for drinking and farming. Never waste water." },
          { e: "🌾", te: "పంటలు & ఆహార ధాన్యాలు", en: "Crops & Grains", descTe: "వరి, జొన్నలు, సజ్జలు, రాగులు, పప్పులు రైతులు పండిస్తారు.", descEn: "Farmers grow paddy (rice), millets, and pulses for us to eat." },
          { e: "♻️", te: "ప్రకృతి సంరక్షణ", en: "Save Nature", descTe: "చెత్తను చెత్తబుట్టలోనే వేయాలి. ప్లాస్టిక్ బదులు గుడ్డ సంచులు వాడాలి.", descEn: "Put waste in dustbins and use cloth bags instead of plastic." }
        ],
        quiz: [
          { pTe: "ఆంధ్రప్రదేశ్‌లో ప్రవహించే అతిపెద్ద నది ఏది?", pEn: "Which is the largest river flowing through Andhra Pradesh?", aTe: "గోదావరి", aEn: "Godavari", oTe: ["గోదావరి", "నైలు", "థేమ్స్"], oEn: ["Godavari", "Nile", "Thames"], em: "🏞️" },
          { pTe: "మనకు అన్నం ఇచ్చే పంట ఏది?", pEn: "Which crop gives us rice?", aTe: "వరి", aEn: "Paddy", oTe: ["వరి", "పత్తి", "మల్లె"], oEn: ["Paddy", "Cotton", "Jasmine"], em: "🌾" }
        ]
      }
    ],

    /* Suri & Giri Interactive Real-World Awareness Reels (Traffic, Post Office, Bank, Railway/Bus, Safety) */
    reels: [
      {
        id: "traffic",
        te: "🚦 ట్రాఫిక్ నియమాలు · Suri & Giri",
        en: "🚦 Traffic Rules · Suri & Giri",
        icon: "🚦",
        steps: [
          {
            speaker: "suri",
            scene: "🚦🔴",
            textTe: "సూరి: గిరి ఆగు! ట్రాఫిక్ సిగ్నల్‌లో ఎరుపు (RED) లైట్ వెలిగింది. వాహనాలు అన్నీ ఆగాలి!",
            textEn: "Suri: Stop Giri! The traffic signal turned RED. All vehicles must stop!",
            qTe: "ఎరుపు (RED) లైట్ వెలిగినప్పుడు ఏమి చేయాలి?",
            qEn: "What does the RED traffic light mean?",
            oTe: ["ఆగాలి (Stop)", "వేగంగా వెళ్ళాలి", "హారన్ కొట్టాలి"],
            oEn: ["Stop", "Go fast", "Honk loudly"],
            aTe: "ఆగాలి (Stop)",
            aEn: "Stop"
          },
          {
            speaker: "giri",
            scene: "🚸🦓",
            textTe: "గిరి: మనం రోడ్డు దాటాలంటే తెలుపు-నలుపు గీతలు ఉన్న జీబ్రా క్రాసింగ్ (Zebra Crossing) మీదే నడవాలి!",
            textEn: "Giri: To cross the road safely, we must walk only on the white-and-black Zebra Crossing!",
            qTe: "పాదచారులు రోడ్డు ఎక్కడ దాటాలి?",
            qEn: "Where should pedestrians cross the road?",
            oTe: ["జీబ్రా క్రాసింగ్ వద్ద", "రోడ్డు మధ్యలో ఎక్కడైనా", "పరిగెత్తుతూ"],
            oEn: ["At the Zebra Crossing", "Anywhere on the road", "While running"],
            aTe: "జీబ్రా క్రాసింగ్ వద్ద",
            aEn: "At the Zebra Crossing"
          },
          {
            speaker: "suri",
            scene: "🪖🟢",
            textTe: "సూరి: బైక్ మీద వెళ్ళేటప్పుడు హెల్మెట్, కారులో సీట్ బెల్ట్ తప్పనిసరి! పచ్చ (GREEN) లైట్ వెలిగితేనే ముందుకు వెళ్ళాలి.",
            textEn: "Suri: Wear a helmet on bikes and seatbelts in cars! Move forward only on GREEN light.",
            qTe: "బైక్ నడిపేటప్పుడు తలకు ఏమి పెట్టుకోవాలి?",
            qEn: "What must we wear on our head while riding a bike?",
            oTe: ["హెల్మెట్ (Helmet)", "టోపీ", "ఇయర్‌ఫోన్స్"],
            oEn: ["Helmet", "Cap", "Earphones"],
            aTe: "హెల్మెట్ (Helmet)",
            aEn: "Helmet"
          }
        ]
      },
      {
        id: "postoffice",
        te: "📮 పోస్ట్ ఆఫీస్ పనితీరు · Suri & Giri",
        en: "📮 How a Post Office Works · Suri & Giri",
        icon: "📮",
        steps: [
          {
            speaker: "suri",
            scene: "✉️✍️",
            textTe: "సూరి: గిరి, మనం తాతయ్యకు ఉత్తరం పంపాలంటే ముందు కవర్ మీద పూర్తి చిరునామా, 6 అంకెల పిన్ కోడ్ (PIN Code) రాయాలి.",
            textEn: "Suri: Giri, to send a letter to Grandpa, we write the full address and 6-digit PIN Code on the envelope.",
            qTe: "ఉత్తరం సరైన ఊరికి చేరడానికి కవర్ మీద ఏ కోడ్ రాస్తాము?",
            qEn: "Which code helps a letter reach the exact town/area?",
            oTe: ["పిన్ కోడ్ (PIN Code)", "పాస్‌వర్డ్", "రోల్ నంబర్"],
            oEn: ["PIN Code", "Password", "Roll Number"],
            aTe: "పిన్ కోడ్ (PIN Code)",
            aEn: "PIN Code"
          },
          {
            speaker: "giri",
            scene: "📮🟥",
            textTe: "గిరి: కవర్ మీద పోస్టల్ స్టాంప్ అంటించి, ఎర్రటి పోస్ట్ బాక్స్ (Post Box) లో వేయాలి!",
            textEn: "Giri: Stick a postage stamp on the envelope and drop it into the red Post Box!",
            qTe: "ఉత్తరం పంపడానికి కవర్ మీద ఏమి అంటించాలి?",
            qEn: "What do we stick on an envelope before posting it?",
            oTe: ["పోస్టల్ స్టాంప్", "స్టిక్కర్ బొమ్మ", "ఆకు"],
            oEn: ["Postage Stamp", "Cartoon sticker", "Leaf"],
            aTe: "పోస్టల్ స్టాంప్",
            aEn: "Postage Stamp"
          },
          {
            speaker: "suri",
            scene: "🚴‍♂️📬",
            textTe: "సూరి: పోస్ట్‌మ్యాన్ ఉత్తరాలను సేకరించి, పిన్ కోడ్ ఆధారంగా వేరు చేసి, ఇంటింటికీ చేరవేస్తారు!",
            textEn: "Suri: The Postman collects letters, sorts them by PIN code, and delivers them home!",
            qTe: "మన ఇంటికి ఉత్తరాలు తెచ్చి ఇచ్చేది ఎవరు?",
            qEn: "Who delivers letters to our homes?",
            oTe: ["పోస్ట్‌మ్యాన్", "డ్రైవర్", "డాక్టర్"],
            oEn: ["Postman", "Driver", "Doctor"],
            aTe: "పోస్ట్‌మ్యాన్",
            aEn: "Postman"
          }
        ]
      },
      {
        id: "bank",
        te: "🏦 బ్యాంక్ పనితీరు · Suri & Giri",
        en: "🏦 How a Bank Works · Suri & Giri",
        icon: "🏦",
        steps: [
          {
            speaker: "giri",
            scene: "🏦💰",
            textTe: "గిరి: సూరి, మనం దాచుకున్న డబ్బును భద్రంగా ఉంచుకోవడానికి బ్యాంక్‌లో పొదుపు ఖాతా (Savings Account) తెరుస్తాము.",
            textEn: "Giri: Suri, to keep our saved money safe, we open a Savings Account in a bank.",
            qTe: "డబ్బును భద్రంగా దాచుకోవడానికి ఎక్కడికి వెళ్తాము?",
            qEn: "Where do we keep our savings safely?",
            oTe: ["బ్యాంక్ (Bank)", "ఆట మైదానం", "బస్టాండ్"],
            oEn: ["Bank", "Playground", "Bus Stand"],
            aTe: "బ్యాంక్ (Bank)",
            aEn: "Bank"
          },
          {
            speaker: "suri",
            scene: "🧾💳",
            textTe: "సూరి: బ్యాంక్‌లో డబ్బు జమ చేయడానికి డిపాజిట్ ఫారమ్ నింపి కౌంటర్‌లో ఇస్తాము. పాస్‌బుక్‌లో మన జమ వివరాలు నమోదవుతాయి.",
            textEn: "Giri & Suri: Fill a deposit slip at the counter to add money, and check entries in your Passbook!",
            qTe: "మన బ్యాంక్ ఖాతా వివరాలు రాసి ఉండే పుస్తకం ఏది?",
            qEn: "Which book records our bank account transactions?",
            oTe: ["పాస్‌బుక్ (Passbook)", "డ్రాయింగ్ బుక్", "కథల పుస్తకం"],
            oEn: ["Passbook", "Drawing book", "Story book"],
            aTe: "పాస్‌బుక్ (Passbook)",
            aEn: "Passbook"
          },
          {
            speaker: "giri",
            scene: "🏧🔐",
            textTe: "గిరి: ATM ద్వారా డబ్బు తీసుకునేటప్పుడు మన 4 అంకెల PIN నంబర్ ఎవరికీ చెప్పకూడదు!",
            textEn: "Giri: When using an ATM card, never share your secret 4-digit PIN with anyone!",
            qTe: "ATM పిన్ (PIN) నంబర్‌ను ఎవరికైనా చెప్పవచ్చా?",
            qEn: "Should you ever share your ATM PIN with strangers?",
            oTe: ["కూడదు, రహస్యంగా ఉంచాలి", "అందరికీ చెప్పాలి", "గోడపై రాయాలి"],
            oEn: ["No, keep it secret", "Tell everyone", "Write on walls"],
            aTe: "కూడదు, రహస్యంగా ఉంచాలి",
            aEn: "No, keep it secret"
          }
        ]
      },
      {
        id: "safety",
        te: "🚑 అత్యవసర సహాయం & భద్రత · Suri & Giri",
        en: "🚑 Emergency Help & Safety · Suri & Giri",
        icon: "🚑",
        steps: [
          {
            speaker: "suri",
            scene: "🚑📞",
            textTe: "సూరి: ఎవరికైనా ఆరోగ్య అత్యవసర పరిస్థితి వస్తే 108 అంబులెన్స్‌కు, పోలీసులకు 100 / 112 కు ఫోన్ చేయాలి.",
            textEn: "Suri: For medical emergencies call 108 Ambulance, and call 100 / 112 for Police help.",
            qTe: "అంబులెన్స్ అత్యవసర నంబర్ ఏది?",
            qEn: "What is the emergency Ambulance helpline number?",
            oTe: ["108", "999", "555"],
            oEn: ["108", "999", "555"],
            aTe: "108",
            aEn: "108"
          },
          {
            speaker: "giri",
            scene: "⚡🔥",
            textTe: "గిరి: తడి చేతులతో ఎలక్ట్రిక్ స్విచ్‌లను ముట్టుకోకూడదు. నిప్పుతో ఆడుకోకూడదు!",
            textEn: "Giri: Never touch electric switches with wet hands and never play with fire!",
            qTe: "తడి చేతులతో దేనిని ముట్టుకోకూడదు?",
            qEn: "What should you never touch with wet hands?",
            oTe: ["ఎలక్ట్రిక్ స్విచ్‌లు", "టవల్", "బంతి"],
            oEn: ["Electric switches", "Towel", "Ball"],
            aTe: "ఎలక్ట్రిక్ స్విచ్‌లు",
            aEn: "Electric switches"
          }
        ]
      }
    ]
  },

  /* Suri & Giri Random Encouragement & Help Lines (Telugu + English) */
  voiceLines: {
    suri: {
      welcomeTe: "స్వాగతం పిల్లలు! నేను మీ సూరి. ఈ రోజు మనం ఆడుతూ పాడుతూ నేర్చుకుందాం!",
      welcomeEn: "Welcome children! I am Suri. Let us learn and play together today!",
      praiseTe: ["సూపర్! చాలా బాగా చెప్పావు!", "అద్భుతం! నీవు చాలా తెలివైనవి!", "శభాష్! ఇలాగే కొనసాగించు!", "భలే! సరైన సమాధానం!"],
      praiseEn: ["Super! You got it right!", "Awesome! You are so smart!", "Well done! Keep going!", "Fantastic answer!"],
      retryTe: ["పర్వాలేదు, మళ్ళీ ఆలోచించి ప్రయత్నించు!", "దగ్గరలోనే ఉన్నావు, ఇంకొక్కసారి చూడు!"],
      retryEn: ["No worries, think again and try once more!", "You are very close, look carefully!"],
      skipTe: "సరే, ఈ ప్రశ్న దాటి తర్వాతి దానికి వెళ్దాం!",
      skipEn: "Okay, let us skip this one and move to the next!"
    },
    giri: {
      welcomeTe: "నమస్తే మిత్రులారా! నేను మీ గిరి. సందేహం వస్తే మమ్మల్ని నొక్కండి, మేము సహాయం చేస్తాము!",
      welcomeEn: "Namaste friends! I am Giri. Tap us anytime for a helpful hint!",
      praiseTe: ["వావ్! భలే పట్టేశావు!", "చక్కగా ఆడుతున్నావు మిత్రమా!", "నీ స్టార్స్ పెరుగుతున్నాయి, శభాష్!", "అదిరిపోయింది! తర్వాతి ప్రశ్న చూద్దాం!"],
      praiseEn: ["Wow! Spot on!", "You are playing wonderfully, friend!", "Your stars are growing, bravo!", "Brilliant! Let us try the next one!"],
      retryTe: ["చిన్న హింట్ చూడండి, సులభంగా చెప్పేయగలవు!", "తొందరపడకు, నెమ్మదిగా ఆలోచించు!"],
      retryEn: ["Check the hint, you can solve it easily!", "Take your time and think calmly!"],
      skipTe: "ఇంకో ఆసక్తికరమైన ప్రశ్నకు వెళ్దాం పద!",
      skipEn: "Let us jump to another interesting question!"
    }
  },

  /* Gifts & Milestone Unlocks (Tab 5) */
  gifts: [
    { id: "g_start", stars: 5, streak: 0, icon: "🎒", te: "మన బడి స్కూల్ బ్యాగ్", en: "Mana Badi School Bag" },
    { id: "g_suri", stars: 15, streak: 0, icon: "🌟", te: "సూరి గోల్డెన్ స్టార్ బ్యాడ్జ్", en: "Suri Golden Star Badge" },
    { id: "g_streak3", stars: 0, streak: 3, icon: "🔥", te: "3 రోజుల స్ట్రీక్ ట్రోఫీ", en: "3-Day Streak Trophy" },
    { id: "g_giri", stars: 30, streak: 0, icon: "🏅", te: "గిరి సూపర్ లెర్నర్ మెడల్", en: "Giri Super Learner Medal" },
    { id: "g_earth", stars: 50, streak: 0, icon: "🌍", te: "ప్రకృతి మిత్ర గ్లోబ్", en: "Nature Friend Globe" },
    { id: "g_streak7", stars: 0, streak: 7, icon: "👑", te: "7 రోజుల ఛాంపియన్ కిరీటం", en: "7-Day Champion Crown" },
    { id: "g_rocket", stars: 100, streak: 0, icon: "🚀", te: "విశ్వ యాత్రికుడి రాకెట్", en: "Space Explorer Rocket" },
    { id: "g_master", stars: 200, streak: 0, icon: "🏆", te: "365 రోజుల మహా గురు ట్రోఫీ", en: "365-Day Grand Master Trophy" }
  ]
};
