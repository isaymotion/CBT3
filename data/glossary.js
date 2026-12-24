/* CBT Session Guide: glossary (added in 1.3.0). It also feeds the flashcards and tap-to-define on the pages.
   Every text is [English, Tagalog]. Each definition only restates ideas already on the page it points to;
   the wording is original to this app. Tagalog = approved by Dr. Navarro (24 Dec 2026). It reuses the terms on the pages.

   G(id, sec, pages, term, definition, opts)
     id     stable: flashcard progress (store key "fc") and deep links (#/glossary/<id>) are keyed on it. Never change one.
     sec    s1 | think | act | be | s2 (the flip chart section the term is taught in)
     pages  flip chart pages; the FIRST is the term's home page (no tap-to-define link is made on that page)
     opts.m think | act | be   colour of the entry (defaults from sec)
     opts.k [[English phrases], [Tagalog phrases]]  the words that become tap-to-define links in page text.
            Left out: the term itself in each language. k: 0 = never linked (words too common to underline everywhere). */
(function () {
  var list = [];
  function G(id, sec, pages, t, d, o) {
    o = o || {};
    list.push({ id: id, sec: sec, pages: pages, t: t, d: d, m: o.m || (sec === 'think' || sec === 'act' || sec === 'be' ? sec : ''), k: o.k });
  }

  /* ----- Understanding Think, Act, Be (pages 1 to 3) ----- */
  G('cbt', 's1', [1], ['CBT (cognitive behavioral therapy)', 'CBT (cognitive behavioral therapy)'],
    ['A treatment that brings together three kinds of skills: working with thoughts (Think), with actions (Act) and with mindful awareness (Be).',
     'Gamutang pinagsasama ang tatlong uri ng kasanayan: sa iniisip (Isip), sa ginagawa (Kilos) at sa mulat na kamalayan (Malay).'], { k: 0 });
  G('think', 's1', [1], ['Think (cognitive skills)', 'Isip (cognitive)'],
    ['The cognitive part of CBT: teaching our thoughts to work for us instead of against us.',
     'Ang cognitive na bahagi ng CBT: sinasanay ang ating mga iniisip para makatulong sa atin, hindi makasama.'], { m: 'think', k: 0 });
  G('act', 's1', [1], ['Act (behavioral skills)', 'Kilos (behavioral)'],
    ['The behavioral part of CBT: practising the actions that move us toward what we want.',
     'Ang behavioral na bahagi ng CBT: sinasanay ang mga gawaing naglalapit sa atin sa gusto nating marating.'], { m: 'act', k: 0 });
  G('be', 's1', [1], ['Be (mindfulness skills)', 'Malay (mindfulness)'],
    ['The mindfulness part of CBT: opening up to this moment just as it is.',
     'Ang mindfulness na bahagi ng CBT: binubuksan ang sarili sa kasalukuyan, kung ano man ito ngayon.'], { m: 'be', k: 0 });
  G('collab', 's1', [1], ['Collaborative', 'Magkatuwang'],
    ['Therapist and patient work as a team. The therapist knows the method; the patient knows their own life best.',
     'Magkasama sa trabaho ang therapist at pasyente. Alam ng therapist ang paraan; ang pasyente ang pinakanakakakilala sa sarili niyang buhay.'], { k: 0 });
  G('skills', 's1', [1], ['Skills-based', 'Nakabatay sa kasanayan'],
    ['CBT teaches techniques to practise between sessions and to keep using after treatment ends.',
     'Nagtuturo ang CBT ng mga paraang sinasanay sa pagitan ng mga session at magagamit pa rin pagkatapos ng gamutan.'], { k: 0 });
  G('model', 's1', [2], ['The CBT model', 'Ang modelo ng CBT'],
    ['The idea that thoughts, feelings and actions are tied together, so a change in one moves the other two.',
     'Ang ideya na magkakaugnay ang iniisip, nararamdaman at ginagawa, kaya kapag nagbago ang isa, gumagalaw ang dalawa pa.'],
    { k: [['CBT model'], ['modelo ng CBT']] });
  G('goal', 's1', [3], ['Treatment goal', 'Layunin ng gamutan'],
    ['A clear picture of how life will look different after treatment. A good goal is personal, specific, rightsized and motivating.',
     'Malinaw na larawan kung ano ang magiging kaibahan ng buhay pagkatapos ng gamutan. Ang mahusay na layunin ay sarili ninyo, tiyak, tama ang laki at nakagaganyak.'], { k: 0 });
  G('rightsized', 's1', [3, 9], ['Rightsized', 'Tama ang laki'],
    ['Small enough to be doable, big enough to be worth the effort. A task that is too big gets broken into steps.',
     'Kayang gawin dahil hindi sobrang laki, pero sapat para ganahan. Hinahati sa mga hakbang ang gawaing sobrang laki.'],
    { k: [['rightsized'], ['tama ang laki', 'tama ba ang laki']] });

  /* ----- Think (pages 4 to 6) ----- */
  G('examine', 'think', [4, 17, 21], ['Examining thoughts', 'Pagsusuri ng iniisip'],
    ['Three steps: identify the thought, evaluate what supports it and what goes against it, and look for an alternative view.',
     'Tatlong hakbang: tukuyin ang iniisip, suriin kung ano ang sumusuporta at sumasalungat dito, at humanap ng ibang pananaw.'],
    { k: [['examining thoughts'], ['pagsusuri ng iniisip']] });
  G('alt', 'think', [4], ['Alternative view', 'Ibang pananaw'],
    ['Another way of seeing what happened, reached after weighing the evidence for and against the first thought.',
     'Ibang paraan ng pagtingin sa nangyari, na nabubuo pagkatapos timbangin ang patunay na pabor at salungat sa unang iniisip.'],
    { k: [['alternative view'], ['ibang pananaw']] });
  G('distortion', 'think', [5, 21, 22, 25], ['Cognitive distortion', 'Pagkakamali sa pag-iisip'],
    ['An error produced when the mind filters what happens. Naming the pattern makes the thought easier to question.',
     'Maling nabubuo kapag sinasala ng isip ang mga nangyayari. Kapag napangalanan ang pattern, mas madaling suriin ang iniisip.'],
    { k: [['cognitive distortion', 'cognitive distortions', 'distortions'], ['pagkakamali sa pag-iisip', 'mga pagkakamali sa pag-iisip']] });
  G('cat', 'think', [5, 21, 22], ['Catastrophizing', 'Pagpapalaki ng sakuna'],
    ['Taking a situation to be far worse than it is.', 'Itinuturing na mas malala ang sitwasyon kaysa totoo.']);
  G('should', 'think', [5, 25], ['Shoulding', 'Puro “dapat”'],
    ['Insisting that life must go the way we want.', 'Iginigiit na dapat mangyari ang gusto natin.'],
    { k: [['shoulding'], ['puro “dapat']] });
  G('fortune', 'think', [5, 22], ['Fortune telling', 'Panghuhula'],
    ['Believing we already know how the future will turn out.', 'Naniniwalang alam na natin ang mangyayari.']);
  G('mind', 'think', [5, 21], ['Mind reading', 'Pagbasa ng isip ng iba'],
    ['Being sure of what is in another person’s head.', 'Naniniwalang alam natin ang iniisip ng iba.']);
  G('bw', 'think', [5], ['Black-or-white thinking', 'Puti o itim lang'],
    ['Seeing only two extremes, with nothing in between.', 'Dalawang dulo lang ang nakikita, walang nasa gitna.']);
  G('person', 'think', [5, 21, 25], ['Personalization', 'Pag-ako sa lahat'],
    ['Taking something to be about us when it is not.', 'Inaakalang tungkol sa atin ang isang bagay kahit hindi.']);
  G('outsource', 'think', [5], ['Outsourcing happiness', 'Pag-asa ng saya sa iba'],
    ['Believing that our emotional well-being depends on things outside us.', 'Naniniwalang nakasalalay sa labas natin ang ating kapanatagan.']);
  G('emo', 'think', [5, 22, 25], ['Emotional reasoning', 'Damdamin ang batayan'],
    ['Treating a feeling as proof that something is true.', 'Ginagawang patunay ang nararamdaman na totoo ang isang bagay.']);
  G('discount', 'think', [5], ['Discounting the positive', 'Pagbalewala sa mabuti'],
    ['Brushing aside evidence that goes against a negative thought.', 'Isinasantabi ang patunay na sumasalungat sa negatibong iniisip.']);
  G('overgen', 'think', [5, 25], ['Overgeneralization', 'Paglalahat'],
    ['Assuming that one result applies everywhere and always.', 'Inaakalang ang isang nangyari ay totoo sa lahat at palagi.']);
  G('core', 'think', [6], ['Core belief', 'Ubod na paniniwala'],
    ['A deep belief about ourselves, other people or the world. Everyday negative thoughts grow from it and share its theme.',
     'Malalim na paniniwala tungkol sa sarili, sa ibang tao o sa mundo. Dito nanggagaling ang mga negatibong iniisip araw-araw, kaya iisa ang tema nila.'],
    { k: [['core belief', 'core beliefs'], ['ubod na paniniwala']] });
  G('leaves', 'think', [6], ['Leaves and roots', 'Dahon at ugat'],
    ['A picture of a tree for finding a core belief: what shows above the ground is what we think from day to day, and what feeds it from below is the belief itself.',
     'Larawan ng puno para mahanap ang ubod na paniniwala: ang nakikita sa itaas ay ang mga iniisip araw-araw, at ang nagpapakain dito mula sa ilalim ay ang mismong paniniwala.'], { k: 0 });

  /* ----- Act (pages 7 to 10) ----- */
  G('ba', 'act', [7, 8, 18], ['Behavioral activation', 'Behavioral activation'],
    ['Planning and doing activities that are enjoyable and important, step by step, to bring back energy and interest and ease depression.',
     'Pagpaplano at paggawa, hakbang-hakbang, ng mga gawaing nakasisiya at mahalaga para bumalik ang sigla at gana at gumaan ang depresyon.']);
  G('monitor', 'act', [7], ['Activity monitoring', 'Pagtatala ng ginagawa'],
    ['Logging what you do for about a week and rating each activity for enjoyment and importance, 0 to 10. It is the first step of behavioral activation.',
     'Pagsusulat ng ginagawa sa loob ng mga isang linggo at pagmamarka kung gaano kasaya at kahalaga ang bawat isa, 0 hanggang 10. Ito ang unang hakbang ng behavioral activation.'], { k: 0 });
  G('rewarding', 'act', [7, 9, 18], ['Rewarding activity', 'Gawaing may gantimpala'],
    ['An activity that scores high on enjoyment, importance or both, and fits what the person values.',
     'Gawaing mataas sa saya, sa halaga, o pareho, at tugma sa pinahahalagahan ng tao.'],
    { k: [['rewarding activity', 'rewarding activities'], ['gawaing may gantimpala']] });
  G('schedule', 'act', [8, 9], ['Scheduling', 'Pagtatakda sa kalendaryo'],
    ['Giving an activity a day and a time. A set time strengthens the commitment.',
     'Pagbibigay ng araw at oras sa isang gawain. Pinatitibay ng takdang oras ang pangako sa sarili.'], { k: 0 });
  G('follow', 'act', [9], ['Follow-through', 'Pagtuloy sa plano'],
    ['Actually doing what was agreed on. Six questions help: is it rewarding, rightsized and on my calendar, are my thoughts helping, is my attention on one thing, does someone else know?',
     'Ang totoong paggawa ng napagkasunduan. Anim na tanong ang tumutulong: may gantimpala ba, tama ba ang laki, nasa kalendaryo ba, nakatutulong ba ang iniisip ko, nakatutok ba ako, may ibang nakaaalam ba?'], { k: 0 });
  G('accountable', 'act', [9], ['Accountability', 'Pananagutan'],
    ['Telling someone else about a plan, which helps us keep promises to ourselves.',
     'Pagsasabi ng plano sa ibang tao, kaya mas natutupad natin ang pangako sa sarili.'], { k: 0 });
  G('exposure', 'act', [10, 21, 22, 24], ['Exposure', 'Exposure'],
    ['Facing what we fear, on purpose and step by step, so that excessive fear shrinks. Four principles guide it.',
     'Sadya at unti-unting pagharap sa kinatatakutan para lumiit ang sobrang takot. Apat na prinsipyo ang gumagabay rito.'],
    { k: [['exposure', 'exposures'], ['exposure']] });
  G('deliberate', 'act', [10], ['Deliberate', 'Sadya'],
    ['First exposure principle: the exposure is planned, not left to chance.',
     'Unang prinsipyo ng exposure: pinaplano ang pagharap, hindi hinihintay na magkataon.'], { k: 0 });
  G('progressive', 'act', [10], ['Progressive', 'Paunti-unti'],
    ['Second exposure principle: begin with easier steps and climb one at a time.',
     'Ikalawang prinsipyo ng exposure: magsimula sa mas madali at umakyat nang paisa-isang hakbang.'], { k: 0 });
  G('sustained', 'act', [10], ['Sustained', 'Pinatatagal'],
    ['Third exposure principle: stay long enough for new learning to happen.',
     'Ikatlong prinsipyo ng exposure: manatili nang sapat ang tagal para may bagong matutuhan ang isip.'], { k: 0 });
  G('repeated', 'act', [10], ['Repeated', 'Inuulit'],
    ['Fourth exposure principle: do it many times. The fear weakens with each round.',
     'Ikaapat na prinsipyo ng exposure: gawin nang maraming beses. Humihina ang takot sa bawat pagkakataon.'], { k: 0 });
  G('ladder', 'act', [10, 21, 22], ['Exposure ladder', 'Hagdan ng exposure'],
    ['A list of feared situations arranged from easier to harder, faced one step at a time.',
     'Listahan ng mga kinatatakutang sitwasyon na nakaayos mula madali hanggang mahirap, hinaharap nang isa-isa.']);

  /* ----- Be (pages 11 to 15) ----- */
  G('mindfulness', 'be', [11, 12, 13], ['Mindfulness', 'Mindfulness'],
    ['A simple, well-studied way to train the mind. It has two parts: present focus and open-hearted acceptance.',
     'Isang simple at napag-aralang paraan ng pagsasanay sa isip. Dalawa ang bahagi nito: tuon sa kasalukuyan at bukás-loob na pagtanggap.'], { k: 0 });
  G('present', 'be', [11, 12, 17, 19], ['Present focus', 'Tuon sa kasalukuyan'],
    ['Being fully here, in this moment. It works against going over the past, worrying about the future and missing our own life as it happens.',
     'Buong narito tayo, sa sandaling ito. Sinasalungat nito ang paulit-ulit na pagbabalik sa nakaraan, pag-aalala sa hinaharap at hindi pagdanas ng sariling buhay habang nangyayari ito.']);
  G('accept', 'be', [11, 12, 17], ['Open-hearted acceptance', 'Bukás-loob na pagtanggap'],
    ['Letting reality be what it is. It does not mean liking a problem or ignoring it: we can see plainly that the road is flooded and still take another way.',
     'Hinahayaan ang realidad kung ano ito. Hindi ito pagkagusto o pagbalewala sa problema: alam nating baha ang daan at humahanap pa rin tayo ng ibang madadaanan.'],
    { k: [['open-hearted acceptance', 'mindful acceptance'], ['bukás-loob na pagtanggap', 'mulat na pagtanggap']] });
  G('formal', 'be', [11], ['Formal practice', 'Pormal na pagsasanay'],
    ['Mindfulness practice done at a set-aside time, such as meditation, yoga or tai chi.',
     'Pagsasanay ng mindfulness na may takdang oras, gaya ng meditation, yoga o tai chi.'],
    { k: [['formal practice', 'formal practices'], ['pormal na pagsasanay']] });
  G('inaction', 'be', [11, 13], ['Mindfulness in action', 'Mindfulness habang kumikilos'],
    ['Bringing presence and acceptance into whatever we are already doing. Any activity is a chance to practise.',
     'Pagdadala ng pagiging naririto at pagtanggap sa anumang ginagawa na natin. Anumang gawain ay pagkakataong magsanay.']);
  G('awareness', 'be', [13], ['Awareness', 'Kamalayan'],
    ['Noticing what is happening inside and outside: sights, sounds, smells, body sensations and emotions.',
     'Pagpansin sa nangyayari sa loob at labas: nakikita, naririnig, naaamoy, pakiramdam ng katawan at emosyon.'], { k: 0 });
  G('receptive', 'be', [13], ['Receptivity', 'Pagiging bukás'],
    ['Receiving what happens without sorting it into good or bad.',
     'Pagtanggap sa nangyayari nang hindi hinahati sa mabuti o masama.'], { k: 0 });
  G('lettinggo', 'be', [13], ['Letting go', 'Pagbitaw'],
    ['Releasing the pull to hold on to pleasant moments and push away unpleasant ones.',
     'Pagbitaw sa hilang kumapit sa masarap at itaboy ang hindi masarap.'], { k: 0 });
  G('meditation', 'be', [14], ['Meditation', 'Meditation'],
    ['A simple practice that repeats one small cycle: set an intention to focus, lose focus, notice where the mind went, and begin again.',
     'Simpleng pagsasanay na inuulit ang isang maliit na ikot: magpasyang tumutok, mawala sa tuon, mapansin kung saan napunta ang isip, at magsimula ulit.'], { k: 0 });
  G('observer', 'be', [15, 25], ['The Observer', 'Ang Tagamasid'],
    ['The part of us that watches sensations, thoughts and emotions without being defined by them. Watching from that seat brings less reactivity and greater choice.',
     'Ang bahagi nating nagmamasid sa pakiramdam ng katawan, iniisip at emosyon nang hindi itinatakda ng mga ito. Mula sa upuang iyon, hindi tayo agad nadadala at mas malawak ang pagpili.'],
    { k: [['the Observer', 'Observer'], ['Tagamasid']] });
  G('reactivity', 'be', [15], ['Less reactivity', 'Hindi agad nadadala'],
    ['Hard thoughts, feelings and pain weigh less when seen from a small distance.',
     'Mas kaunti ang pahirap ng mabibigat na iniisip, damdamin at maging sakit kapag tinitingnan mula sa kaunting layo.'], { k: 0 });
  G('choice', 'be', [15], ['Greater choice', 'Mas malawak na pagpili'],
    ['With a little space between us and our experience, the next step is ours to decide instead of automatic.',
     'Kapag may kaunting puwang sa pagitan natin at ng ating karanasan, tayo ang nagpapasya sa susunod na hakbang sa halip na basta mag-react.'], { k: 0 });

  /* ----- Applying Think, Act, Be (pages 16 to 27) ----- */
  G('stress', 's2', [16, 17], ['Stress', 'Stress'],
    ['A demand on our resources. The response shows up in the mind, the body, our behavior and our emotions.',
     'Hinihingi sa ating lakas at kakayahan. Lumalabas ang tugon sa isip, katawan, kilos at emosyon.'], { k: 0 });
  G('mindbody', 's2', [17], ['Mind-body exercises', 'Mga ehersisyong isip-katawan'],
    ['Practices that settle body and mind together: yoga, meditation, progressive muscle relaxation, slow breathing and tai chi.',
     'Mga pagsasanay na sabay na nagpapahupa sa katawan at isip: yoga, meditation, progressive muscle relaxation, mabagal na paghinga at tai chi.'], { m: 'be', k: 0 });
  G('depression', 's2', [18], ['Depression', 'Depresyon'],
    ['A condition that touches more than mood: thinking, energy, appetite, sleep and interest are affected too.',
     'Kondisyong hindi lang damdamin ang apektado: pati pag-iisip, lakas, gana sa pagkain, tulog at interes.'], { k: 0 });
  G('worry', 's2', [19], ['Worry', 'Pag-aalala'],
    ['The mind’s attempt to keep things safe by running through every way they could go badly.',
     'Pagsisikap ng isip na matiyak na magiging maayos ang lahat sa pamamagitan ng pag-iisip ng lahat ng puwedeng magkamali.'], { k: 0 });
  G('control', 's2', [19], ['False sense of control', 'Huwad na pakiramdam ng kontrol'],
    ['The feeling that worrying is doing something about what we cannot fully control. Letting it go frees effort for the part that is in our hands.',
     'Ang pakiramdam na may ginagawa tayo kapag nag-aalala sa hindi natin lubos na kontrolado. Kapag binitawan ito, naibubuhos ang pagsisikap sa bahaging nasa kamay natin.'], { m: 'think' });
  G('uncertainty', 's2', [19, 20, 26], ['Embracing uncertainty', 'Pagyakap sa kawalang-katiyakan'],
    ['Being willing not to know how things will turn out, so we can put down the fight to control them.',
     'Kahandaang hindi malaman kung paano lalabas ang mga bagay, para matigil ang pagpipilit na kontrolin ang hindi makokontrol.'],
    { m: 'be', k: [['embrace uncertainty', 'embracing uncertainty'], ['kawalang-katiyakan']] });
  G('procrastination', 's2', [20], ['Procrastination', 'Pagpapaliban'],
    ['Putting a task off. Two fears drive it: “it is going to be unpleasant” and “I am going to do a bad job”.',
     'Pagpapaliban ng gawain. Dalawang takot ang dahilan: “hindi ito magiging kaaya-aya” at “papangit ang gawa ko”.'], { k: 0 });
  G('permission', 's2', [20], ['Permission-giving thoughts', 'Mga iniisip na nagpapahintulot'],
    ['Thoughts that excuse putting a task off, such as “I will start once I am in the mood.”',
     'Mga iniisip na nagbibigay-dahilan sa pagpapaliban, gaya ng “Gagawin ko kapag ganado na ako.”'], { m: 'think' });
  G('discomfort', 's2', [20, 21], ['Accepting discomfort', 'Pagtanggap sa hindi komportable'],
    ['Doing what matters while an unpleasant feeling is still there, instead of waiting for it to leave first.',
     'Paggawa ng mahalaga kahit naroon pa ang hindi kaaya-ayang pakiramdam, sa halip na hintaying mawala muna ito.'], { m: 'be', k: 0 });
  G('social', 's2', [21], ['Social anxiety', 'Kaba sa pakikisalamuha'],
    ['Anxiety that comes when we fear embarrassing ourselves or being judged badly by others.',
     'Kabang dumarating kapag takot tayong mapahiya o husgahan nang masama ng iba.'], { k: 0 });
  G('outward', 's2', [21], ['Outward attention', 'Atensiyon sa labas'],
    ['Attending to the other person and the conversation instead of how we are coming across, which only raises the anxiety.',
     'Pagtuon sa kausap at sa usapan sa halip na sa hitsura natin sa iba, na lalo lang nagpapakaba.'], { m: 'be', k: 0 });
  G('trigger', 's2', [21, 25, 27], ['Trigger', 'Nag-uudyok'],
    ['A situation that is likely to set off a problem. Knowing our triggers lets us plan which skills to use.',
     'Sitwasyong malamang magpasimula ng problema. Kapag kilala natin ang mga nag-uudyok, napaplano kung aling kasanayan ang gagamitin.'], { k: 0 });
  G('panic', 's2', [22], ['Panic', 'Panic'],
    ['Fear that races ahead of us in both mind and body, set off by the body’s own alarm response.',
     'Reaksiyon ng takot ng isip at katawan na tuloy-tuloy na lumalakas, dala ng sariling alarma ng katawan.'], { k: 0 });
  G('fff', 's2', [22], ['Fight, flight or freeze', 'Lumaban, tumakas o manigas'],
    ['The body’s automatic alarm response, run by the sympathetic nervous system. It is what drives panic.',
     'Ang kusang alarma ng katawan, na pinatatakbo ng sympathetic nervous system. Ito ang nagtutulak sa panic.'],
    { k: [['fight, flight or freeze'], ['lumaban, tumakas o manigas']] });
  G('sensations', 's2', [22], ['Facing body sensations', 'Pagharap sa pakiramdam ng katawan'],
    ['Using the exposure principles with feared sensations, such as a racing heart, instead of avoiding them.',
     'Paggamit ng mga prinsipyo ng exposure sa mga kinatatakutang pakiramdam, gaya ng mabilis na tibok ng puso, sa halip na iwasan ang mga ito.'], { m: 'act', k: 0 });
  G('breathing', 's2', [22, 23, 19], ['Slow, relaxed breathing', 'Mabagal at maluwag na paghinga'],
    ['In for a count of 4, out for a count of 6. After trauma it is done for three to five minutes to settle an over-alert body. In panic it helps the person stay in the situation; it is not there to prevent the attack.',
     'Papasok sa bilang na 4, palabas sa bilang na 6. Pagkatapos ng trauma, ginagawa ito nang tatlo hanggang limang minuto para humupa ang sobrang alertong katawan. Sa panic, tumutulong itong manatili sa sitwasyon; hindi ito para pigilan ang atake.'],
    { m: 'be', k: [['slow, relaxed breathing', 'slow breathing'], ['mabagal at maluwag na paghinga', 'mabagal na paghinga']] });
  G('ptsd', 's2', [23], ['PTSD (post-traumatic stress disorder)', 'PTSD (post-traumatic stress disorder)'],
    ['Lasting effects of trauma: intrusive re-experiencing, avoiding reminders, physical over-arousal, negative mood and negative thoughts.',
     'Pangmatagalang epekto ng trauma: kusang pagbabalik ng alaala, pag-iwas sa mga nagpapaalala, sobrang alerto ang katawan, mabigat na damdamin at negatibong iniisip.'], { k: 0 });
  G('reexp', 's2', [23], ['Intrusive re-experiencing', 'Kusang pagbabalik ng alaala'],
    ['The trauma memory coming back uninvited. Revisiting the memory on purpose is the approach aimed at it.',
     'Pagbabalik ng alaala ng trauma nang hindi sinasadya. Ang sadyang pagbalik sa alaala ang paraang para dito.'],
    { k: [['re-experiencing'], ['kusang pagbabalik ng alaala']] });
  G('avoidance', 's2', [23, 24, 20], ['Avoidance', 'Pag-iwas'],
    ['Staying away from what we fear. It brings relief now, but it keeps the fear going and becomes a habit.',
     'Paglayo sa kinatatakutan. Gumagaan ang pakiramdam sa ngayon, pero napapanatili nito ang takot at nagiging ugali.'], { k: 0 });
  G('arousal', 's2', [23], ['Physical over-arousal', 'Sobrang alerto ang katawan'],
    ['The body staying on high alert after trauma. Slow, relaxed breathing is the approach aimed at it.',
     'Nananatiling nakaalerto ang katawan pagkatapos ng trauma. Mabagal at maluwag na paghinga ang paraang para dito.'],
    { k: [['over-arousal'], ['sobrang alerto ng katawan', 'sobrang alerto ang katawan']] });
  G('imaginal', 's2', [23], ['Imaginal exposure', 'Imaginal exposure'],
    ['Going back to the trauma memory by saying it aloud or putting it on paper. The more directly it is faced, the less frightening it becomes.',
     'Pagbalik sa alaala ng trauma sa pamamagitan ng pagkukuwento o pagsusulat nito. Nababawasan ang takot kapag hinarap nang tuwiran ang alaala.'], { m: 'act' });
  G('ocd', 's2', [24], ['OCD (obsessive-compulsive disorder)', 'OCD (obsessive-compulsive disorder)'],
    ['A condition kept going by a cycle of obsessions and compulsions. Treatment removes avoidance and prevents compulsions.',
     'Kondisyong nagpapatuloy dahil sa ikot ng obsession at compulsion. Inaalis ng gamutan ang pag-iwas at pinipigilan ang compulsion.'], { k: 0 });
  G('obsession', 's2', [24], ['Obsession', 'Obsession'],
    ['A distressing fear or thought that pushes into the mind uninvited.',
     'Nakababagabag na takot o iniisip na kusang pumapasok sa isip.'],
    { k: [['obsession', 'obsessions'], ['obsession']] });
  G('compulsion', 's2', [24], ['Compulsion', 'Compulsion'],
    ['A thought or action done to neutralize an obsession. It brings brief relief and keeps the cycle going.',
     'Iniisip o ginagawa para pawiin ang obsession. Saglit na gumagaan ang pakiramdam, pero napapatuloy nito ang ikot.'],
    { k: [['compulsion', 'compulsions'], ['compulsion']] });
  G('prevent', 's2', [24], ['Preventing compulsions', 'Pagpigil sa compulsion'],
    ['Meeting the trigger and leaving the usual ritual undone, so the brain learns that anxiety falls by itself and that the ritual is not needed to prevent harm.',
     'Pagharap sa nag-uudyok nang hindi ginagawa ang nakasanayang ritwal, para matutuhan ng utak na kusang bumababa ang kaba at hindi kailangan ang ritwal para maiwasan ang kapahamakan.'], { m: 'act', k: 0 });
  G('anger', 's2', [25], ['Problematic anger', 'Galit na nagiging problema'],
    ['Anger that comes out in ways we regret. It unfolds in three parts: an activating event, the experience of anger and the expression of anger.',
     'Galit na lumalabas sa paraang pinagsisisihan natin. Tatlo ang bahagi ng takbo nito: ang nangyari, ang pagdanas ng galit at ang paglabas ng galit.'], { k: 0 });
  G('activating', 's2', [25], ['Activating event', 'Nangyari (ang nag-udyok)'],
    ['What set the anger off. It is the first part of an episode of anger.',
     'Ang nagpasimula ng galit. Ito ang unang bahagi ng isang pangyayari ng galit.'], { k: [['activating event'], []] });
  G('experience', 's2', [25], ['Experience of anger', 'Pagdanas ng galit'],
    ['What happens inside: thoughts, feelings and physical sensations, each feeding the others.',
     'Ang nangyayari sa loob: iniisip, nararamdaman at pakiramdam ng katawan, na nagpapalakas sa isa’t isa.'], { k: 0 });
  G('expression', 's2', [25], ['Expression of anger', 'Paglabas ng galit'],
    ['What we say and do once the feeling is there. The tools aim to make this a choice.',
     'Ang sinasabi at ginagawa natin kapag naroon na ang damdamin. Layunin ng mga panlaban na maging pagpili ito.'], { k: 0 });
  G('assert', 's2', [25], ['Asserting yourself', 'Pagsasabi ng kailangan'],
    ['Saying plainly what you need early, before the anger builds.',
     'Malinaw at maagang pagpapaalam ng gusto ninyong mangyari, bago pa lumaki ang galit.'], { m: 'act', k: 0 });
  G('insomnia', 's2', [26], ['Insomnia', 'Insomnia'],
    ['A steady difficulty falling asleep or staying asleep.',
     'Palagiang hirap makatulog o manatiling tulog.'], { k: 0 });
  G('timeinbed', 's2', [26], ['Time in bed', 'Oras sa higaan'],
    ['How long a person is lying down for the night, asleep or not. It works best when matched to the amount actually slept on an average night.',
     'Kung gaano katagal nakahiga ang tao sa gabi, tulog man o gising. Pinakamainam kapag tapat ito sa karaniwang haba ng totoong tulog.'], { m: 'act', k: 0 });
  G('bedsleep', 's2', [26], ['Bed-sleep link', 'Ugnayan ng higaan at tulog'],
    ['What the brain learns to expect when we lie down. Leaving the bedroom on a wakeful night keeps it from expecting to be awake and frustrated there.',
     'Ang natututuhang asahan ng utak kapag humihiga tayo. Kapag lumalabas ng kuwarto habang gising pa, hindi nito natututuhang asahan ang pagkagising at inis doon.'],
    { m: 'act', k: [['link between bed and sleep'], ['ugnayan ng higaan at tulog']] });
  G('hygiene', 's2', [26], ['Sleep hygiene', 'Mabuting gawi sa pagtulog'],
    ['Everyday habits that support sleep: no caffeine late in the day, regular exercise, a quiet, cool, dark room, and no alcohol as a sleep aid.',
     'Mga pang-araw-araw na gawing sumusuporta sa tulog: walang caffeine sa hapon at gabi, regular na ehersisyo, tahimik, malamig at madilim na kuwarto, at hindi ginagawang pampatulog ang alak.'], { m: 'act' });
  G('winddown', 's2', [26], ['Winding down', 'Pagpapahupa bago matulog'],
    ['Doing something relaxing for the last 30 to 60 minutes of the evening.',
     'Paggawa ng nakapagpapahinga sa huling 30 hanggang 60 minuto ng gabi.'], { m: 'act', k: 0 });
  G('effort', 's2', [26], ['Releasing effort', 'Pagbitaw sa pagpupumilit'],
    ['Letting sleep arrive when it arrives. Sleep is not something we do, so there is nothing to push.',
     'Paghayaang dumating ang tulog sa sarili nitong oras. Hindi ito isang bagay na ginagawa, kaya walang dapat itulak.'], { m: 'be', k: 0 });
  G('gains', 's2', [27], ['Maintaining gains', 'Pagpapanatili ng naabot'],
    ['Keeping the progress made in treatment by continuing to practise, with a plan in five parts: triggering situations, helpful thinking, actions toward goals, mindfulness practices and when to reach out for help.',
     'Pag-iingat sa naabot sa gamutan sa pamamagitan ng tuloy na pagsasanay, na may planong lima ang bahagi: mga sitwasyong nag-uudyok, nakatutulong na pag-iisip, mga kilos papunta sa layunin, mga pagsasanay ng mindfulness at kailan hihingi ng tulong.'], { k: 0 });

  window.CBT_GLOSSARY = list;
})();
