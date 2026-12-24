/* In-session tools (1.2.0): text for the breathing pacer, meditation timer, sleep diary and session planner.
   Every text is a pair ["English", "Tagalog"]. Wording is this app's own. Tagalog is approved by Dr. Navarro (24 Dec 2026).
   `pages` = the flip chart pages that link to the tool. Notes marked `therapist` are app-added notes for the therapist. */
window.CBT_TOOLS = {
  breathe: {
    icon: 'loop', pages: [19, 22, 23],
    title: ["Breathing pacer", "Gabay sa paghinga"],
    intro: ["Slow, relaxed breathing: in for 4, out for 6. Follow the circle.", "Mabagal at maluwag na paghinga: 4 na bilang papasok, 6 na bilang palabas. Sundan ang bilog."],
    ready: ["Ready when you are", "Handa kapag handa na kayo"],
    inn: ["Breathe in", "Hinga papasok"],
    out: ["Breathe out", "Hinga palabas"],
    done: ["Well done. Let your breathing go back to normal.", "Magaling. Hayaang bumalik sa karaniwan ang paghinga."],
    how: [
      ["Sit comfortably, with your shoulders loose.", "Umupo nang komportable, maluwag ang balikat."],
      ["Breathe in gently through the nose as the circle grows.", "Huminga nang marahan sa ilong habang lumalaki ang bilog."],
      ["Breathe out slowly as the circle shrinks. The out-breath is longer.", "Huminga palabas nang dahan-dahan habang lumiliit ang bilog. Mas mahaba ang hingang palabas."],
      ["Breathe softly. There is no need for big, deep breaths.", "Banayad lang ang paghinga. Hindi kailangang malalim na malalim."]
    ],
    therapist: ["Note for the therapist: practise this first when the patient is calm. If the patient feels light-headed or more anxious, stop and let the breathing return to normal. In panic work this is a way to settle the body, not a way to escape sensations.", "Paalala sa therapist: sanayin muna ito habang kalmado ang pasyente. Kapag nahilo o lalong kinabahan ang pasyente, itigil at hayaang bumalik sa karaniwan ang paghinga. Sa panic, paraan ito para humupa ang katawan, hindi para takasan ang pakiramdam."]
  },
  timer: {
    icon: 'clock', pages: [14],
    title: ["Meditation timer", "Timer para sa meditation"],
    intro: ["A quiet timer for sitting practice. A soft bell marks the start and the end.", "Tahimik na timer para sa pag-upo. May mahinang tunog sa simula at sa dulo."],
    cycle: [
      ["Set an intention to focus", "Magpasyang tumutok"],
      ["Lose focus", "Mawala sa tuon"],
      ["Notice where the mind went", "Mapansin kung saan napunta ang isip"],
      ["Gently come back", "Dahan-dahang bumalik"]
    ],
    cycleH: ["The cycle you are practising", "Ang ikot na sinasanay ninyo"],
    done: ["Practice complete. Each time you came back, you were practising.", "Tapos na ang pagsasanay. Sa bawat pagbalik, nagsasanay kayo."],
    therapist: ["Note for the therapist: start short (three minutes) and read the guided practice on page 14 aloud for the first sitting. A wandering mind is the practice, not a failure.", "Paalala sa therapist: magsimula sa maikli (tatlong minuto) at basahin nang malakas ang gabay sa pahina 14 sa unang pag-upo. Ang paggala ng isip ay bahagi ng pagsasanay, hindi kabiguan."]
  },
  sleep: {
    icon: 'calendar', pages: [26],
    title: ["Sleep diary", "Talaan ng tulog"],
    intro: ["Fill this in each morning for one to two weeks. It shows how much time is spent in bed and how much of it is sleep.", "Sagutan ito tuwing umaga sa loob ng isa hanggang dalawang linggo. Makikita rito kung gaano katagal sa higaan at kung gaano katagal ang talagang tulog."],
    f: {
      d: ["Morning of (date)", "Umaga ng (petsa)"],
      b: ["Time I got into bed", "Oras na humiga ako"],
      l: ["Minutes to fall asleep", "Ilang minuto bago nakatulog"],
      w: ["Minutes awake during the night", "Ilang minutong gising sa gitna ng gabi"],
      k: ["Time I woke up for the day", "Oras na nagising na ako nang tuluyan"],
      o: ["Time I got out of bed", "Oras na bumangon ako"],
      q: ["Quality of sleep (1 poor to 5 very good)", "Kalidad ng tulog (1 hindi maganda hanggang 5 napakaganda)"]
    },
    cols: {
      d: ["Date", "Petsa"], tib: ["In bed", "Sa higaan"], tst: ["Asleep", "Tulog"], eff: ["Sleep efficiency", "Bahagdan ng tulog"], q: ["Quality", "Kalidad"]
    },
    avgH: ["Average of the last 7 mornings", "Average ng huling 7 umaga"],
    effHelp: ["Sleep efficiency = time asleep divided by time in bed.", "Bahagdan ng tulog = oras na tulog hinati sa oras na nasa higaan."],
    empty: ["No mornings recorded yet.", "Wala pang naitatalang umaga."],
    therapist: ["Note for the therapist: use the averages when you discuss the right amount of time in bed. Any change to the sleep schedule is decided together in session, not from this screen.", "Paalala sa therapist: gamitin ang mga average kapag pinag-uusapan ang tamang haba ng oras sa higaan. Anumang pagbabago sa iskedyul ng tulog ay pinagpapasyahan nang magkasama sa session, hindi mula sa screen na ito."]
  },
  planner: {
    icon: 'list', pages: [],
    title: ["Session planner", "Plano ng session"],
    intro: ["Choose the pages for one session. The plan lists the worksheet, tool and practice that go with each page.", "Piliin ang mga pahina para sa isang session. Ililista ng plano ang worksheet, gamit at pagsasanay na kasama ng bawat pahina."],
    pick: ["Pages to cover", "Mga pahinang tatalakayin"],
    plan: ["Plan for this session", "Plano para sa session na ito"],
    hw: ["Practice between sessions", "Gagawin bago ang susunod na session"],
    none: ["Tick one or more pages above to build the plan.", "Pumili ng isa o higit pang pahina sa itaas para mabuo ang plano."]
  }
};
