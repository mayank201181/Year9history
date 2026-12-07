/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'indian-independence';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "A Handful of Salt",
    "words": [
      [
        "British Raj",
        "Direct rule of India by the British Crown from 1858 to 1947."
      ],
      [
        "Satyagraha",
        "Active, disciplined non-violent civil disobedience, meaning truth-force against unjust laws."
      ],
      [
        "Lahore Resolution",
        "1940 Muslim League resolution formally demanding a separate homeland, Pakistan."
      ],
      [
        "Radcliffe Line",
        "1947 Partition border drawn in barely five weeks by Sir Cyril Radcliffe."
      ],
      [
        "Sarojini Naidu",
        "Indian nationalist leader who led women during the 1930 Salt March."
      ]
    ],
    "qs": [
      {
        "q": "Why did Ledger jump in to correct Meera's timeline about the 1930 Salt March and the Muslim League?",
        "o": [
          "Britain stayed 17 more years until August 1947, and the League demanded Pakistan only in 1940",
          "The Salt March actually occurred in 1947 right after the Lahore Resolution",
          "The Muslim League was founded in 1940 and immediately forced Britain to leave",
          "India gained complete independence within five weeks of the 1930 Dandi march"
        ],
        "a": 0,
        "e": "British rule continued for 17 more years after 1930, and the Muslim League (founded 1906) formally called for Pakistan in the 1940 Lahore Resolution."
      },
      {
        "q": "How did Seal correct Meera's description of Satyagraha and who took part?",
        "o": [
          "Satyagraha meant passively doing nothing while waiting for British elections",
          "Satyagraha was active non-violent civil disobedience involving tens of thousands of women",
          "Satyagraha was an armed military campaign led solely by male lawyers",
          "Satyagraha banned Indian women from marching or picketing cloth shops"
        ],
        "a": 1,
        "e": "Satyagraha was active, disciplined civil disobedience—not passive waiting—and tens of thousands of Indian women marched alongside leaders like Sarojini Naidu."
      }
    ]
  },
  "raj": {
    "title": "The British Raj & Amritsar (1919)",
    "words": [
      [
        "Jewel in the Crown",
        "India's imperial value: raw materials, Lancashire cloth market, taxes, and army."
      ],
      [
        "Indian National Congress",
        "Nationalist party founded in 1885 that evolved to demand complete independence."
      ],
      [
        "All-India Muslim League",
        "Party founded in Dhaka in 1906 to protect Muslim political rights."
      ],
      [
        "Rowlatt Acts",
        "March 1919 laws allowing two years detention without trial and censorship."
      ],
      [
        "Jallianwala Bagh",
        "Amritsar walled garden where General Dyer fired without warning on 13 April 1919."
      ],
      [
        "Hunter Commission",
        "British inquiry counting 379 Amritsar dead, versus over 1,000 estimated by Congress."
      ]
    ],
    "qs": [
      {
        "q": "Which three-step causation chain explains why moderate Indian trust in British rule shattered in 1919?",
        "o": [
          "1857 Rebellion, then the 1930 Salt March, then the 1945 Labour election",
          "Lahore Resolution, then the Cripps Mission, then the Royal Indian Navy Mutiny",
          "WWI service by 1.3 million Indians, betrayed by the Rowlatt Acts, then the Amritsar Massacre",
          "Founding of the Muslim League, then the Montagu Declaration, then the Gandhi-Irwin Pact"
        ],
        "a": 2,
        "e": "Loyal WWI service raised hopes of self-rule, which Britain betrayed through the March 1919 Rowlatt Acts and the 13 April 1919 Jallianwala Bagh Massacre."
      },
      {
        "q": "Why do historians contrast Britain's Hunter Commission figure (379 dead) with Indian Congress estimates (1,000+) at Amritsar?",
        "o": [
          "Both inquiries recorded identical casualty figures after Jallianwala Bagh",
          "Congress refused to investigate the Amritsar shootings until 1947",
          "General Dyer warned the crowd for an hour before opening fire",
          "It highlights source bias and why colonial and nationalist casualty evidence must be weighed"
        ],
        "a": 3,
        "e": "Contrasting official British figures (379 dead, ~1,200 wounded) with Congress estimates (over 1,000 killed) shows why historians evaluate perspective and bias."
      }
    ]
  },
  "satyagraha": {
    "title": "Gandhi, Satyagraha & the Salt March",
    "words": [
      [
        "Ahimsa",
        "Strict non-violence rejecting hatred or retaliation, shown after Chauri Chaura in 1922."
      ],
      [
        "Swadeshi and Khadi",
        "Boycotting imported British cloth while spinning hand-woven Indian cotton on a charkha."
      ],
      [
        "Purna Swaraj",
        "Complete Independence declared by Congress under Jawaharlal Nehru in December 1929."
      ],
      [
        "Dandi Salt March",
        "Gandhi's 240-mile, 24-day walk in 1930 defying the British salt monopoly."
      ],
      [
        "Dharasana Salt Works",
        "May 1930 protest where beatings reported by Webb Miller sparked worldwide outrage."
      ],
      [
        "Lose-lose dilemma",
        "Trap forcing Britain either to lose tax authority or lose global moral legitimacy."
      ]
    ],
    "qs": [
      {
        "q": "Why did Mahatma Gandhi halt the Non-Cooperation Movement in February 1922?",
        "o": [
          "Britain had already granted Purna Swaraj to Congress",
          "Angry protesters burned a police station at Chauri Chaura, killing 22 policemen",
          "Viceroy Lord Irwin signed the Gandhi-Irwin Pact in February 1922",
          "Lancashire textile mills lowered the price of imported cotton cloth"
        ],
        "a": 1,
        "e": "Calling off the movement after 22 policemen died at Chauri Chaura proved Gandhi's disciplined commitment to Ahimsa (non-violence)."
      },
      {
        "q": "How did the 240-mile 1930 Salt March trap the British Raj in a lose-lose dilemma?",
        "o": [
          "Do nothing and colonial tax authority collapses; beat peaceful marchers and lose global moral legitimacy",
          "Ignore the march and win worldwide praise; lower salt taxes and end the Raj immediately",
          "Arrest 60,000 marchers and end press reporting; allow salt making and double textile exports",
          "Negotiate with the Muslim League in 1930; send British troops to South Africa"
        ],
        "a": 0,
        "e": "Doing nothing made British law look powerless, while arresting over 60,000 and beating unresisting marchers at Dharasana shattered Britain's moral claim worldwide."
      }
    ]
  },
  "pressures": {
    "title": "Quit India, WWII & rival leaders",
    "words": [
      [
        "Quit India Movement",
        "August 1942 Congress campaign demanding immediate British exit under Do or Die."
      ],
      [
        "Jawaharlal Nehru",
        "Secular socialist Congress leader who became India's first Prime Minister in 1947."
      ],
      [
        "Muhammad Ali Jinnah",
        "Muslim League leader who feared permanent minority status and championed Pakistan."
      ],
      [
        "Subhas Chandra Bose",
        "Radical nationalist who formed the Indian National Army with Japanese support."
      ],
      [
        "Clement Attlee",
        "Labour Prime Minister elected in July 1945 who backed NHS and decolonisation."
      ],
      [
        "RIN Mutiny",
        "February 1946 revolt by 20,000+ Indian sailors in Bombay and Karachi."
      ]
    ],
    "qs": [
      {
        "q": "What unintended political consequence followed Britain jailing Congress leaders after the August 1942 Quit India Movement?",
        "o": [
          "The Muslim League disbanded and merged into Congress before 1945",
          "Viceroy Linlithgow immediately granted India full wartime independence",
          "Jinnah's Muslim League organised freely and expanded support for Pakistan",
          "Subhas Chandra Bose became Prime Minister of a united India in 1944"
        ],
        "a": 2,
        "e": "With Gandhi, Nehru, and Congress leaders jailed until 1944-45, Jinnah's Muslim League backed the war effort and built strong support for its 1940 Lahore Resolution."
      },
      {
        "q": "Which four pressures make up the S-W-A-M memory hook explaining Britain's 1947 withdrawal?",
        "o": [
          "Salt laws, Weapons, Amritsar, and Montagu Declaration",
          "Swadeshi, Webb Miller, Ahimsa, and Mountbatten",
          "South Africa, War Council, Algeciras, and Marne",
          "Satyagraha, WWII bankruptcy, Attlee's 1945 Labour government, and Military unrest"
        ],
        "a": 3,
        "e": "S-W-A-M links Satyagraha mass protest, WWII £1.3 billion debt, Attlee's 1945 Labour government, and military unrest (INA trials and 1946 RIN Mutiny)."
      }
    ]
  },
  "partition": {
    "title": "1947 Independence & Partition",
    "words": [
      [
        "Cabinet Mission Plan",
        "Failed 1946 British compromise proposing a loose, united Indian federation."
      ],
      [
        "Direct Action Day",
        "16 August 1946 Muslim League protest that sparked deadly Calcutta communal riots."
      ],
      [
        "Mountbatten Plan",
        "June 1947 plan bringing British exit forward ten months to August 1947."
      ],
      [
        "Partition of 1947",
        "Division creating Pakistan on 14 August and India on 15 August 1947."
      ],
      [
        "Punjab and Bengal",
        "Two religiously mixed provinces sliced apart by the rushed 1947 Radcliffe Line."
      ]
    ],
    "qs": [
      {
        "q": "Why did Lord Mountbatten's timetable and Sir Cyril Radcliffe's border intensify Partition panic in August 1947?",
        "o": [
          "Mountbatten pulled exit 10 months early, leaving Radcliffe five weeks and announcing the border two days late",
          "Radcliffe spent five years surveying villages across Punjab and Bengal before independence",
          "Britain published the exact border in March 1947 and kept full peacekeeper armies in place until 1950",
          "Pakistan and India waited until June 1948 to celebrate independence peacefully"
        ],
        "a": 0,
        "e": "Moving departure forward by 10 months gave Radcliffe (who had never visited India) barely five weeks, and announcing the border on 17 August stranded millions overnight."
      },
      {
        "q": "Which sequence correctly matches the C-D-M-R turning points leading to Partition in 1946-1947?",
        "o": [
          "Cripps Mission, Dandi March, Montagu Declaration, Rowlatt Acts",
          "Cabinet Mission fails, Direct Action Day riots, Mountbatten Plan, Radcliffe Line",
          "Chauri Chaura, Dharasana, Muslim League 1906, RIN Mutiny",
          "Congress 1885, Dyer inquiry, March 1947 arrival, Red Fort trials"
        ],
        "a": 1,
        "e": "C-D-M-R traces the failed 1946 Cabinet Mission, 16 August 1946 Direct Action Day riots, June 1947 Mountbatten Plan, and August 1947 Radcliffe Line."
      }
    ]
  },
  "verdict": {
    "title": "How far did non-violence succeed?",
    "words": [
      [
        "Multi-causal judgement",
        "Weighing Satyagraha alongside WWII debt, Attlee, and military unrest instead of one cause."
      ],
      [
        "Consent and legitimacy",
        "Empires rule cheaply only when subjects cooperate; Satyagraha destroyed British moral authority."
      ],
      [
        "Attlee's verdict",
        "His claim that Gandhi's impact was minimal, judged incomplete by many historians."
      ],
      [
        "Global civil rights",
        "Satyagraha inspired Martin Luther King Jr. in the US and Kwame Nkrumah in Ghana."
      ],
      [
        "International Day of Non-Violence",
        "UN observance every 2 October honouring Mahatma Gandhi's birthday and peaceful change."
      ]
    ],
    "qs": [
      {
        "q": "Why do many historians challenge Clement Attlee's later remark that Gandhi's impact on 1947 was 'minimal'?",
        "o": [
          "Gandhi commanded the Royal Indian Navy ships during the February 1946 mutiny",
          "Britain actually emerged wealthy from WWII with zero war debts owed to India",
          "Decades of Satyagraha had already mobilised millions and destroyed Britain's moral legitimacy and consent",
          "Attlee was Prime Minister in 1930 when the Dandi Salt March immediately ended the Raj"
        ],
        "a": 2,
        "e": "While WWII bankruptcy, Attlee's election, and 1946 military unrest drove the 1947 timing, Satyagraha had already stripped Britain of Indian consent and moral authority."
      },
      {
        "q": "How should a top Year 9 essay structure an answer to 'How far did non-violent protest alone achieve 1947 independence?'",
        "o": [
          "Give 100% credit to Gandhi and skip WWII, Attlee, Bose, and Partition completely",
          "Write a chronological story from 1858 to 1947 without making any judgement",
          "Focus exclusively on the 1919 Amritsar Massacre and ignore everything after 1930",
          "Weigh Satyagraha's achievements against WWII, Attlee, military unrest, and Partition in a balanced three-paragraph judgement"
        ],
        "a": 3,
        "e": "A top-band evaluation weighs how far Satyagraha succeeded, compares other decisive pressures and Partition's limits, and reaches a linked multi-causal judgement."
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
