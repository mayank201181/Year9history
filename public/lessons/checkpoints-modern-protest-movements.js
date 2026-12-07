/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'modern-protest-movements';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "Modern Protests & Source Skills",
    "words": [
      [
        "Slacktivism",
        "Low-effort online sharing that feels active without applying real offline pressure."
      ],
      [
        "Tactical freeze",
        "When viral digital movements scale rapidly without offline structures to adapt tactics."
      ],
      [
        "Bias is evidence",
        "One-sided sources are not useless; they reveal attitudes, fears, and persuasion methods."
      ],
      [
        "Provenance (NOP)",
        "A source's background details: its Nature, Origin, and Purpose combined."
      ],
      [
        "Historical interpretation",
        "A later argument built from selected evidence to explain a past event."
      ]
    ],
    "qs": [
      {
        "q": "Why did Lens stop Meera from throwing a biased historical source straight in the bin?",
        "o": [
          "Every biased source always gives completely accurate statistics",
          "Bias is valuable evidence showing the creator's attitudes, fears, and persuasion methods",
          "Historians are forbidden from questioning any primary source",
          "Only newspapers from the 21st century contain bias"
        ],
        "a": 1,
        "e": "In History, bias does not make a source useless — bias itself is evidence of how people thought and tried to persuade others."
      },
      {
        "q": "Why did Ledger warn that viral hashtags alone do not guarantee new laws?",
        "o": [
          "Smartphones cannot reach audiences outside one country",
          "Governments always ban hashtags within five minutes",
          "Slacktivism and leaderless bargaining can trigger a tactical freeze without offline organisation",
          "Digital protests never attract young people or students"
        ],
        "a": 2,
        "e": "Digital tools excel at rapid awareness, yet low-effort slacktivism and leaderless networks often struggle to negotiate binding laws."
      }
    ]
  },
  "digital": {
    "title": "21st-century digital & youth protests",
    "words": [
      [
        "Fridays for Future",
        "Global youth climate strike wave sparked by Greta Thunberg in August 2018."
      ],
      [
        "Tarana Burke",
        "Activist who founded grassroots Me Too survivor support in 2006 before 2017."
      ],
      [
        "Citizen journalism",
        "Ordinary eyewitnesses filming and broadcasting live injustices directly on smartphones."
      ],
      [
        "Slacktivism",
        "Low-effort digital likes or reposts without sustained offline political or economic pressure."
      ],
      [
        "Tactical freeze",
        "Zeynep Tufekci's term for rapid digital scale lacking offline committees to pivot."
      ],
      [
        "Echo chamber",
        "Online spaces where algorithms feed users only views matching their own."
      ]
    ],
    "qs": [
      {
        "q": "How did citizen journalism transform the Black Lives Matter protests in May–June 2020?",
        "o": [
          "A teenager's smartphone footage of George Floyd's murder bypassed gatekeepers and sparked global rallies",
          "Protesters printed leaflets on 1950s church presses instead of using phones",
          "Television networks banned all footage of marches outside Alabama",
          "It passed a global carbon treaty within thirteen months"
        ],
        "a": 0,
        "e": "Eyewitness smartphone footage made official denial impossible and triggered solidarity rallies worldwide from London to Sydney."
      },
      {
        "q": "Which pairing accurately matches a digital protest strength with its mirror-image limitation?",
        "o": [
          "Slow leaflet printing vs instant treaty negotiation",
          "Encrypted messaging apps vs complete freedom from state surveillance",
          "Instant viral reach vs short attention spans and leaderless bargaining weakness",
          "Guaranteed legal reform vs zero awareness among non-voting students"
        ],
        "a": 2,
        "e": "Every digital strength carries a trade-off: rapid viral reach fades quickly, and horizontal leaderless crowds struggle to negotiate binding deals."
      }
    ]
  },
  "success": {
    "title": "Why do some protests succeed?",
    "words": [
      [
        "Focused goal",
        "A concrete milestone like repealing the Salt Tax or ending bus segregation."
      ],
      [
        "Satyagraha",
        "Gandhi's disciplined non-violent resistance creating stark moral contrast when repressed."
      ],
      [
        "Economic leverage",
        "Boycotts, strikes, or sanctions making an unjust system financially unbearable."
      ],
      [
        "External timing",
        "Wider geopolitical shocks like WWII, Cold War rivalry, or the 1989 shift."
      ],
      [
        "Erica Chenoweth",
        "Political scientist finding mass non-violent campaigns succeed roughly twice as often."
      ],
      [
        "Thematic comparison",
        "Structuring comparative essays by shared factors rather than country-by-country."
      ]
    ],
    "qs": [
      {
        "q": "Why did economic pressure work faster in the 1955–56 Montgomery Bus Boycott than in South Africa's Anti-Apartheid struggle?",
        "o": [
          "South African activists never used boycotts, strikes, or trade unions",
          "Montgomery withdrew ~75% of one bus firm's fares and federal courts could overrule Alabama",
          "Britain's Labour government passed Browder v. Gayle in 1945",
          "Apartheid lasted only 381 days before international sanctions ended it"
        ],
        "a": 1,
        "e": "Montgomery hit a single city bus company immediately while Browder v. Gayle (1956) overruled Alabama; apartheid controlled an entire national state until 1980s sanctions and 1989 shifts."
      },
      {
        "q": "Which 1989 international turning point helped push President F.W. de Klerk to negotiate an end to apartheid?",
        "o": [
          "The election of Clement Attlee's Labour government in Britain",
          "The Sharpeville massacre and banning of peaceful parties",
          "The 1956 Browder v. Gayle US Supreme Court decision",
          "The end of the Cold War and fall of the Berlin Wall removing Western backing"
        ],
        "a": 3,
        "e": "When the Cold War ended in 1989, apartheid South Africa lost its claim to be a vital anti-communist Western ally, intensifying pressure to negotiate in 1990."
      }
    ]
  },
  "nop": {
    "title": "Source skills: NOP & own knowledge",
    "words": [
      [
        "Nature (NOP)",
        "The format or genre of a source, such as diary, telegram, or speech."
      ],
      [
        "Origin (NOP)",
        "Who created a source, when it was made, and where it came from."
      ],
      [
        "Purpose (NOP)",
        "Why the creator made the source and which target audience they addressed."
      ],
      [
        "Reliability",
        "How far a source's factual claims can be trusted against context."
      ],
      [
        "Utility",
        "How valuable a source is for answering a specific historical enquiry."
      ],
      [
        "Cross-referencing",
        "Comparing contrasting sources to check agreement and explain clashes via provenance."
      ]
    ],
    "qs": [
      {
        "q": "How should a Year 9 historian evaluate a piece of Nazi or apartheid propaganda?",
        "o": [
          "Low reliability for neutral facts, yet high utility for studying regime fears and persuasion",
          "High reliability for objective statistics, yet zero utility for attitudes",
          "Completely useless because propaganda always contains bias",
          "Reliable only because it is a contemporary primary source"
        ],
        "a": 0,
        "e": "Always split reliability from utility: biased propaganda cannot be trusted for neutral facts, yet it is priceless evidence of regime ideology and persuasion tactics."
      },
      {
        "q": "In the NOP framework, what does 'Nature' actually mean?",
        "o": [
          "Whether the source is made from natural wood or man-made paper",
          "Whether the author liked spending time outdoors",
          "The format or genre of the source, such as a confidential telegram or rally speech",
          "How many historians have quoted the source in a textbook"
        ],
        "a": 2,
        "e": "Nature means the document's format or genre — private formats like secret telegrams or diaries often admit doubts that public speeches hide."
      }
    ]
  },
  "irwin": {
    "title": "Source workshop: Lord Irwin (1930)",
    "words": [
      [
        "Viceroy Lord Irwin",
        "Britain's top colonial administrator in Delhi during the 1930 Salt March."
      ],
      [
        "Confidential telegram",
        "A private official message, usually more candid than public government propaganda."
      ],
      [
        "Martyr fear",
        "Irwin's private worry that arresting Gandhi prematurely would backfire politically."
      ],
      [
        "Dandi (6 April 1930)",
        "Coastal village where Gandhi broke the salt law, sparking nationwide arrests."
      ],
      [
        "Own Knowledge test",
        "Using verified context (60,000+ arrested) to spot what a source underestimated."
      ]
    ],
    "qs": [
      {
        "q": "Why does the Nature of Lord Irwin's April 1930 telegram boost its usefulness for studying British attitudes?",
        "o": [
          "It was a public rally speech designed to flatter Indian protesters",
          "As a confidential telegram to London, it was far more candid about official fears",
          "It was written thirty years later as a personal memoir with hindsight",
          "It accurately predicted that monsoon rains would stop the Salt March"
        ],
        "a": 1,
        "e": "Because it was a private confidential telegram briefing London rather than public propaganda, Irwin honestly admitted fearing that early arrest could make Gandhi a martyr."
      },
      {
        "q": "What does contextual Own Knowledge reveal when tested against Irwin's prediction that excitement would subside?",
        "o": [
          "Irwin was completely right and the march ended peacefully with no arrests",
          "Gandhi cancelled the march before reaching the sea",
          "Irwin underestimated Indian resolve: over 60,000 were arrested nationwide after Dandi (6 April 1930)",
          "Only curious villagers watched and no international newspapers reported it"
        ],
        "a": 2,
        "e": "Own Knowledge exposes Irwin's miscalculation: after Gandhi broke the salt law at Dandi on 6 April 1930, over 60,000 Indians were arrested and world press exposed repression."
      }
    ]
  },
  "interpret": {
    "title": "Why historians disagree: interpretations",
    "words": [
      [
        "Primary source",
        "Contemporary evidence from the period, such as a 1955 arrest record."
      ],
      [
        "Historical interpretation",
        "A later structured argument (book, documentary, exhibition) built from evidence."
      ],
      [
        "Great Man history",
        "Top-down interpretation crediting iconic national leaders as the decisive engine."
      ],
      [
        "Grassroots history",
        "Bottom-up interpretation crediting ordinary protesters, students, workers, and local networks."
      ],
      [
        "FECP",
        "Why honest historians disagree: Focus, Evidence, Context of era, and Purpose."
      ]
    ],
    "qs": [
      {
        "q": "How should you classify a 2019 television documentary about the 1965 Selma marches?",
        "o": [
          "A primary source, because it includes clips from 1965 newsreels",
          "A useless source, because the filmmakers were not alive in 1965",
          "A confidential government telegram with high reliability",
          "A historical interpretation, because it is a later argument selecting and weighing evidence"
        ],
        "a": 3,
        "e": "Created decades after 1965 to build a structured argument, a 2019 documentary is a historical interpretation — never dismiss it for 'not being there'."
      },
      {
        "q": "Why is a 1958 biography crediting Gandhi alone for Indian Independence judged only 'partially convincing'?",
        "o": [
          "Gandhi played no part in the Indian National Congress or the 1930 Salt March",
          "Gandhi built mass pressure, yet it omits WWII exhaustion, Attlee (1945), other leaders, and ordinary Indians",
          "Biographies written in 1958 are automatically invented and factually false",
          "Grassroots historians refuse to mention any dates or evidence"
        ],
        "a": 1,
        "e": "A balanced evaluation confirms Gandhi's huge role (INC, 1930 Salt March) while challenging the omission of Britain's post-WWII bankruptcy, Attlee, Nehru, Jinnah, Bose, and ordinary protesters."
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
