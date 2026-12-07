/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'the-holocaust';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The Holocaust: Persecution & Memory",
    "words": [
      [
        "Shoah",
        "Hebrew word for the Holocaust, meaning catastrophe."
      ],
      [
        "Antisemitism",
        "Prejudice, discrimination, or hostility directed against Jewish people."
      ],
      [
        "Concentration camp",
        "Detention camp opened from 1933 for terror and forced labour."
      ],
      [
        "Extermination camp",
        "Industrial killing centre built in occupied Poland between 1941 and 1945."
      ],
      [
        "Wannsee Conference",
        "January 1942 meeting coordinating logistics for mass murder already underway."
      ]
    ],
    "qs": [
      {
        "q": "How did Ledger correct Meera's first two draft revision cards?",
        "o": [
          "European antisemitism predated 1933 by centuries, and Wannsee coordinated killings already begun in 1941",
          "Hitler invented antisemitism in 1933 and immediately opened all six extermination camps",
          "The January 1942 Wannsee Conference was the first day any Jewish citizens were killed",
          "Nazi persecution began only after the Second World War ended in May 1945"
        ],
        "a": 0,
        "e": "Antisemitism existed in Europe for centuries before 1933, persecution escalated gradually, and mass murder had already started in 1941 before Wannsee coordinated logistics."
      },
      {
        "q": "What is the key historical distinction between early concentration camps and extermination camps?",
        "o": [
          "Concentration camps were built only in 1944, while extermination camps opened in 1933",
          "Concentration camps held prisoners for terror and forced labour; extermination camps conducted industrial murder",
          "Both types of camp served the exact same purpose from 1933 to 1945",
          "Concentration camps were run by the Allies, while extermination camps were run by Germany"
        ],
        "a": 1,
        "e": "Early concentration camps like Dachau (1933) imprisoned opponents for terror and forced labour, whereas extermination camps like Treblinka and Auschwitz-Birkenau (1941–45) carried out industrial mass murder."
      }
    ]
  },
  "ideology": {
    "title": "Antisemitism & Nazi racial ideology",
    "words": [
      [
        "Pogrom",
        "Organised, violent mob attack targeting a Jewish community."
      ],
      [
        "Racial antisemitism",
        "False Nazi biological theory treating Jews as an unchangeable race."
      ],
      [
        "Lebensraum",
        "Nazi ideology demanding eastern European territory as German living space."
      ],
      [
        "Stab-in-the-back myth",
        "False claim blaming Jews and socialists for Germany's 1918 defeat."
      ],
      [
        "Racial hygiene",
        "False Nazi purity doctrine targeting Roma, Sinti, and disabled people."
      ],
      [
        "NOP",
        "Source analysis method checking Nature, Origin, and Purpose."
      ]
    ],
    "qs": [
      {
        "q": "How did Nazi racial antisemitism differ fundamentally from older medieval religious antisemitism?",
        "o": [
          "Nazi antisemitism targeted only religious leaders and spared Jewish WWI veterans",
          "Older religious prejudice was based on biological DNA testing rather than faith",
          "Nazis falsely defined Jews as a permanent biological race, so conversion offered no escape",
          "Nazi antisemitism allowed full citizenship to any Jewish person who assimilated"
        ],
        "a": 2,
        "e": "Unlike medieval religious prejudice where conversion could technically alter legal status, Nazi racial ideology falsely defined Jews by biological ancestry, leaving no escape through conversion or loyal service."
      },
      {
        "q": "Why is a 1936 Nazi school biology textbook teaching skull measurement useful to a historian?",
        "o": [
          "It provides accurate scientific evidence about European population groups",
          "It proves that German teachers refused to follow Nazi educational decrees",
          "It is completely useless because its scientific claims are false",
          "Though scientifically false, it is strong evidence of state youth indoctrination"
        ],
        "a": 3,
        "e": "Applying Nature, Origin, and Purpose (NOP), the textbook's racial claims are completely false pseudo-science, yet it is highly useful evidence of how the regime indoctrinated children."
      }
    ]
  },
  "escalation": {
    "title": "Step-by-step escalation (1933–1939)",
    "words": [
      [
        "Civil Service Law",
        "April 1933 law dismissing Jews and opponents from state jobs."
      ],
      [
        "Nuremberg Laws",
        "1935 race laws stripping German Jews of citizenship and banning mixed marriage."
      ],
      [
        "Évian Conference",
        "July 1938 meeting where 32 nations refused to raise refugee quotas."
      ],
      [
        "Kristallnacht",
        "November 1938 nationwide state-directed violent pogrom against German Jews."
      ],
      [
        "Aryanisation",
        "Forced Nazi seizure of Jewish-owned shops, homes, and businesses."
      ],
      [
        "Kindertransport",
        "1938–39 humanitarian rescue bringing nearly 10,000 children to Britain."
      ]
    ],
    "qs": [
      {
        "q": "Why were hundreds of thousands of German Jews unable to leave Germany before September 1939?",
        "o": [
          "A dual trap of Nazi asset confiscation and strict foreign visa quotas after Évian",
          "None of Germany's Jewish citizens attempted to emigrate between 1933 and 1939",
          "The 1938 Évian Conference opened unrestricted borders across all 32 participating nations",
          "German Jews were legally forbidden from leaving Germany starting in April 1933"
        ],
        "a": 0,
        "e": "Roughly half of German Jews did emigrate, while others were trapped by Nazi emigration taxes confiscating savings and strict foreign visa limits exposed at the July 1938 Évian Conference."
      },
      {
        "q": "Why do historians view Kristallnacht (9–10 November 1938) as a major turning point?",
        "o": [
          "It was the first one-day peaceful shop boycott organised by SA guards",
          "It shifted persecution from legal exclusion to open, nationwide state-directed violence and mass arrests",
          "It was the Berlin meeting where Reinhard Heydrich coordinated rail deportations",
          "It led foreign nations to immediately declare war on Nazi Germany"
        ],
        "a": 1,
        "e": "During Kristallnacht, over 1,400 synagogues were burned, ~7,500 shops smashed, at least 91 murdered, and ~30,000 Jewish men sent to concentration camps while police stood aside."
      }
    ]
  },
  "finalsolution": {
    "title": "WWII, ghettos & the 'Final Solution'",
    "words": [
      [
        "Ghetto",
        "Walled, overcrowded urban district isolating occupied Jewish communities under starvation."
      ],
      [
        "Aktion T4",
        "Secret Nazi mass murder of over 250,000 disabled people from 1939."
      ],
      [
        "Einsatzgruppen",
        "SS mobile killing squads conducting mass shootings after June 1941."
      ],
      [
        "Babi Yar",
        "September 1941 Kyiv massacre where 33,771 Jews were shot in two days."
      ],
      [
        "Final Solution",
        "Nazi code name for the systematic murder of all European Jews."
      ],
      [
        "Auschwitz-Birkenau",
        "Largest camp complex combining forced labour with Zyklon B gas chambers."
      ]
    ],
    "qs": [
      {
        "q": "What was the true historical role of the Wannsee Conference on 20 January 1942?",
        "o": [
          "It was where Hitler first invented the idea of antisemitism",
          "It ordered the closure of all ghettos and the release of forced labourers",
          "It coordinated 15 senior SS and civil officials for Europe-wide Final Solution deportations",
          "It ended the Einsatzgruppen mass shootings and stopped Nazi deportations"
        ],
        "a": 2,
        "e": "Mass shootings by Einsatzgruppen (June 1941) and gassings at Chełmno (Dec 1941) had already begun; Wannsee aligned SS and civilian ministries for Europe-wide rail deportations."
      },
      {
        "q": "How did the outbreak of the Second World War (1939–1941) transform Nazi anti-Jewish policy?",
        "o": [
          "It reduced the number of Jews under Nazi control and reopened visa routes",
          "It stopped Nazi persecution because Germany needed all soldiers on the front lines",
          "It confined Nazi persecution strictly inside Germany's pre-1938 borders",
          "It placed millions of Polish and Soviet Jews under Nazi rule and closed escape routes"
        ],
        "a": 3,
        "e": "Invading Poland (Sept 1939) and the USSR (June 1941) put millions of Eastern European Jews under Nazi military occupation, closing emigration and radicalising policy into genocide."
      }
    ]
  },
  "resistance": {
    "title": "Choices, resistance & rescuers",
    "words": [
      [
        "P–C–B–R",
        "Four roles: Perpetrators, Collaborators, Bystanders, and Resisters and Rescuers."
      ],
      [
        "Warsaw Ghetto Uprising",
        "1943 armed revolt where ~750 Jewish fighters held off SS troops."
      ],
      [
        "Oyneg Shabes",
        "Secret Warsaw Ghetto archive buried in milk cans by Emanuel Ringelblum."
      ],
      [
        "Spiritual resistance",
        "Non-violent defiance preserving identity, faith, education, and historical truth."
      ],
      [
        "Righteous Among the Nations",
        "Yad Vashem honour for over 28,000 non-Jewish rescuers during the Holocaust."
      ]
    ],
    "qs": [
      {
        "q": "Why do historians classify Emanuel Ringelblum's Oyneg Shabes archive as resistance?",
        "o": [
          "Preserving victims' testimonies in buried milk cans defied Nazi efforts to erase truth",
          "Its volunteers captured German tanks and liberated the entire Warsaw Ghetto",
          "It was an official Nazi government bureau documenting wartime grain rations",
          "It only recorded speeches made by Allied leaders after 1945"
        ],
        "a": 0,
        "e": "By risking their lives to collect and bury diaries, reports, and testimonies in milk cans, Oyneg Shabes members practiced spiritual and documentary resistance against intended erasure."
      },
      {
        "q": "Why was collective rescue more achievable in Denmark (October 1943) than in occupied Poland?",
        "o": [
          "Nazi Germany never occupied Denmark during the Second World War",
          "Denmark lay beside neutral Sweden with intact local institutions, whereas Poland faced family executions",
          "No Polish citizens ever attempted to rescue Jewish children or neighbours",
          "Denmark had over three million Jewish citizens living in walled urban ghettos"
        ],
        "a": 1,
        "e": "Denmark's short sea crossing to neutral Sweden and intact local institutions helped save ~7,200 Jews (>90%), whereas sheltering Jews in occupied Poland carried the death penalty for entire families."
      }
    ]
  },
  "memory": {
    "title": "Liberation, justice & memory",
    "words": [
      [
        "27 January 1945",
        "Soviet liberation of Auschwitz-Birkenau, now International Holocaust Remembrance Day."
      ],
      [
        "Nuremberg Trials",
        "1945–46 international tribunal trying 22 major Nazi leaders for atrocities."
      ],
      [
        "Crimes against Humanity",
        "Nuremberg legal category prosecuting systematic persecution and murder of civilians."
      ],
      [
        "Genocide",
        "Intentional destruction of a national, ethnic, racial, or religious group."
      ],
      [
        "UN Genocide Convention",
        "December 1948 international treaty defining and outlawing genocide worldwide."
      ],
      [
        "L–N–G",
        "Post-war milestones: Liberation, Nuremberg Trials, and Genocide Convention."
      ]
    ],
    "qs": [
      {
        "q": "What landmark legal principle did the Nuremberg Trials (1945–1946) establish for international law?",
        "o": [
          "Only heads of state can ever be prosecuted for wartime atrocities",
          "Domestic laws always override international human rights conventions",
          "Individuals are accountable for Crimes against Humanity, and 'following orders' is no defence",
          "Soldiers and officials cannot be tried after a peace treaty is signed"
        ],
        "a": 2,
        "e": "The Nuremberg Tribunal prosecuted 22 major Nazi leaders for Crimes against Humanity and ruled that 'just following orders' is never a valid legal defence—shaping later courts including the ICC."
      },
      {
        "q": "Who coined the legal term 'genocide' in 1944, and when did the UN adopt the Genocide Convention?",
        "o": [
          "Oskar Schindler coined it in 1944, and the UN adopted it in January 1945",
          "Reinhard Heydrich coined it in 1942, and the UN adopted it in April 1945",
          "Emanuel Ringelblum coined it in 1943, and the UN adopted it in May 1945",
          "Raphael Lemkin coined it in 1944, and the UN adopted it on 9 December 1948"
        ],
        "a": 3,
        "e": "Polish-Jewish jurist Raphael Lemkin coined 'genocide' in 1944, and the UN adopted the Genocide Convention on 9 December 1948—one day before the Universal Declaration of Human Rights."
      }
    ]
  }
};

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
