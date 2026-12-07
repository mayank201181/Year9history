/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'us-civil-rights';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The US Civil Rights Movement",
    "words": [
      [
        "Jim Crow laws",
        "Southern state laws enforcing strict racial segregation across public life."
      ],
      [
        "Brown v. Board (1954)",
        "Unanimous Supreme Court ruling declaring segregated public schools inherently unequal."
      ],
      [
        "NAACP",
        "National Association for the Advancement of Colored People, leading legal challenges."
      ],
      [
        "Voting Rights Act (1965)",
        "Federal law outlawing Southern literacy tests and protecting Black ballot access."
      ],
      [
        "De facto segregation",
        "Segregation existing in practice through poverty, housing, and discrimination."
      ]
    ],
    "qs": [
      {
        "q": "Why did Ledger stop Meera from claiming Brown v. Board (1954) integrated schools overnight?",
        "o": [
          "Ten years after Brown, fewer than 2% of Deep South Black pupils were integrated",
          "The Supreme Court overturned Brown v. Board the following year in 1955",
          "Brown v. Board applied only to interstate buses rather than public schools",
          "Every Southern governor voluntarily integrated public high schools in 1954"
        ],
        "a": 0,
        "e": "Southern Massive Resistance stalled desegregation so severely that under 2% of Deep South Black pupils attended integrated schools by 1964."
      },
      {
        "q": "Which federal law actually abolished Southern literacy tests to protect Black voting rights?",
        "o": [
          "The Plessy v. Ferguson ruling of 1896",
          "The Civil Rights Act of 1964",
          "The Voting Rights Act of 1965",
          "The Fair Housing Act of 1968"
        ],
        "a": 2,
        "e": "The 1964 Civil Rights Act ended public segregation and job bias; it took the 1965 Voting Rights Act to outlaw literacy tests."
      }
    ]
  },
  "jimcrow": {
    "title": "Jim Crow, Brown & Little Rock",
    "words": [
      [
        "Plessy v. Ferguson (1896)",
        "Supreme Court ruling legalising segregation under separate but equal for 58 years."
      ],
      [
        "Disenfranchisement",
        "Blocking citizens from voting through poll taxes, literacy tests, and intimidation."
      ],
      [
        "Thurgood Marshall",
        "NAACP chief lawyer in Brown who became the first Black Justice (1967)."
      ],
      [
        "Massive Resistance",
        "Coordinated Southern refusal to integrate schools after Brown II set no deadline."
      ],
      [
        "Little Rock Nine (1957)",
        "Nine Black teenagers escorted into Central High by 1,000 federal paratroopers."
      ],
      [
        "De jure segregation",
        "Racial segregation enforced directly by written state and local laws."
      ]
    ],
    "qs": [
      {
        "q": "Why did NAACP lawyers attack segregation itself in Brown v. Board instead of fighting school-by-school for bigger budgets?",
        "o": [
          "Southern states already spent equal money on Black and white science labs",
          "Proving segregation violated the 14th Amendment struck down its entire legal foundation",
          "The Supreme Court had its own federal army ready to rebuild schools",
          "Plessy v. Ferguson had already expired automatically after fifty years"
        ],
        "a": 1,
        "e": "Fighting school-by-school would have taken centuries and left racial inferiority intact; Brown unanimously ruled segregated schools 'inherently unequal'."
      },
      {
        "q": "What were President Eisenhower's two main motives for sending the 101st Airborne Division to Little Rock in 1957?",
        "o": [
          "To pass the Voting Rights Act and close all public schools in Arkansas",
          "To reward Governor Orval Faubus and ban television crews from Central High",
          "To abolish the NAACP and overturn Chief Justice Earl Warren's ruling",
          "To uphold federal constitutional authority and halt Cold War Soviet propaganda damage"
        ],
        "a": 3,
        "e": "Eisenhower intervened because Governor Faubus defied federal court orders and global TV footage handed Soviet propaganda evidence of US hypocrisy."
      }
    ]
  },
  "directaction": {
    "title": "Montgomery, sit-ins & direct action",
    "words": [
      [
        "Non-violent direct action",
        "Peaceful public protest using economic pressure and moral discipline to expose injustice."
      ],
      [
        "Montgomery Bus Boycott",
        "381-day boycott powered by carpools, economic pressure, and Browder v. Gayle."
      ],
      [
        "SNCC",
        "Student Nonviolent Coordinating Committee, youth group born from 1960 sit-ins."
      ],
      [
        "CORE",
        "Congress of Racial Equality, interracial group launching the 1961 Freedom Rides."
      ],
      [
        "Children's Crusade (1963)",
        "Peaceful Birmingham youth marches met by Bull Connor's hoses and dogs."
      ],
      [
        "M-E-T-F",
        "Moral discipline, Economic pressure, Television shock forcing Federal intervention."
      ]
    ],
    "qs": [
      {
        "q": "How did the 381-day Montgomery Bus Boycott (1955–56) force Montgomery buses to desegregate?",
        "o": [
          "Black riders withdrew ~75% of fares via carpools while Browder v. Gayle won in court",
          "President Eisenhower deployed the 101st Airborne Division to drive Montgomery buses",
          "Rosa Parks spontaneously acted alone without help from the NAACP or WPC",
          "Woolworth's bought the Montgomery bus company in July 1960"
        ],
        "a": 0,
        "e": "Coordinated by the WPC, MIA, and MLK Jr., a 300-car pool starved the bus company of fares until the Supreme Court upheld Browder v. Gayle."
      },
      {
        "q": "Why did Birmingham (1963) trigger JFK's Civil Rights Bill where Albany, Georgia (1961–62) had stalled?",
        "o": [
          "Albany had no Black churches or local civil rights volunteers",
          "Bull Connor unleashed fire hoses and dogs on national TV, unlike Albany's polite arrests",
          "Police Chief Laurie Pritchett used attack dogs on television cameras in Albany",
          "Television had not yet been invented during the Albany protests"
        ],
        "a": 1,
        "e": "Over 90% of US homes owned a TV by 1963; Bull Connor's televised brutality against disciplined young marchers created unstoppable pressure on JFK."
      }
    ]
  },
  "laws": {
    "title": "March, Selma & federal laws (1964–65)",
    "words": [
      [
        "March on Washington (1963)",
        "250,000-strong Lincoln Memorial rally featuring MLK's I Have a Dream speech."
      ],
      [
        "Civil Rights Act (1964)",
        "Law ending public segregation, job discrimination (EEOC), and segregated school funds."
      ],
      [
        "Filibuster",
        "Extended Senate speeches used by Southern politicians to delay civil rights bills."
      ],
      [
        "Bloody Sunday (1965)",
        "Alabama troopers attacking ~600 peaceful Selma marchers on Edmund Pettus Bridge."
      ],
      [
        "Preclearance",
        "Voting Rights Act rule requiring federal approval before changing Southern voting laws."
      ]
    ],
    "qs": [
      {
        "q": "Why did civil rights activists march in Selma in March 1965 even after the Civil Rights Act of 1964 became law?",
        "o": [
          "The 1964 Act applied only to Northern states outside Alabama",
          "President Johnson had vetoed the Civil Rights Act in July 1964",
          "The 1964 Act left literacy tests intact, keeping under 2% of Selma Black adults registered",
          "The 1964 Act had banned peaceful marches across federal bridges"
        ],
        "a": 2,
        "e": "The 1964 Civil Rights Act opened public spaces and jobs ('64 = Door'), but did not outlaw literacy tests — requiring Selma and the 1965 Voting Rights Act."
      },
      {
        "q": "Which evidence best demonstrates the immediate measurable impact of the 1965 Voting Rights Act?",
        "o": [
          "Mississippi Black voter registration stayed below 2% until the 1980s",
          "Only 600 new Black voters registered across the entire South in 1965",
          "Southern literacy tests were moved from county courts to high schools",
          "Mississippi Black voter registration surged from 6.7% (1964) to 59.8% (1967)"
        ],
        "a": 3,
        "e": "Outlawing literacy tests and sending federal registrars added over 250,000 voters in 1965 and lifted Mississippi registration from 6.7% to 59.8% by 1967."
      }
    ]
  },
  "blackpower": {
    "title": "Malcolm X, Black Power & the Panthers",
    "words": [
      [
        "Watts Uprising (1965)",
        "Six-day Los Angeles revolt five days after VRA over Northern urban injustice."
      ],
      [
        "Malcolm X",
        "NOI speaker championing Black pride and self-defence; broadened after 1964 Hajj."
      ],
      [
        "Black Power (1966)",
        "Stokely Carmichael's call for Black political control, self-reliance, and cultural pride."
      ],
      [
        "Black Panther Party",
        "Oakland group combining Ten-Point Program, police patrols, and Free Breakfast clinics."
      ],
      [
        "COINTELPRO",
        "Secret FBI programme infiltrating and disrupting civil rights and Black Power groups."
      ],
      [
        "Radical flank effect",
        "Militant voices making politicians more eager to negotiate with moderate leaders."
      ]
    ],
    "qs": [
      {
        "q": "How did Malcolm X's outlook evolve after leaving the Nation of Islam and making his April 1964 Hajj to Mecca?",
        "o": [
          "He rejected racial separatism and grew open to multiracial alliances against racism",
          "He abandoned Black pride and joined Governor Faubus's Massive Resistance",
          "He called for unprovoked attacks on peaceful SNCC student volunteers",
          "He stopped speaking about racism after the 1964 Civil Rights Act passed"
        ],
        "a": 0,
        "e": "Seeing Muslims of all races worship as equals in Mecca led Malcolm X to found the OAAU and welcome multiracial solidarity while keeping self-defence."
      },
      {
        "q": "Why is it misleading to dismiss the Black Panther Party (1966) purely as a violent group?",
        "o": [
          "They only campaigned for Southern bus desegregation in Montgomery",
          "Alongside open-carry patrols, they ran Free Breakfast for Children and free health clinics",
          "They received full funding and political backing from FBI COINTELPRO",
          "They opposed Richard Nixon by refusing to publish any political programme"
        ],
        "a": 1,
        "e": "Alongside armed patrols monitoring police brutality under California open-carry laws, Panther Survival Programs fed tens of thousands of children weekly."
      }
    ]
  },
  "verdict": {
    "title": "1968 verdict, sources & essay skills",
    "words": [
      [
        "Fair Housing Act (1968)",
        "Federal law passed days after MLK's murder banning racial housing discrimination."
      ],
      [
        "Kerner Commission (1968)",
        "Presidential inquiry warning America risked two societies, separate and unequal."
      ],
      [
        "NOP",
        "Source check analysing Nature, Origin, and Purpose to weigh reliability."
      ],
      [
        "Poor People's Campaign",
        "MLK's 1968 drive tackling poverty, converging with Black Power's urban focus."
      ],
      [
        "B-M-L-S-F-B-W-C-S-V",
        "Chronology hook ordering ten key civil rights milestones from 1954 to 1965."
      ]
    ],
    "qs": [
      {
        "q": "Why does the 1968 Kerner Commission carry huge weight when evaluated using NOP (Nature, Origin, Purpose)?",
        "o": [
          "It was written by Southern segregationist governors praising Jim Crow laws",
          "It claimed the 1964 and 1965 Acts had completely ended American poverty",
          "It was LBJ's own official presidential inquiry admitting urban inequality stayed severe",
          "It was an anonymous leaflet printed before the 1954 Brown ruling"
        ],
        "a": 2,
        "e": "Because an official presidential commission appointed by LBJ—not a radical protest group—warned of 'two societies… separate and unequal', its critique is highly credible."
      },
      {
        "q": "What is the strongest way to structure a Year 9 conclusion assessing Civil Rights progress by 1968?",
        "o": [
          "Claim full equality was achieved as soon as the 1965 Act passed",
          "List every date from 1896 to 1968 without weighing successes or limits",
          "Blame every problem solely on Black Power while ignoring white backlash",
          "Weigh major legal and political (de jure) wins against persistent economic (de facto) limits"
        ],
        "a": 3,
        "e": "Top-band essays balance dismantling legal Jim Crow (1964, 1965, 1968) against unfinished economic inequality (Black poverty ~3x white rate) and backlash."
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
