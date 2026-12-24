/* CBT Session Guide: fill-in worksheets. Layouts are original to this app; the exercises follow the
   client pages of The CBT Flip Chart (Gillihan, 2021). Text pairs: ["English", "Tagalog"] (Tagalog = approved by Dr. Navarro (24 Dec 2026)).
   Field types: text, area, list (n numbered lines), table (cols + rows), pick (choose from options).
   Column types: text, num (min/max), sel (options). */
window.CBT_WORKSHEETS = [
  {
    id: "model", pages: [2], title: ["My CBT model", "Ang aking modelo ng CBT"],
    intro: ["Take one recent situation and trace how thought, feeling and action fed one another.", "Kumuha ng isang kamakailang pangyayari at tingnan kung paano nagpalakasan ang iniisip, nararamdaman at ginagawa."],
    fields: [
      { id: "event", type: "area", label: ["What happened", "Ano ang nangyari"] },
      { id: "thought", type: "text", label: ["Thought", "Iniisip"] },
      { id: "feeling", type: "text", label: ["Feeling", "Nararamdaman"] },
      { id: "action", type: "text", label: ["Action", "Ginawa"] },
      { id: "tf", type: "text", label: ["Thought to feeling", "Isip papuntang damdamin"] },
      { id: "ft", type: "text", label: ["Feeling to thought", "Damdamin papuntang isip"] },
      { id: "ta", type: "text", label: ["Thought to action", "Isip papuntang kilos"] },
      { id: "at", type: "text", label: ["Action to thought", "Kilos papuntang isip"] },
      { id: "fa", type: "text", label: ["Feeling to action", "Damdamin papuntang kilos"] },
      { id: "af", type: "text", label: ["Action to feeling", "Kilos papuntang damdamin"] }
    ]
  },
  {
    id: "goals", pages: [3], title: ["My goals", "Ang aking mga layunin"],
    intro: ["How, exactly, will your life look different after treatment? Write up to five goals.", "Sa anong mga tiyak na paraan mag-iiba ang buhay pagkatapos ng gamutan? Sumulat ng hanggang limang layunin."],
    fields: [
      { id: "goals", type: "table", rows: 5, label: ["Goals", "Mga layunin"], cols: [
        { id: "goal", type: "text", wide: true, label: ["Goal", "Layunin"] },
        { id: "area", type: "sel", label: ["Area of life", "Bahagi ng buhay"], opts: [
          ["Relationships", "Mga relasyon"], ["Work or school", "Trabaho o pag-aaral"], ["Physical health", "Kalusugan ng katawan"],
          ["Spirituality", "Espirituwalidad"], ["Daily tasks", "Pang-araw-araw na gawain"], ["Leisure", "Libangan"]
        ] }
      ] }
    ]
  },
  {
    id: "thoughts", pages: [4], title: ["Examining a thought", "Pagsusuri ng isang iniisip"],
    intro: ["Catch it, check it, and look for another view.", "Hulihin, suriin, at humanap ng ibang pananaw."],
    fields: [
      { id: "event", type: "text", label: ["1. What happened", "1. Ano ang nangyari"] },
      { id: "thought", type: "text", label: ["Thought", "Iniisip"] },
      { id: "feeling", type: "text", label: ["Feeling", "Nararamdaman"] },
      { id: "action", type: "text", label: ["Action", "Ginawa"] },
      { id: "evaluate", type: "area", label: ["2. Is it completely true? What supports it? What goes against it?", "2. Buong-buo bang totoo? Ano ang sumusuporta? Ano ang sumasalungat?"] },
      { id: "alt", type: "area", label: ["3. Another way of seeing it", "3. Ibang paraan ng pagtingin"] }
    ]
  },
  {
    id: "distortion", pages: [5], title: ["Spot the pattern", "Tukuyin ang uri ng pagkakamali"],
    intro: ["Write one thought, then choose the patterns that might fit. More than one can apply.", "Sumulat ng isang iniisip, saka piliin ang mga uring puwedeng tugma. Puwedeng higit sa isa."],
    fields: [
      { id: "thought", type: "area", label: ["Thought", "Iniisip"] },
      { id: "pattern", type: "pick", label: ["Possible pattern", "Posibleng uri"], opts: [
        ["Catastrophizing", "Pagpapalaki ng sakuna"], ["Shoulding", "Puro “dapat”"], ["Fortune telling", "Panghuhula"],
        ["Mind reading", "Pagbasa ng isip ng iba"], ["Black-or-white thinking", "Puti o itim lang"], ["Personalization", "Pag-ako sa lahat"],
        ["Outsourcing happiness", "Pag-asa ng saya sa iba"], ["Emotional reasoning", "Damdamin ang batayan"],
        ["Discounting the positive", "Pagbalewala sa mabuti"], ["Overgeneralization", "Paglalahat"]
      ] }
    ]
  },
  {
    id: "core", pages: [6], title: ["Leaves and roots", "Dahon at ugat"],
    intro: ["Collect five negative thoughts, then look for what they have in common.", "Mag-ipon ng limang negatibong iniisip, saka hanapin ang magkakatulad sa mga ito."],
    fields: [
      { id: "leaves", type: "list", n: 5, label: ["Thoughts (the leaves)", "Mga iniisip (mga dahon)"] },
      { id: "root", type: "area", label: ["Core belief (the root)", "Ubod na paniniwala (ang ugat)"] }
    ]
  },
  {
    id: "ba", pages: [7, 8], title: ["Behavioral activation plan", "Plano ng behavioral activation"],
    intro: ["Five steps, from logging the day to scheduling the first activities.", "Limang hakbang, mula sa pagtatala ng araw hanggang sa pagtatakda ng mga unang gawain."],
    fields: [
      { id: "log", type: "table", rows: 6, label: ["1. Monitor daily activities", "1. Itala ang ginagawa araw-araw"], cols: [
        { id: "time", type: "text", label: ["Time", "Oras"] },
        { id: "act", type: "text", wide: true, label: ["Activity", "Gawain"] },
        { id: "enjoy", type: "num", min: 0, max: 10, label: ["Enjoyment 0–10", "Saya 0–10"] },
        { id: "imp", type: "num", min: 0, max: 10, label: ["Importance 0–10", "Halaga 0–10"] }
      ] },
      { id: "reward", type: "table", rows: 8, label: ["2 and 3. Rewarding activities and their difficulty", "2 at 3. Mga gawaing may gantimpala at ang hirap ng mga ito"], cols: [
        { id: "act", type: "text", wide: true, label: ["Activity", "Gawain"] },
        { id: "diff", type: "sel", label: ["Difficulty", "Hirap"], opts: [["Easy", "Madali"], ["Moderate", "Katamtaman"], ["Hard", "Mahirap"]] }
      ] },
      { id: "first", type: "list", n: 6, label: ["4. Activities to do first", "4. Mga gawaing uunahin"] },
      { id: "week", type: "table", fixed: [["Monday", "Lunes"], ["Tuesday", "Martes"], ["Wednesday", "Miyerkoles"], ["Thursday", "Huwebes"], ["Friday", "Biyernes"], ["Saturday", "Sabado"], ["Sunday", "Linggo"]],
        label: ["5. Schedule for the week", "5. Iskedyul sa linggong ito"], cols: [
        { id: "plan", type: "text", wide: true, label: ["Activity and time", "Gawain at oras"] },
        { id: "done", type: "sel", label: ["Done?", "Nagawa?"], opts: [["Yes", "Oo"], ["Partly", "Bahagya"], ["Not yet", "Hindi pa"]] }
      ] }
    ]
  },
  {
    id: "exposure", pages: [10, 21, 22], title: ["Exposure ladder", "Hagdan ng exposure"],
    intro: ["List ways to face the fear and rate each from 0 (easy) to 10 (hardest). Leave out anything truly dangerous.", "Ilista ang mga paraan ng pagharap sa takot at lagyan ang bawat isa ng 0 (madali) hanggang 10 (pinakamahirap). Huwag isama ang talagang mapanganib."],
    fields: [
      { id: "fear", type: "text", label: ["The fear I am working on", "Ang takot na hinaharap ko"] },
      { id: "ladder", type: "table", rows: 8, sortBy: "diff", label: ["Ways to face it", "Mga paraan ng pagharap"], cols: [
        { id: "act", type: "text", wide: true, label: ["Activity", "Gawain"] },
        { id: "diff", type: "num", min: 0, max: 10, label: ["Difficulty 0–10", "Hirap 0–10"] }
      ] }
    ]
  },
  {
    id: "mindful", pages: [13], title: ["Activities for mindful presence", "Mga gawain para sa mulat na pagdalo"],
    intro: ["Choose everyday activities to practise with. Pick one or two for each day.", "Pumili ng mga pang-araw-araw na gawaing pagsasanayan. Pumili ng isa o dalawa sa bawat araw."],
    fields: [
      { id: "acts", type: "list", n: 9, label: ["My activities", "Ang aking mga gawain"] }
    ]
  },
  {
    id: "anger", pages: [25], title: ["Mapping an episode of anger", "Pagmamapa ng isang pangyayari ng galit"],
    intro: ["Follow one episode from what set it off to how it came out.", "Sundan ang isang pangyayari mula sa nag-udyok hanggang sa paglabas ng galit."],
    fields: [
      { id: "event", type: "area", label: ["Activating event", "Nangyari"] },
      { id: "thoughts", type: "text", label: ["Thoughts", "Iniisip"] },
      { id: "feelings", type: "text", label: ["Feelings", "Nararamdaman"] },
      { id: "body", type: "text", label: ["Physical sensations", "Pakiramdam ng katawan"] },
      { id: "expr", type: "area", label: ["Expression of anger: what I said and did", "Paglabas ng galit: ang sinabi at ginawa ko"] },
      { id: "next", type: "area", label: ["Where I could step in next time, and with which tool", "Saan ako makapapasok sa susunod, at gamit ang aling panlaban"] }
    ]
  },
  {
    id: "gains", pages: [27], title: ["My plan for maintaining gains", "Ang aking plano para mapanatili ang naabot"],
    intro: ["A one-page plan to take home.", "Isang pahinang planong maiuuwi."],
    fields: [
      { id: "triggers", type: "list", n: 2, label: ["Triggering situations", "Mga sitwasyong nag-uudyok"] },
      { id: "think", type: "list", n: 3, m: "think", label: ["Helpful ways of thinking", "Mga nakatutulong na pag-iisip"] },
      { id: "act", type: "list", n: 3, m: "act", label: ["Actions that move me toward my goals", "Mga kilos na naglalapit sa aking layunin"] },
      { id: "be", type: "list", n: 3, m: "be", label: ["Favorite mindfulness practices", "Mga paboritong pagsasanay ng mindfulness"] },
      { id: "help", type: "list", n: 2, label: ["When to reach out for help", "Kailan hihingi ng tulong"] }
    ]
  }
];
