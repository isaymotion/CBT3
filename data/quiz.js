/* CBT Session Guide: review questions, three per page (added in 1.1.0), a fourth per page from 1.4.0.
   Q(page, id, question, choices, why). Every text is [English, Tagalog].
   THE FIRST CHOICE IS ALWAYS THE CORRECT ONE; the app shuffles the choices when it shows them.
   Ids must never change once published: spaced-review progress is stored under them.
   Questions test the content already on the page (concepts follow The CBT Flip Chart; wording is this app's own).
   Tagalog = approved by Dr. Navarro (24 Dec 2026). */
(function () {
  var out = [];
  function Q(p, id, q, c, why) { out.push({ id: id, p: p, q: q, c: c, why: why }); }

  /* 1 What is CBT? */
  Q(1, "p01a", ["Which three kinds of skills does CBT bring together?", "Anong tatlong uri ng kasanayan ang pinagsasama ng CBT?"],
    [["Think (cognitive), Act (behavioral) and Be (mindfulness)", "Isip (cognitive), Kilos (behavioral) at Malay (mindfulness)"], ["Past, present and future", "Nakaraan, kasalukuyan at hinaharap"], ["Medicine, rest and advice", "Gamot, pahinga at payo"]],
    ["CBT joins cognitive, behavioral and mindfulness skills: Think, Act, Be.", "Pinagsasama ng CBT ang mga kasanayan sa isip, kilos at mindfulness: Isip, Kilos, Malay."]);
  Q(1, "p01b", ["What does “collaborative” mean in CBT?", "Ano ang ibig sabihin ng “collaborative” sa CBT?"],
    [["The therapist knows the method, the patient knows their own life, and they work as a team", "Alam ng therapist ang paraan, alam ng pasyente ang sarili niyang buhay, at magkatuwang sila"], ["The therapist decides the goals for the patient", "Ang therapist ang nagpapasya ng mga layunin ng pasyente"], ["The patient works alone and reports back", "Mag-isang nagtatrabaho ang pasyente at nag-uulat na lang"]],
    ["The patient is the expert on their own life. Stress the teamwork.", "Ang pasyente ang eksperto sa sarili niyang buhay. Idiin ang pagtutulungan."]);
  Q(1, "p01c", ["Why is practice between sessions expected?", "Bakit inaasahan ang practice sa pagitan ng mga session?"],
    [["Skills grow with repetition, and the aim is for the patient to use them alone", "Lumalakas ang kasanayan sa pag-uulit, at layuning magamit ito ng pasyente nang mag-isa"], ["So that sessions can be made shorter", "Para mapaikli ang mga session"], ["So the therapist can grade the patient", "Para mabigyan ng marka ng therapist ang pasyente"]],
    ["CBT is skills-based. The patient should leave treatment able to use the skills without the therapist.", "Nakabatay sa kasanayan ang CBT. Dapat kaya nang gamitin ng pasyente ang mga ito kahit wala ang therapist."]);

  /* 2 The CBT model */
  Q(2, "p02a", ["In the CBT model, how do the arrows between thoughts, feelings and actions run?", "Sa modelo ng CBT, paano ang takbo ng mga arrow sa pagitan ng iniisip, nararamdaman at ginagawa?"],
    [["Every arrow points both ways", "Dalawang direksyon ang bawat arrow"], ["Only from thoughts to feelings", "Mula sa iniisip papunta sa nararamdaman lang"], ["In a one-way circle", "Paikot na iisa ang direksyon"]],
    ["Each of the three affects the other two, in both directions.", "Naaapektuhan ng bawat isa ang dalawa pa, sa magkabilang direksyon."]);
  Q(2, "p02b", ["What is the hopeful message of the model?", "Ano ang nakapagbibigay-pag-asang mensahe ng modelo?"],
    [["Because the three are linked, there are three places to start changing", "Dahil magkakaugnay ang tatlo, may tatlong puwedeng pagsimulan ng pagbabago"], ["Feelings have to change first", "Dapat mauna munang magbago ang nararamdaman"], ["Thoughts cause everything, so only thoughts matter", "Iniisip ang sanhi ng lahat, kaya iniisip lang ang mahalaga"]],
    ["A change in one moves the other two, so the patient has three entry points.", "Kapag nagbago ang isa, gumagalaw ang dalawa pa, kaya may tatlong pasukan ang pasyente."]);
  Q(2, "p02c", ["Which situation is best for a patient’s first try at filling in the model?", "Aling sitwasyon ang pinakamainam sa unang subok ng pasyente sa pagsagot ng modelo?"],
    [["A recent, mild one that the patient chooses", "Kamakailan at magaan lang, na pinili ng pasyente"], ["The most painful one they have had", "Ang pinakamasakit na naranasan niya"], ["One from early childhood", "Isang pangyayari noong maliit pa siya"]],
    ["Start mild. Avoid the most painful situation on the first try.", "Magsimula sa magaan. Iwasan muna ang pinakamasakit sa unang subok."]);

  /* 3 Setting goals */
  Q(3, "p03a", ["Why is “be happier” a weak goal?", "Bakit mahina ang layuning “maging mas masaya”?"],
    [["It is not specific, so you cannot tell when it has been reached", "Hindi tiyak, kaya hindi malalaman kung naabot na"], ["It is too personal", "Masyadong personal"], ["It is too small", "Masyadong maliit"]],
    ["Turn vague wishes into something you could see or count.", "Gawing nakikita o nabibilang ang malalabong hangarin."]);
  Q(3, "p03b", ["What does a “rightsized” goal look like?", "Ano ang layuning “tama ang laki”?"],
    [["Small enough to be doable, big enough to be worth the effort", "Sapat na maliit para magawa, sapat na malaki para sulit ang pagod"], ["As big as possible, to stay inspired", "Kasinlaki hangga’t maaari, para ganahan"], ["Something that can be finished in one day", "Kayang tapusin sa isang araw"]],
    ["Check each goal against the four qualities, especially size.", "Itapat ang bawat layunin sa apat na katangian, lalo na ang laki."]);
  Q(3, "p03c", ["The patient cannot think of any goal. What helps?", "Walang maisip na layunin ang pasyente. Ano ang makakatulong?"],
    [["Use the areas of life as prompts", "Gamitin ang mga bahagi ng buhay bilang gabay"], ["Choose the goals for the patient", "Ikaw na ang pumili ng layunin para sa kanya"], ["Skip goals and go straight to techniques", "Laktawan ang layunin at dumiretso sa mga paraan"]],
    ["Relationships, work or school, health, spirituality, daily tasks and leisure can each prompt a goal.", "Puwedeng pagmulan ng layunin ang relasyon, trabaho o pag-aaral, kalusugan, espirituwalidad, gawaing pang-araw-araw at libangan."]);

  /* 4 Examining thoughts */
  Q(4, "p04a", ["What is the order of the three steps for examining a thought?", "Ano ang pagkakasunod ng tatlong hakbang sa pagsusuri ng iniisip?"],
    [["Identify, evaluate, alternative", "Tukuyin, suriin, ibang pananaw"], ["Evaluate, identify, alternative", "Suriin, tukuyin, ibang pananaw"], ["Alternative, identify, evaluate", "Ibang pananaw, tukuyin, suriin"]],
    ["Catch the thought, check it, then look for another view.", "Hulihin ang iniisip, suriin ito, saka humanap ng ibang pananaw."]);
  Q(4, "p04b", ["The patient says, “I can see the other view, but I do not believe it.” What now?", "Sabi ng pasyente, “Nakikita ko ang ibang pananaw, pero hindi ako naniniwala.” Ano na?"],
    [["That is fine. Seeing that more than one reading exists is enough for now", "Ayos lang. Sapat na muna na nakikitang may higit sa isang basa"], ["Keep debating until they agree", "Ituloy ang pagtatalo hanggang pumayag siya"], ["Drop the thought and pick an easier one", "Iwan ang iniisip na iyon at pumili ng mas madali"]],
    ["Keep the evaluation light. No one is being forced to believe they were wrong.", "Banayad lang ang pagsusuri. Walang pinipilit na maniwalang mali siya."]);
  Q(4, "p04c", ["Which question helps a patient identify the thought?", "Aling tanong ang tumutulong sa pasyente na matukoy ang iniisip?"],
    [["“What just went through my mind?”", "“Ano ang kadadaan lang sa isip ko?”"], ["“Why am I always like this?”", "“Bakit ba lagi akong ganito?”"], ["“Whose fault is this?”", "“Kaninong kasalanan ito?”"]],
    ["When a strong feeling is stirred, ask what just went through the mind, then note the feeling and the action.", "Kapag may malakas na damdamin, itanong kung ano ang dumaan sa isip, saka itala ang damdamin at ginawa."]);

  /* 5 Cognitive distortions */
  Q(5, "p05a", ["“I feel like a burden, so I am one.” Which pattern is this?", "“Pakiramdam ko pabigat ako, kaya pabigat nga ako.” Aling pattern ito?"],
    [["Emotional reasoning", "Damdamin ang batayan"], ["Fortune telling", "Panghuhula"], ["Shoulding", "Puro “dapat”"]],
    ["A feeling is being treated as proof.", "Ginagawang patunay ang nararamdaman."]);
  Q(5, "p05b", ["“They praised me only to be polite.” Which pattern is this?", "“Pinuri lang nila ako dahil magalang sila.” Aling pattern ito?"],
    [["Discounting the positive", "Pagbalewala sa mabuti"], ["Personalization", "Pag-ako sa lahat"], ["Black-or-white thinking", "Puti o itim lang"]],
    ["Evidence that goes against the negative thought is being brushed aside.", "Isinasantabi ang ebidensyang salungat sa negatibong iniisip."]);
  Q(5, "p05c", ["What tone fits when naming a distortion with a patient?", "Anong tono ang bagay kapag pinapangalanan ang pattern kasama ang pasyente?"],
    [["Curiosity: every mind does this, especially under stress", "Pag-uusisa: lahat ng isip ay ganito, lalo na kapag stressed"], ["Correction: show clearly that the thought is wrong", "Pagtutuwid: ipakitang mali ang iniisip"], ["Diagnosis: the label explains the patient", "Diagnosis: ipinapaliwanag ng label ang pasyente"]],
    ["Normalize first. Labels are never used to scold, and more than one can fit.", "Gawing normal muna. Hindi panenermon ang label, at puwedeng higit sa isa ang tumama."]);

  /* 6 Core beliefs */
  Q(6, "p06a", ["In the leaves-and-roots image, what is the core belief?", "Sa larawan ng dahon at ugat, alin ang ubod na paniniwala?"],
    [["The roots", "Ang ugat"], ["The leaves", "Ang mga dahon"], ["The fruit", "Ang bunga"]],
    ["Everyday thoughts are the leaves. The belief they grow from is the root.", "Dahon ang mga iniisip araw-araw. Ugat ang paniniwalang pinagmumulan nila."]);
  Q(6, "p06b", ["How is a core belief found?", "Paano natutukoy ang ubod na paniniwala?"],
    [["By looking at what several everyday thoughts have in common", "Sa pagtingin sa pagkakatulad ng ilang iniisip araw-araw"], ["By having the patient pick one from a list in the first session", "Sa pagpapapili sa pasyente mula sa listahan sa unang session"], ["By inferring it from the diagnosis", "Sa paghula mula sa diagnosis"]],
    ["The theme shared by the “leaves” points to the root.", "Ang temang pare-pareho sa mga “dahon” ang nagtuturo sa ugat."]);
  Q(6, "p06c", ["Who should name the core belief, and when?", "Sino ang dapat magpangalan ng ubod na paniniwala, at kailan?"],
    [["Collect several thoughts across sessions, then let the patient propose it", "Mag-ipon muna ng ilang iniisip sa ilang session, saka hayaang ang pasyente ang magmungkahi"], ["The therapist, as early as possible", "Ang therapist, sa lalong madaling panahon"], ["No one. It is better left unnamed", "Wala. Mas mabuting huwag nang pangalanan"]],
    ["Do not rush. A belief the patient names is one the patient can work with.", "Huwag madaliin. Mas magagamit ng pasyente ang paniniwalang siya mismo ang nagpangalan."]);

  /* 7 Behavioral activation 1 */
  Q(7, "p07a", ["What is the first step of behavioral activation?", "Ano ang unang hakbang ng behavioral activation?"],
    [["Log daily activities for about a week and rate each for enjoyment and importance", "Itala ang mga gawain nang mga isang linggo at markahan ang saya at halaga ng bawat isa"], ["Schedule ten new activities right away", "Mag-iskedyul agad ng sampung bagong gawain"], ["Wait until motivation returns", "Hintaying bumalik ang gana"]],
    ["Monitor first, then identify rewarding activities, then rate their difficulty.", "Magtala muna, saka tukuyin ang mga gawaing may gantimpala, saka markahan ang hirap."]);
  Q(7, "p07b", ["How should the first week’s log be presented to the patient?", "Paano ipapaliwanag sa pasyente ang tala sa unang linggo?"],
    [["As a baseline. Nothing needs to change yet", "Bilang panimulang sukat. Wala pang kailangang baguhin"], ["As a test of how hard they are trying", "Bilang pagsubok kung gaano siya nagsisikap"], ["As a list of what they are doing wrong", "Bilang listahan ng mga mali niyang ginagawa"]],
    ["The log is only for seeing the pattern, including empty or low-reward stretches.", "Para lang makita ang pattern ang tala, pati ang mga oras na bakante o halos walang napapala."]);
  Q(7, "p07c", ["What are the difficulty ratings used for?", "Para saan ang marka ng hirap?"],
    [["Deciding the order: begin with the manageable ones", "Pagpapasya ng pagkakasunod: unahin ang kaya"], ["Removing the hard activities for good", "Tuluyang pag-aalis ng mahihirap na gawain"], ["Measuring how severe the depression is", "Pagsukat kung gaano kalala ang depresyon"]],
    ["Easy, moderate or hard decides where to start, not what to give up.", "Madali, katamtaman o mahirap ang nagsasabi kung saan magsisimula, hindi kung ano ang isusuko."]);

  /* 8 Behavioral activation 2 */
  Q(8, "p08a", ["A chosen activity feels too big. What does the page advise?", "Parang napakalaki ng napiling gawain. Ano ang payo ng pahina?"],
    [["Break it into steps and do only the first", "Hatiin sa mga hakbang at gawin lang ang una"], ["Drop it and never return to it", "Iwan ito at huwag nang balikan"], ["Push through all of it in one day", "Pilitin itong tapusin lahat sa isang araw"]],
    ["Pick activities that are not too hard. A big one becomes doable step by step.", "Pumili ng hindi masyadong mahirap. Nagiging kaya ang malaki kapag paisa-isang hakbang."]);
  Q(8, "p08b", ["What greatly raises the chance that an activity gets done?", "Ano ang lubos na nagpapataas ng tsansang magawa ang gawain?"],
    [["A specific day and time", "Tiyak na araw at oras"], ["A long list to choose from", "Mahabang listahan ng pagpipilian"], ["Waiting for a day when the mood is good", "Paghihintay ng araw na maganda ang pakiramdam"]],
    ["Put it on the calendar. A phone alarm or note helps.", "Ilagay sa kalendaryo. Nakakatulong ang alarm sa phone o paalala."]);
  Q(8, "p08c", ["How many activities should a patient start with?", "Ilang gawain ang dapat simulan ng pasyente?"],
    [["Two or three, adding more gradually", "Dalawa o tatlo, saka dahan-dahang dagdagan"], ["Ten, to build momentum", "Sampu, para bumuwelo"], ["One each month", "Isa kada buwan"]],
    ["Two or three completed activities beat ten planned ones.", "Mas mabuti ang dalawa o tatlong nagawa kaysa sampung plano lang."]);

  /* 9 Maximizing follow-through */
  Q(9, "p09a", ["When do the six follow-through questions help?", "Kailan nakatutulong ang anim na tanong sa “Para matuloy ang plano”?"],
    [["While planning, so that obstacles do not stop the patient", "Habang nagpaplano, para hindi mapigilan ng mga balakid ang pasyente"], ["In the first session, before goals are set", "Sa unang session, bago magtakda ng layunin"], ["Only at the end of treatment", "Sa dulo lang ng gamutan"]],
    ["They guide the planning. You can also go back to them when a plan did not happen.", "Gabay ang mga ito sa pagpaplano. Puwede rin itong balikan kapag may planong hindi natuloy."]);
  Q(9, "p09b", ["How is a missed plan treated?", "Paano tinitingnan ang planong hindi nagawa?"],
    [["As information about the plan", "Bilang impormasyon tungkol sa plano"], ["As a lack of willpower", "Bilang kakulangan ng disiplina"], ["As a sign that therapy is not working", "Bilang palatandaang hindi gumagana ang therapy"]],
    ["It is not a failing of the patient. The plan may need to be more rewarding, smaller or scheduled.", "Hindi ito pagkukulang ng pasyente. Baka kailangang mas may napapala, mas maliit o may iskedyul ang plano."]);
  Q(9, "p09c", ["What does “Am I accountable?” point to?", "Ano ang tinutukoy ng “May pinananagutan ba ako?”"],
    [["Telling someone else about the plan", "Pagsasabi ng plano sa ibang tao"], ["Punishing yourself when you miss", "Pagpaparusa sa sarili kapag hindi nagawa"], ["Writing a longer plan", "Pagsusulat ng mas mahabang plano"]],
    ["Telling a relative, a friend or the therapist helps us keep promises to ourselves.", "Nakakatulong tuparin ang pangako sa sarili kapag sinabi sa kamag-anak, kaibigan o therapist."]);

  /* 10 Exposure therapy */
  Q(10, "p10a", ["What are the four principles of exposure?", "Ano ang apat na prinsipyo ng exposure?"],
    [["Deliberate, progressive, sustained, repeated", "Sadya, paunti-unti, pinatatagal, inuulit"], ["Sudden, intense, brief, done once", "Biglaan, matindi, saglit, minsanan"], ["Relaxed, distracted, short, occasional", "Relaks, libang ang isip, maikli, paminsan-minsan"]],
    ["Plan it, climb step by step, stay long enough, and do it many times.", "Planuhin, umakyat nang paisa-isang baitang, manatili nang sapat, at ulit-ulitin."]);
  Q(10, "p10b", ["Why does staying in the exposure matter?", "Bakit mahalagang manatili sa exposure?"],
    [["The mind needs enough time in the situation to learn something new", "Kailangan ng isip ang sapat na oras sa sitwasyon para may bagong matutuhan"], ["It proves the patient is brave", "Pinapatunayan nitong matapang ang pasyente"], ["Fear has to reach its highest point each time", "Kailangang umabot sa pinakamataas ang takot tuwing gagawin"]],
    ["This is the “sustained” principle: stay, and let the learning happen.", "Ito ang prinsipyong “pinatatagal”: manatili, at hayaang mangyari ang pagkatuto."]);
  Q(10, "p10c", ["What is left off an exposure ladder?", "Ano ang hindi isinasama sa hagdan ng exposure?"],
    [["Anything that is truly dangerous", "Anumang talagang mapanganib"], ["Anything rated above 5", "Anumang may markang higit sa 5"], ["Anything the patient does not enjoy", "Anumang hindi ikinatutuwa ng pasyente"]],
    ["Exposure is for fears that are out of proportion to the real risk. Plan each one with your supervising consultant.", "Para sa takot na sobra sa totoong panganib ang exposure. Planuhin ang bawat isa kasama ang supervising consultant."]);

  /* 11 What is mindfulness? */
  Q(11, "p11a", ["What are the two parts of mindfulness on this page?", "Ano ang dalawang bahagi ng mindfulness sa pahinang ito?"],
    [["Present focus and open-hearted acceptance", "Tuon sa kasalukuyan at bukás-loob na pagtanggap"], ["Relaxation and positive thinking", "Pagrerelaks at positibong pag-iisip"], ["Concentration and an empty mind", "Konsentrasyon at blangkong isip"]],
    ["Being fully here, and letting reality be what it is.", "Buong narito, at hinahayaang maging kung ano ang totoo."]);
  Q(11, "p11b", ["What does acceptance mean here?", "Ano ang ibig sabihin ng pagtanggap dito?"],
    [["Letting reality be what it is, while still acting on it", "Hinahayaang maging kung ano ang totoo, habang kumikilos pa rin"], ["Liking the problem", "Paggusto sa problema"], ["Giving up on change", "Pagsuko sa pagbabago"]],
    ["We can accept that the road is flooded and still take another way.", "Puwede nating tanggaping baha ang daan at humanap pa rin ng ibang madadaanan."]);
  Q(11, "p11c", ["What is “mindfulness in action”?", "Ano ang “mindfulness habang kumikilos”?"],
    [["Bringing presence and acceptance into whatever we are already doing", "Pagdadala ng presensya at pagtanggap sa anumang ginagawa na natin"], ["A set-aside practice such as sitting meditation", "Nakatakdang practice gaya ng nakaupong meditation"], ["Doing daily tasks faster", "Mas mabilis na paggawa ng gawain araw-araw"]],
    ["Formal practices are set aside. Mindfulness in action happens inside daily life.", "Nakatakda ang formal practice. Nangyayari sa loob ng araw-araw na buhay ang mindfulness habang kumikilos."]);

  /* 12 Benefits of mindfulness */
  Q(12, "p12a", ["Which habits does present focus counteract?", "Aling mga nakasanayan ang nilalabanan ng tuon sa kasalukuyan?"],
    [["Going over the past and worrying about the future", "Paulit-ulit na pagbabalik sa nakaraan at pag-aalala sa hinaharap"], ["Judging ourselves harshly", "Malupit na paghusga sa sarili"], ["Avoiding discomfort", "Pag-iwas sa hindi komportable"]],
    ["Present focus also keeps us from missing our own life as it happens.", "Dahil sa tuon sa kasalukuyan, hindi rin natin nalalampasan ang sarili nating buhay habang nangyayari ito."]);
  Q(12, "p12b", ["Which habits does open-hearted acceptance counteract?", "Aling mga nakasanayan ang nilalabanan ng bukás-loob na pagtanggap?"],
    [["Fighting reality, judging ourselves harshly and avoiding discomfort", "Pakikipaglaban sa realidad, malupit na paghusga sa sarili at pag-iwas sa hindi komportable"], ["Worrying about the future", "Pag-aalala sa hinaharap"], ["Missing our own life as it happens", "Hindi pagdanas ng sariling buhay habang nangyayari ito"]],
    ["Much suffering comes from resisting what already is.", "Maraming paghihirap ang galing sa paglaban sa kung ano na ang nariyan."]);
  Q(12, "p12c", ["Why does willingness to be uncomfortable matter?", "Bakit mahalaga ang pagpayag na hindi maging komportable?"],
    [["It lets us move toward what we care about, such as facing a fear", "Nakakalapit tayo sa mahalaga sa atin, gaya ng pagharap sa takot"], ["It makes the discomfort disappear", "Nawawala ang hindi komportableng pakiramdam"], ["It proves we are tough", "Pinapatunayan nitong matibay tayo"]],
    ["Some things matter more than comfort. Willingness opens the way to them.", "May mga bagay na mas mahalaga kaysa ginhawa. Pagpayag ang nagbubukas ng daan papunta roon."]);

  /* 13 Mindfulness in action */
  Q(13, "p13a", ["Which four attitudes are brought to an everyday activity?", "Anong apat na saloobin ang dinadala sa gawaing pang-araw-araw?"],
    [["Awareness, patience, receptivity, letting go", "Kamalayan, tiyaga, pagiging bukás, pagbitaw"], ["Focus, speed, control, effort", "Pokus, bilis, kontrol, pagsisikap"], ["Relaxation, silence, stillness, emptiness", "Pagrerelaks, katahimikan, hindi paggalaw, kawalan"]],
    ["Plan to bring all four to each chosen activity.", "Planuhing dalhin ang apat sa bawat napiling gawain."]);
  Q(13, "p13b", ["What is receptivity?", "Ano ang pagiging bukás (receptivity)?"],
    [["Receiving what happens without sorting it into good or bad", "Pagtanggap sa nangyayari nang hindi hinahati sa mabuti o masama"], ["Waiting for the pleasant part", "Paghihintay sa masarap na bahagi"], ["Agreeing with everyone", "Pagsang-ayon sa lahat"]],
    ["It differs from letting go, which is releasing the pull to hold on or push away.", "Iba ito sa pagbitaw, na pagpapakawala sa hilang kumapit o magtaboy."]);
  Q(13, "p13c", ["A patient says they kept losing focus while sweeping the yard. What do you say?", "Sabi ng pasyente, paulit-ulit siyang nawawala sa pokus habang nagwawalis ng bakuran. Ano ang sasabihin mo?"],
    [["That is normal. The practice is noticing and coming back without self-criticism", "Normal iyan. Ang practice ay ang pagpansin at pagbalik nang hindi sinisisi ang sarili"], ["Start again from the beginning each time", "Umulit mula sa simula tuwing mawawala"], ["Choose an activity that holds attention better", "Pumili ng gawaing mas nakakakuha ng pansin"]],
    ["Losing focus is expected. Coming back is the skill.", "Inaasahan ang pagkawala ng pokus. Ang pagbalik ang kasanayan."]);

  /* 14 Meditation */
  Q(14, "p14a", ["What is the small cycle that meditation repeats?", "Ano ang maliit na ikot na inuulit sa meditation?"],
    [["Set an intention to focus, lose focus, notice where the mind went", "Magpasyang tumutok, mawala sa tuon, mapansin kung saan napunta ang isip"], ["Empty the mind, hold it empty, relax", "Blangkuhin ang isip, panatilihing blangko, magrelaks"], ["Breathe, count, fall asleep", "Huminga, magbilang, makatulog"]],
    ["Then the cycle repeats. Each round is one repetition of the skill.", "Pagkatapos, umuulit ang ikot. Isang ulit ng pagsasanay ang bawat ikot."]);
  Q(14, "p14b", ["“I cannot stop my thoughts, so I am bad at meditating.” What is the reply?", "“Hindi ko mapatigil ang iniisip ko, kaya mahina ako sa meditation.” Ano ang sagot?"],
    [["No one can stop the mind from thinking. Noticing the wandering is the practice", "Walang nakakapagpatigil sa isip. Ang pagpansin sa paglalakbay ng isip ang mismong practice"], ["Try harder to block the thoughts", "Pagbutihin pa ang pagharang sa mga iniisip"], ["Meditation may not suit you", "Baka hindi para sa iyo ang meditation"]],
    ["Two myths at once: thoughts must stop, and there is good or bad meditating.", "Dalawang maling akala nang sabay: dapat tumigil ang iniisip, at may magaling o mahina sa meditation."]);
  Q(14, "p14c", ["After a short practice in session, what do you ask?", "Pagkatapos ng maikling practice sa session, ano ang itatanong mo?"],
    [["What the patient noticed", "Kung ano ang napansin ng pasyente"], ["Whether it “worked”", "Kung “gumana” ba"], ["How many times the mind wandered, as a score", "Kung ilang beses nawala ang isip, bilang marka"]],
    ["Asking what was noticed keeps the practice about observing, not performing.", "Kapag ang napansin ang itinanong, nananatiling pagmamasid ang practice, hindi pagpapakitang-gilas."]);

  /* 15 Being the Observer */
  Q(15, "p15a", ["What does the Observer watch?", "Ano ang minamasdan ng Tagamasid?"],
    [["Sensations, thoughts and emotions", "Pakiramdam ng katawan, iniisip at emosyon"], ["Other people’s behavior", "Kilos ng ibang tao"], ["The past and the future", "Nakaraan at hinaharap"]],
    ["We watch what we go through, and none of it has to say who we are.", "Minamasdan natin ang sariling karanasan nang hindi ito ang nagtatakda kung sino tayo."]);
  Q(15, "p15b", ["What two things follow from taking the Observer’s seat?", "Anong dalawang bagay ang kasunod ng pag-upo bilang Tagamasid?"],
    [["Less reactivity and greater choice", "Hindi agad nadadala at mas malawak na pagpili"], ["Fewer thoughts and no pain", "Mas kaunting iniisip at walang sakit"], ["More control over other people", "Mas malakas na kontrol sa ibang tao"]],
    ["A small distance lowers suffering and leaves room to choose a response.", "Binabawasan ng kaunting distansya ang paghihirap at nagbibigay ng puwang para pumili ng tugon."]);
  Q(15, "p15c", ["Which phrase helps a patient see a thought as a thought?", "Aling pananalita ang tumutulong makita ang iniisip bilang iniisip lang?"],
    [["“I notice I am having the thought that…”", "“Napapansin kong naiisip ko na…”"], ["“I must stop thinking this.”", "“Dapat tigilan ko na ang pag-iisip nito.”"], ["“This thought is false.”", "“Mali ang iniisip na ito.”"]],
    ["Thoughts are things the mind produces. They may or may not be true, and need not be obeyed.", "Gawa ng isip ang mga iniisip. Puwedeng totoo o hindi, at hindi kailangang sundin."]);

  /* 16 Recognizing stress */
  Q(16, "p16a", ["How does this page describe stress?", "Paano inilalarawan ng pahinang ito ang stress?"],
    [["A demand on our resources", "Hinihingi sa ating lakas at kakayahan"], ["Fear about what may happen", "Takot sa posibleng mangyari"], ["A sign of weakness", "Palatandaan ng kahinaan"]],
    ["Fear about what may happen is anxiety. The two often travel together, but not always.", "Anxiety ang takot sa posibleng mangyari. Madalas magkasama ang dalawa, pero hindi palagi."]);
  Q(16, "p16b", ["What is the task for the patient on this page?", "Ano ang gawain ng pasyente sa pahinang ito?"],
    [["Spot their own signs of stress", "Tukuyin ang sarili niyang mga palatandaan ng stress"], ["Remove every source of stress", "Alisin ang lahat ng pinagmumulan ng stress"], ["Learn a breathing exercise", "Matuto ng ehersisyo sa paghinga"]],
    ["We cannot manage what we do not notice. Ask for the three most common signs.", "Hindi natin mapapamahalaan ang hindi natin napapansin. Ipatukoy ang tatlong pinakamadalas na palatandaan."]);
  Q(16, "p16c", ["Which sign belongs under “body and behavior”?", "Aling palatandaan ang kabilang sa “katawan at kilos”?"],
    [["Pulling away from people", "Paglayo sa mga tao"], ["Memory lapses", "Pagiging makakalimutin"], ["Hopelessness", "Kawalan ng pag-asa"]],
    ["Memory lapses are a sign in the mind. Hopelessness is an emotional sign.", "Sa isip ang pagiging makakalimutin. Sa emosyon ang kawalan ng pag-asa."]);

  /* 17 Reducing stress */
  Q(17, "p17a", ["Managing stress well takes which three things?", "Anong tatlong bagay ang kailangan para mapamahalaan nang maayos ang stress?"],
    [["Attention, intention and a plan", "Pansin, pasya at plano"], ["Time, money and luck", "Oras, pera at suwerte"], ["Strength, speed and silence", "Lakas, bilis at katahimikan"]],
    ["Notice the need, decide to rest, and make a specific plan.", "Pansinin ang pangangailangan, magpasyang magpahinga, at gumawa ng tiyak na plano."]);
  Q(17, "p17b", ["“I should be doing more.” Which kind of practice answers this?", "“Dapat mas marami pa akong ginagawa.” Aling uri ng paraan ang sumasagot dito?"],
    [["Think: examine the thought", "Isip: suriin ang iniisip"], ["Act: periods of rest", "Kilos: mga oras ng pahinga"], ["Be: mind-body exercises", "Malay: mga ehersisyong isip-katawan"]],
    ["Rest and exercise help too, but a stress-driving thought is first answered by examining it.", "Nakakatulong din ang pahinga at ehersisyo, pero sinasagot muna ang iniisip na nagpapalala ng stress sa pagsusuri nito."]);
  Q(17, "p17c", ["What is a sensible plan for this week?", "Ano ang makatwirang plano para sa linggong ito?"],
    [["One practice from each colour", "Tig-isang paraan mula sa bawat kulay"], ["All seven practices, every day", "Lahat ng pitong paraan, araw-araw"], ["Only the easiest one", "Ang pinakamadali lang"]],
    ["Match a practice to each of the patient’s own signs, one from Think, Act and Be.", "Itapat ang isang paraan sa bawat palatandaan ng pasyente, tig-isa mula sa Isip, Kilos at Malay."]);

  /* 18 Depression */
  Q(18, "p18a", ["A patient with depression has very low energy. Where do you begin?", "Napakababa ng lakas ng pasyenteng may depresyon. Saan ka magsisimula?"],
    [["With Act. Motivation tends to follow action", "Sa Kilos. Kadalasang sumusunod ang gana sa pagkilos"], ["Wait until the patient feels motivated", "Hintaying ganahan ang pasyente"], ["Stay with Think until every thought is corrected", "Manatili sa Isip hanggang maitama ang lahat ng iniisip"]],
    ["Do not wait for motivation. Pair this page with behavioral activation.", "Huwag hintayin ang gana. Ipares ang pahinang ito sa behavioral activation."]);
  Q(18, "p18b", ["Why do rewarding activities help in depression?", "Bakit nakakatulong sa depresyon ang mga gawaing may gantimpala?"],
    [["Pleasure and accomplishment lift mood and energy and make the next activity easier", "Pinapataas ng saya at ng pakiramdam na may natapos ang mood at lakas, at pinapadali ang susunod na gawain"], ["They keep the patient from thinking about problems", "Naiiwasan ng pasyenteng isipin ang problema"], ["They tire the patient out so they sleep", "Napapagod ang pasyente kaya nakakatulog"]],
    ["Activity wakes up the reward system. The three kinds of skills then strengthen one another.", "Ginigising ng gawain ang reward system. Pagkatapos, nagpapalakasan ang tatlong uri ng kasanayan."]);
  Q(18, "p18c", ["What does the therapist note on this page say about safety?", "Ano ang sinasabi ng paalala sa therapist sa pahinang ito tungkol sa kaligtasan?"],
    [["Ask about thoughts of death or self-harm as part of the usual assessment, and follow the unit’s protocol", "Itanong ang tungkol sa isip ng kamatayan o pananakit sa sarili bilang bahagi ng karaniwang assessment, at sundin ang protocol ng unit"], ["Avoid the topic so as not to suggest it", "Iwasan ang paksa para hindi ito maisip ng pasyente"], ["Ask only if the patient brings it up", "Itanong lang kung ang pasyente ang magbanggit"]],
    ["Asking is part of routine assessment in depression.", "Bahagi ng karaniwang assessment sa depresyon ang pagtatanong."]);

  /* 19 Worry */
  Q(19, "p19a", ["Why does worry stick as a habit?", "Bakit nagiging nakasanayan ang pag-aalala?"],
    [["We worry, nothing bad happens, and the mind concludes the worrying kept us safe", "Nag-alala tayo, walang masamang nangyari, at inakala ng isip na ang pag-aalala ang nagligtas sa atin"], ["Worry reliably solves problems", "Laging nalulutas ng pag-aalala ang problema"], ["It is simply inherited", "Minana lang talaga ito"]],
    ["Looked at closely, worry usually neither prevents bad surprises nor solves problems.", "Kapag sinuring mabuti, kadalasang hindi naiiwasan ng pag-aalala ang masamang sorpresa at hindi rin nito nalulutas ang problema."]);
  Q(19, "p19b", ["What are the two columns for sorting a worry?", "Ano ang dalawang hanay sa pag-uuri ng isang alalahanin?"],
    [["What I can act on, and what I cannot", "Ang kaya kong aksyunan, at ang hindi"], ["Good worries and bad worries", "Mabuting alalahanin at masamang alalahanin"], ["Past worries and future worries", "Alalahanin noon at alalahanin sa hinaharap"]],
    ["Then put effort into the part that is in your hands.", "Pagkatapos, ibuhos ang pagsisikap sa bahaging hawak mo."]);
  Q(19, "p19c", ["“Embrace uncertainty” is which kind of skill?", "Anong uri ng kasanayan ang “yakapin ang kawalang-katiyakan”?"],
    [["Be", "Malay"], ["Think", "Isip"], ["Act", "Kilos"]],
    ["Opening to not knowing is a mindfulness skill, along with calming the body and coming back to the present.", "Kasanayan sa mindfulness ang pagbukas sa hindi pagkaalam, kasama ng pagpapakalma ng katawan at pagbalik sa kasalukuyan."]);

  /* 20 Procrastination */
  Q(20, "p20a", ["Which two fears drive procrastination?", "Aling dalawang takot ang nagtutulak sa pagpapaliban?"],
    [["“It is going to be unpleasant” and “I am going to do a bad job”", "“Hindi ito magiging kaaya-aya” at “Papangit ang gawa ko”"], ["Fear of success and fear of other people", "Takot sa tagumpay at takot sa ibang tao"], ["Laziness and forgetfulness", "Katamaran at pagkamakalimutin"]],
    ["Ask which of the two is louder for the task at hand, then pick tools for it.", "Itanong kung alin sa dalawa ang mas malakas para sa gawaing iyon, saka pumili ng paraan."]);
  Q(20, "p20b", ["What keeps the habit of avoiding a task going?", "Ano ang nagpapanatili sa nakasanayang pag-iwas sa gawain?"],
    [["Negative reinforcement: the relief of escaping something we expect to be unpleasant", "Negative reinforcement: ang ginhawa ng pagtakas sa inaasahang hindi kaaya-aya"], ["Praise from other people", "Papuri ng ibang tao"], ["Punishment after the deadline", "Parusa pagkalampas ng deadline"]],
    ["We escape an imagined pain, and the relief rewards the avoiding.", "Nakakatakas tayo sa sakit na inaakala lang, at ang ginhawa ang nagiging gantimpala ng pag-iwas."]);
  Q(20, "p20c", ["“This must be flawless.” Which tool answers this?", "“Kailangang perpekto ito.” Aling paraan ang sumasagot dito?"],
    [["Aim for imperfection", "Hindi kailangang perpekto"], ["Reward yourself", "Gantimpalaan ang sarili"], ["Use short work sessions", "Maiikling yugto ng trabaho"]],
    ["Rewards and short sessions answer the first fear. Perfection belongs to the second.", "Sa unang takot ang gantimpala at maiikling oras. Sa ikalawang takot ang pagiging perpekto."]);

  /* 21 Social anxiety */
  Q(21, "p21a", ["Where should attention go during a feared social situation?", "Saan dapat nakatuon ang pansin habang nasa kinatatakutang pakikisalamuha?"],
    [["Outward, to the other person and the conversation", "Sa labas, sa kausap at sa usapan"], ["Inward, to how I am coming across", "Sa loob, sa kung ano ang dating ko"], ["To the nearest exit", "Sa pinakamalapit na labasan"]],
    ["Watching ourselves raises the anxiety. Attend to the other person instead.", "Lalong tumataas ang kaba kapag sarili ang binabantayan. Sa kausap tumuon."]);
  Q(21, "p21b", ["What is the goal of the work on social anxiety?", "Ano ang layunin ng paggamot sa kaba sa pakikisalamuha?"],
    [["Doing what matters with the anxiety present", "Magawa ang mahalaga kahit nariyan ang kaba"], ["Zero anxiety", "Ganap na mawala ang kaba"], ["Avoiding triggers more skillfully", "Mas mahusay na pag-iwas sa mga nagpapakaba"]],
    ["The anxiety can stay beside us while we do it.", "Puwedeng nasa tabi lang natin ang kaba habang ginagawa ito."]);
  Q(21, "p21c", ["Which distortions are common in social anxiety?", "Aling mga pattern ang madalas sa kaba sa pakikisalamuha?"],
    [["Mind reading, personalization and catastrophizing", "Pagbasa ng isip ng iba, pag-ako sa lahat at pagpapalaki ng sakuna"], ["Outsourcing happiness and discounting the positive", "Pag-asa ng saya sa iba at pagbalewala sa mabuti"], ["None. The thoughts are usually accurate", "Wala. Kadalasang tama ang iniisip"]],
    ["Practise seeing the stories the mind makes up about what others think.", "Sanaying makita ang mga kuwentong ginagawa ng isip tungkol sa iniisip ng iba."]);

  /* 22 Panic */
  Q(22, "p22a", ["What is slow breathing for, in the work on panic?", "Para saan ang mabagal na paghinga sa paggamot ng panic?"],
    [["Helping the patient stay in the situation, whatever they feel", "Para makapanatili ang pasyente sa sitwasyon, anuman ang nararamdaman"], ["Preventing a panic attack", "Para hindi matuloy ang panic attack"], ["Replacing exposure", "Kapalit ng exposure"]],
    ["Be exact: it is not a way to prevent panic. Fighting panic tends to invite it.", "Maging tiyak: hindi ito paraan para pigilan ang panic. Lalo itong dumarating kapag nilalabanan."]);
  Q(22, "p22b", ["What is the breathing count on this page?", "Ano ang bilang ng paghinga sa pahinang ito?"],
    [["In for 4, out for 6", "4 papasok, 6 palabas"], ["In for 6, out for 4", "6 papasok, 4 palabas"], ["In for 2, out for 2", "2 papasok, 2 palabas"]],
    ["The out-breath is longer than the in-breath.", "Mas mahaba ang hinga palabas kaysa papasok."]);
  Q(22, "p22c", ["What should already have happened before this work begins?", "Ano ang dapat tapos na bago simulan ang gawaing ito?"],
    [["Medical causes of the symptoms have been assessed", "Nasuri na ang mga medikal na sanhi ng sintomas"], ["The patient has had a week without panic", "Isang linggo nang walang panic ang pasyente"], ["The patient has stopped all exercise", "Tumigil na ang pasyente sa lahat ng ehersisyo"]],
    ["Assessment for medical causes comes first.", "Nauuna ang pagsusuri sa medikal na sanhi."]);

  /* 23 PTSD */
  Q(23, "p23a", ["Revisiting the trauma memory mainly targets which symptom?", "Aling sintomas ang pangunahing tinutugunan ng pagbalik sa alaala ng trauma?"],
    [["Intrusive re-experiencing", "Kusang pagbabalik ng alaala"], ["Physical over-arousal", "Sobrang alerto ang katawan"], ["Poor appetite", "Kawalan ng ganang kumain"]],
    ["Also called imaginal exposure. Facing the memory directly makes it less frightening.", "Tinatawag ding imaginal exposure. Nababawasan ang takot kapag hinarap nang tuwiran ang alaala."]);
  Q(23, "p23b", ["Slow, relaxed breathing targets which symptom?", "Aling sintomas ang tinutugunan ng mabagal at maluwag na paghinga?"],
    [["Physical over-arousal", "Sobrang alerto ang katawan"], ["Avoiding reminders", "Pag-iwas sa mga nagpapaalala"], ["Negative beliefs", "Mga negatibong paniniwala"]],
    ["Avoidance is met by approaching safe situations. Beliefs are met by examining them.", "Paglapit sa ligtas na sitwasyon ang sagot sa pag-iwas. Pagsusuri ang sagot sa paniniwala."]);
  Q(23, "p23c", ["How should a resident use this page?", "Paano dapat gamitin ng resident ang pahinang ito?"],
    [["To explain the treatment. Memory work is done only in planned treatment under the consultant’s supervision", "Para ipaliwanag ang gamutan. Ginagawa lang ang pagbalik sa alaala sa nakaplanong gamutan na may superbisyon ng consultant"], ["To begin memory work at the first visit", "Para simulan ang pagbalik sa alaala sa unang konsulta"], ["To assign memory work as homework to do alone", "Para ibigay ang pagbalik sa alaala bilang takdang gawaing mag-isa"]],
    ["And do not plan exposure to situations that carry real danger: “relatively safe” matters.", "At huwag magplano ng exposure sa sitwasyong may totoong panganib: mahalaga ang “medyo ligtas.”"]);

  /* 24 OCD */
  Q(24, "p24a", ["Why must exposure in OCD be done without the compulsion?", "Bakit dapat walang compulsion ang exposure sa OCD?"],
    [["The brain learns that anxiety falls by itself and the compulsion is not needed", "Natututo ang utak na kusang bumababa ang kaba at hindi kailangan ang compulsion"], ["To make the exposure as hard as possible", "Para maging pinakamahirap ang exposure"], ["Because compulsions are simply bad manners", "Dahil masamang asal lang ang compulsion"]],
    ["Effective treatment removes avoidance and prevents compulsions.", "Inaalis ng mabisang gamutan ang pag-iwas at pinipigilan ang compulsion."]);
  Q(24, "p24b", ["What does the cognitive work in OCD target?", "Ano ang tinutugunan ng gawaing pang-isip sa OCD?"],
    [["The importance given to the thought, not its content", "Ang halagang ibinibigay sa iniisip, hindi ang laman nito"], ["Proving each feared outcome false", "Pagpapatunay na mali ang bawat kinatatakutan"], ["Replacing each obsession with a positive thought", "Pagpapalit ng positibong iniisip sa bawat obsession"]],
    ["The work is less about arguing with each fear and more about seeing the thoughts as not meaningful.", "Hindi pakikipagtalo sa bawat takot ang gawain kundi pagtingin sa mga iniisip bilang walang malalim na kahulugan."]);
  Q(24, "p24c", ["Which statement about compulsions is correct?", "Aling pahayag tungkol sa compulsion ang tama?"],
    [["They can be mental, such as counting, reviewing or praying in a set way", "Puwedeng nasa isip lang, gaya ng pagbibilang, pagbabalik-tanaw o pagdarasal sa takdang paraan"], ["They are always visible actions", "Lagi itong kilos na nakikita"], ["They are only about cleaning and checking", "Tungkol lang ito sa paglilinis at pag-check"]],
    ["Ask about mental compulsions when the patient places their own cycle in the diagram.", "Itanong ang compulsion sa isip kapag inilalagay ng pasyente ang sarili niyang ikot sa diagram."]);

  /* 25 Problematic anger */
  Q(25, "p25a", ["What is the sequence of an anger episode on this page?", "Ano ang pagkakasunod ng isang yugto ng galit sa pahinang ito?"],
    [["Activating event, experience of anger, expression of anger", "Nangyari, pagdanas ng galit, paglabas ng galit"], ["Expression, event, regret", "Paglalabas, pangyayari, pagsisisi"], ["Thought, sleep, anger", "Iniisip, tulog, galit"]],
    ["Ask where in the sequence the patient could step in earliest.", "Itanong kung saan sa pagkakasunod pinakamaagang makakasingit ang pasyente."]);
  Q(25, "p25b", ["Which part is not a problem in itself?", "Aling bahagi ang hindi problema sa ganang sarili?"],
    [["The experience of anger", "Ang pagdanas ng galit"], ["Expression that hurts people", "Paglalabas na nakakasakit ng tao"], ["Neither. Anger should never be felt", "Wala. Hindi dapat nararamdaman ang galit"]],
    ["Separate the experience of anger from how it is expressed.", "Paghiwalayin ang pagdanas ng galit at ang paraan ng paglabas nito."]);
  Q(25, "p25c", ["What does “assert yourself” mean here?", "Ano ang ibig sabihin dito ng “sabihin ang kailangan”?"],
    [["Say what you need early, before the anger builds", "Sabihin nang maaga ang kailangan, bago pa lumaki ang galit"], ["Win the argument", "Manalo sa pagtatalo"], ["Stay silent until the anger passes", "Manahimik hanggang lumipas ang galit"]],
    ["It is an Act tool, alongside giving yourself enough time and tending to physical needs.", "Paraan ito sa Kilos, kasama ng pagbibigay ng sapat na oras sa sarili at pag-aasikaso sa pangangailangan ng katawan."]);

  /* 26 Insomnia */
  Q(26, "p26a", ["The patient is in bed, awake and frustrated. What does the page advise?", "Nakahiga ang pasyente, gising at naiinis. Ano ang payo ng pahina?"],
    [["Leave the bedroom, so the bed is not paired with lying awake", "Lumabas ng kuwarto, para hindi maiugnay ang higaan sa pagkagising"], ["Stay in bed and try harder", "Manatili sa higaan at pagbutihin ang pagpilit"], ["Use the phone in bed until sleepy", "Mag-phone sa higaan hanggang antukin"]],
    ["Build a strong link between bed and sleep. Bright screens in the evening also work against sleep.", "Patibayin ang ugnayan ng higaan at tulog. Nakakasagabal din sa tulog ang maliwanag na screen sa gabi."]);
  Q(26, "p26b", ["How much time should be spent in bed?", "Gaano katagal dapat nasa higaan?"],
    [["About the amount actually slept on an average night", "Halos kasinghaba ng totoong tulog sa karaniwang gabi"], ["Go to bed much earlier to catch up", "Mahiga nang mas maaga para makabawi"], ["Stay in bed late on weekends", "Magtagal sa higaan tuwing weekend"]],
    ["Time in bed is matched to the average sleep. Keep a steady wake time and bedtime.", "Itinatapat ang oras sa higaan sa karaniwang tulog. Panatilihin ang oras ng gising at tulog."]);
  Q(26, "p26c", ["What happens when a patient tries harder to sleep?", "Ano ang nangyayari kapag lalong pinipilit ng pasyente na makatulog?"],
    [["It backfires. Sleep is allowed to arrive, not forced", "Bumabaligtad. Hinahayaang dumating ang tulog, hindi pinipilit"], ["It works with enough discipline", "Gumagana kapag sapat ang disiplina"], ["It is needed for the first week only", "Kailangan lang sa unang linggo"]],
    ["This is where Be comes in: release effort and practise acceptance.", "Dito pumapasok ang Malay: bitawan ang pagpilit at sanayin ang pagtanggap."]);

  /* 27 Maintaining gains */
  Q(27, "p27a", ["How is a setback understood after treatment?", "Paano tinitingnan ang pag-atras pagkatapos ng gamutan?"],
    [["As a cue to use the plan", "Bilang hudyat na gamitin ang plano"], ["As proof that treatment failed", "Bilang patunay na nabigo ang gamutan"], ["As a reason to start again from page 1", "Bilang dahilan para umulit mula sa unang pahina"]],
    ["Progress in CBT usually lasts, especially with continued practice.", "Kadalasang tumatagal ang naabot sa CBT, lalo na kapag tuloy ang practice."]);
  Q(27, "p27b", ["What are the five parts of the plan?", "Ano ang limang bahagi ng plano?"],
    [["Triggering situations, helpful thinking, actions toward goals, mindfulness practices, when to reach out", "Mga sitwasyong nag-uudyok, mga nakatutulong na pag-iisip, mga kilos na naglalapit sa layunin, mga paboritong pagsasanay ng mindfulness, kailan hihingi ng tulong"], ["Diagnosis, medicines, side effects, follow-up, discharge", "Diagnosis, gamot, side effect, follow-up, discharge"], ["Past, present, future, family, work", "Nakaraan, kasalukuyan, hinaharap, pamilya, trabaho"]],
    ["Fill the plan in the patient’s own words and send a copy home.", "Sagutan ang plano sa sariling salita ng pasyente at pauwian siya ng kopya."]);
  Q(27, "p27c", ["How should “when to reach out for help” be written?", "Paano dapat isulat ang “kailan hihingi ng tulong”?"],
    [["Concretely: which signs, and whom to contact", "Nang tiyak: aling mga palatandaan, at sino ang tatawagan"], ["Left open, so the patient can decide later", "Bukas lang, para ang pasyente na ang magpasya balang-araw"], ["Only “in a crisis”", "“Kapag may krisis” lang"]],
    ["The patient becomes their own therapist, and also knows when self-help is no longer enough.", "Nagiging sariling therapist ang pasyente, at alam din niya kung kailan hindi na sapat ang sariling sikap."]);

  /* ----- Fourth question per page (added in 1.4.0). Ids p01d..p27d. Same rules: first choice correct. ----- */
  Q(1, "p01d", ["Which feature of CBT means agreeing on clear goals and checking progress toward them?", "Aling katangian ng CBT ang ibig sabihin ay pagkakasunduan ang malinaw na layunin at tingnan ang pag-usad papunta roon?"],
    [["Goal-oriented", "Goal-oriented (nakatuon sa layunin)"], ["Present-focused", "Present-focused (nakatuon sa kasalukuyan)"], ["Collaborative", "Collaborative (magkatuwang)"]],
    ["Clear goals let both of you see when treatment has done its job.", "Dahil malinaw ang layunin, makikita ninyong dalawa kung kailan natapos na ang trabaho ng gamutan."]);
  Q(2, "p02d", ["A patient feels low and stays in bed all day. What does the model suggest staying in bed can do?", "Malungkot ang pasyente at maghapong nakahiga. Ayon sa modelo, ano ang maaaring idulot ng maghapong paghiga?"],
    [["Feed thoughts like “I am useless” and deepen the low mood", "Magpalakas ng mga isip na tulad ng “Wala akong silbi” at magpalalim ng lungkot"], ["Nothing: actions do not touch thoughts or feelings", "Wala: hindi naaapektuhan ng kilos ang iniisip o nararamdaman"], ["Always lift the mood, because rest is the cure", "Laging magpagaan ng loob, dahil pahinga ang lunas"]],
    ["The arrows run both ways, so an action can push thoughts and feelings down as well as up.", "Dalawang direksyon ang mga arrow, kaya ang kilos ay puwedeng magpababa o magpataas ng iniisip at nararamdaman."]);
  Q(3, "p03d", ["Which goal is “personal” in the sense this page uses?", "Aling layunin ang “personal” ayon sa ibig sabihin nito sa pahinang ito?"],
    [["“I want to see my old friends again, because I miss them.”", "“Gusto kong makita ulit ang mga dati kong kaibigan, kasi nami-miss ko sila.”"], ["“My mother wants me to find a better job.”", "“Gusto ng nanay ko na makahanap ako ng mas magandang trabaho.”"], ["“My doctor says I should be less sensitive.”", "“Sabi ng doktor ko, dapat hindi ako masyadong maramdamin.”"]],
    ["A personal goal matters to the patient, not only to the people around them.", "Ang personal na layunin ay mahalaga sa pasyente mismo, hindi lang sa mga tao sa paligid niya."]);
  Q(4, "p04d", ["In the identify step, what else is noted besides the thought?", "Sa hakbang na pagtukoy, ano pa ang itinatala bukod sa iniisip?"],
    [["The feeling, and what the patient did", "Ang naramdaman, at ang ginawa ng pasyente"], ["Who caused the problem", "Kung sino ang may kasalanan"], ["The first time the thought ever came", "Ang kauna-unahang beses na dumating ang isip"]],
    ["Thought, feeling and action together fill in the model for that moment.", "Ang iniisip, nararamdaman at ginawa ang bumubuo sa modelo para sa sandaling iyon."]);
  Q(5, "p05d", ["“If I miss this deadline, my whole career is over.” Which pattern is this?", "“Kapag hindi ko naabot ang deadline na ito, tapos na ang buong career ko.” Anong pattern ito?"],
    [["Catastrophizing", "Pagpapalaki ng sakuna"], ["Mind reading", "Pagbasa ng isip ng iba"], ["Personalization", "Pag-ako sa lahat"]],
    ["One setback is taken to be a disaster far bigger than it is.", "Ang isang dagok ay itinuturing na sakunang mas malaki kaysa sa totoo."]);
  Q(6, "p06d", ["“No one would miss me.” “My friends only call out of pity.” “My partner will leave me someday.” Which core belief do these leaves share?", "“Walang makaka-miss sa akin.” “Naaawa lang kaya tumatawag ang mga kaibigan ko.” “Iiwan din ako ng partner ko balang-araw.” Anong core belief ang pinagmumulan ng mga dahong ito?"],
    [["I am unlovable.", "Hindi ako kamahal-mahal."], ["There is not enough.", "Kulang ang lahat."], ["Danger is everywhere.", "Delikado kahit saan."]],
    ["All three thoughts come back to being unwanted by others. Let the patient name it in their own words.", "Bumabalik ang tatlong isip sa pakiramdam na hindi siya gusto ng iba. Hayaang ang pasyente ang magpangalan nito sa sarili niyang salita."]);
  Q(7, "p07d", ["Which two ratings go on the activity log?", "Anong dalawang marka ang inilalagay sa talaan ng gawain?"],
    [["Enjoyment and importance, 0 to 10", "Kasiyahan at kahalagahan, 0 hanggang 10"], ["Difficulty and time taken", "Hirap at tagal ng gawain"], ["Mood in the morning and at night", "Mood sa umaga at sa gabi"]],
    ["Enjoyment and importance show which activities are rewarding. Difficulty is rated later, in step 3.", "Ipinapakita ng kasiyahan at kahalagahan kung aling gawain ang nakagagaan ng loob. Sa ikatlong hakbang pa minamarkahan ang hirap."]);
  Q(8, "p08d", ["Which activity is the best one to begin with?", "Aling gawain ang pinakamainam simulan?"],
    [["One that is not too hard and that the patient would look forward to", "Isang hindi masyadong mahirap at inaabangan ng pasyente"], ["The hardest one, to get it over with", "Ang pinakamahirap, para matapos na agad"], ["The one the family thinks matters most", "Ang pinakamahalaga ayon sa pamilya"]],
    ["Begin slowly with two or three, then add more little by little.", "Magsimula nang dahan-dahan sa dalawa o tatlo, saka unti-unting dagdagan."]);
  Q(9, "p09d", ["Before a planned walk the patient thinks, “This is pointless.” Which follow-through question fits?", "Bago ang nakaplanong paglalakad, naisip ng pasyente, “Wala namang silbi ito.” Aling tanong sa pagtupad ang bagay?"],
    [["Are my thoughts helping?", "Nakatutulong ba ang iniisip ko?"], ["Is it on my calendar?", "Nasa kalendaryo ko ba?"], ["Am I focused?", "Nakatuon ba ako?"]],
    ["A thought that blocks the plan can be answered like any other thought.", "Ang isip na humaharang sa plano ay puwedeng sagutin gaya ng ibang isip."]);
  Q(10, "p10d", ["Which is an example of a deliberate exposure?", "Alin ang halimbawa ng sinadyang exposure?"],
    [["Planning to ride the bus for two stops on Tuesday morning", "Pagpaplanong sumakay ng bus nang dalawang hinto sa Martes ng umaga"], ["Waiting until a bus ride cannot be avoided", "Paghihintay hanggang hindi na maiwasang sumakay ng bus"], ["Getting off as soon as the fear rises", "Pagbaba agad kapag tumaas ang takot"]],
    ["Deliberate means planned ahead. Getting off early breaks the “sustained” principle.", "Ang sinadya ay pinaplano nang maaga. Ang maagang pagbaba ay labag sa prinsipyong “tuloy-tuloy”."]);
  Q(11, "p11d", ["Which of these is a formal mindfulness practice?", "Alin dito ang pormal na pagsasanay ng mindfulness?"],
    [["Meditation", "Meditation"], ["Paying full attention while eating breakfast", "Buong-pansing pagkain ng almusal"], ["Planning tomorrow while in the shower", "Pagpaplano ng bukas habang naliligo"]],
    ["Formal practices are set aside for the purpose. Mindful eating is mindfulness in action; planning in the shower is neither.", "Ang pormal na pagsasanay ay may nakalaang oras. Ang mindful na pagkain ay mindfulness habang kumikilos; ang pagpaplano habang naliligo ay hindi alinman."]);
  Q(12, "p12d", ["A patient keeps replaying last week’s argument. Which part of mindfulness counteracts this?", "Paulit-ulit na inaalala ng pasyente ang away noong isang linggo. Aling bahagi ng mindfulness ang panlaban dito?"],
    [["Present focus", "Tuon sa kasalukuyan"], ["Discounting the positive", "Pagbalewala sa mabuti"], ["Avoiding discomfort", "Pag-iwas sa hindi komportable"]],
    ["Going over the past again and again is one of the habits present focus works against.", "Ang paulit-ulit na pagbabalik sa nakaraan ay isa sa mga gawing nilalabanan ng tuon sa kasalukuyan."]);
  Q(13, "p13d", ["What does “patience” mean in mindfulness in action?", "Ano ang ibig sabihin ng “tiyaga” sa mindfulness habang kumikilos?"],
    [["Staying with the activity at its own pace", "Pagbababad sa gawain at pagbibigay dito ng oras na kailangan nito"], ["Waiting for a pleasant feeling before starting", "Paghihintay ng magandang pakiramdam bago magsimula"], ["Finishing quickly so the next thing can start", "Pagtatapos nang mabilis para masimulan ang susunod"]],
    ["Patience works against the rush to get to the next thing.", "Panlaban ang tiyaga sa pagmamadaling makarating sa susunod."]);
  Q(14, "p14d", ["What is true about the breath in meditation?", "Ano ang totoo tungkol sa hininga sa meditation?"],
    [["It is the most common focus, but there are countless others", "Ito ang pinakakaraniwang tinututukan, pero napakarami pang iba"], ["It is the only correct focus", "Ito lang ang tamang tutukan"], ["It must be held to quiet the mind", "Kailangang pigilan ito para tumahimik ang isip"]],
    ["There is no one right way to meditate.", "Walang iisang tamang paraan ng meditation."]);
  Q(15, "p15d", ["How does the Observer meet physical pain?", "Paano hinaharap ng Tagamasid ang sakit sa katawan?"],
    [["With interest, noticing it without calling it good or bad", "Nang may interes, pinapansin ito nang hindi tinatawag na mabuti o masama"], ["By pushing it out of awareness", "Sa pagtutulak nito palabas ng kamalayan"], ["By deciding whether it is deserved", "Sa pagpapasya kung karapat-dapat ba ito"]],
    ["Seen from a small distance, pain causes less suffering.", "Kapag tinanaw mula sa kaunting layo, mas kaunti ang pagdurusang dulot ng sakit."]);
  Q(16, "p16d", ["What can long-lasting, unmanaged stress lead to?", "Saan maaaring humantong ang matagal at hindi naaasikasong stress?"],
    [["Depression, anxiety, exhaustion, physical illness and burnout", "Depresyon, pagkabalisa, matinding pagod, sakit sa katawan at burnout"], ["Only tiredness that passes after a weekend", "Pagod lang na nawawala pagkatapos ng isang weekend"], ["Nothing, as long as one keeps busy", "Wala, basta’t abala ka lang"]],
    ["This is why spotting the signs early matters.", "Kaya mahalagang mapansin agad ang mga palatandaan."]);
  Q(17, "p17d", ["Which of these is a Be practice for stress?", "Alin dito ang pagsasanay na Malay para sa stress?"],
    [["Slow breathing or progressive muscle relaxation", "Mabagal na paghinga o progressive muscle relaxation"], ["Putting breaks into the schedule", "Paglalagay ng pahinga sa iskedyul"], ["Regular exercise", "Regular na ehersisyo"]],
    ["Mind-body exercises are Be; breaks and exercise are Act.", "Malay ang mga ehersisyo ng isip at katawan; Kilos ang pahinga at ehersisyo."]);
  Q(18, "p18d", ["The patient says, “It will never get better.” What does this page suggest?", "Sabi ng pasyente, “Hindi na ito gagaling.” Ano ang mungkahi ng pahinang ito?"],
    [["Treat it as a thought that feeds depression, and examine it", "Ituring itong isip na nagpapalala ng depresyon, at suriin ito"], ["Accept it as an accurate forecast", "Tanggapin itong tamang hula"], ["Wait until the mood lifts before talking about it", "Hintaying gumaan ang loob bago ito pag-usapan"]],
    ["It is one of the common thoughts the Think skills challenge. Ask about safety as usual.", "Isa ito sa mga karaniwang isip na sinusuri ng mga kasanayang Isip. Magtanong din tungkol sa kaligtasan gaya ng dati."]);
  Q(19, "p19d", ["Worry lives in the future. Which Be skill answers that?", "Sa hinaharap nakatira ang pag-aalala. Aling kasanayang Malay ang sagot dito?"],
    [["Come back to the present", "Bumalik sa kasalukuyan"], ["Take care of what you can control", "Asikasuhin ang kaya ninyong kontrolin"], ["Question how useful worry is", "Tanungin kung may silbi ang pag-aalala"]],
    ["The other two are real tools too, but they are Act and Think.", "Totoong kasangkapan din ang dalawa pa, pero Kilos at Isip ang mga iyon."]);
  Q(20, "p20d", ["“It is going to be unpleasant.” Which tool answers this fear?", "“Hindi ito magiging kaaya-aya.” Aling kasangkapan ang sagot sa takot na ito?"],
    [["Use short work sessions, with a break in sight", "Maiikling yugto ng trabaho, na may pahingang natatanaw"], ["Aim for imperfection", "Hindi kailangang perpekto"], ["Embrace not knowing how it will turn out", "Yakapin ang hindi pagkaalam kung paano ito lalabas"]],
    ["The other two belong mainly to the second fear, “I am going to do a bad job.”", "Ang dalawa pa ay para sa ikalawang takot, “Papangit ang gawa ko.”"]);
  Q(21, "p21d", ["During a social exposure, how is the anxiety treated?", "Habang nasa social na exposure, paano tinatrato ang kaba?"],
    [["It is allowed to be there", "Hinahayaan itong naroon"], ["It must be gone before entering", "Dapat wala na ito bago pumasok"], ["It is a signal to leave", "Senyales ito na umalis na"]],
    ["Practising acceptance means the anxiety does not have to be removed first.", "Ang pagsasanay ng pagtanggap ay nangangahulugang hindi kailangang alisin muna ang kaba."]);
  Q(22, "p22d", ["What does the page say about fighting a panic attack?", "Ano ang sinasabi ng pahina tungkol sa paglaban sa panic attack?"],
    [["Fighting tends to invite panic; being willing to have it can make it less likely", "Ang paglaban ay nag-aanyaya ng panic; ang pagpayag na maranasan ito ay puwedeng magpabawas nito"], ["It is the fastest way to end an attack", "Ito ang pinakamabilis na paraan para matapos ang atake"], ["It must be mastered before any exposure", "Kailangang matutunan muna ito bago ang anumang exposure"]],
    ["Opening to the experience is the Be part of the work on panic.", "Ang pagbubukas sa karanasan ang bahaging Malay sa paggamot ng panic."]);
  Q(23, "p23d", ["Approaching safe situations that have been avoided targets which symptoms?", "Ang paglapit sa mga ligtas na sitwasyong iniiwasan ay para sa aling mga sintomas?"],
    [["Avoidance and low mood", "Pag-iwas at lungkot"], ["Physical over-arousal", "Sobrang alerto ang katawan"], ["Intrusive re-experiencing", "Kusang pagbabalik ng alaala"]],
    ["It lowers fear and lifts mood through activity.", "Pinabababa nito ang takot at pinagagaan ang loob sa pamamagitan ng gawain."]);
  Q(24, "p24d", ["How are obsessive thoughts observed mindfully?", "Paano minamasdan nang mindful ang mga obsession?"],
    [["By watching them come and go, without dodging them or pushing them away", "Sa pagmamasid sa mga ito nang hindi iniiwasan o pinaaalis"], ["By replacing each one with a positive thought", "Sa pagpapalit sa bawat isa ng positibong isip"], ["By checking whether each one is true", "Sa pagsusuri kung totoo ang bawat isa"]],
    ["Replacing or checking a thought is still a way of trying to get rid of it.", "Ang pagpapalit o pagsusuri sa iniisip ay paraan pa rin ng pagtataboy rito."]);
  Q(25, "p25d", ["A patient snaps at family mostly when they come home hungry and tired. Which tool fits first?", "Madalas mapagbuntunan ng pasyente ang pamilya kapag umuuwi siyang gutom at pagod. Aling kasangkapan ang unang bagay?"],
    [["Tend to physical needs", "Asikasuhin ang pangangailangan ng katawan"], ["Assert yourself", "Sabihin ang kailangan"], ["Give yourself enough time", "Bigyan ang sarili ng sapat na oras"]],
    ["Hunger and tiredness lower the threshold for anger. Meeting them is a simple first step.", "Pinabababa ng gutom at pagod ang pasensya. Ang pag-asikaso sa mga ito ay simpleng unang hakbang."]);
  Q(26, "p26d", ["What does the page suggest for the hour before bed?", "Ano ang mungkahi ng pahina para sa oras bago matulog?"],
    [["Something relaxing for 30 to 60 minutes", "Isang nakarerelaks na gawain sa loob ng 30 hanggang 60 minuto"], ["A hard workout to tire the body", "Mabigat na ehersisyo para mapagod ang katawan"], ["Catching up on messages on the phone", "Paghabol sa mga mensahe sa cellphone"]],
    ["Winding down helps; bright screens in the evening work against sleep.", "Nakatutulong ang pagpapahinga bago matulog; sumasalungat sa tulog ang maliwanag na screen sa gabi."]);
  Q(27, "p27d", ["Why does the plan list triggering situations?", "Bakit inililista sa plano ang mga sitwasyong nag-uudyok?"],
    [["To know what is likely to test the patient and which skills to use then", "Para malaman kung ano ang malamang sumubok sa pasyente at kung aling kasanayan ang gagamitin"], ["So the patient can avoid them for good", "Para tuluyan na itong maiwasan ng pasyente"], ["To have something to blame for a setback", "Para may masisi kapag may dagok"]],
    ["Planning ahead turns a hard moment into a cue to use the skills.", "Dahil may plano na, nagiging hudyat ang mahirap na sandali para gamitin ang mga kasanayan."]);

  window.CBT_QUIZ = out;
})();
