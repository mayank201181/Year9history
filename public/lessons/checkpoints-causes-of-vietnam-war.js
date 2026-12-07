/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'causes-of-vietnam-war';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "Dominoes on the 17th Parallel",
    "words": [
      [
        "17th parallel",
        "Temporary line of latitude dividing North and South Vietnam under the 1954 Geneva Accords."
      ],
      [
        "Creeping escalation",
        "Gradual twenty-year growth of US involvement in Vietnam from 1945 to 1965."
      ],
      [
        "Viet Minh",
        "Ho Chi Minh's 1941–54 league fighting Japanese occupation and French colonial rule."
      ],
      [
        "Viet Cong",
        "South Vietnamese Communist guerrillas formed in December 1960 to fight Diem and America."
      ],
      [
        "Gulf of Tonkin Resolution",
        "August 1964 congressional measure granting LBJ wide war powers without declaring formal war."
      ]
    ],
    "qs": [
      {
        "q": "Why did Ledger correct Meera's claim about a permanent 38th parallel split and a sudden 1965 start?",
        "o": [
          "The 38th parallel divided Vietnam permanently after the Second World War ended in 1945",
          "The 38th parallel divided Korea; Geneva temporarily split Vietnam at the 17th parallel in 1954",
          "Vietnam was never divided at all until US Marines landed at Da Nang in 1965",
          "Geneva permanently split Vietnam along the 17th parallel with no elections ever promised"
        ],
        "a": 1,
        "e": "The 38th parallel divided Korea; the 1954 Geneva Accords temporarily divided Vietnam at the 17th parallel during 20 years of creeping escalation."
      },
      {
        "q": "How did Lens correct Meera's description of the August 1964 Gulf of Tonkin events?",
        "o": [
          "Hundreds of US sailors died on 2 August and Congress signed a formal declaration of war",
          "The Gulf of Tonkin incident actually happened in 1954 during the Battle of Dien Bien Phu",
          "Zero US sailors died on 2 August, 4 August was disputed, and Congress passed a resolution rather than formal war",
          "North Vietnam sank two American destroyers on 4 August before Congress refused to act"
        ],
        "a": 2,
        "e": "USS Maddox suffered zero US casualties on 2 August, the 4 August incident almost certainly never occurred, and Congress passed the Gulf of Tonkin Resolution instead of declaring formal war."
      }
    ]
  },
  "indochina": {
    "title": "French Indochina & the 17th parallel",
    "words": [
      [
        "Decolonisation",
        "Process of colonies winning independence and self-rule from foreign European empires."
      ],
      [
        "French Indochina",
        "France's Southeast Asian empire comprising modern-day Vietnam, Laos, and Cambodia."
      ],
      [
        "Guerrilla movement",
        "Small-group ambush fighters blending into villages to resist larger conventional armies."
      ],
      [
        "Dien Bien Phu",
        "Decisive May 1954 battle where 10,000 French troops surrendered to General Vo Nguyen Giap."
      ],
      [
        "Geneva Accords",
        "July 1954 talks freeing Laos and Cambodia and temporarily splitting Vietnam for 1956 elections."
      ],
      [
        "Demilitarised Zone (DMZ)",
        "Weapon-free buffer zone separating North and South Vietnam along the 17th parallel."
      ]
    ],
    "qs": [
      {
        "q": "Why did ordinary Vietnamese peasants strongly support Ho Chi Minh and the Viet Minh between 1941 and 1954?",
        "o": [
          "They promised independence, cut harsh rents, redistributed landlords' fields, and defeated France at Dien Bien Phu",
          "They promised to restore French colonial rule in exchange for higher rice exports",
          "They signed a military alliance with Japan to keep European empires in Asia",
          "They cancelled land reform and handed village fields back to wealthy landlords"
        ],
        "a": 0,
        "e": "Ho Chi Minh combined anti-colonial nationalism with practical peasant reforms and military proof of success at Dien Bien Phu in May 1954."
      },
      {
        "q": "Which crucial fact about the July 1954 Geneva Accords helped turn a temporary border into a lasting Cold War divide?",
        "o": [
          "Laos and Cambodia remained French colonies until 1965",
          "Ho Chi Minh refused to allow any elections to take place in 1956",
          "France won the Battle of Dien Bien Phu and kept control of Hanoi",
          "Neither the United States nor South Vietnam signed the Geneva Accords"
        ],
        "a": 3,
        "e": "Because neither Washington nor South Vietnam signed the Geneva Accords, the temporary 17th parallel hardened into a permanent Cold War battlefront."
      }
    ]
  },
  "domino": {
    "title": "Containment & the Domino Theory",
    "words": [
      [
        "Cold War",
        "Post-1945 global ideological clash between US Capitalist democracy and Soviet Communism."
      ],
      [
        "Containment",
        "1947 Truman Doctrine policy aimed at stopping Communism spreading to any new country."
      ],
      [
        "Domino Theory",
        "Eisenhower's 1954 fear that losing Vietnam would topple Southeast Asia to Communism."
      ],
      [
        "Malayan Emergency",
        "1948–60 conflict where Commonwealth forces fought Communist insurgents north of Singapore."
      ],
      [
        "SEATO",
        "Anti-Communist Southeast Asia Treaty Organization formed by the US in September 1954."
      ]
    ],
    "qs": [
      {
        "q": "Why did the United States reverse its traditional anti-colonialism and pay roughly 80% of France's Indochina war costs by 1954?",
        "o": [
          "America hoped to take over France's rubber and coal plantations for US factories",
          "Ho Chi Minh had refused to quote the US Declaration of Independence in 1945",
          "Mao's 1949 China victory and the Korean War made stopping Communism in Asia America's top Cold War priority",
          "Eisenhower wanted France to stay in Indochina permanently to replace SEATO"
        ],
        "a": 2,
        "e": "After China turned Communist in 1949 and the Korean War broke out in 1950, Cold War Containment overrode US anti-colonialism."
      },
      {
        "q": "What did events after Saigon fell in 1975 reveal about Eisenhower's Domino Theory?",
        "o": [
          "Every country from Vietnam down to Singapore and Australia became Communist immediately",
          "Laos and Cambodia turned Communist, yet Thailand, Malaysia, and Singapore stayed non-Communist",
          "None of Vietnam's neighbours ever experienced Communist governments after 1975",
          "Vietnam refused to join regional groups like ASEAN even decades later"
        ],
        "a": 1,
        "e": "While Laos and Cambodia became Communist in 1975, Thailand, Malaysia, and Singapore stayed non-Communist, showing the theory underestimated local nationalism."
      }
    ]
  },
  "diem": {
    "title": "Diem, the Viet Cong & JFK's advisers",
    "words": [
      [
        "Ngo Dinh Diem",
        "US-backed anti-Communist Catholic leader of South Vietnam overthrown in November 1963."
      ],
      [
        "Strategic Hamlets",
        "1962 programme forcibly relocating peasants into barbed-wire compounds to isolate guerrillas."
      ],
      [
        "Buddhist Crisis",
        "1963 protests against Diem's anti-Buddhist policies, including monk Thich Quang Duc's self-immolation."
      ],
      [
        "National Liberation Front",
        "South Vietnamese Communist guerrilla movement formed in December 1960, nicknamed the Viet Cong."
      ],
      [
        "Ho Chi Minh Trail",
        "Jungle supply network through Laos and Cambodia feeding North Vietnamese aid south."
      ],
      [
        "Coup",
        "Sudden violent overthrow of a government, such as the November 1963 generals' revolt."
      ]
    ],
    "qs": [
      {
        "q": "Why did Ngo Dinh Diem and the United States refuse to hold the promised July 1956 reunification elections?",
        "o": [
          "US intelligence warned that Ho Chi Minh would win around 80% of the nationwide vote",
          "The Viet Cong had already overthrown Ngo Dinh Diem in Saigon in 1955",
          "The Geneva Accords had forbidden elections until after 1965",
          "North Vietnam had refused to allow observers from China and the USSR"
        ],
        "a": 0,
        "e": "US intelligence — later confirmed in Eisenhower's memoirs — estimated Ho Chi Minh would win about 80% of the vote as Vietnam's independence hero."
      },
      {
        "q": "How did President John F. Kennedy escalate American involvement in South Vietnam between 1961 and November 1963?",
        "o": [
          "He withdrew all 900 Eisenhower advisers to avoid a land war in Asia",
          "He launched Operation Rolling Thunder and landed 3,500 Marines at Da Nang",
          "He passed the Gulf of Tonkin Resolution through Congress in August 1963",
          "He expanded US military advisers from around 900 to over 16,000, including Green Berets and helicopter pilots"
        ],
        "a": 3,
        "e": "JFK surged US military advisers from about 900 under Eisenhower to over 16,000 by November 1963, deepening America's commitment."
      }
    ]
  },
  "tonkin": {
    "title": "Gulf of Tonkin & 1965 escalation",
    "words": [
      [
        "USS Maddox",
        "US intelligence destroyer fired on in the Gulf of Tonkin on 2 August 1964."
      ],
      [
        "Blank cheque",
        "Unconditional power — Congress gave LBJ authority to take 'all necessary measures'."
      ],
      [
        "Operation Rolling Thunder",
        "Sustained US aerial bombing campaign against North Vietnam launched in March 1965."
      ],
      [
        "Da Nang",
        "Coastal landing site where 3,500 US Marines arrived on 8 March 1965."
      ],
      [
        "War Powers Resolution",
        "1973 US law passed by Congress later to restrict presidential warmaking powers."
      ]
    ],
    "qs": [
      {
        "q": "What did later declassified NSA records reveal about the reported 4 August 1964 second attack in the Gulf of Tonkin?",
        "o": [
          "North Vietnamese battleships sank USS Turner Joy during a daylight raid",
          "The second attack almost certainly never happened and was caused by storm waves and jumpy sonar",
          "President Johnson refused to tell Congress about the 4 August radar reports",
          "The attack happened off Da Nang after Operation Rolling Thunder had already begun"
        ],
        "a": 1,
        "e": "Even the ship's captain radioed doubts, and later declassified NSA records confirmed the 4 August attack almost certainly never occurred."
      },
      {
        "q": "Which order matches the T–E–K–J staircase of four US Presidents who escalated America's role in Vietnam?",
        "o": [
          "Eisenhower, then Truman, then Johnson, then Kennedy",
          "Truman, then Kennedy, then Eisenhower, then Johnson",
          "Truman, then Eisenhower, then Kennedy, then Johnson",
          "Kennedy, then Truman, then Eisenhower, then Johnson"
        ],
        "a": 2,
        "e": "T–E–K–J stands for Truman (Containment), Eisenhower (Domino Theory, 80% French costs, ~900 advisers), Kennedy (16,000 advisers), and Johnson (Tonkin 1964 & 1965 combat)."
      }
    ]
  },
  "compare": {
    "title": "Comparing wars: WWI vs Vietnam",
    "words": [
      [
        "I–T–F–S",
        "Four comparative essay lenses: Ideology, Territory, Flashpoint, and Speed of Escalation."
      ],
      [
        "Flashpoint",
        "Trigger incident giving primed leaders a pretext to escalate, like Sarajevo or Tonkin."
      ],
      [
        "Speed of escalation",
        "Sharpest structural contrast: WWI's 37-day chain reaction versus Vietnam's 20-year creep."
      ],
      [
        "Thematic comparison",
        "Structuring paragraphs by shared themes side by side rather than two separate halves."
      ]
    ],
    "qs": [
      {
        "q": "What is one major similarity between the Sarajevo assassination (1914) and the Gulf of Tonkin incident (1964)?",
        "o": [
          "Both gave already-primed leaders a pretext backed by a 'blank cheque' to escalate into major war",
          "Both involved undisputed royal assassinations watched by hundreds of witnesses",
          "Both triggered continental war across rigid railway timetables in exactly 37 days",
          "Both began as anti-colonial uprisings against French rule in Southeast Asia"
        ],
        "a": 0,
        "e": "Austria-Hungary used Sarajevo backed by Germany's 5 July blank cheque, while LBJ used Gulf of Tonkin to win Congress's 7 August Resolution blank cheque."
      },
      {
        "q": "How should you structure a top-band Year 9 essay comparing the causes of WWI and the Vietnam War?",
        "o": [
          "Write the entire first half on WWI and the entire second half on Vietnam",
          "Focus exclusively on Cold War ideology and leave out local South Vietnamese causes",
          "List dates in chronological order without comparing similarities or differences",
          "Organise paragraphs by shared themes — Ideology, Territory, Flashpoint, Speed — using direct comparison signposts"
        ],
        "a": 3,
        "e": "Top essays compare both wars directly within each thematic paragraph (I–T–F–S) using comparison words like 'Similarly…' and 'Whereas in 1914…'."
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
