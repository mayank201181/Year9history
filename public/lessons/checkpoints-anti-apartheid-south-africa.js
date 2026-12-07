/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'anti-apartheid-south-africa';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "Anti-Apartheid in South Africa",
    "words": [
      [
        "Apartheid",
        "National Party legal system of white minority rule from 1948 to 1994."
      ],
      [
        "ANC",
        "African National Congress, main liberation movement leading peaceful 1950s campaigns."
      ],
      [
        "PAC",
        "Pan Africanist Congress, breakaway party led by Robert Sobukwe organising Sharpeville."
      ],
      [
        "Restorative justice",
        "Healing approach trading full public truth for amnesty instead of revenge."
      ],
      [
        "TRC",
        "Truth and Reconciliation Commission chaired by Archbishop Desmond Tutu."
      ]
    ],
    "qs": [
      {
        "q": "Why did Ledger stop Meera from claiming Nelson Mandela always favoured armed revolt and the ANC led Sharpeville?",
        "o": [
          "Mandela led peaceful campaigns in the 1950s, and Sobukwe's PAC organised Sharpeville in 1960",
          "Mandela opposed both peaceful protest and sabotage throughout the entire apartheid era",
          "The National Party organised Sharpeville to end the 1952 Pass Laws peacefully",
          "The ANC was already banned in 1948 before Nelson Mandela joined the Youth League"
        ],
        "a": 0,
        "e": "Mandela led non-violent campaigns throughout the 1950s; only after police killed 69 at the PAC's 1960 Sharpeville protest and banned both parties did he co-found MK in 1961."
      },
      {
        "q": "How did South Africa's anti-apartheid struggle fundamentally differ from the US Civil Rights Movement?",
        "o": [
          "Black South Africans were a tiny minority appealing to a sympathetic federal Supreme Court",
          "South Africa abolished racial segregation immediately after the Second World War ended",
          "Black South Africans were the ~70-75% majority ruled by a ~15-20% white minority under national law",
          "South African provinces could ignore Parliament because a federal constitution protected voting rights"
        ],
        "a": 2,
        "e": "Unlike US activists who leveraged federal courts, South Africa's overwhelming Black majority faced national parliamentary laws controlled by a white minority."
      }
    ]
  },
  "apartheid": {
    "title": "The Architecture of Apartheid (1948–59)",
    "words": [
      [
        "Petty apartheid",
        "Everyday segregation of benches, beaches, buses, and toilets under 1953 law."
      ],
      [
        "Grand apartheid",
        "Territorial and political engineering stripping Black South Africans of land and citizenship."
      ],
      [
        "Population Registration",
        "1950 law classifying every citizen at birth into four racial categories."
      ],
      [
        "Group Areas Act",
        "1950 law enforcing segregated zones and uprooting over 3.5 million residents."
      ],
      [
        "Dompas",
        "Mandatory reference book Black citizens aged 16+ carried to enter white cities."
      ],
      [
        "Bantustans",
        "Ten fragmented ethnic homelands covering just 13% of South Africa's land."
      ]
    ],
    "qs": [
      {
        "q": "Why did Hendrik Verwoerd introduce the Bantu Education Act (1953) and spend roughly 10× more per white pupil?",
        "o": [
          "To train Black pupils as engineers for South Africa's universities and national Parliament",
          "To satisfy the United Nations and bring South Africa back into the Commonwealth",
          "To give all ten Bantustans independent science laboratories and equal funding",
          "To prepare Black pupils only for cheap unskilled labour and block an educated middle class"
        ],
        "a": 3,
        "e": "Verwoerd openly restricted Black pupils' schooling so white mines, farms, and factories kept cheap unskilled labour without facing an educated Black political class."
      },
      {
        "q": "What stark imbalance exposed the hypocrisy of the 1959 Bantustans (homelands) policy?",
        "o": [
          "Half of South Africa's gold mines were handed directly to KwaZulu and Transkei",
          "Over 70% of South Africa's population was assigned to just 13% of the land",
          "Only white citizens were required to carry a dompas outside the homelands",
          "Bantustans covered 87% of South Africa's farmland and coastal cities"
        ],
        "a": 1,
        "e": "Grand apartheid confined ~70%+ Black citizens to 10 fragmented rural homelands on 13% of the land, reserving 87%—including cities and mines—for the white minority."
      }
    ]
  },
  "sharpeville": {
    "title": "Defiance, Sharpeville (1960) & Rivonia",
    "words": [
      [
        "Defiance Campaign",
        "1952 peaceful campaign where over 8,000 volunteers broke petty apartheid laws."
      ],
      [
        "Freedom Charter",
        "1955 Kliptown blueprint declaring South Africa belongs to all who live in it."
      ],
      [
        "Sharpeville Massacre",
        "21 March 1960 police shooting killing 69 unarmed PAC anti-pass protesters."
      ],
      [
        "Umkhonto we Sizwe",
        "Spear of the Nation (MK), armed sabotage wing co-founded by Mandela in 1961."
      ],
      [
        "Oliver Tambo",
        "ANC leader who escaped abroad to build international support in exile."
      ],
      [
        "Rivonia Trial",
        "1963-64 trial sentencing Mandela and seven co-defendants to life on Robben Island."
      ]
    ],
    "qs": [
      {
        "q": "Why was the Sharpeville Massacre (21 March 1960) a decisive turning point in the anti-apartheid struggle?",
        "o": [
          "The government repealed the Pass Laws and freed all 156 Treason Trial leaders immediately",
          "South Africa joined the Commonwealth and invited UN observers to supervise multiracial elections",
          "Police killed 69 peaceful protesters, the state banned both ANC and PAC, and Mandela launched MK sabotage",
          "Steve Biko led 20,000 Soweto schoolchildren to march against Afrikaans in the same week"
        ],
        "a": 2,
        "e": "Sharpeville shut down legal peaceful opposition by banning the ANC and PAC, triggered global capital flight, and convinced Mandela to co-found MK for targeted sabotage."
      },
      {
        "q": "How did MK (Umkhonto we Sizwe) initially operate after its founding in December 1961?",
        "o": [
          "It carried out targeted sabotage of empty power pylons, railways, and pass offices avoiding civilians",
          "It focused on peaceful courtroom petitions through the federal Supreme Court",
          "It worked strictly inside South African Parliament alongside F.W. de Klerk",
          "It replaced Oliver Tambo's exile mission by ending all international diplomacy"
        ],
        "a": 0,
        "e": "MK initially targeted economic and state infrastructure while aiming to avoid civilian deaths, as Oliver Tambo campaigned internationally from Lusaka and London."
      }
    ]
  },
  "soweto": {
    "title": "Biko, Soweto (1976) & 1980s Townships",
    "words": [
      [
        "Black Consciousness",
        "Steve Biko's 1970s movement building psychological pride, unity, and self-reliance."
      ],
      [
        "Soweto Uprising",
        "16 June 1976 student march against compulsory Afrikaans met with deadly police fire."
      ],
      [
        "Hector Pieterson",
        "Twelve-year-old pupil killed at Soweto whose photograph shocked the world."
      ],
      [
        "Tricameral Parliament",
        "Botha's 1983 sham reform still completely excluding the ~75% Black majority."
      ],
      [
        "UDF",
        "United Democratic Front (1983), 400+ civic groups running township boycotts."
      ],
      [
        "COSATU",
        "Powerful 1985 Black trade union federation organising nationwide strikes and stay-aways."
      ]
    ],
    "qs": [
      {
        "q": "What immediate classroom decree sparked the Soweto Uprising of 16 June 1976?",
        "o": [
          "Closing all white high schools across Johannesburg during the 1985 State of Emergency",
          "Banning English textbooks only inside the Transkei and KwaZulu homelands",
          "Requiring twelve-year-old pupils to vote in P.W. Botha's Tricameral Parliament",
          "Forcing half of high-school subjects in Black schools to be taught in Afrikaans"
        ],
        "a": 3,
        "e": "Roughly 15,000-20,000 Soweto pupils marched peacefully against forced Afrikaans instruction in maths and social studies—widely hated as the language of the oppressor."
      },
      {
        "q": "How did the UDF (1983) and COSATU (1985) make apartheid ungovernable during the 1980s?",
        "o": [
          "By accepting seats inside P.W. Botha's Tricameral Parliament to pass minor reforms",
          "By coordinating rent, school, and consumer boycotts alongside nationwide workers' strikes",
          "By convincing Britain and the US to cancel the 1977 UN arms embargo",
          "By moving all Black workers permanently back into the ten rural Bantustans"
        ],
        "a": 1,
        "e": "The UDF's 400+ civic groups and COSATU's trade unions paralysed township administration and business profits despite Botha's States of Emergency."
      }
    ]
  },
  "sanctions": {
    "title": "Global Boycotts & the 1980s Pincer",
    "words": [
      [
        "Gleneagles Agreement",
        "1977 Commonwealth accord isolating apartheid South Africa from global sport."
      ],
      [
        "Cultural boycott",
        "Musicians avoiding Sun City and the 1988 Wembley concert reaching ~600m."
      ],
      [
        "Chase Manhattan freeze",
        "1985 foreign bank loan refusal triggering a severe Rand and debt crisis."
      ],
      [
        "Disinvestment",
        "Multinationals like Barclays, IBM, and GM pulling capital out of South Africa."
      ],
      [
        "1980s Pincer",
        "Feedback loop where internal township unrest scared foreign banks into sanctions."
      ]
    ],
    "qs": [
      {
        "q": "Why should Year 9 historians distinguish sporting boycotts from financial sanctions against apartheid?",
        "o": [
          "Sporting boycotts were illegal under the UN, whereas bank freezes were voluntary",
          "Sporting boycotts only affected the 1950s, while financial sanctions ended in 1964",
          "Sporting boycotts shattered white morale, whereas bank freezes and disinvestment crippled regime finances",
          "Financial sanctions had zero impact on white business leaders in Johannesburg"
        ],
        "a": 2,
        "e": "The Olympics ban and 1977 Gleneagles Agreement dealt a psychological blow to white morale, while the 1985 loan freeze and 1986 US Act starved Pretoria of cash."
      },
      {
        "q": "How did internal township resistance and international banking sanctions reinforce each other in 1985?",
        "o": [
          "Foreign banks withdrew independently before any township strikes or boycotts began",
          "The 1988 Wembley Concert caused the 1977 United Nations mandatory arms embargo",
          "Margaret Thatcher ordered Chase Manhattan Bank to fund the UDF in 1985",
          "UDF boycotts, COSATU strikes, and televised emergencies frightened banks into refusing loan rollovers"
        ],
        "a": 3,
        "e": "Internal unrest convinced lenders like Chase Manhattan that apartheid South Africa was an unacceptable financial risk, starving the state of funds for repression."
      }
    ]
  },
  "democracy": {
    "title": "Dismantling Apartheid, 1994 & the TRC",
    "words": [
      [
        "E-U-C-L",
        "Economy, Ungovernable townships, Cold War ending (1989), and Leadership realism."
      ],
      [
        "11 February 1990",
        "Exact date Nelson Mandela walked free after 27 years in prison."
      ],
      [
        "CODESA",
        "1991-93 multiparty talks negotiating an interim constitution despite violent crises."
      ],
      [
        "27 April 1994",
        "South Africa's first one-person-one-vote multiracial elections; ANC won 62.6%."
      ],
      [
        "Ubuntu",
        "Restorative justice principle guiding Desmond Tutu's Truth and Reconciliation Commission."
      ]
    ],
    "qs": [
      {
        "q": "Why did the end of the Cold War (November 1989 Fall of the Berlin Wall) help push F.W. de Klerk toward talks in February 1990?",
        "o": [
          "It removed the ANC's Soviet arms backing and ended Western Cold War tolerance for Pretoria",
          "It gave the ANC brand-new Soviet weapons to invade Pretoria immediately",
          "It forced South Africa to adopt a one-party communist constitution under CODESA",
          "It ended all economic sanctions before Nelson Mandela left Victor Verster Prison"
        ],
        "a": 0,
        "e": "With Soviet power collapsing, de Klerk could no longer use the 'communist threat' to retain Western backing, yet saw a window to negotiate while the ANC lacked Soviet arms."
      },
      {
        "q": "Which statement gives the most balanced historical evaluation of the Truth and Reconciliation Commission (1995-98)?",
        "o": [
          "It executed apartheid leaders like Nuremberg and solved economic inequality overnight",
          "It exposed hidden atrocities and helped prevent civil war, yet amnesty angered victims' families and wealth gaps persisted",
          "It investigated only liberation movements and ignored apartheid security forces completely",
          "It prevented South Africa from holding its first democratic elections until 1998"
        ],
        "a": 1,
        "e": "Desmond Tutu's TRC uncovered hidden truth and averted civil war through truth-for-amnesty, though families like Steve Biko's criticised amnesty and economic inequality endured."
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
