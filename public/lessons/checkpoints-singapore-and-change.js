/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'singapore-and-change';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "From Swamps to Skyline",
    "words": [
      [
        "Internal self-government",
        "1959 control over domestic affairs while Britain kept defence and foreign affairs."
      ],
      [
        "Separation (1965)",
        "Singapore's abrupt exit from Malaysia on 9 August 1965, becoming sovereign."
      ],
      [
        "Ethnic Integration Policy",
        "1989 HDB ethnic quota rule preventing racial enclaves in public housing."
      ],
      [
        "Combined Humanities",
        "Enquiry weaving History, Politics, Geography, and Economics around one central question."
      ],
      [
        "Closed trivia question",
        "Factual recall question answered in one word with no historical debate."
      ]
    ],
    "qs": [
      {
        "q": "Why did Ledger correct Meera's claim that Singapore became fully independent in 1959?",
        "o": [
          "Singapore only gained full independence from Japan in 1959",
          "June 1959 granted internal self-government; Britain still controlled defence and foreign affairs",
          "Singapore fought a war of independence against Malaysia in June 1959",
          "Britain handed over all military bases to Singapore in May 1959"
        ],
        "a": 1,
        "e": "In June 1959 Singapore won internal self-government, while Britain kept defence and foreign affairs until sovereign independence on 9 August 1965."
      },
      {
        "q": "Why did Seal correct Meera's poster about Singapore's resources and HDB ethnic quotas?",
        "o": [
          "Singapore relied on oil exports and introduced HDB quotas in 1955",
          "HDB was abolished in 1989 after Singapore discovered natural gas",
          "Singapore had zero oil or minerals, and HDB EIP quotas began in 1989, not 1960",
          "HDB built its first flats in 1989 using oil revenues from Jurong"
        ],
        "a": 2,
        "e": "Singapore had no oil or minerals, and HDB formed in 1960 to clear slums; EIP ethnic quotas arrived 29 years later in 1989."
      }
    ]
  },
  "ladder": {
    "title": "Occupation to self-government (1942–1959)",
    "words": [
      [
        "Fall of Singapore",
        "15 February 1942 surrender to Japan that shattered British invincibility."
      ],
      [
        "Syonan-to",
        "Japanese Occupation name for Singapore, meaning Light of the South."
      ],
      [
        "Sook Ching",
        "Brutal Japanese screening massacre targeting Chinese civilians suspected of resistance."
      ],
      [
        "Rendel Constitution (1955)",
        "Reform creating Singapore's first majority-elected Assembly for partial self-government."
      ],
      [
        "Merdeka talks",
        "London negotiations led by Lim Yew Hock to win self-government."
      ],
      [
        "Yang di-Pertuan Negara",
        "Singapore's Head of State role held by Yusof bin Ishak from December 1959."
      ]
    ],
    "qs": [
      {
        "q": "Why was the Fall of Singapore on 15 February 1942 a major political turning point?",
        "o": [
          "Britain immediately granted full sovereign independence to Singapore in 1945",
          "The PAP won 43 of 51 Assembly seats during the Japanese Occupation",
          "It shattered the myth of British invincibility and drove demands for local self-rule",
          "Japanese troops fortified the northern Johor Strait for British colonial rule"
        ],
        "a": 2,
        "e": "Surrendering in one week destroyed European military prestige; surviving Syonan-to and BMA hardship convinced locals they had to govern and defend themselves."
      },
      {
        "q": "Which two major areas did Britain STILL control after Singapore gained internal self-government in June 1959?",
        "o": [
          "Defence and foreign affairs",
          "Public housing and primary education",
          "Local trade and domestic finance",
          "Hawker centres and municipal water supply"
        ],
        "a": 0,
        "e": "In June 1959 the PAP controlled domestic affairs (housing, education, trade, finance), while Britain retained defence and foreign affairs."
      }
    ]
  },
  "merger": {
    "title": "Merger (1963) & Separation (1965)",
    "words": [
      [
        "Common Market",
        "Tariff-free access to Malaya's hinterland sought by Singapore's factories."
      ],
      [
        "Operation Coldstore",
        "February 1963 security operation curbing radical left-wing influence before Merger."
      ],
      [
        "Bumiputera rights",
        "Race-based Malay special privileges supported by Malaysia's ruling Alliance Party."
      ],
      [
        "Malaysian Malaysia",
        "PAP slogan demanding equal opportunities for all citizens regardless of race."
      ],
      [
        "Konfrontasi (1963–66)",
        "Indonesian hostility against Malaysia, including the 1965 MacDonald House bombing."
      ],
      [
        "East of Suez (1968)",
        "Britain's shocking military pullout announcement threatening roughly 20% of Singapore's GDP."
      ]
    ],
    "qs": [
      {
        "q": "Why did Prime Minister Lee Kuan Yew weep on television on 9 August 1965 instead of celebrating?",
        "o": [
          "Singapore had just lost a violent war of liberation against Britain",
          "Leaders feared a tiny island without natural resources, water security, or an army could not survive",
          "Kuala Lumpur had finally opened the tariff-free Common Market for Jurong",
          "Singapore's population had voted against leaving the British Empire"
        ],
        "a": 1,
        "e": "Separation was an anxious political divorce after 23 turbulent months inside Malaysia, leaving Singapore without a hinterland or standing army."
      },
      {
        "q": "Which three fault lines converged to break Merger between 1963 and 1965?",
        "o": [
          "Oil discoveries, Changi Airport construction, and 1968 CPF housing loans",
          "The 1950 Maria Hertogh riots, the 1955 Rendel Constitution, and BMA rationing",
          "Japanese occupation, the Bukit Ho Swee fire, and NEWater shortages",
          "Economic friction, political clashes over Malaysian Malaysia, and the 1964 racial riots"
        ],
        "a": 3,
        "e": "Delayed Common Market and revenue rows (40% to 60%), ideological clashes over race-based politics, and the July and September 1964 riots drove Separation."
      }
    ]
  },
  "economy": {
    "title": "Jurong, MNCs & global geography",
    "words": [
      [
        "Entrepôt trade",
        "Colonial trade model of importing and re-exporting raw goods without factories."
      ],
      [
        "EDB (1961)",
        "Economic Development Board that developed Jurong and courted global MNCs."
      ],
      [
        "Export-oriented industrialisation",
        "Manufacturing goods for world markets instead of relying on local demand."
      ],
      [
        "PSA (1972)",
        "Port of Singapore Authority pioneering Tanjong Pagar containers and Tuas Mega Port."
      ],
      [
        "Land reclamation",
        "Expanding Singapore's area by roughly 25%, from ~581 to ~735 square kilometres."
      ],
      [
        "Four National Taps",
        "Local catchment, Johor imported water, NEWater, and desalinated seawater."
      ]
    ],
    "qs": [
      {
        "q": "Why did Singapore pivot from entrepôt trade to export-oriented industrialisation through the EDB and Jurong?",
        "o": [
          "Colonial re-export trade could not create enough jobs after losing the Common Market and UK bases",
          "Huge oil reserves discovered beneath Jurong swamps paid for all new factories",
          "Malaysia forced Singapore to close Tanjong Pagar port in 1972",
          "Foreign MNCs banned Singapore from using English in schools or business"
        ],
        "a": 0,
        "e": "Without a Common Market or natural resources, the EDB (advised by Albert Winsemius) built Jurong Industrial Estate and attracted MNCs like Shell, Texas Instruments, and HP."
      },
      {
        "q": "Which combination accurately names all Four National Taps securing Singapore's water supply?",
        "o": [
          "Oil pipelines, Changi rainwater, Tuas canals, and HDB rooftop tanks",
          "Local catchment, imported Johor water, NEWater, and desalinated seawater",
          "Johor rivers, Jurong swamps, Strait of Malacca tides, and bottled imports",
          "NEWater, Green Plan 2030 trees, Tiong Bahru wells, and Paya Lebar reservoirs"
        ],
        "a": 1,
        "e": "Singapore's Four National Taps are local catchment reservoirs, imported water from Johor, ultra-clean reclaimed NEWater, and desalinated seawater."
      }
    ]
  },
  "housing": {
    "title": "HDB housing & social cohesion",
    "words": [
      [
        "Bukit Ho Swee fire",
        "25 May 1961 squatter fire leaving 16,000 homeless, accelerating HDB building."
      ],
      [
        "HDB & CPF (1964/1968)",
        "Public housing paired with CPF savings, housing ~80% of resident households."
      ],
      [
        "Meritocracy",
        "Awarding opportunities by ability and effort, backed by CPIB anti-corruption."
      ],
      [
        "Bilingualism (1966)",
        "Learning English as a common working language alongside one's Mother Tongue."
      ],
      [
        "National Service (1967)",
        "Two-year compulsory service building Total Defence and shared identity across backgrounds."
      ],
      [
        "HDB EIP (1989)",
        "Ethnic quotas in HDB blocks preventing racial enclaves from re-forming."
      ]
    ],
    "qs": [
      {
        "q": "How did the 1964 Home Ownership Scheme and 1968 CPF rule solve BOTH urban and political-economic challenges?",
        "o": [
          "They replaced every concrete HDB block with wooden attap kampungs",
          "They stopped residents from living near schools, hawker centres, or MRT lines",
          "High-rise New Towns cleared fire-prone slums while CPF home ownership gave citizens a stake in stability",
          "They let the colonial SIT build 23,000 flats in five years"
        ],
        "a": 2,
        "e": "Geographically, HDB New Towns cleared squatter slums on scarce land; politically and economically, CPF-funded home ownership gave ~80% of resident households an asset and stake in Singapore."
      },
      {
        "q": "When was the HDB Ethnic Integration Policy (EIP) introduced, and what is one realistic trade-off of it?",
        "o": [
          "Introduced in 1960; it prevented families from using CPF savings for flats",
          "Introduced in 1966; it banned Mandarin, Malay, and Tamil inside HDB estates",
          "Introduced in 1967; it required residents to serve two years in barracks",
          "Introduced in 1989; it prevented enclaves but can restrict minority sellers' resale buyer pool"
        ],
        "a": 3,
        "e": "EIP began in 1989 (nearly 30 years after HDB formed in 1960) to stop ethnic clustering, though resale quota limits for minority sellers have prompted recent policy tweaks."
      }
    ]
  },
  "enquiry": {
    "title": "The 4-lens Combined Humanities enquiry",
    "words": [
      [
        "H–P–G–E Lenses",
        "History, Politics, Geography, and Economics woven around one central enquiry."
      ],
      [
        "NOP Sources",
        "Testing historical primary sources through their Nature, Origin, and Purpose."
      ],
      [
        "Opportunity cost",
        "What you give up when choosing how to allocate scarce resources."
      ],
      [
        "3-Check Rule",
        "Testing whether an enquiry is debatable, focused, and uses 3–4 lenses."
      ],
      [
        "Green Plan 2030",
        "Singapore's sustainability drive balancing urban growth with City in Nature goals."
      ]
    ],
    "qs": [
      {
        "q": "Why is \"What is Changi Airport and when did it open?\" a weak Combined Humanities enquiry question?",
        "o": [
          "It is a closed factual question answered in two sentences with no debate or multi-lens analysis",
          "Changi Airport has no connection to Geography or Economics",
          "Combined Humanities projects are not allowed to mention any dates after 1965",
          "It requires writing four completely separate mini-essays on unrelated topics"
        ],
        "a": 0,
        "e": "Closed recall questions have no argument; strong titles use evaluative stems like 'To what extent…' to weigh economic growth against land scarcity and sustainability."
      },
      {
        "q": "According to the 3-Check Rule, which three features define a top-band Combined Humanities enquiry question?",
        "o": [
          "Answered in one word, covers 500 years, and uses History only",
          "Debatable, focused in time and theme, and integrates at least 3–4 humanities lenses",
          "Praises every policy uncritically, avoids dates, and lists trivia facts",
          "Ignores Geography and Economics while focusing purely on political speeches"
        ],
        "a": 1,
        "e": "Top Combined Humanities questions use evaluative stems ('To what extent…'), stay focused in time and theme, and weave History, Politics, Geography, and Economics with honest trade-offs."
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
