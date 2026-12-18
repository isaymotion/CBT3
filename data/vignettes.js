/* CBT Session Guide: practice cases (added in 1.1.0). Every text is [English, Tagalog].
   All cases are invented for this app; none come from the chart, and none describe a real patient.
   Tagalog = DRAFT for Dr. Navarro's review.

   CBT_CATS: the answer buttons for "classify" sets.
   CBT_VIGNETTES: sets of three kinds.
     classify  { id, kind, cats, pages, title, intro, scene?, cards: [ { x, ok: [catId, ...], why } ] }
               ok may list more than one acceptable answer (the first is the best fit).
     order     { id, kind, pages, title, intro, scene, steps: [ { x, d } ] }   steps are written EASIEST FIRST; d = a typical difficulty rating
     flag      { id, kind, pages, title, intro, scene, items: [ { x, bad: true|false, why } ] }
   Ids must stay stable: best scores are stored under them. */
window.CBT_CATS = {
  dist: [
    { id: "cat", h: ["Catastrophizing", "Pagpapalaki ng sakuna"] },
    { id: "should", h: ["Shoulding", "Puro “dapat”"] },
    { id: "fortune", h: ["Fortune telling", "Panghuhula"] },
    { id: "mind", h: ["Mind reading", "Pagbasa ng isip ng iba"] },
    { id: "bw", h: ["Black-or-white thinking", "Puti o itim lang"] },
    { id: "person", h: ["Personalization", "Pag-ako sa lahat"] },
    { id: "outsource", h: ["Outsourcing happiness", "Pag-asa ng saya sa iba"] },
    { id: "emo", h: ["Emotional reasoning", "Damdamin ang batayan"] },
    { id: "discount", h: ["Discounting the positive", "Pagbalewala sa mabuti"] },
    { id: "overgen", h: ["Overgeneralization", "Paglalahat"] }
  ],
  tfa: [
    { id: "t", m: "think", h: ["Thought", "Iniisip"] },
    { id: "f", m: "be", h: ["Feeling", "Nararamdaman"] },
    { id: "a", m: "act", h: ["Action", "Ginagawa"] }
  ],
  prin: [
    { id: "deliberate", h: ["Deliberate", "Sadya"] },
    { id: "progressive", h: ["Progressive", "Paunti-unti"] },
    { id: "sustained", h: ["Sustained", "Pinatatagal"] },
    { id: "repeated", h: ["Repeated", "Inuulit"] }
  ]
};

window.CBT_VIGNETTES = [
  /* ----- Label the distortion (page 5) ----- */
  {
    id: "dist-a", kind: "classify", cats: "dist", pages: [5],
    title: ["Name the pattern, set A", "Pangalanan ang pattern, set A"],
    intro: ["Read each thought and choose the pattern that fits best. Some thoughts fit more than one; any fitting answer is accepted.", "Basahin ang bawat iniisip at piliin ang pattern na pinakatugma. May mga iniisip na higit sa isa ang tugma; tinatanggap ang alinmang tumatama."],
    cards: [
      { x: ["“My boss wants to see me tomorrow. I am surely getting fired.”", "“Ipinapatawag ako ng boss bukas. Siguradong tatanggalin na ako.”"], ok: ["fortune", "cat"],
        why: ["The future is treated as already known (fortune telling), and the worst outcome is assumed (catastrophizing).", "Itinuturing na alam na ang mangyayari (panghuhula), at ang pinakamasama agad ang inakala (pagpapalaki ng sakuna)."] },
      { x: ["“My husband should know I am tired without my having to say it.”", "“Dapat alam ng asawa kong pagod ako kahit hindi ko sabihin.”"], ok: ["should"],
        why: ["An insistence that things must be a certain way: shoulding.", "Pagpipilit na dapat ganito ang mga bagay: puro “dapat.”"] },
      { x: ["“She did not laugh at my joke. She must think I am annoying.”", "“Hindi siya natawa sa biro ko. Naiinis siguro siya sa akin.”"], ok: ["mind", "person"],
        why: ["We cannot know what she thinks: mind reading. Taking her silence to be about us is also personalization.", "Hindi natin alam ang iniisip niya: pagbasa ng isip ng iba. Pag-ako rin sa lahat ang pag-aakalang tungkol sa atin ang pananahimik niya."] },
      { x: ["“I got 85 on the exam. If it is not a perfect score, it is nothing.”", "“85 ang nakuha ko sa exam. Kung hindi perpekto, wala ring kuwenta.”"], ok: ["bw", "discount"],
        why: ["Only two extremes are allowed: black-or-white thinking. A good score is also being brushed aside.", "Dalawang dulo lang ang tinatanggap: puti o itim lang. Binabalewala rin ang magandang marka."] },
      { x: ["“The group chat went quiet after my message. It must be because of what I said.”", "“Tumahimik ang group chat pagka-message ko. Dahil siguro sa sinabi ko.”"], ok: ["person", "mind"],
        why: ["Something that may have nothing to do with us is taken to be about us: personalization.", "Inaakalang tungkol sa atin ang bagay na baka wala namang kinalaman sa atin: pag-ako sa lahat."] },
      { x: ["“I can only be at peace once my children finally listen to me.”", "“Matatahimik lang ako kapag nakinig na sa akin ang mga anak ko.”"], ok: ["outsource"],
        why: ["Well-being is made to depend on something outside ourselves: outsourcing happiness.", "Iniaasa sa bagay na nasa labas natin ang kapayapaan ng loob: pag-asa ng saya sa iba."] },
      { x: ["“I feel guilty, so I must have done something wrong.”", "“Nakokonsensya ako, kaya siguradong may nagawa akong mali.”"], ok: ["emo"],
        why: ["A feeling is being used as proof: emotional reasoning.", "Ginagawang patunay ang nararamdaman: damdamin ang batayan."] }
    ]
  },
  {
    id: "dist-b", kind: "classify", cats: "dist", pages: [5],
    title: ["Name the pattern, set B", "Pangalanan ang pattern, set B"],
    intro: ["Seven more thoughts. Remember that the label matters less than noticing the pattern.", "Pito pang iniisip. Tandaan na mas mahalaga ang mapansin ang pattern kaysa sa mismong label."],
    cards: [
      { x: ["“I burned the rice again. I can never do anything right.”", "“Nasunog ko na naman ang sinaing. Wala talaga akong nagagawang tama.”"], ok: ["overgen", "bw"],
        why: ["One result is stretched over everything: overgeneralization.", "Isang pangyayari ang inilapat sa lahat: paglalahat."] },
      { x: ["“They only thanked me because they had to.”", "“Nagpasalamat lang sila dahil kailangan.”"], ok: ["discount", "mind"],
        why: ["Positive evidence is being explained away: discounting the positive.", "Pinapawalang-saysay ang mabuting ebidensya: pagbalewala sa mabuti."] },
      { x: ["“If I get dizzy on the bus, I will faint, everyone will stare, and it will be a disaster.”", "“Kapag nahilo ako sa bus, hihimatayin ako, pagtitinginan ako ng lahat, at kapahamakan iyon.”"], ok: ["cat", "fortune"],
        why: ["A possible discomfort is blown up into a disaster: catastrophizing.", "Pinalaki tungo sa kapahamakan ang posibleng hindi komportableng pangyayari: pagpapalaki ng sakuna."] },
      { x: ["“There is no point applying. They will not hire someone like me.”", "“Huwag na akong mag-apply. Hindi naman nila tatanggapin ang gaya ko.”"], ok: ["fortune"],
        why: ["The outcome is treated as already known: fortune telling.", "Itinuturing na alam na ang kalalabasan: panghuhula."] },
      { x: ["“A good mother never loses her temper.”", "“Ang mabuting ina, hindi kailanman nagagalit.”"], ok: ["should", "bw"],
        why: ["A rigid rule about how things must be: shoulding. “Never” also leaves only two extremes.", "Mahigpit na tuntunin kung paano dapat ang mga bagay: puro “dapat.” Dalawang dulo lang din ang natitira dahil sa “hindi kailanman.”"] },
      { x: ["“I feel so nervous about the flight. That means it is dangerous.”", "“Kabang-kaba ako sa flight. Ibig sabihin, delikado iyon.”"], ok: ["emo"],
        why: ["Feeling afraid is taken as proof of danger: emotional reasoning.", "Ginagawang patunay ng panganib ang takot: damdamin ang batayan."] },
      { x: ["“My son failed math. I have failed as a parent.”", "“Bumagsak sa math ang anak ko. Bigo ako bilang magulang.”"], ok: ["person", "bw", "cat", "overgen"],
        why: ["The son’s grade is taken to be about the parent: personalization. Other labels can fit too.", "Inaakong tungkol sa magulang ang marka ng anak: pag-ako sa lahat. Puwede ring tumama ang ibang label."] }
    ]
  },

  /* ----- Fill the triangle (page 2) ----- */
  {
    id: "tri-a", kind: "classify", cats: "tfa", pages: [2, 4],
    title: ["Fill the triangle: the neighbor", "Punan ang tatsulok: ang kapitbahay"],
    intro: ["Decide whether each line is a thought, a feeling or an action.", "Pagpasyahan kung iniisip, nararamdaman o ginagawa ang bawat linya."],
    scene: ["You waved at a neighbor across the street and she did not wave back.", "Kinawayan mo ang kapitbahay sa kabilang kalye at hindi siya kumaway pabalik."],
    cards: [
      { x: ["“She is avoiding me.”", "“Iniiwasan niya ako.”"], ok: ["t"], why: ["An interpretation of what happened: a thought.", "Pakahulugan sa nangyari: iniisip."] },
      { x: ["Hurt, and a little embarrassed.", "Nasaktan, at medyo napahiya."], ok: ["f"], why: ["Emotions, usually one word each: a feeling.", "Mga emosyon, kadalasang tig-iisang salita: nararamdaman."] },
      { x: ["I walked the other way so we would not meet.", "Lumakad ako sa kabilang direksyon para hindi kami magkasalubong."], ok: ["a"], why: ["Something done: an action.", "Bagay na ginawa: ginagawa."] },
      { x: ["“I must have offended her at the fiesta.”", "“Baka nasaktan ko siya noong pista.”"], ok: ["t"], why: ["A guess about the cause: a thought, even though it feels like a fact.", "Hula tungkol sa dahilan: iniisip, kahit parang totoo ang dating."] },
      { x: ["I did not go to her store all week.", "Hindi ako bumili sa tindahan niya buong linggo."], ok: ["a"], why: ["Avoiding is an action, and it leaves the belief untested.", "Ginagawa ang pag-iwas, at dahil dito hindi nasusubok ang paniniwala."] }
    ]
  },
  {
    id: "tri-b", kind: "classify", cats: "tfa", pages: [2, 4],
    title: ["Fill the triangle: the night before an exam", "Punan ang tatsulok: gabi bago ang exam"],
    intro: ["Decide whether each line is a thought, a feeling or an action.", "Pagpasyahan kung iniisip, nararamdaman o ginagawa ang bawat linya."],
    scene: ["It is the night before an important exam.", "Gabi bago ang isang mahalagang exam."],
    cards: [
      { x: ["“I will forget everything once I sit down.”", "“Makakalimutan ko lahat pag-upo ko.”"], ok: ["t"], why: ["A prediction: a thought.", "Hula sa mangyayari: iniisip."] },
      { x: ["Nervous and restless.", "Kinakabahan at hindi mapakali."], ok: ["f"], why: ["Emotions: a feeling.", "Mga emosyon: nararamdaman."] },
      { x: ["I stayed up until 3:00 a.m. rereading the same chapter.", "Nagpuyat ako hanggang 3:00 ng umaga sa paulit-ulit na pagbasa ng iisang chapter."], ok: ["a"], why: ["Something done: an action, and one that feeds tomorrow’s tiredness.", "Bagay na ginawa: ginagawa, at dagdag pa sa pagod kinabukasan."] },
      { x: ["“Everyone else is better prepared than I am.”", "“Mas handa ang lahat kaysa sa akin.”"], ok: ["t"], why: ["A comparison the mind made up: a thought.", "Paghahambing na gawa ng isip: iniisip."] },
      { x: ["I skipped dinner with my family.", "Hindi ako sumabay sa hapunan ng pamilya."], ok: ["a"], why: ["Something done: an action.", "Bagay na ginawa: ginagawa."] }
    ]
  },
  {
    id: "tri-c", kind: "classify", cats: "tfa", pages: [2, 25],
    title: ["Fill the triangle: home late", "Punan ang tatsulok: gabi nang umuwi"],
    intro: ["Decide whether each line is a thought, a feeling or an action.", "Pagpasyahan kung iniisip, nararamdaman o ginagawa ang bawat linya."],
    scene: ["Your teenage son came home an hour late and did not text.", "Isang oras na late umuwi ang binatilyo mong anak at hindi nag-text."],
    cards: [
      { x: ["“He does not respect me.”", "“Wala siyang galang sa akin.”"], ok: ["t"], why: ["An interpretation: a thought.", "Pakahulugan: iniisip."] },
      { x: ["Angry, and underneath it, worried.", "Galit, at sa ilalim nito, nag-aalala."], ok: ["f"], why: ["Emotions: a feeling. Two can be present at once.", "Mga emosyon: nararamdaman. Puwedeng dalawa nang sabay."] },
      { x: ["I shouted the moment he opened the gate.", "Sinigawan ko siya pagbukas pa lang niya ng gate."], ok: ["a"], why: ["Something done: an action.", "Bagay na ginawa: ginagawa."] },
      { x: ["“Something terrible could have happened to him.”", "“Baka may masamang nangyari sa kanya.”"], ok: ["t"], why: ["A picture of what might have happened: a thought.", "Larawan ng posibleng nangyari: iniisip."] },
      { x: ["Relieved when I saw him.", "Nakahinga nang maluwag pagkakita sa kanya."], ok: ["f"], why: ["An emotion: a feeling.", "Emosyon: nararamdaman."] }
    ]
  },

  /* ----- The four principles of exposure (page 10) ----- */
  {
    id: "prin-a", kind: "classify", cats: "prin", pages: [10],
    title: ["Which exposure principle is missing?", "Aling prinsipyo ng exposure ang kulang?"],
    intro: ["Each plan breaks one of the four principles. Choose the one that is missing.", "May nilalabag na isa sa apat na prinsipyo ang bawat plano. Piliin ang kulang."],
    cards: [
      { x: ["Ana will face her fear of elevators “whenever she happens to need one.” Nothing is scheduled.", "Haharapin daw ni Ana ang takot niya sa elevator “kapag nagkataong kailangan.” Walang nakaiskedyul."], ok: ["deliberate"],
        why: ["Exposure is planned, not left to chance.", "Pinaplano ang exposure, hindi iniaasa sa pagkakataon."] },
      { x: ["Ben’s first step for his fear of public speaking is the opening talk at a conference of 200 people.", "Ang unang hakbang ni Ben sa takot niyang magsalita sa harap ng tao ay ang pambungad na talumpati sa conference na may 200 katao."], ok: ["progressive"],
        why: ["Begin with easier steps and climb, like the rungs of a ladder.", "Magsimula sa mas madali at umakyat, gaya ng mga baitang ng hagdan."] },
      { x: ["Carla walks into the crowded market, feels her heart race, and leaves after one minute. She does this every day.", "Pumapasok si Carla sa mataong palengke, bumibilis ang tibok ng puso niya, at umaalis pagkalipas ng isang minuto. Araw-araw niya itong ginagawa."], ok: ["sustained"],
        why: ["She repeats it, but does not stay long enough for new learning. Leaving early teaches that escape kept her safe.", "Inuulit niya, pero hindi siya nananatili nang sapat para sa bagong pagkatuto. Kapag umalis agad, natututo ang isip na pagtakas ang nagligtas."] },
      { x: ["Dino rode the train once, got through it, and has not gone back in two months.", "Sumakay si Dino sa tren nang isang beses, nakaraos, at dalawang buwan nang hindi bumabalik."], ok: ["repeated"],
        why: ["Once is not enough. Repetition wears the fear down.", "Hindi sapat ang minsan. Pag-uulit ang nagpapahina sa takot."] },
      { x: ["Ella is waiting to see whether someone invites her to a party someday, so that she can practise.", "Hinihintay ni Ella kung may mag-iimbita sa kanya sa party balang-araw, para makapag-practice."], ok: ["deliberate"],
        why: ["She is waiting for it to happen by chance. Exposure is set up on purpose.", "Hinihintay niyang mangyari nang nagkataon. Sinasadya ang exposure."] },
      { x: ["Fe does an easy step one day and her hardest step the next, in no particular order.", "Madaling hakbang ang ginagawa ni Fe isang araw at ang pinakamahirap kinabukasan, walang pagkakasunod."], ok: ["progressive"],
        why: ["The steps are not being climbed in order of difficulty.", "Hindi inaakyat ang mga hakbang ayon sa hirap."] }
    ]
  },

  /* ----- Order an exposure ladder (pages 10, 21, 22, 24) ----- */
  {
    id: "ladder-meeting", kind: "order", pages: [10, 21],
    title: ["Order the ladder: speaking up at work", "Ayusin ang hagdan: pagsasalita sa trabaho"],
    intro: ["Put the steps in order from easiest to hardest, as this patient would probably rate them.", "Ayusin ang mga hakbang mula pinakamadali hanggang pinakamahirap, ayon sa malamang na marka ng pasyenteng ito."],
    scene: ["A clerk with social anxiety fears being judged when she speaks in front of co-workers.", "Isang clerk na may kaba sa pakikisalamuha ang takot mahusgahan kapag nagsasalita sa harap ng mga katrabaho."],
    steps: [
      { x: ["Say good morning to two co-workers.", "Batiin ng magandang umaga ang dalawang katrabaho."], d: 2 },
      { x: ["Ask one question in the team meeting.", "Magtanong ng isa sa meeting ng team."], d: 4 },
      { x: ["Give a two-minute update in the team meeting.", "Magbigay ng dalawang minutong update sa meeting ng team."], d: 6 },
      { x: ["Politely disagree with a colleague during the meeting.", "Magalang na sumalungat sa isang katrabaho habang nasa meeting."], d: 8 },
      { x: ["Present for ten minutes to the whole department.", "Mag-present nang sampung minuto sa buong departamento."], d: 9 }
    ]
  },
  {
    id: "ladder-bus", kind: "order", pages: [10, 22],
    title: ["Order the ladder: riding the bus after panic", "Ayusin ang hagdan: pagsakay sa bus pagkatapos ng panic"],
    intro: ["Put the steps in order from easiest to hardest, as this patient would probably rate them.", "Ayusin ang mga hakbang mula pinakamadali hanggang pinakamahirap, ayon sa malamang na marka ng pasyenteng ito."],
    scene: ["A man who had a panic attack on a bus has stopped commuting. Medical causes have been assessed.", "Isang lalaking nagka-panic attack sa bus ang tumigil nang mag-commute. Nasuri na ang mga medikal na sanhi."],
    steps: [
      { x: ["Stand at the terminal for ten minutes and watch the buses leave.", "Tumayo sa terminal nang sampung minuto at panoorin ang pag-alis ng mga bus."], d: 2 },
      { x: ["Ride one stop with a companion at a quiet hour.", "Sumakay nang isang hintuan kasama ang kakilala sa oras na kaunti ang tao."], d: 4 },
      { x: ["Ride three stops alone at a quiet hour.", "Sumakay nang tatlong hintuan nang mag-isa sa oras na kaunti ang tao."], d: 6 },
      { x: ["Ride across the city alone, seated far from the door.", "Bumiyahe nang mag-isa hanggang kabilang dulo ng lungsod, nakaupo malayo sa pinto."], d: 8 },
      { x: ["Ride alone at rush hour, standing.", "Sumakay nang mag-isa sa rush hour, nakatayo."], d: 9 }
    ]
  },
  {
    id: "ladder-ocd", kind: "order", pages: [10, 24],
    title: ["Order the ladder: fear of contamination", "Ayusin ang hagdan: takot sa kontaminasyon"],
    intro: ["Put the steps in order from easiest to hardest. In each step the compulsion (washing) is held back.", "Ayusin ang mga hakbang mula pinakamadali hanggang pinakamahirap. Sa bawat hakbang, pinipigilan ang compulsion (paghuhugas)."],
    scene: ["A woman with OCD washes her hands many times after touching anything outside her home.", "Isang babaeng may OCD ang paulit-ulit na naghuhugas ng kamay pagkahawak ng anumang nasa labas ng bahay."],
    steps: [
      { x: ["Touch her own front doorknob and wait ten minutes before washing.", "Hawakan ang doorknob ng sarili niyang pinto at maghintay ng sampung minuto bago maghugas."], d: 3 },
      { x: ["Touch a shop’s door handle and wait thirty minutes before washing.", "Hawakan ang hawakan ng pinto ng tindahan at maghintay ng tatlumpung minuto bago maghugas."], d: 5 },
      { x: ["Handle coins and bills, then go one hour without washing.", "Humawak ng barya at perang papel, saka magpalipas ng isang oras nang hindi naghuhugas."], d: 6 },
      { x: ["Hold the handrail on the ride home, then use her phone without washing first.", "Kumapit sa hawakan habang pauwi, saka gamitin ang phone nang hindi muna naghuhugas."], d: 8 },
      { x: ["Sit on a public bench, then sit on her own bed in the same clothes.", "Umupo sa pampublikong bangko, saka umupo sa sariling kama nang hindi nagpapalit ng damit."], d: 9 }
    ]
  },

  /* ----- Spot the items that do not belong on a ladder (pages 10, 23) ----- */
  {
    id: "unsafe-drive", kind: "flag", pages: [10],
    title: ["Spot the unsafe items: driving", "Hanapin ang hindi ligtas: pagmamaneho"],
    intro: ["Tick every item that should NOT be on the ladder because it carries real danger.", "I-tsek ang bawat item na HINDI dapat nasa hagdan dahil may totoong panganib."],
    scene: ["A patient has feared driving since a minor collision and is building a ladder with you.", "May pasyenteng natakot nang magmaneho mula nang mabangga nang bahagya, at bumubuo kayo ng hagdan."],
    items: [
      { x: ["Sit in the parked car with the engine on for ten minutes.", "Umupo sa nakaparadang kotse na bukas ang makina nang sampung minuto."], bad: false, why: ["Safe, and a good low rung.", "Ligtas, at magandang mababang baitang."] },
      { x: ["Drive around the block on a quiet Sunday morning.", "Magmaneho paikot ng block sa tahimik na Linggo ng umaga."], bad: false, why: ["Ordinary risk, easy conditions.", "Karaniwang panganib, magaan na kondisyon."] },
      { x: ["Drive on the expressway during a typhoon warning.", "Magmaneho sa expressway habang may babala ng bagyo."], bad: true, why: ["The weather makes this truly dangerous for anyone.", "Dahil sa panahon, talagang mapanganib ito kahit kanino."] },
      { x: ["Drive without a seat belt to prove that nothing will happen.", "Magmaneho nang walang seat belt para patunayang walang mangyayari."], bad: true, why: ["It removes a real protection. Exposure never means dropping ordinary safety.", "Inaalis nito ang totoong proteksyon. Hindi kailanman pag-aalis ng karaniwang pag-iingat ang exposure."] },
      { x: ["Drive to the market at a busy hour with a companion.", "Magmaneho papunta sa palengke sa mataong oras na may kasama."], bad: false, why: ["Harder, but still ordinary driving.", "Mas mahirap, pero karaniwang pagmamaneho pa rin."] },
      { x: ["Drive after two beers in order to feel calmer.", "Magmaneho pagkainom ng dalawang beer para kumalma."], bad: true, why: ["Dangerous and illegal. Alcohol is also a way of avoiding the feeling.", "Mapanganib at labag sa batas. Paraan din ng pag-iwas sa nararamdaman ang alak."] }
    ]
  },
  {
    id: "unsafe-street", kind: "flag", pages: [10, 23],
    title: ["Spot the unsafe items: going out again", "Hanapin ang hindi ligtas: muling paglabas"],
    intro: ["Tick every item that should NOT be on the ladder because it carries real danger.", "I-tsek ang bawat item na HINDI dapat nasa hagdan dahil may totoong panganib."],
    scene: ["A patient who was robbed on the street now avoids going out. You are listing relatively safe situations to approach.", "May pasyenteng naholdap sa kalye at umiiwas nang lumabas. Inililista ninyo ang mga medyo ligtas na sitwasyong lalapitan."],
    items: [
      { x: ["Walk to the corner store at midday with a relative.", "Maglakad papunta sa tindahan sa kanto nang tanghali kasama ang kamag-anak."], bad: false, why: ["Relatively safe, and a good first rung.", "Medyo ligtas, at magandang unang baitang."] },
      { x: ["Walk alone on the main road in daylight.", "Maglakad nang mag-isa sa pangunahing kalsada habang maliwanag."], bad: false, why: ["Ordinary risk that most people accept.", "Karaniwang panganib na tinatanggap ng karamihan."] },
      { x: ["Walk alone at 2:00 a.m. down an unlit street known for hold-ups.", "Maglakad nang mag-isa nang 2:00 ng madaling-araw sa madilim na kalyeng kilalang may holdapan."], bad: true, why: ["This is dangerous for anyone. The fear here matches the real risk.", "Mapanganib ito kahit kanino. Tugma ang takot sa totoong panganib dito."] },
      { x: ["Ride a jeepney alone at a normal hour.", "Sumakay ng jeep nang mag-isa sa karaniwang oras."], bad: false, why: ["Ordinary daily life.", "Karaniwang pang-araw-araw na buhay."] },
      { x: ["Carry a large amount of cash in the open to “test” the fear.", "Magdala ng malaking pera nang lantaran para “subukin” ang takot."], bad: true, why: ["It invites real harm. Exposure does not mean taking risks other people would not take.", "Nag-aanyaya ito ng totoong kapahamakan. Hindi pagsuong sa panganib na hindi susuungin ng iba ang exposure."] },
      { x: ["Return to the street where it happened, by day, with a companion.", "Bumalik sa kalyeng pinangyarihan, sa araw, na may kasama."], bad: false, why: ["Relatively safe. Plan it with your consultant as part of the treatment.", "Medyo ligtas. Planuhin kasama ang consultant bilang bahagi ng gamutan."] }
    ]
  },
  {
    id: "unsafe-ocd", kind: "flag", pages: [10, 24],
    title: ["Spot the unsafe items: contamination", "Hanapin ang hindi ligtas: kontaminasyon"],
    intro: ["Tick every item that should NOT be on the ladder because it carries real danger.", "I-tsek ang bawat item na HINDI dapat nasa hagdan dahil may totoong panganib."],
    scene: ["A patient with contamination fears is listing exposures. The aim is ordinary hygiene, not no hygiene.", "May pasyenteng takot sa kontaminasyon na naglilista ng mga exposure. Karaniwang kalinisan ang layunin, hindi kawalan ng kalinisan."],
    items: [
      { x: ["Touch the kitchen floor, then go thirty minutes without washing.", "Hawakan ang sahig ng kusina, saka magpalipas ng tatlumpung minuto nang hindi naghuhugas."], bad: false, why: ["Uncomfortable for the patient, but an ordinary risk.", "Hindi komportable sa pasyente, pero karaniwang panganib lang."] },
      { x: ["Eat chicken that is still raw in the middle.", "Kumain ng manok na hilaw pa sa gitna."], bad: true, why: ["A real risk of illness for anyone.", "Totoong panganib ng pagkakasakit kahit kanino."] },
      { x: ["Use a public restroom, wash once for twenty seconds, and leave.", "Gumamit ng pampublikong banyo, maghugas nang isang beses sa loob ng dalawampung segundo, at umalis."], bad: false, why: ["Normal washing, done once. This is the target behavior.", "Karaniwang paghuhugas, isang beses lang. Ito ang hinahangad na gawi."] },
      { x: ["Stop washing hands after using the toilet, for a whole week.", "Huwag nang maghugas ng kamay pagkagamit ng banyo, sa loob ng isang linggo."], bad: true, why: ["This goes below ordinary hygiene and carries real risk.", "Mas mababa na ito sa karaniwang kalinisan at may totoong panganib."] },
      { x: ["Shake hands with a visitor and wait until the next meal to wash.", "Makipagkamay sa bisita at maghintay hanggang sa susunod na kainan bago maghugas."], bad: false, why: ["What most people do without a second thought.", "Ginagawa ito ng karamihan nang hindi na iniisip."] },
      { x: ["Take out the rubbish bag, then wash once in the normal way.", "Ilabas ang supot ng basura, saka maghugas nang isang beses sa karaniwang paraan."], bad: false, why: ["Ordinary hygiene with the extra washing held back.", "Karaniwang kalinisan na pinipigilan ang sobrang paghuhugas."] }
    ]
  }
];

/* ----- Added in 1.3.0: six sets that apply the skills to the conditions on pages 19 to 26.
   grp: "apply" puts them in their own group on the Practice cases screen.
   A flag set may carry tick / keep / remove / note (strings keys) when the ladder wording does not fit. ----- */
window.CBT_CATS.ctrl = [
  { id: "mine", m: "act", h: ["In her hands", "Nasa kamay niya"] },
  { id: "notmine", m: "be", h: ["Not in her hands", "Wala sa kamay niya"] }
];
window.CBT_CATS.fear = [
  { id: "f1", h: ["Fear 1: it will be unpleasant", "Takot 1: hindi ito magiging kaaya-aya"] },
  { id: "f2", h: ["Fear 2: I will do a bad job", "Takot 2: papangit ang gawa ko"] }
];
window.CBT_CATS.ocd = [
  { id: "obs", h: ["Obsession", "Obsession"] },
  { id: "comp", h: ["Compulsion", "Compulsion"] }
];
window.CBT_CATS.ptsd = [
  { id: "mem", m: "act", h: ["Revisit the trauma memory", "Balikan ang alaala ng trauma"] },
  { id: "appr", m: "act", h: ["Approach safe situations", "Lapitan ang mga ligtas na sitwasyon"] },
  { id: "bel", m: "think", h: ["Examine beliefs", "Suriin ang mga paniniwala"] },
  { id: "breath", m: "be", h: ["Slow, relaxed breathing", "Mabagal at maluwag na paghinga"] }
];
window.CBT_CATS.anger = [
  { id: "event", h: ["Activating event", "Nangyari"] },
  { id: "exp", h: ["Experience of anger", "Pagdanas ng galit"] },
  { id: "expr", h: ["Expression of anger", "Paglabas ng galit"] }
];
window.CBT_VIGNETTES.push(
  {
    id: "worry-ctrl", kind: "classify", cats: "ctrl", grp: "apply", pages: [19],
    title: ["Worry: what is in her hands?", "Pag-aalala: alin ang nasa kamay niya?"],
    intro: ["For each part of the worry, decide whether the patient can act on it or has to let it be.", "Sa bawat bahagi ng pag-aalala, pagpasyahan kung may magagawa ang pasyente o kailangan niya itong hayaan."],
    scene: ["A mother cannot stop worrying. Her son takes a licensure exam next month, and she is waiting for her own check-up.", "May inang hindi matigil sa pag-aalala. Kukuha ng licensure exam ang anak niya sa susunod na buwan, at naghihintay rin siya ng sarili niyang check-up."],
    cards: [
      { x: ["Whether her son passes the exam.", "Kung papasa ang anak niya sa exam."], ok: ["notmine"], why: ["The result is not hers to decide. Worrying about it feels like doing something, but it changes nothing.", "Hindi siya ang magpapasya ng resulta. Parang may ginagawa siya kapag nag-aalala, pero wala itong nababago."] },
      { x: ["Keeping the house quiet in the evenings while he reviews.", "Panatilihing tahimik ang bahay tuwing gabi habang nagre-review siya."], ok: ["mine"], why: ["This is a part she can take care of. Effort goes here.", "Bahagi itong kaya niyang asikasuhin. Dito ibinubuhos ang pagsisikap."] },
      { x: ["Which questions will come out in the exam.", "Kung aling mga tanong ang lalabas sa exam."], ok: ["notmine"], why: ["No amount of thinking will tell her. This is uncertainty to make room for.", "Hindi ito malalaman kahit gaano pa niya isipin. Kawalang-katiyakan itong binibigyan ng puwang."] },
      { x: ["Booking her own check-up this week instead of putting it off.", "Magpa-schedule ng sarili niyang check-up ngayong linggo sa halip na ipagpaliban."], ok: ["mine"], why: ["A concrete step that is fully in her hands.", "Tiyak na hakbang na buong nasa kamay niya."] },
      { x: ["Whether the check-up will find something wrong.", "Kung may makikitang problema sa check-up."], ok: ["notmine"], why: ["She can go to the appointment. She cannot control what it shows.", "Kaya niyang pumunta sa appointment. Hindi niya kontrolado ang lalabas dito."] },
      { x: ["Going for her morning walk with her neighbor while she waits for news.", "Ituloy ang lakad tuwing umaga kasama ang kapitbahay habang naghihintay ng balita."], ok: ["mine"], why: ["Doing what she values keeps life moving while the uncertainty is still there.", "Ang paggawa ng pinahahalagahan niya ang nagpapatuloy ng buhay kahit naroon pa ang kawalang-katiyakan."] },
      { x: ["What her relatives will say if he does not pass.", "Kung ano ang sasabihin ng mga kamag-anak kapag hindi siya pumasa."], ok: ["notmine"], why: ["Other people’s opinions are outside her control.", "Wala sa kontrol niya ang opinyon ng ibang tao."] }
    ]
  },
  {
    id: "fear-two", kind: "classify", cats: "fear", grp: "apply", pages: [20],
    title: ["Procrastination: which fear is talking?", "Pagpapaliban: aling takot ang nagsasalita?"],
    intro: ["Each thought comes just before a task is put off. Decide which of the two fears is behind it.", "Bawat iniisip ay dumarating bago ipagpaliban ang gawain. Pagpasyahan kung alin sa dalawang takot ang nasa likod nito."],
    cards: [
      { x: ["“Reviewing for the exam will be so boring.”", "“Nakakabagot mag-review para sa exam.”"], ok: ["f1"], why: ["The task is expected to feel bad. Just getting started and short work sessions answer this fear.", "Inaasahang hindi maganda sa pakiramdam ang gawain. Ang basta pagsisimula at maiikling yugto ng trabaho ang panlaban dito."] },
      { x: ["“If this draft is not excellent, my adviser will think I am stupid.”", "“Kapag hindi napakahusay ang draft na ito, iisipin ng adviser ko na bobo ako.”"], ok: ["f2"], why: ["The fear is about the result. Aiming for imperfection and breaking the task down answer it.", "Tungkol sa kalalabasan ang takot. Ang pagtanggap na hindi kailangang perpekto at ang paghahati ng gawain ang panlaban dito."] },
      { x: ["“Cleaning the storeroom will take forever and I will hate every minute.”", "“Aabutin ng siyam-siyam ang paglilinis ng bodega at maiinis lang ako.”"], ok: ["f1"], why: ["Dread of an unpleasant task. A small reward afterwards and accepting discomfort help here.", "Pangamba sa gawaing hindi kaaya-aya. Nakatutulong ang maliit na gantimpala pagkatapos at ang pagtanggap sa hindi komportable."] },
      { x: ["“What if I fill in the form wrong? Better to wait.”", "“Paano kung mali ang pagkakasagot ko sa form? Mamaya na lang.”"], ok: ["f2"], why: ["Fear of doing it badly. Being willing not to know how it will turn out is part of the answer.", "Takot na magkamali. Bahagi ng panlaban ang kahandaang hindi malaman kung paano ito lalabas."] },
      { x: ["“I cannot face that pile of laundry today. It is too tiring.”", "“Hindi ko kayang harapin ngayon ang tambak na labada. Nakakapagod.”"], ok: ["f1"], why: ["The task is seen as unpleasant, not as a test of ability.", "Tinitingnang hindi kaaya-aya ang gawain, hindi bilang sukatan ng kakayahan."] },
      { x: ["“My slides have to be perfect, so I am not ready to start.”", "“Kailangang perpekto ang slides ko, kaya hindi pa ako handang magsimula.”"], ok: ["f2"], why: ["“It has to be perfect” is the thought to watch for with this fear.", "“Kailangang perpekto” ang iniisip na binabantayan sa takot na ito."] }
    ]
  },
  {
    id: "ocd-cycle", kind: "classify", cats: "ocd", grp: "apply", pages: [24],
    title: ["OCD: obsession or compulsion?", "OCD: obsession o compulsion?"],
    intro: ["Sort each item. An obsession pushes in uninvited; a compulsion is something done, in action or in the mind, to neutralize it.", "Uriin ang bawat isa. Kusang pumapasok ang obsession; ang compulsion ay ginagawa, sa kilos man o sa isip, para pawiin ito."],
    cards: [
      { x: ["“What if I left the stove on and the house burns down?”", "“Paano kung naiwan kong bukas ang kalan at masunog ang bahay?”"], ok: ["obs"], why: ["A distressing fear that arrives uninvited.", "Nakababagabag na takot na kusang dumarating."] },
      { x: ["Going back five times to check that the stove is off.", "Limang beses na bumabalik para tingnan kung patay na ang kalan."], ok: ["comp"], why: ["An action done to quiet the fear. The relief is brief, and the cycle continues.", "Ginagawa para patahimikin ang takot. Saglit lang ang ginhawa, at tuloy ang ikot."] },
      { x: ["“My hands are covered in germs that will make the baby ill.”", "“Puno ng mikrobyo ang kamay ko at magkakasakit ang baby dahil dito.”"], ok: ["obs"], why: ["The intrusive fear, not the response to it.", "Ito ang takot na pumapasok, hindi ang tugon dito."] },
      { x: ["Washing the hands again and again until the skin is sore.", "Paulit-ulit na paghuhugas ng kamay hanggang mahapdi na ang balat."], ok: ["comp"], why: ["Washing done to neutralize the fear of germs.", "Paghuhugas na ginagawa para pawiin ang takot sa mikrobyo."] },
      { x: ["Silently counting to seven, over and over, until it feels “just right”.", "Tahimik na pagbibilang hanggang pito, paulit-ulit, hanggang “tama na” ang pakiramdam."], ok: ["comp"], why: ["A compulsion can be a thought. It is done on purpose to cancel the fear.", "Puwedeng iniisip ang compulsion. Sinasadya itong gawin para kanselahin ang takot."] },
      { x: ["A sudden, unwanted picture of dropping the baby, which horrifies her.", "Biglang larawan sa isip na nabitawan niya ang baby, na labis niyang ikinatatakot kahit ayaw niya itong isipin."], ok: ["obs"], why: ["Unwanted and distressing. The work is to see such thoughts as not meaningful.", "Hindi ginusto at nakababagabag. Ang gawain ay makitang walang kahulugan ang ganitong iniisip."] },
      { x: ["Asking her husband again and again, “Are you sure the door is locked?”", "Paulit-ulit na pagtatanong sa asawa, “Sigurado ka bang naka-lock ang pinto?”"], ok: ["comp"], why: ["Asking for reassurance is done to bring the fear down, so it works as a compulsion.", "Ginagawa ang paghingi ng katiyakan para bumaba ang takot, kaya compulsion ang papel nito."] }
    ]
  },
  {
    id: "ptsd-match", kind: "classify", cats: "ptsd", grp: "apply", pages: [23],
    title: ["PTSD: match the approach", "PTSD: itugma ang paraan"],
    intro: ["Each of the four approaches is aimed at a different symptom. Choose the approach that targets what is described.", "May kani-kaniyang sintomas na pinupuntirya ang apat na paraan. Piliin ang paraang para sa inilalarawan."],
    scene: ["A man was in a bus accident eight months ago. Plan trauma-focused work with your supervising consultant.", "May lalaking naaksidente sa bus walong buwan na ang nakaraan. Planuhin ang gawaing nakatuon sa trauma kasama ang supervising consultant."],
    cards: [
      { x: ["Pictures of the accident push into his mind during the day.", "Kusang pumapasok sa isip niya ang mga larawan ng aksidente sa maghapon."], ok: ["mem"], why: ["This is intrusive re-experiencing. Revisiting the memory on purpose, by telling or writing it, makes it less frightening.", "Ito ang kusang pagbabalik ng alaala. Nababawasan ang takot kapag sadyang binalikan ang alaala, sa pagkukuwento o pagsusulat."] },
      { x: ["He no longer rides any bus or jeepney, even with his family.", "Hindi na siya sumasakay ng bus o jeep, kahit kasama ang pamilya."], ok: ["appr"], why: ["This is avoidance. Approaching safe situations step by step reduces the fear.", "Pag-iwas ito. Binabawasan ang takot ng unti-unting paglapit sa mga ligtas na sitwasyon."] },
      { x: ["“It was my fault. I should have chosen another bus.”", "“Kasalanan ko. Dapat ibang bus ang sinakyan ko.”"], ok: ["bel"], why: ["A negative thought about himself. Examining beliefs is the approach for this.", "Negatibong iniisip tungkol sa sarili. Pagsusuri ng mga paniniwala ang paraan dito."] },
      { x: ["His heart pounds and he jumps at every loud horn.", "Kumakabog ang dibdib niya at nagugulat sa bawat malakas na busina."], ok: ["breath"], why: ["This is physical over-arousal. Slow, relaxed breathing is aimed at it.", "Sobrang alerto ang katawan. Mabagal at maluwag na paghinga ang para dito."] },
      { x: ["He has stopped seeing friends and feels flat most days.", "Hindi na siya nakikipagkita sa mga kaibigan at walang sigla sa halos lahat ng araw."], ok: ["appr", "bel"], why: ["Approaching what he has been avoiding lifts mood through activity. Examining beliefs also targets low mood.", "Pinaaangat ang damdamin ng pagkilos kapag nilapitan ang iniiwasan. Para rin sa mabigat na damdamin ang pagsusuri ng mga paniniwala."] },
      { x: ["“Nowhere is safe anymore.”", "“Wala nang ligtas na lugar.”"], ok: ["bel"], why: ["A belief about the world that trauma often leaves behind.", "Paniniwala tungkol sa mundo na madalas iwan ng trauma."] }
    ]
  },
  {
    id: "anger-map", kind: "classify", cats: "anger", grp: "apply", pages: [25],
    title: ["Anger: map the episode", "Galit: imapa ang pangyayari"],
    intro: ["Place each piece of the story in the part of the anger sequence where it belongs.", "Ilagay ang bawat piraso ng kuwento sa bahagi ng takbo ng galit na kinabibilangan nito."],
    scene: ["A father comes home from a long shift. His teenage son has again left the dishes unwashed.", "Umuwi ang isang ama galing sa mahabang duty. Hindi na naman hinugasan ng anak niyang binatilyo ang mga pinggan."],
    cards: [
      { x: ["The dishes are still piled in the sink.", "Nakatambak pa rin ang mga pinggan sa lababo."], ok: ["event"], why: ["This is what set it off.", "Ito ang nag-udyok."] },
      { x: ["“He has no respect for me.”", "“Wala siyang respeto sa akin.”"], ok: ["exp"], why: ["A thought, and part of the experience of anger. It is also the place to examine angry assumptions.", "Iniisip ito, at bahagi ng pagdanas ng galit. Dito rin sinusuri ang mga hinuha ng galit."] },
      { x: ["His jaw tightens and his face feels hot.", "Nagtitiim ang panga niya at umiinit ang mukha."], ok: ["exp"], why: ["Physical sensations belong to the experience. They are early signs worth learning to notice.", "Bahagi ng pagdanas ang pakiramdam ng katawan. Mga unang palatandaan ito na sulit matutuhang pansinin."] },
      { x: ["He slams the cupboard door.", "Ibinagsak niya ang pinto ng aparador."], ok: ["expr"], why: ["What he does. Expression is the part the tools aim to turn into a choice.", "Ito ang ginawa niya. Ang paglabas ang bahaging gustong gawing pagpili ng mga panlaban."] },
      { x: ["His son answers back without looking up from his phone.", "Sumagot ang anak nang hindi man lang tumitingin mula sa cellphone."], ok: ["event"], why: ["A second activating event inside the same episode.", "Ikalawang nag-udyok sa loob ng iisang pangyayari."] },
      { x: ["He shouts, “You are useless!”", "Sumigaw siya, “Wala kang silbi!”"], ok: ["expr"], why: ["What he says. He is likely to regret it afterwards.", "Ito ang sinabi niya. Malamang pagsisihan niya ito pagkatapos."] },
      { x: ["A surge of irritation rises in his chest.", "May biglang inis na umaakyat sa dibdib niya."], ok: ["exp"], why: ["The feeling itself, before anything is said or done.", "Ang mismong nararamdaman, bago pa may masabi o magawa."] }
    ]
  },
  {
    id: "sleep-plan", kind: "flag", grp: "apply", pages: [26],
    tick: "cs.tickPlan", keep: "cs.keepPlan", remove: "cs.removePlan", note: "cs.sleepNote",
    title: ["Insomnia: check the sleep plan", "Insomnia: suriin ang plano sa pagtulog"],
    intro: ["Tick every item that does NOT belong in a good sleep plan.", "I-tsek ang bawat item na HINDI dapat kasama sa mabuting plano sa pagtulog."],
    scene: ["A call-center agent on a day shift has slept badly for three months and has written her own plan. She sleeps about six hours on an average night.", "May call center agent na pang-araw ang shift at tatlong buwan nang hirap matulog. Sumulat siya ng sarili niyang plano. Mga anim na oras ang karaniwang tulog niya."],
    items: [
      { x: ["Get up at 5:30 every morning, weekends included.", "Bumangon nang 5:30 tuwing umaga, kahit Sabado at Linggo."], bad: false, why: ["A steady wake time trains brain and body to expect sleep at the same time.", "Sinasanay ng parehong oras ng gising ang utak at katawan na asahan ang tulog sa parehong oras."] },
      { x: ["Stay in bed for ten hours to catch up on lost sleep.", "Manatili sa higaan nang sampung oras para mabawi ang kulang na tulog."], bad: true, why: ["Time in bed should match the amount she actually sleeps, about six hours.", "Dapat tapat ang oras sa higaan sa totoong haba ng tulog niya, mga anim na oras."] },
      { x: ["If she cannot sleep, leave the bedroom and return when sleepy.", "Kung hindi makatulog, lumabas muna ng kuwarto at bumalik kapag inaantok na."], bad: false, why: ["This keeps the bed linked with sleep, not with lying awake and frustrated.", "Napapanatili nitong kaugnay ng tulog ang higaan, hindi ng pagkagising at inis."] },
      { x: ["Drink two bottles of beer to get drowsy.", "Uminom ng dalawang bote ng beer para antukin."], bad: true, why: ["Alcohol is not used as a sleep aid.", "Hindi ginagawang pampatulog ang alak."] },
      { x: ["Scroll on her phone in bed until her eyes close.", "Mag-cellphone sa higaan hanggang pumikit ang mata."], bad: true, why: ["Bright screens in the evening work against sleep, and the bed becomes a place for being awake.", "Sagabal sa tulog ang maliwanag na screen sa gabi, at nagiging lugar ng pagkagising ang higaan."] },
      { x: ["Open the curtains and get some sunlight soon after waking.", "Buksan ang kurtina at magpaaraw agad pagkagising."], bad: false, why: ["Early light lines the body up with the 24-hour day.", "Iniaayon ng maagang liwanag ang katawan sa 24 na oras."] },
      { x: ["Lie still and try as hard as she can to fall asleep.", "Humiga nang hindi gumagalaw at pilitin nang husto ang sarili na makatulog."], bad: true, why: ["Sleep is not something we do. Effort pushes it away; the skill is to release effort.", "Hindi ginagawa ang tulog. Lalo itong lumalayo kapag pinipilit; ang kasanayan ay bitawan ang pagpupumilit."] },
      { x: ["Spend the last forty-five minutes before bed on something quiet and relaxing.", "Gugulin ang huling apatnapu’t limang minuto bago matulog sa tahimik at nakapagpapahingang gawain."], bad: false, why: ["Winding down for 30 to 60 minutes helps the body shift toward sleep.", "Tinutulungan ng 30 hanggang 60 minutong pagpapahupa ang katawan na lumipat papunta sa tulog."] }
    ]
  }
);
