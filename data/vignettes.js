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
