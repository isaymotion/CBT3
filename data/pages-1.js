/* CBT Session Guide: pages 1 to 15 (Section 1: understanding Think, Act, Be).
   Concepts follow The CBT Flip Chart (Gillihan, 2021), page for page. The wording, the examples and all
   Tagalog text are original to this app. Tagalog = approved by Dr. Navarro (24 Dec 2026).
   Every text is a pair: ["English", "Tagalog"].
   Block types: items (tap-to-reveal cards; m = think | act | be), tri (linked nodes), flow (ordered steps; loop:true = cycle),
   groups (heading + short list), say (one bottom line). notes = therapist talking points. ex = worked example. ws = worksheet id. */
window.CBT_SECTIONS = [
  { id: "s1", h: ["Understanding Think, Act, Be", "Pag-unawa sa Isip, Kilos, Malay"] },
  { id: "think", h: ["Think: cognitive techniques", "Isip: mga paraan sa pag-iisip"] },
  { id: "act", h: ["Act: behavioral techniques", "Kilos: mga paraan sa paggawa"] },
  { id: "be", h: ["Be: mindfulness techniques", "Malay: mga paraan ng mindfulness"] },
  { id: "s2", h: ["Applying Think, Act, Be", "Paggamit ng Isip, Kilos, Malay"] }
];

window.CBT_PAGES = [
  {
    n: 1, sec: "s1", title: ["What is CBT?", "Ano ang CBT?"],
    lead: ["Cognitive behavioral therapy brings together three kinds of skills.", "Pinagsasama ng cognitive behavioral therapy (CBT) ang tatlong uri ng kasanayan."],
    blocks: [
      { t: "items", items: [
        { m: "think", h: ["Think (cognitive)", "Isip (cognitive)"], d: ["Teaching our thoughts to work for us instead of against us.", "Sinasanay natin ang ating mga iniisip para makatulong sa atin, hindi makasama."] },
        { m: "act", h: ["Act (behavioral)", "Kilos (behavioral)"], d: ["Practising the actions that move us toward what we want.", "Sinasanay natin ang mga gawaing naglalapit sa atin sa gusto nating marating."] },
        { m: "be", h: ["Be (mindfulness)", "Malay (mindfulness)"], d: ["Opening up to this moment just as it is.", "Binubuksan natin ang sarili sa kasalukuyan, kung ano man ito ngayon."] }
      ] },
      { t: "items", h: ["CBT is…", "Ang CBT ay…"], items: [
        { h: ["Collaborative", "Magkatuwang"], d: ["The therapist knows the method; you know yourself. We work as a team.", "Alam ng therapist ang paraan; kayo ang pinakanakakakilala sa sarili ninyo. Magkatuwang tayo."] },
        { h: ["Goal-oriented", "May malinaw na layunin"], d: ["We agree on clear goals and check progress, so we know when we have arrived.", "Nagkakasundo tayo sa malinaw na layunin at sinusukat ang pag-usad, para alam natin kung naabot na."] },
        { h: ["Present-focused", "Nakatuon sa kasalukuyan"], d: ["We work mostly on the patterns that keep the problem going today.", "Karaniwang tinututukan natin ang mga nakasanayang nagpapatuloy ng problema ngayon."] },
        { h: ["Skills-based", "Nakabatay sa kasanayan"], d: ["You learn techniques to practise between sessions and keep using after treatment.", "May matututuhan kayong mga paraan na sasanayin sa pagitan ng mga session at magagamit pa rin pagkatapos ng gamutan."] },
        { h: ["Effective", "Mabisa"], d: ["It has been tested in many careful research studies.", "Nasubok na ito sa maraming maingat na pag-aaral."] }
      ] }
    ],
    notes: [
      ["Name the three parts first, then ask which one the patient already does without knowing it.", "Banggitin muna ang tatlong bahagi, saka itanong kung alin dito ang ginagawa na ng pasyente nang hindi niya namamalayan."],
      ["Stress teamwork: the patient is the expert on their own life.", "Idiin ang pagtutulungan: ang pasyente ang eksperto sa sarili niyang buhay."],
      ["Set the expectation of practice between sessions; skills grow with repetition.", "Ihanda ang pasyente na may pagsasanay sa pagitan ng mga session; lumalakas ang kasanayan sa pag-uulit."],
      ["The aim is for the patient to leave treatment able to use these skills alone.", "Layunin nating makaalis ang pasyente sa gamutan na kaya nang gamitin ang mga kasanayang ito nang mag-isa."]
    ]
  },
  {
    n: 2, sec: "s1", ws: "model", title: ["The CBT model", "Ang modelo ng CBT"],
    lead: ["Thoughts, feelings and actions are tied together. A change in one moves the other two.", "Magkakaugnay ang iniisip, nararamdaman at ginagawa. Kapag nagbago ang isa, gumagalaw ang dalawa pa."],
    blocks: [
      { t: "tri", nodes: [
        { m: "think", h: ["Thoughts", "Iniisip"] },
        { m: "be", h: ["Feelings", "Nararamdaman"] },
        { m: "act", h: ["Actions", "Ginagawa"] }
      ] },
      { t: "say", x: ["Every arrow points both ways.", "Dalawang direksiyon ang bawat palaso."] }
    ],
    ex: { h: ["Example: a friend has not answered your message all day", "Halimbawa: maghapong hindi sumasagot ang kaibigan sa mensahe ninyo"], rows: [
      [["Thought to feeling", "Isip papuntang damdamin"], ["“She is upset with me,” so I feel worried.", "“May tampo siya sa akin,” kaya kinakabahan ako."]],
      [["Feeling to thought", "Damdamin papuntang isip"], ["Being worried makes the upsetting explanation seem more likely.", "Dahil kabado ako, lalo kong pinaniniwalaang may tampo nga siya."]],
      [["Thought to action", "Isip papuntang kilos"], ["I think she is upset, so I stop messaging her.", "Akala ko may tampo siya, kaya hindi na rin ako nag-message."]],
      [["Action to thought", "Kilos papuntang isip"], ["Staying silent leaves the belief untested, so it grows.", "Dahil nanahimik ako, hindi nasubok ang hinala ko kaya lalo itong lumakas."]],
      [["Feeling to action", "Damdamin papuntang kilos"], ["I feel worried, so I keep checking my phone.", "Kabado ako, kaya paulit-ulit kong tinitingnan ang cellphone."]],
      [["Action to feeling", "Kilos papuntang damdamin"], ["The more I check, the more anxious I get.", "Habang paulit-ulit akong tumitingin, lalo akong kinakabahan."]]
    ] },
    notes: [
      ["Start from a recent, mild situation the patient chooses. Avoid the most painful one on the first try.", "Magsimula sa kamakailan at magaan na pangyayaring pipiliin ng pasyente. Iwasan muna ang pinakamasakit sa unang subok."],
      ["Fill in the event first, then ask for the thought, the feeling and the action.", "Isulat muna ang nangyari, saka itanong ang naisip, naramdaman at ginawa."],
      ["Walk through the six links one at a time so the patient sees the loop.", "Isa-isahin ang anim na ugnayan para makita ng pasyente ang ikot."],
      ["The hopeful point: because the three are linked, there are three places to start changing.", "Ang nakapagpapalakas-loob: dahil magkakaugnay ang tatlo, tatlo rin ang puwedeng pagsimulan ng pagbabago."]
    ]
  },
  {
    n: 3, sec: "s1", ws: "goals", title: ["Setting goals", "Pagtatakda ng layunin"],
    lead: ["How, exactly, will your life look different after treatment?", "Ano mismo ang magiging kaibahan ng buhay ninyo pagkatapos ng gamutan?"],
    blocks: [
      { t: "items", h: ["Good goals are…", "Ang mahusay na layunin ay…"], items: [
        { h: ["Personal", "Sarili ninyo"], d: ["They matter to you, not only to other people.", "Mahalaga ito sa inyo mismo, hindi lang sa ibang tao."] },
        { h: ["Specific", "Tiyak"], d: ["Clear enough to measure, so you can tell when you have reached them.", "Sapat ang linaw para masukat, kaya malalaman ninyo kung naabot na."] },
        { h: ["Rightsized", "Tama ang laki"], d: ["Small enough to be doable, big enough to be worth the effort.", "Kayang gawin dahil hindi sobrang laki, pero sapat para ganahan kayo."] },
        { h: ["Motivating", "Nakagaganyak"], d: ["They help you commit to the changes ahead.", "Tinutulungan kayo nitong panindigan ang mga pagbabagong gagawin."] }
      ] },
      { t: "groups", h: ["Areas of life", "Mga bahagi ng buhay"], groups: [
        { h: ["Relationships", "Mga relasyon"], items: [["Family, partner, friends", "Pamilya, asawa o kasintahan, mga kaibigan"]] },
        { h: ["Work or school", "Trabaho o pag-aaral"], items: [["Getting things done, being engaged, enjoying it", "Natatapos ang gawain, may gana, nasisiyahan"]] },
        { h: ["Physical health", "Kalusugan ng katawan"], items: [["Movement, food, sleep", "Paggalaw, pagkain, tulog"]] },
        { h: ["Spirituality", "Espirituwalidad"], items: [["Connection, meaning, faith, purpose", "Ugnayan, kahulugan, pananampalataya, layunin sa buhay"]] },
        { h: ["Daily tasks", "Pang-araw-araw na gawain"], items: [["Chores, errands, self-care, projects at home", "Gawaing-bahay, mga lakad, pag-aalaga sa sarili, mga proyekto sa bahay"]] },
        { h: ["Leisure", "Libangan"], items: [["Fun, rest, hobbies, recharging", "Saya, pahinga, hilig, pagbawi ng lakas"]] }
      ] }
    ],
    ex: { h: ["Examples of clear goals", "Mga halimbawa ng malinaw na layunin"], rows: [
      [["Physical health", "Kalusugan"], ["Be in bed with the lights off by 10:30 on work nights.", "Nakahiga na at patay ang ilaw nang 10:30 ng gabi kapag may pasok kinabukasan."]],
      [["Relationships", "Relasyon"], ["Eat dinner with my family without my phone, four nights a week.", "Kumain ng hapunan kasama ang pamilya nang walang cellphone, apat na gabi kada linggo."]],
      [["Leisure", "Libangan"], ["Go back to playing the guitar every Sunday afternoon.", "Bumalik sa pagtugtog ng gitara tuwing Linggo ng hapon."]]
    ] },
    notes: [
      ["Ask the question in the lead and write the patient’s own words.", "Itanong ang nasa itaas at isulat ang mismong salita ng pasyente."],
      ["Use the life areas as prompts when the patient cannot think of any goal.", "Gamitin ang mga bahagi ng buhay bilang gabay kapag walang maisip na layunin ang pasyente."],
      ["Turn vague wishes (“be happier”) into something you could see or count.", "Gawing nakikita o nabibilang ang malabong hiling (“sumaya”)."],
      ["Check each goal against the four qualities, especially size.", "Suriin ang bawat layunin gamit ang apat na katangian, lalo na ang laki."]
    ]
  },
  {
    n: 4, sec: "think", ws: "thoughts", title: ["Examining thoughts", "Pagsusuri ng iniisip"],
    lead: ["Three steps: catch the thought, check it, and look for another view.", "Tatlong hakbang: hulihin ang iniisip, suriin ito, at humanap ng ibang pananaw."],
    blocks: [
      { t: "flow", steps: [
        { h: ["1. Identify", "1. Tukuyin"], d: ["When something stirs up a strong feeling, ask: what just went through my mind? Then note the feeling and what you did.", "Kapag may biglang matinding naramdaman, itanong: ano ang dumaan sa isip ko? Saka pansinin ang naramdaman at ang ginawa."] },
        { h: ["2. Evaluate", "2. Suriin"], d: ["Is the thought completely true? What supports it? What goes against it?", "Buong-buo bang totoo ang iniisip? Ano ang sumusuporta rito? Ano ang sumasalungat?"] },
        { h: ["3. Alternative", "3. Ibang pananaw"], d: ["Is there another way to see what happened?", "May iba pa bang paraan ng pagtingin sa nangyari?"] }
      ] }
    ],
    ex: { h: ["Example: my supervisor walked past without greeting me", "Halimbawa: dumaan ang supervisor ko nang hindi bumabati"], rows: [
      [["Thought", "Iniisip"], ["“I did something wrong.”", "“May nagawa akong mali.”"]],
      [["Feeling and action", "Damdamin at kilos"], ["Nervous. I avoided the office all morning.", "Kinabahan. Iniwasan ko ang opisina buong umaga."]],
      [["Evaluate", "Suriin"], ["No one has complained about my work. She often looks preoccupied before meetings.", "Wala namang nagreklamo sa trabaho ko. Madalas siyang abala ang isip bago mag-meeting."]],
      [["Alternative", "Ibang pananaw"], ["She may simply have been in a hurry.", "Baka nagmamadali lang talaga siya."]]
    ] },
    notes: [
      ["Writing the thought down helps the patient look at it instead of through it.", "Kapag isinulat ang iniisip, natitingnan ito ng pasyente mula sa labas sa halip na nasa loob siya nito."],
      ["Simply calling it “a thought” already gives a little distance.", "Ang pagtawag pa lang dito na “isang iniisip” ay nagbibigay na ng kaunting layo."],
      ["Reactions usually make sense once you know the thought behind them. Say so.", "Kadalasan, makatuwiran ang reaksiyon kapag alam na ang iniisip sa likod nito. Sabihin ito sa pasyente."],
      ["Keep the evaluation light. We are not forcing anyone to believe they were wrong.", "Magaan lang ang pagsusuri. Hindi natin pinipilit ang sinuman na maniwalang mali siya."],
      ["The patient does not have to believe the alternative. Seeing that more than one reading exists is enough for now.", "Hindi kailangang paniwalaan agad ng pasyente ang ibang pananaw. Sapat nang makitang hindi iisa ang puwedeng basa sa nangyari."],
      ["Ask: how would you feel, and what would you do, if the alternative were true?", "Itanong: ano ang mararamdaman at gagawin ninyo kung totoo ang ibang pananaw?"]
    ]
  },
  {
    n: 5, sec: "think", ws: "distortion", title: ["Cognitive distortions", "Mga pagkakamali sa pag-iisip"],
    lead: ["The mind filters what happens, and the filters often produce errors.", "Sinasala ng isip ang mga nangyayari, at madalas may mali sa pagsala."],
    blocks: [
      { t: "items", items: [
        { h: ["Catastrophizing", "Pagpapalaki ng sakuna"], d: ["Taking a situation to be far worse than it is. “One mistake and I will lose my job.”", "Itinuturing na mas malala ang sitwasyon kaysa totoo. “Isang mali lang, matatanggal na ako sa trabaho.”"] },
        { h: ["Shoulding", "Puro “dapat”"], d: ["Insisting that things must be the way we want. “He should know what I need.”", "Iginigiit na dapat mangyari ang gusto natin. “Dapat alam na niya ang kailangan ko.”"] },
        { h: ["Fortune telling", "Panghuhula"], d: ["Believing we already know how the future will turn out. “The interview will go badly.”", "Naniniwalang alam na natin ang mangyayari. “Papalpak ang interview ko.”"] },
        { h: ["Mind reading", "Pagbasa ng isip ng iba"], d: ["Being sure of what is in another person’s mind. “They find me boring.”", "Naniniwalang alam natin ang iniisip ng iba. “Naiinip sila sa akin.”"] },
        { h: ["Black-or-white thinking", "Puti o itim lang"], d: ["Seeing only two extremes. “If it is not perfect, it is a failure.”", "Dalawang dulo lang ang nakikita. “Kung hindi perpekto, bagsak.”"] },
        { h: ["Personalization", "Pag-ako sa lahat"], d: ["Taking something to be about us when it is not. “She is quiet because of me.”", "Inaakalang tungkol sa atin ang isang bagay kahit hindi. “Tahimik siya dahil sa akin.”"] },
        { h: ["Outsourcing happiness", "Pag-asa ng saya sa iba"], d: ["Believing that our emotional well-being depends on things outside us. “I can only be okay if he changes.”", "Naniniwalang nakasalalay sa labas natin ang ating kapanatagan. “Magiging okay lang ako kapag nagbago siya.”"] },
        { h: ["Emotional reasoning", "Damdamin ang batayan"], d: ["Treating a feeling as proof. “I feel like a burden, so I am one.”", "Ginagawang patunay ang nararamdaman. “Pakiramdam ko pabigat ako, kaya pabigat nga ako.”"] },
        { h: ["Discounting the positive", "Pagbalewala sa mabuti"], d: ["Brushing aside evidence that goes against a negative thought. “They praised me only to be polite.”", "Isinasantabi ang patunay na sumasalungat sa negatibong iniisip. “Pinuri lang nila ako dahil magalang sila.”"] },
        { h: ["Overgeneralization", "Paglalahat"], d: ["Assuming one result applies everywhere. “I failed once, so I always fail.”", "Inaakalang ang isang nangyari ay totoo sa lahat. “Bumagsak ako minsan, kaya lagi akong babagsak.”"] }
      ] }
    ],
    notes: [
      ["Normalize first: every mind does this, especially under stress.", "Gawing karaniwan muna: lahat ng isip ay gumagawa nito, lalo na kapag pagod o tensiyonado."],
      ["Take one of the patient’s own thoughts from the last page and ask which pattern might fit.", "Kunin ang isa sa mga iniisip ng pasyente mula sa nakaraang pahina at itanong kung aling uri ang tugma."],
      ["More than one label can fit. The label matters less than noticing the pattern.", "Puwedeng higit sa isa ang tugma. Mas mahalaga ang mapansin ang nakasanayan kaysa sa eksaktong tawag."],
      ["Do not use the labels to scold. The tone is curiosity.", "Huwag gamiting panermon ang mga tawag. Pagtataka at interes ang tono."]
    ]
  },
  {
    n: 6, sec: "think", ws: "core", title: ["Core beliefs", "Mga ubod na paniniwala"],
    lead: ["Negative thoughts often share one theme, and the theme comes from our deepest beliefs.", "Madalas may iisang tema ang mga negatibong iniisip, at galing ang temang iyon sa pinakamalalim nating paniniwala."],
    blocks: [
      { t: "flow", steps: [
        { h: ["Leaves: everyday thoughts", "Dahon: mga iniisip araw-araw"], d: ["The specific thoughts we notice from day to day.", "Ang mga tiyak na iniisip na napapansin natin araw-araw."] },
        { h: ["Roots: the core belief", "Ugat: ang ubod na paniniwala"], d: ["The belief underneath that the thoughts grow from. We find it by looking at what the leaves have in common.", "Ang paniniwalang nasa ilalim na pinagmumulan ng mga iniisip. Natutukoy ito sa pagtingin kung ano ang magkakatulad sa mga dahon."] }
      ] },
      { t: "groups", h: ["Common core beliefs", "Mga karaniwang ubod na paniniwala"], groups: [
        { items: [["I am unlovable.", "Hindi ako kamahal-mahal."], ["I am inadequate.", "Kulang ako."], ["People cannot be trusted.", "Hindi mapagkakatiwalaan ang mga tao."], ["Danger is everywhere.", "May panganib kahit saan."], ["There is not enough.", "Laging kulang."]] }
      ] }
    ],
    ex: { h: ["Example: finding the root", "Halimbawa: paghahanap ng ugat"], rows: [
      [["Thought", "Iniisip"], ["“My sister is the capable one.”", "“Ang kapatid ko ang magaling.”"]],
      [["Thought", "Iniisip"], ["“I will only slow the team down.”", "“Makakaabala lang ako sa grupo.”"]],
      [["Thought", "Iniisip"], ["“I should not have spoken up.”", "“Sana hindi na lang ako nagsalita.”"]],
      [["Core belief", "Ubod na paniniwala"], ["“I am inadequate.”", "“Kulang ako.”"]]
    ] },
    notes: [
      ["Core beliefs usually grow out of experiences that left a mark on how we see ourselves, others and life in general.", "Karaniwang galing ang ubod na paniniwala sa mahahalagang karanasang humubog sa tingin natin sa sarili, sa ibang tao at sa mundo."],
      ["They can stay quiet for years and wake up under heavy stress or a painful event.", "Puwede itong manahimik nang matagal at magising kapag matindi ang stress o may masakit na pangyayari."],
      ["Each negative thought feeds the belief, the way leaves feed roots.", "Pinalalakas ng bawat negatibong iniisip ang paniniwala, gaya ng dahong nagpapakain sa ugat."],
      ["Collect several thoughts across sessions before naming a belief. Let the patient propose it.", "Mag-ipon muna ng ilang iniisip sa magkakaibang session bago pangalanan ang paniniwala. Hayaang ang pasyente ang magmungkahi."]
    ]
  },
  {
    n: 7, sec: "act", ws: "ba", title: ["Behavioral activation, part 1", "Behavioral activation, unang bahagi"],
    lead: ["Doing things that are enjoyable and important gives energy, restores interest and eases depression.", "Ang paggawa ng mga bagay na nakasisiya at mahalaga ay nagbibigay-sigla, nagbabalik ng gana at nagpapagaan ng depresyon."],
    blocks: [
      { t: "flow", steps: [
        { h: ["1. Monitor daily activities", "1. Itala ang ginagawa araw-araw"], d: ["For about a week, log what you do and rate each activity for enjoyment and importance, 0 to 10.", "Sa loob ng mga isang linggo, isulat ang ginagawa at bigyan ng marka ang bawat isa: gaano kasaya at gaano kahalaga, 0 hanggang 10."] },
        { h: ["2. Identify rewarding activities", "2. Tukuyin ang mga gawaing may gantimpala"], d: ["List activities that would score high on enjoyment, importance or both, and that fit what you value.", "Ilista ang mga gawaing mataas sa saya, sa halaga, o pareho, at tugma sa pinahahalagahan ninyo."] },
        { h: ["3. Rate the difficulty", "3. Tayahin ang hirap"], d: ["Mark each one easy, moderate or hard.", "Lagyan ang bawat isa ng madali, katamtaman o mahirap."] }
      ] }
    ],
    notes: [
      ["Behavioral activation is among the best-tested treatments for depression. Say this plainly; it builds hope.", "Isa ang behavioral activation sa pinakanasubok na gamutan sa depresyon. Sabihin ito nang diretso; nagbibigay ito ng pag-asa."],
      ["The first week of logging is only a baseline. Nothing needs to change yet.", "Panimulang sukat lang ang unang linggo ng pagtatala. Wala pang kailangang baguhin."],
      ["Look together for empty or low-reward stretches where an activity could be added.", "Sabay ninyong hanapin ang mga oras na bakante o walang gantimpala na puwedeng lagyan ng gawain."],
      ["Difficulty ratings decide the order: begin with the manageable ones.", "Ang tayâ ng hirap ang magpapasya ng pagkakasunod: unahin ang kaya."]
    ]
  },
  {
    n: 8, sec: "act", ws: "ba", title: ["Behavioral activation, part 2", "Behavioral activation, ikalawang bahagi"],
    lead: ["Choose where to begin, then put it on the calendar.", "Pumili ng uunahin, saka ilagay sa kalendaryo."],
    blocks: [
      { t: "flow", steps: [
        { h: ["4. Choose the first activities", "4. Piliin ang mga unang gagawin"], d: ["Pick ones that are not too hard and that you would look forward to. If one feels too big, break it into steps and do only the first.", "Piliin ang hindi masyadong mahirap at inaabangan ninyong gawin. Kung masyadong malaki, hatiin sa mga hakbang at gawin muna ang una."] },
        { h: ["5. Schedule and complete them", "5. Itakda at gawin"], d: ["Give each activity a day and a time. Start with two or three and add more gradually.", "Bigyan ng araw at oras ang bawat gawain. Magsimula sa dalawa o tatlo at unti-unting dagdagan."] }
      ] }
    ],
    notes: [
      ["A specific day and time greatly raises the chance of follow-through.", "Malaki ang itinataas ng tsansang magawa kapag may tiyak na araw at oras."],
      ["Suggest a phone alarm or a note on the calendar.", "Imungkahi ang alarm sa cellphone o tala sa kalendaryo."],
      ["Begin slowly. Two or three completed activities beat ten planned ones.", "Dahan-dahan sa simula. Mas mabuti ang dalawa o tatlong nagawa kaysa sampung naplano lang."],
      ["Review next session: what was done, how it felt, and what got in the way.", "Balikan sa susunod na session: ano ang nagawa, ano ang naramdaman, at ano ang naging hadlang."]
    ]
  },
  {
    n: 9, sec: "act", title: ["Maximizing follow-through", "Para matuloy ang plano"],
    lead: ["Six questions to ask when planning, so obstacles do not stop you.", "Anim na tanong habang nagpaplano, para hindi kayo mapigil ng mga hadlang."],
    blocks: [
      { t: "items", items: [
        { h: ["Is it rewarding?", "May gantimpala ba ito?"], d: ["Activities that give some satisfaction are much easier to do.", "Mas madaling gawin ang may naibibigay na kasiyahan."] },
        { h: ["Is it rightsized?", "Tama ba ang laki?"], d: ["A task that is too big feels heavy. Break it down to get started.", "Nakabibigat ang gawaing sobrang laki. Hatiin ito para makapagsimula."] },
        { h: ["Is it on my calendar?", "Nasa kalendaryo ko ba?"], d: ["A set time strengthens the commitment.", "Pinatitibay ng takdang oras ang pangako sa sarili."] },
        { h: ["Are my thoughts helping?", "Nakatutulong ba ang iniisip ko?"], d: ["Answer thoughts that block you, such as “This is pointless.”", "Sagutin ang mga iniisip na humaharang, gaya ng “Wala namang silbi ito.”"] },
        { h: ["Am I focused?", "Nakatutok ba ako?"], d: ["Give one activity your full attention so other things do not swamp you.", "Ibigay ang buong atensiyon sa iisang gawain para hindi kayo malunod sa iba."] },
        { h: ["Am I accountable?", "May pinananagutan ba ako?"], d: ["Telling someone else helps us keep promises to ourselves.", "Kapag may ibang nakaaalam, mas natutupad natin ang pangako sa sarili."] }
      ] }
    ],
    notes: [
      ["Use this page when a plan from last session was not carried out. Ask the six questions about that plan.", "Gamitin ang pahinang ito kapag hindi natuloy ang plano noong nakaraang session. Itanong ang anim tungkol sa planong iyon."],
      ["Treat a missed plan as information about the plan, not as a failing of the patient.", "Ituring ang hindi natuloy na plano bilang impormasyon tungkol sa plano, hindi kakulangan ng pasyente."],
      ["Ask who could be the accountability partner: a relative, a friend, or you at the next visit.", "Itanong kung sino ang puwedeng katuwang: kamag-anak, kaibigan, o kayo sa susunod na konsulta."]
    ]
  },
  {
    n: 10, sec: "act", ws: "exposure", title: ["Exposure therapy", "Exposure: pagharap sa kinatatakutan"],
    lead: ["Facing what we fear, on purpose and step by step, is a powerful way to shrink excessive fear.", "Ang sadya at unti-unting pagharap sa kinatatakutan ay mabisang paraan para lumiit ang sobrang takot."],
    blocks: [
      { t: "items", h: ["Four principles", "Apat na prinsipyo"], items: [
        { h: ["Deliberate", "Sadya"], d: ["Plan the exposure. Do not wait for it to happen by chance.", "Planuhin ang pagharap. Huwag hintaying magkataon lang."] },
        { h: ["Progressive", "Paunti-unti"], d: ["Begin with easier steps and climb one at a time.", "Magsimula sa mas madali at umakyat nang paisa-isang hakbang."] },
        { h: ["Sustained", "Pinatatagal"], d: ["Stay long enough for new learning to happen.", "Manatili nang sapat ang tagal para may bagong matutuhan ang isip."] },
        { h: ["Repeated", "Inuulit"], d: ["Do it many times. The fear weakens with each round.", "Gawin nang maraming beses. Humihina ang takot sa bawat ulit."] }
      ] }
    ],
    ex: { h: ["Example ladder: fear of riding an elevator", "Halimbawang hagdan: takot sumakay ng elevator"], rows: [
      [["Difficulty 3", "Hirap 3"], ["Stand inside with the doors open for two minutes.", "Tumayo sa loob nang nakabukas ang pinto nang dalawang minuto."]],
      [["Difficulty 5", "Hirap 5"], ["Ride one floor with a companion.", "Sumakay ng isang palapag na may kasama."]],
      [["Difficulty 7", "Hirap 7"], ["Ride three floors alone.", "Sumakay ng tatlong palapag nang mag-isa."]],
      [["Difficulty 9", "Hirap 9"], ["Ride to the top floor alone at a busy hour.", "Sumakay hanggang pinakamataas na palapag nang mag-isa sa oras na maraming tao."]]
    ] },
    notes: [
      ["Build the list together and rate each item 0 to 10 for difficulty.", "Sabay ninyong buuin ang listahan at lagyan ng hirap na 0 hanggang 10 ang bawat isa."],
      ["Leave out anything that is truly dangerous. Exposure is for fears that are out of proportion to the real risk.", "Alisin ang anumang talagang mapanganib. Para ito sa takot na hindi katimbang ng totoong panganib."],
      ["Explain why staying matters: the mind needs time in the situation to learn something new.", "Ipaliwanag kung bakit mahalaga ang pananatili: kailangan ng isip ang oras sa sitwasyon para may bagong matutuhan."],
      ["Plan each exposure with your supervising consultant before assigning it.", "Planuhin ang bawat exposure kasama ang inyong supervising consultant bago ito ipagawa."]
    ]
  },
  {
    n: 11, sec: "be", title: ["What is mindfulness?", "Ano ang mindfulness?"],
    lead: ["A simple, well-studied way to train the mind and loosen unhelpful habits.", "Isang simple at napag-aralang paraan ng pagsasanay sa isip at pagluluwag ng mga nakasanayang hindi nakatutulong."],
    blocks: [
      { t: "items", plus: true, items: [
        { m: "be", h: ["Present focus", "Tuon sa kasalukuyan"], d: ["Being fully here, in this moment.", "Buong narito tayo, sa sandaling ito."] },
        { m: "be", h: ["Open-hearted acceptance", "Bukás-loob na pagtanggap"], d: ["Letting reality be what it is. Accepting does not mean liking or ignoring a problem: we can accept that the road is flooded and still take another way.", "Hinahayaan ang realidad kung ano ito. Ang pagtanggap ay hindi pagkagusto o pagbalewala sa problema: tanggap nating baha ang daan at humahanap pa rin tayo ng ibang madadaanan."] }
      ] },
      { t: "items", h: ["Two ways to practise", "Dalawang paraan ng pagsasanay"], items: [
        { h: ["Formal practices", "Pormal na pagsasanay"], d: ["Set-aside practices such as meditation, yoga and tai chi.", "Mga pagsasanay na may takdang oras gaya ng meditation, yoga at tai chi."] },
        { h: ["Mindfulness in action", "Mindfulness habang kumikilos"], d: ["Bringing presence and acceptance into whatever we are already doing.", "Dinadala ang pagiging naririto at pagtanggap sa anumang ginagawa na natin."] }
      ] }
    ],
    notes: [
      ["The idea is simple; the practice often is not. Say both.", "Simple ang konsepto; madalas hindi madali ang paggawa. Sabihin ang dalawa."],
      ["Correct the common misreading that acceptance means giving up.", "Itama ang karaniwang maling akala na ang pagtanggap ay pagsuko."],
      ["Ask where in the day the patient already feels fully present, and build from there.", "Itanong kung kailan sa maghapon nararamdaman na ng pasyente na buo siyang naririto, at doon magsimula."]
    ]
  },
  {
    n: 12, sec: "be", title: ["Benefits of mindfulness", "Mga pakinabang ng mindfulness"],
    lead: ["Mindful awareness works against several of our unhelpful habits.", "Sinasalungat ng mulat na kamalayan ang ilan sa ating mga nakasanayang hindi nakatutulong."],
    blocks: [
      { t: "groups", groups: [
        { h: ["Present focus counteracts", "Sinasalungat ng tuon sa kasalukuyan"], items: [
          ["Going over the past again and again", "Paulit-ulit na pagbabalik sa nakaraan"],
          ["Worrying about the future", "Pag-aalala sa hinaharap"],
          ["Missing our own life as it happens", "Hindi pagdanas ng sariling buhay habang nangyayari ito"]
        ] },
        { h: ["Open-hearted acceptance counteracts", "Sinasalungat ng bukás-loob na pagtanggap"], items: [
          ["Fighting against reality", "Pakikipaglaban sa realidad"],
          ["Judging ourselves harshly", "Malupit na paghusga sa sarili"],
          ["Avoiding discomfort", "Pag-iwas sa hindi komportable"]
        ] }
      ] }
    ],
    notes: [
      ["Mindfulness- and acceptance-based approaches are often called the “third wave” of CBT.", "Ang mga paraang nakabatay sa mindfulness at pagtanggap ay madalas tawaging “ikatlong alon” ng CBT."],
      ["Much suffering comes from resisting what already is.", "Malaking bahagi ng paghihirap ang galing sa pagtutol sa nangyayari na."],
      ["When we are willing to feel uncomfortable, we are free to do what matters, such as facing a fear.", "Ang kahandaang hindi maging komportable ang nagpapalapit sa atin sa mga bagay na mas mahalaga kaysa ginhawa, gaya ng pagharap sa takot."],
      ["Ask which of the six habits the patient recognizes most.", "Itanong kung alin sa anim na nakasanayan ang pinakakilala ng pasyente sa sarili."]
    ]
  },
  {
    n: 13, sec: "be", ws: "mindful", title: ["Mindfulness in action", "Mindfulness habang kumikilos"],
    lead: ["Any activity is a chance to practise being mindful.", "Anumang gawain ay pagkakataong magsanay ng mindfulness."],
    blocks: [
      { t: "items", items: [
        { m: "be", h: ["Awareness", "Kamalayan"], d: ["Notice what is happening inside and outside: sights, sounds, smells, sensations, emotions.", "Pansinin ang nangyayari sa loob at labas: nakikita, naririnig, naaamoy, pakiramdam ng katawan, emosyon."] },
        { m: "be", h: ["Patience", "Tiyaga"], d: ["Stay with the activity at its own pace. The next thing can wait.", "Manatili sa ginagawa sa halip na magmadali sa susunod. Hayaang tumagal ito ayon sa kailangan."] },
        { m: "be", h: ["Receptivity", "Pagiging bukás"], d: ["Receive what happens without sorting it into good or bad.", "Tanggapin ang nangyayari nang hindi hinahati sa mabuti o masama."] },
        { m: "be", h: ["Letting go", "Pagbitaw"], d: ["Release the pull to hold on to pleasant moments and push away unpleasant ones.", "Bitawan ang hilang kumapit sa masarap at itaboy ang hindi masarap."] }
      ] }
    ],
    ex: { h: ["Everyday activities to practise with", "Mga pang-araw-araw na gawaing puwedeng pagsanayan"], rows: [
      [["1", "1"], ["Washing rice before cooking", "Paghuhugas ng bigas bago magsaing"]],
      [["2", "2"], ["Watering the plants", "Pagdidilig ng halaman"]],
      [["3", "3"], ["Walking to the tricycle stop", "Paglalakad papunta sa sakayan ng traysikel"]],
      [["4", "4"], ["Folding the laundry", "Pagtutupi ng labada"]]
    ] },
    notes: [
      ["Have the patient pick one or two activities to practise with every day. A chosen activity is easier to remember.", "Papiliin ang pasyente ng isa o dalawang gawaing pagsasanayan araw-araw. Mas madaling maalala ang napili na."],
      ["Plan to bring all four attitudes to each activity.", "Planuhing dalhin ang apat na saloobin sa bawat gawain."],
      ["Losing focus is normal. The practice is noticing and coming back without self-criticism.", "Normal ang mawala sa tuon. Ang pagsasanay ay ang mapansin ito at bumalik nang hindi sinisisi ang sarili."]
    ]
  },
  {
    n: 14, sec: "be", title: ["Meditation", "Meditation"],
    lead: ["A simple practice, guided or on your own, that repeats one small cycle.", "Isang simpleng pagsasanay, may gabay man o mag-isa, na inuulit ang isang maliit na ikot."],
    blocks: [
      { t: "flow", loop: true, steps: [
        { h: ["Set an intention to focus", "Magpasyang tumutok"] },
        { h: ["Lose focus", "Mawala sa tuon"] },
        { h: ["Notice where the mind went", "Mapansin kung saan napunta ang isip"] }
      ] },
      { t: "items", h: ["Unhelpful myths", "Mga maling akala"], items: [
        { h: ["“I have to make my thoughts stop.”", "“Kailangan kong patigilin ang isip ko.”"], d: ["No one can stop the mind from thinking.", "Walang nakapagpapatigil sa isip sa pag-iisip."] },
        { h: ["“There is one right way to meditate.”", "“Iisa lang ang tamang paraan ng meditation.”"], d: ["Attending to the breath is the most common way, but there are countless others.", "Pinakakaraniwan ang pagtuon sa hininga, pero napakarami pang ibang paraan."] },
        { h: ["“I am bad at meditating.”", "“Hindi ako marunong mag-meditate.”"], d: ["There is no good or bad here, only practising and observing.", "Walang magaling o mahina rito, pagsasanay at pagmamasid lang."] },
        { h: ["“Meditation is the only way to practise mindfulness.”", "“Meditation lang ang paraan para sa mindfulness.”"], d: ["It is one of endless ways to be present and accepting.", "Isa lang ito sa napakaraming paraan ng pagiging naririto at pagtanggap."] }
      ] }
    ],
    script: { h: ["Short guided practice (about three minutes)", "Maikling gabay na pagsasanay (mga tatlong minuto)"], x: [
      "Find a position you can keep for a few minutes. Close your eyes, or lower your gaze if you prefer. There is nothing you need to fix or finish right now. Choose one place where you can feel your breath, perhaps the tip of the nose, or a hand resting on the belly. Follow one breath from its beginning to its end. Then follow the next one. Before long the mind will go somewhere else: a plan, a sound, a memory. That is what minds do. When you see that it has gone, notice where it went, and come back to the next breath. You may do this many times. Coming back is the practice.",
      "Humanap po ng posisyong kaya ninyong panatilihin nang ilang minuto. Ipikit ang mga mata, o ibaba lang ang tingin kung mas gusto ninyo. Wala kayong kailangang ayusin o tapusin ngayon. Pumili ng isang bahagi kung saan nararamdaman ninyo ang hininga, sa dulo ng ilong, o sa kamay na nakapatong sa tiyan. Sundan ang isang hinga mula simula hanggang dulo. Saka sundan ang kasunod. Maya-maya, mapupunta sa iba ang isip: sa plano, sa tunog, sa alaala. Ganoon po talaga ang isip. Kapag nakita ninyong nawala ito, pansinin kung saan napunta, at bumalik sa susunod na hinga. Baka maraming beses ninyo itong gawin. Ang pagbalik mismo ang pagsasanay."
    ] },
    notes: [
      ["Wandering is not failing. Noticing the wandering is the repetition that builds the skill.", "Hindi kabiguan ang paglihis ng isip. Ang pagpansin dito ang mismong ulit na nagpapalakas ng kasanayan."],
      ["Do a short practice in session before asking for home practice.", "Gumawa muna ng maikling pagsasanay sa session bago magpagawa sa bahay."],
      ["Afterward ask what the patient noticed, not whether it “worked.”", "Pagkatapos, itanong kung ano ang napansin ng pasyente, hindi kung “gumana” ba."]
    ]
  },
  {
    n: 15, sec: "be", title: ["Being the Observer", "Ang pagiging Tagamasid"],
    lead: ["With mindful awareness you watch your experience without being defined by it.", "Sa mulat na kamalayan, minamasdan ninyo ang inyong karanasan nang hindi kayo itinatakda nito."],
    blocks: [
      { t: "items", h: ["What the Observer watches", "Ang minamasdan ng Tagamasid"], items: [
        { m: "be", h: ["Sensations", "Pakiramdam ng katawan"], d: ["Meet physical sensations, even pain, with interest. Notice them without calling them good or bad.", "Harapin ang nararamdaman ng katawan, pati sakit, nang may interes. Pansinin nang hindi tinatawag na mabuti o masama."] },
        { m: "think", h: ["Thoughts", "Iniisip"], d: ["See thoughts as things the mind produces. They may or may not be true, and they do not have to be obeyed.", "Tingnan ang iniisip bilang gawa ng isip. Puwedeng totoo o hindi, at hindi kailangang sundin."] },
        { m: "be", h: ["Emotions", "Emosyon"], d: ["Make room for whatever you feel, with acceptance and kindness.", "Bigyan ng puwang ang anumang nararamdaman, nang may pagtanggap at kabaitan sa sarili."] }
      ] },
      { t: "flow", steps: [
        { h: ["Less reactivity", "Hindi agad nadadala"], d: ["Hard thoughts, feelings and pain weigh less when seen from a small distance.", "Mas kaunti ang pahirap ng mabibigat na iniisip, damdamin at maging sakit kapag tinitingnan mula sa kaunting layo."] },
        { h: ["Greater choice", "Mas malawak na pagpili"], d: ["With that space we can pick what to do next rather than act on reflex.", "Sa puwang na iyon, nakapipili tayo ng tugon sa halip na basta mag-react."] }
      ] }
    ],
    notes: [
      ["Offer the mountain image: weather and seasons pass over a mountain, and the mountain stays.", "Ialok ang larawan ng bundok: dumaraan ang panahon at mga unos sa bundok, pero nananatili ang bundok."],
      ["Try a phrase: “I notice I am having the thought that…”", "Subukan ang pariralang: “Napapansin kong may iniisip akong…”"],
      ["This page links back to examining thoughts: the Observer makes it easier to catch a thought as a thought.", "Kaugnay ito ng pagsusuri ng iniisip: mas madaling mahuli ng Tagamasid ang iniisip bilang iniisip lang."]
    ]
  }
];
