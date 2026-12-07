/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'causes-of-ww1';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The Powder Keg of 1914",
    "words": [
      [
        "MAIN",
        "Four long-term causes: Militarism, Alliances, Imperialism, and Nationalism."
      ],
      [
        "July Crisis",
        "Five-week chain of decisions from 28 June to 4 August 1914."
      ],
      [
        "Triple Entente",
        "Loose friendly understanding linking Britain, France, and Russia by 1907."
      ],
      [
        "HMS Dreadnought",
        "Revolutionary 1906 British battleship that sparked the Anglo-German naval race."
      ],
      [
        "Historiography",
        "Study of how historians debate rival interpretations of past events."
      ]
    ],
    "qs": [
      {
        "q": "Why did Ledger jump in to correct Meera's corkboard at the start of the episode?",
        "o": [
          "1918 was the end of WWI, which actually began in August 1914 after 37 days",
          "The First World War actually began in June 1918 immediately after Sarajevo",
          "Sarajevo caused Britain to declare war on Austria-Hungary the very next morning",
          "World War One began in 1907 when the Triple Entente was first signed"
        ],
        "a": 0,
        "e": "1918 was when WWI ended; the war started in August 1914 after 37 days of July Crisis escalation."
      },
      {
        "q": "What happened to Italy in August 1914 despite belonging to the Triple Alliance?",
        "o": [
          "Italy invaded neutral Belgium alongside German forces on 4 August",
          "Italy stayed neutral in 1914 and later joined the Allies in 1915",
          "Italy declared war on Britain and France immediately after Sarajevo",
          "Italy signed the 1839 Treaty of London to protect Serbia"
        ],
        "a": 1,
        "e": "Italy used its defensive escape clause to stay neutral in 1914 and joined the Allied Powers in 1915."
      }
    ]
  },
  "alliances": {
    "title": "Ideology, nationalism & two armed camps",
    "words": [
      [
        "Security dilemma",
        "Treaties made for safety make neighbours feel threatened and form rival pacts."
      ],
      [
        "Weltpolitik",
        "Kaiser Wilhelm II's aggressive policy seeking overseas colonies and a global fleet."
      ],
      [
        "Two-Power Standard",
        "British policy keeping the Royal Navy larger than the next two combined."
      ],
      [
        "Centrifugal nationalism",
        "Empire-splitting nationalism threatening multi-ethnic empires like Austria-Hungary."
      ],
      [
        "Encirclement",
        "Germany's fear of being trapped between France, Russia, and British sea power."
      ],
      [
        "Triple Alliance",
        "1882 defensive pact of Germany, Austria-Hungary, and Italy (neutral in 1914)."
      ]
    ],
    "qs": [
      {
        "q": "Why is it inaccurate to say the Triple Entente legally forced Britain to declare war in 1914?",
        "o": [
          "Britain left the Triple Entente before the 1914 crisis began",
          "The Triple Entente only included Germany, Austria-Hungary, and Italy",
          "Entente meant a loose friendly understanding with no automatic legal war obligation",
          "Britain had already signed a binding defence alliance with Germany in 1907"
        ],
        "a": 2,
        "e": "The 1904 and 1907 Ententes settled colonial disputes rather than binding Britain to fight automatically; Belgium's invasion was the legal trigger."
      },
      {
        "q": "How did nationalism affect Austria-Hungary differently from newly unified Germany?",
        "o": [
          "It united all ethnic groups inside Austria-Hungary under a single Slavic language",
          "It had no effect in the Balkans until after 1918",
          "It forced Germany to break apart into smaller kingdoms in 1871",
          "Centrifugal Slavic nationalism threatened to split multi-ethnic Austria-Hungary apart"
        ],
        "a": 3,
        "e": "While nationalism unified Germany (1871) and inspired Greater Serbia, centrifugal nationalism threatened to break up the multi-ethnic Habsburg Empire."
      }
    ]
  },
  "arms": {
    "title": "Militarism, Dreadnoughts & Schlieffen",
    "words": [
      [
        "Militarism",
        "Political culture where generals, conscription, and rigid war timetables override diplomacy."
      ],
      [
        "Conscription",
        "Compulsory military service that trained millions of young European men."
      ],
      [
        "Naval Race",
        "Anglo-German Dreadnought competition won by Britain 29 to 17 by 1914."
      ],
      [
        "Schlieffen Plan",
        "Germany's 1905 plan to beat France via neutral Belgium in six weeks."
      ],
      [
        "Plan XVII",
        "France's offensive war plan aimed at charging straight into Alsace-Lorraine."
      ]
    ],
    "qs": [
      {
        "q": "Why did launching HMS Dreadnought in 1906 paradoxically make Britain feel less secure?",
        "o": [
          "Germany secretly built more Dreadnoughts than Britain by 1914",
          "It made older warships obsolete overnight, resetting the naval scoreboard to zero",
          "The ship sank during its maiden voyage in the North Sea",
          "It forced Britain to abandon its alliance with Russia in 1906"
        ],
        "a": 1,
        "e": "By making Britain's huge older fleet obsolete, HMS Dreadnought reset the race to zero and gave Germany a chance to catch up."
      },
      {
        "q": "What was the fatal flaw of Germany's Schlieffen Plan during a diplomatic crisis?",
        "o": [
          "Its rigid railway timetables meant Russian mobilisation triggered an immediate attack on France and Belgium",
          "It required Germany to wait six weeks before mobilising any troops at all",
          "It relied on Italy invading Britain across the English Channel first",
          "It left Germany with no railway lines connecting east and west"
        ],
        "a": 0,
        "e": "Rigid timetables left no diplomatic breathing room: once Russia mobilised, German generals insisted on attacking France through neutral Belgium immediately."
      }
    ]
  },
  "crises": {
    "title": "Territory & the Balkan powder keg",
    "words": [
      [
        "Alsace-Lorraine",
        "Coal- and iron-rich border province annexed by Germany from France in 1871."
      ],
      [
        "Revanchism",
        "Lasting French desire for revenge to recover lost territory from Germany."
      ],
      [
        "Moroccan Crises",
        "1905 Tangier and 1911 Agadir stand-offs that backfired and tightened Anglo-French ties."
      ],
      [
        "Bosnian Crisis",
        "1908 Habsburg annexation of Bosnia-Herzegovina that humiliated Russia and angered Serbia."
      ],
      [
        "Balkan Wars",
        "1912–13 wars expelling Ottoman rule and doubling Serbia's territory and population."
      ]
    ],
    "qs": [
      {
        "q": "How did Germany's challenges in Morocco (1905 Tangier and 1911 Agadir) backfire?",
        "o": [
          "France surrendered Alsace-Lorraine to Germany at the Algeciras Conference",
          "Britain broke off the Entente Cordiale and joined Germany's Triple Alliance",
          "Britain backed France firmly, leading to closer Anglo-French military and naval talks",
          "Morocco declared war on Austria-Hungary in the Balkans"
        ],
        "a": 2,
        "e": "Instead of splitting Britain and France, both crises pushed them into closer secret naval planning while leaving Germany isolated."
      },
      {
        "q": "Which pairing correctly separates the 1908 Bosnian Crisis from the 1912–13 Balkan Wars?",
        "o": [
          "1908: Serbia doubled its territory; 1912–13: France invaded Morocco",
          "1908: Ottoman Empire annexed Austria; 1912–13: Russia annexed Bosnia",
          "1908: Germany built SMS Panther; 1912–13: Britain launched HMS Dreadnought",
          "1908: Austria-Hungary annexed Bosnia and humiliated Russia; 1912–13: Ottomans expelled and Serbia doubled"
        ],
        "a": 3,
        "e": "In 1908 Austria-Hungary annexed Bosnia-Herzegovina (forcing Russia to retreat); in 1912–13 the Balkan League pushed out the Ottomans and doubled Serbia."
      }
    ]
  },
  "july": {
    "title": "Sarajevo & the 37-day July Crisis",
    "words": [
      [
        "Black Hand",
        "Serbian nationalist secret society that armed Gavrilo Princip before Sarajevo."
      ],
      [
        "Blank cheque",
        "Germany's 5 July 1914 promise of unconditional backing for Austria-Hungary."
      ],
      [
        "Ultimatum",
        "Austria's harsh 23 July 48-hour list of demands sent to Serbia."
      ],
      [
        "Mobilisation",
        "Assembling and moving millions of soldiers and railways ready for war."
      ],
      [
        "Treaty of London",
        "1839 British guarantee of Belgian neutrality dismissed by Germany as a scrap of paper."
      ]
    ],
    "qs": [
      {
        "q": "Why was Germany's 5 July 1914 'blank cheque' a decisive turning point in the July Crisis?",
        "o": [
          "It ordered France to mobilise along the Rhine within 48 hours",
          "It emboldened Austria-Hungary to issue a harsh ultimatum despite the risk of Russian intervention",
          "It ended the Austro-Hungarian ultimatum and forced Serbia to keep Bosnia",
          "It formally cancelled Germany's Schlieffen Plan before Russia mobilised"
        ],
        "a": 1,
        "e": "Without unconditional German backing, Vienna feared attacking Serbia in case Russia intervened; the blank cheque gave Austria-Hungary confidence to act."
      },
      {
        "q": "Which two motives combined to bring Britain into the war on 4 August 1914?",
        "o": [
          "The 1839 Treaty of London protecting Belgium and fear of Germany controlling Channel ports",
          "A legal clause in the Triple Entente and a desire to annex Bosnia",
          "Revenge for Alsace-Lorraine and loyalty to Kaiser Wilhelm II",
          "A German naval victory of 29 to 17 and Italy's invasion of France"
        ],
        "a": 0,
        "e": "Germany's violation of neutral Belgium (1839 Treaty of London) united Britain legally and morally alongside Sir Edward Grey's strategic fear over Channel ports."
      }
    ]
  },
  "debate": {
    "title": "Weighing causes & the blame debate",
    "words": [
      [
        "Flashpoint",
        "Short-term trigger explaining when a crisis explodes, such as Sarajevo."
      ],
      [
        "Fischer Thesis",
        "Fritz Fischer's 1961 argument blaming Germany's deliberate push for preventive war."
      ],
      [
        "The Sleepwalkers",
        "Christopher Clark's 2012 argument that all Great Powers shared blame by miscalculating."
      ],
      [
        "Article 231",
        "1919 Treaty of Versailles clause placing war guilt on Germany and its allies."
      ],
      [
        "PEEL + Link",
        "Essay structure: Point, Evidence, Explain, and Link to weigh causes."
      ]
    ],
    "qs": [
      {
        "q": "In the gunpowder warehouse metaphor, what does the struck match represent?",
        "o": [
          "The long-term MAIN conditions that explained why Europe was so explosive",
          "The 1919 Treaty of Versailles signed after the fighting finished",
          "The short-term Sarajevo flashpoint explaining when the explosion happened",
          "The Anglo-German Dreadnought naval race between 1906 and 1914"
        ],
        "a": 2,
        "e": "The match is the short-term flashpoint (Sarajevo, 28 June 1914) explaining when it exploded, whereas gunpowder represents long-term MAIN conditions explaining why."
      },
      {
        "q": "How does Christopher Clark's 'The Sleepwalkers' (2012) differ from Fritz Fischer (1961)?",
        "o": [
          "Clark argues Britain alone planned a preventive war in 1912",
          "Clark argues Italy was solely responsible for the July Crisis",
          "Clark agrees with Versailles Article 231 that Germany was the single villain",
          "Clark argues responsibility was shared across all Great Powers through fear and miscalculation"
        ],
        "a": 3,
        "e": "Whereas Fischer placed primary guilt on Germany's Weltpolitik and blank cheque, Clark argued all Great Powers stumbled into war, watchful but unseeing."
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
