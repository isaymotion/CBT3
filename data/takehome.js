/* Take-home pages (1.5.0): one small practice per flip chart page, printed at the end of the patient summary
   (#/pages/<n>/takehome). H(page, english, tagalog). The summary itself is built from the page's own patient side.
   Original wording; each practice only uses the skill taught on that page. Practices on exposure, trauma, OCD and time in
   bed stay with what was agreed in session, or with noticing and writing. Tagalog is approved by Dr. Navarro (24 Dec 2026). */
(function () {
  var out = {};
  function H(n, en, tl) { out[n] = [en, tl]; }
  H(1, "Write down one thing you hope will change, and bring it to the next session.", "Isulat ang isang bagay na gusto ninyong magbago, at dalhin sa susunod na session.");
  H(2, "Choose one mild moment this week. Write the thought, the feeling and what you did.", "Pumili ng isang magaan na sandali ngayong linggo. Isulat ang inisip, naramdaman at ginawa ninyo.");
  H(3, "Write one goal. Check that it is personal, specific, the right size and motivating.", "Sumulat ng isang layunin. Tingnan kung sarili ninyo ito, tiyak, tama ang laki at nakagaganyak.");
  H(4, "Once this week, when a strong feeling comes, write the thought and go through the three steps.", "Minsan ngayong linggo, kapag may matinding naramdaman, isulat ang iniisip at daanan ang tatlong hakbang.");
  H(5, "Catch one thought and name the pattern it might fit. No need to scold yourself.", "Hulihin ang isang iniisip at pangalanan ang pattern na maaaring bagay rito. Hindi kailangang pagalitan ang sarili.");
  H(6, "Write three negative thoughts from this week. What do they have in common?", "Isulat ang tatlong negatibong iniisip ngayong linggo. Ano ang pagkakatulad nila?");
  H(7, "For one week, list what you do each day. Mark each activity 0 to 10 for enjoyment and for importance.", "Sa loob ng isang linggo, ilista ang ginagawa araw-araw. Markahan ang bawat isa, 0 hanggang 10, kung gaano kasaya at kahalaga.");
  H(8, "Choose two activities that are not too hard. Give each one a day and a time, and set an alarm.", "Pumili ng dalawang gawaing hindi masyadong mahirap. Bigyan ng araw at oras ang bawat isa, at mag-alarm.");
  H(9, "Take one plan for this week and ask the six questions about it. Change what needs changing.", "Kumuha ng isang plano ngayong linggo at itanong ang anim na tanong. Baguhin ang dapat baguhin.");
  H(10, "Do only the step you agreed on with your therapist. Write the day, the time and what you learned.", "Gawin lamang ang hakbang na napagkasunduan ninyo ng therapist. Isulat ang araw, oras at natutuhan ninyo.");
  H(11, "Once a day, stop for a moment. Notice what is here, and let it be as it is.", "Minsan sa isang araw, huminto sandali. Pansinin ang narito, at hayaan ito kung ano ito.");
  H(12, "Pick the habit you notice most. When it shows up, come back to what is in front of you.", "Piliin ang gawing pinakamadalas ninyong mapansin. Kapag lumitaw ito, bumalik sa nasa harap ninyo.");
  H(13, "Choose one everyday activity and do it with full attention each day.", "Pumili ng isang pang-araw-araw na gawain at gawin ito nang buong pansin araw-araw.");
  H(14, "Practise for three minutes a day. When the mind wanders, notice where it went and come back.", "Magsanay nang tatlong minuto araw-araw. Kapag nagpunta sa iba ang isip, pansinin kung saan at bumalik.");
  H(15, "When a hard thought comes, say: “I notice I am having the thought that…”", "Kapag may mabigat na iniisip, sabihin: “Napapansin kong naiisip ko na…”");
  H(16, "Mark your three most common signs of stress. Write down when you notice them.", "Markahan ang tatlong pinakamadalas ninyong palatandaan ng stress. Isulat kung kailan ninyo napapansin.");
  H(17, "Choose one way to rest or move this week. Write the day and the time.", "Pumili ng isang paraan ng pahinga o paggalaw ngayong linggo. Isulat ang araw at oras.");
  H(18, "Plan one small activity that is enjoyable or important to you. Do it even if you do not feel like it yet.", "Magplano ng isang maliit na gawaing nakasisiya o mahalaga sa inyo. Gawin kahit hindi pa ginaganahan.");
  H(19, "Write one worry. Under it, make two lists: what is in my hands, and what is not. Act on one thing from the first list.", "Isulat ang isang alalahanin. Sa ilalim, gumawa ng dalawang listahan: ang nasa kamay ko, at ang wala. Gawin ang isa sa unang listahan.");
  H(20, "Pick one task you have been putting off. Work on it for one short session, then take a break.", "Pumili ng isang gawaing ipinagpapaliban. Gawin ito sa isang maikling yugto, saka magpahinga.");
  H(21, "In one conversation this week, keep your attention on the other person and on what is being said.", "Sa isang pakikipag-usap ngayong linggo, ituon ang atensiyon sa kausap at sa sinasabi.");
  H(22, "Practise the slow breathing once a day while you are calm: in for 4, out for 6. Do only the exposure steps you agreed on.", "Sanayin ang mabagal na paghinga minsan sa isang araw habang kalmado: papasok sa 4, palabas sa 6. Gawin lamang ang mga hakbang ng exposure na napagkasunduan.");
  H(23, "Practise the slow breathing for three to five minutes a day. Leave the work with the trauma memory for your sessions.", "Sanayin ang mabagal na paghinga nang tatlo hanggang limang minuto araw-araw. Iwan muna sa session ang gawain sa alaala ng trauma.");
  H(24, "Once a day, write one obsession and the compulsion that came after it. Do only the exposure steps you agreed on.", "Minsan sa isang araw, isulat ang isang obsession at ang compulsion na sumunod. Gawin lamang ang mga hakbang ng exposure na napagkasunduan.");
  H(25, "After one angry moment, write what happened, what you felt in your body and what you did.", "Pagkatapos ng isang sandali ng galit, isulat ang nangyari, ang naramdaman ng katawan at ang ginawa ninyo.");
  H(26, "Write in a sleep diary each morning. Change your time in bed only as agreed with your therapist.", "Magsulat sa talaan ng tulog tuwing umaga. Baguhin ang oras sa higaan ayon lamang sa napagkasunduan ninyo ng therapist.");
  H(27, "Write your plan and keep it where you can see it. Add the number to call when you need help.", "Isulat ang inyong plano at ilagay kung saan ninyo makikita. Isama ang numerong tatawagan kapag kailangan ng tulong.");
  window.CBT_TAKEHOME = out;
})();
