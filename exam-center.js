/* Экзамен-центр IELTS Academic: Listening, Reading, Writing, Speaking.
   Подключается к index.html как модуль (как репетитор и «Мои ошибки»):
   сам добавляет пункт меню, вкладку и оборачивает switchView.
   Голос — EFVoice, ИИ — Gemini по ключу пользователя (localStorage ef_ai_key). */
window.EFExam = (function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => { const t = Math.max(0, Math.round(s)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const HKEY = 'ef_exam_attempts';

  /* Демо-режим ?examfast=1: таймеры секций укорочены для быстрой проверки. */
  const FAST = /[?&]examfast=1/.test(location.search);
  const LIMIT = {
    listening: FAST ? 150 : 30 * 60,
    reading: FAST ? 210 : 60 * 60,
    writing: FAST ? 240 : 60 * 60,
    speaking: FAST ? 300 : 14 * 60
  };

  /* ---- Перевод первичных баллов в band (приближённо к официальным таблицам) ---- */
  const BAND = {
    listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 2]],
    reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 2]]
  };
  function bandFromRaw(raw, kind) {
    const t = BAND[kind] || BAND.listening;
    for (const [min, b] of t) if (raw >= min) return b;
    return 2;
  }
  const norm = s => String(s || '').toLowerCase().trim().replace(/[.!?,;:]+$/, '').replace(/\s+/g, ' ');
  const isGapOk = (user, answers) => answers.some(a => norm(a) === norm(user));

  /* ---- ИИ: общий механизм выбора источника из репетитора (main): Gemini по ef_ai_key
     или «свой ключ» (OpenAI-совместимый через релей). Экзамен допускает оба. ---- */
  const getKey = () => { try { return String(Storage.get('ef_ai_key', '') || ''); } catch (e) { return ''; } };
  function hasAI() {
    if (window.EFChat && typeof window.EFChat._prov === 'function') { const p = window.EFChat._prov(); return p && p !== 'local'; }
    return !!getKey();
  }
  // Через общий ask() репетитора; список сообщений — один пользовательский ход.
  // Общий таймаут репетитора (45 c) применим и здесь — достаточно для оценки.
  async function askShared(sys, userText, opt) {
    const o = opt || {};
    if (window.EFChat && typeof window.EFChat._ask === 'function' && window.EFChat._prov() !== 'local') {
      return await window.EFChat._ask([{ role: 'user', text: userText }], sys, { only: window.EFChat._prov(), maxTokens: o.maxTokens, timeoutMs: o.timeoutMs });
    }
    return await callGemini(sys, userText, opt); // запасной путь: старый прямой Gemini-вызов
  }
  // Цепочка моделей: перегрузки (503) и недоступность отдельных моделей у ключей разные,
  // поэтому список шире и проход делается дважды с паузой.
  const GEM_MODELS = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'];
  async function callGemini(sys, userText, opt) {
    const key = getKey();
    if (!key) throw { code: 'nokey' };
    const o = opt || {};
    // Без таймаута перегруженная модель подвешивает экзамен навсегда: режем каждую попытку.
    const budget = o.timeoutMs || 15000;
    let last = null;
    for (let pass = 0; pass < 2; pass++) {
      if (pass) await new Promise(r2 => setTimeout(r2, 800));
      for (const m of GEM_MODELS) {
        const ac = new AbortController();
        const kill = setTimeout(() => ac.abort(), budget);
        let r;
        try {
          r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            signal: ac.signal,
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: sys }] },
              contents: [{ role: 'user', parts: [{ text: userText }] }],
              generationConfig: { temperature: o.temperature == null ? 0.6 : o.temperature, maxOutputTokens: o.maxTokens || 1600 }
            })
          });
        } catch (e) { last = { code: 'net' }; continue; } finally { clearTimeout(kill); }
        if (r.status === 404 || r.status === 503 || r.status === 429) { last = { code: r.status }; continue; }
        if (!r.ok) { let j = {}; try { j = await r.json(); } catch (e) {} throw { code: r.status, msg: (j.error && j.error.message) || '' }; }
        let j, txt = '';
        try { j = await r.json(); const p = (((j.candidates || [])[0] || {}).content || {}).parts; txt = p ? p.map(x => x.text || '').join('').trim() : ''; } catch (e) { txt = ''; }
        // Пустой или битый ответ — тоже «модель не отвечает»: идём к следующей, не роняя вызов.
        if (!txt) { last = { code: 'empty' }; continue; }
        return txt;
      }
    }
    throw last || { code: 404 };
  }
  function friendly(e) {
    const c = e && e.code;
    if (c === 'nokey') return 'Нужен ИИ-источник. Подключи в репетиторе бесплатный ключ Gemini или свой OpenAI-ключ.';
    if (c === 'net') return 'Нет связи с сервисом ИИ. Проверь интернет и попробуй ещё раз.';
    if (c === 429) return 'Дневной лимит Gemini исчерпан. Попробуй позже.';
    if (c === 400 || c === 403) return 'Ключ не подходит. Проверь его в настройках репетитора.';
    if (c === 'timeout') return 'ИИ не ответил вовремя. Попробуй ещё раз.';
    return 'Ошибка ИИ (' + (c || '?') + '). Попробуй ещё раз.';
  }
  // Ответы ИИ приходят с пояснениями вокруг JSON — вытаскиваем устойчиво.
  function parseJSON(t) {
    const m = String(t).match(/\{[\s\S]*\}/);
    if (!m) throw { code: 'empty' };
    return JSON.parse(m[0]);
  }
  // ИИ может вернуть мусор, строку вместо числа или band вне шкалы: приводим
  // к числу 1..9 с шагом .5, а отсутствующие критерии считаем ошибкой ответа.
  function bandVal(x) {
    const n = typeof x === 'string' ? parseFloat(x.replace(',', '.')) : Number(x);
    if (!Number.isFinite(n)) return null;
    return Math.min(9, Math.max(1, Math.round(n * 2) / 2));
  }
  function requireBands(j, keys) {
    const out = {};
    for (const k of keys) { const v = bandVal(j && j[k]); if (v == null) throw { code: 'empty' }; out[k] = v; }
    if (j.band == null) j.band = Math.round(keys.reduce((a, k) => a + out[k], 0) / keys.length * 2) / 2;
    else { const b = bandVal(j.band); if (b == null) throw { code: 'empty' }; j.band = b; }
    if (!Array.isArray(j.advice)) j.advice = [];
    if (!Array.isArray(j.examples)) j.examples = [];
    return out;
  }

  /* ---- История попыток ---- */
  function loadHistory() { try { const h = Storage.get(HKEY, []); return Array.isArray(h) ? h : []; } catch (e) { return []; } }
  function saveAttempt(a) {
    const h = loadHistory(); h.unshift(a);
    try { Storage.set(HKEY, h.slice(0, 30)); } catch (e) {}
  }

  /* ---- Сова-администратор (упрощённая Флоу с состояниями) ---- */
  function owl(state) {
    return '<div class="ex-owl ' + state + '" aria-hidden="true"><svg viewBox="0 0 120 112">'
      + '<defs><linearGradient id="exOwlG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7a9fc"/><stop offset=".55" stop-color="#8b76f2"/><stop offset="1" stop-color="#6a53d6"/></linearGradient></defs>'
      + '<ellipse cx="60" cy="106" rx="30" ry="4" fill="#000" opacity=".14"/>'
      + '<path class="ex-wing-l" d="M28 58Q14 78 24 94Q30 100 40 98Q34 78 34 58Z" fill="url(#exOwlG)" stroke="#4b3a9e" stroke-width="3"/>'
      + '<path class="ex-wing-r" d="M92 58Q106 78 96 94Q90 100 80 98Q86 78 86 58Z" fill="url(#exOwlG)" stroke="#4b3a9e" stroke-width="3"/>'
      + '<path d="M60 12c24 0 38 19 38 44 0 22-15 34-38 34S22 78 22 56C22 31 36 12 60 12z" fill="url(#exOwlG)" stroke="#4b3a9e" stroke-width="3.5"/>'
      + '<path d="M40 22Q34 4 44 0Q56 8 57 22Z" fill="#a08df7" stroke="#4b3a9e" stroke-width="3"/>'
      + '<path d="M80 22Q86 4 76 0Q64 8 63 22Z" fill="#a08df7" stroke="#4b3a9e" stroke-width="3"/>'
      + '<ellipse cx="60" cy="78" rx="20" ry="18" fill="#efeafd" opacity=".95"/>'
      + '<circle cx="47" cy="46" r="11" fill="#fff"/><circle cx="73" cy="46" r="11" fill="#fff"/>'
      + '<circle class="ex-pupil" cx="47" cy="46" r="5"/><circle class="ex-pupil" cx="73" cy="46" r="5"/>'
      + '<path class="ex-beak" d="M60 52l5 5-5 7-5-7z" fill="#fbbf24" stroke="#4b3a9e" stroke-width="2"/>'
      + '<g class="ex-spark"><path d="M14 20l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fbbf24"/><path d="M106 20l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fbbf24"/></g>'
      + '</svg></div>';
  }

  /* ---- Состояние экзамена ---- */
  let app = null, unWrap = null, mounted = false;
  let run = null;          // {sections:[], idx, results:{}, variant}
  let tId = 0;
  let listen = null;       // состояние Listening
  let speak = null;        // состояние Speaking
  const SECS = [
    { id: 'listening', name: 'Listening', desc: 'Аудирование · ~30 мин · 40 вопросов · аудио один раз' },
    { id: 'reading', name: 'Reading', desc: 'Чтение · 60 мин · 3 текста · 40 вопросов' },
    { id: 'writing', name: 'Writing', desc: 'Письмо · 60 мин · Task 1 и Task 2 · проверка ИИ' },
    { id: 'speaking', name: 'Speaking', desc: 'Устная часть · 11–14 мин · диалог с экзаменатором' }
  ];

  function stopTimer() { if (tId) { clearInterval(tId); tId = 0; } const t = $('exTimer'); if (t) t.classList.remove('alert'); }
  function startTimer(seconds, onZero) {
    stopTimer();
    let left = seconds;
    const paint = () => {
      const t = $('exTimer'); if (!t) return;
      t.textContent = fmt(left);
      t.classList.toggle('alert', left <= 300);
      const o = document.querySelector('#view-exam .ex-owl');
      if (o) o.classList.toggle('alert', left <= 300 && left > 0);
    };
    paint();
    tId = setInterval(() => {
      left--;
      paint();
      if (left <= 0) { stopTimer(); if (onZero) onZero(); }
    }, 1000);
    return () => left;
  }

  function collectMC(rootEl, group, offset) {
    const out = [];
    group.questions.forEach((q, i) => {
      const sel = rootEl.querySelector('[data-q="' + (offset + i) + '"].on');
      out.push({ q: q.q, your: sel ? sel.dataset.v : '', correct: q.a, why: q.why || '', ok: sel ? sel.dataset.v === q.a : false });
    });
    return out;
  }
  function collectGaps(rootEl, group, offset) {
    const out = [];
    group.questions.forEach((q, i) => {
      const inp = rootEl.querySelector('[data-q="' + (offset + i) + '"]');
      const v = inp ? inp.value : '';
      out.push({ q: q.q, your: v.trim(), correct: q.a[0], all: q.a, why: q.why || '', ok: !!v.trim() && isGapOk(v, q.a) });
    });
    return out;
  }

  /* ================= MOUNT ================= */
  function mount() {
    if (mounted) return true;
    const ref = $('view-list');
    const nl = document.querySelector('.nav-links');
    if (!ref || !nl || !window.__app || !window.__og || typeof Storage === 'undefined') return false;
    app = window.__app;
    mounted = true;

    const sec = document.createElement('section');
    sec.className = 'view'; sec.id = 'view-exam';
    ref.parentNode.appendChild(sec);

    const b = document.createElement('button');
    b.className = 'nav-link'; b.dataset.view = 'exam';
    b.innerHTML = '<svg class="nav-svg"><use href="#i-ruler"/></svg> Экзамен IELTS <span class="badge-new">NEW</span>';
    const anchor = document.querySelector('.nav-link[data-view="pronunciation"]');
    (anchor && (anchor.closest('.flow-nav-row') || anchor).after ? (anchor.closest('.flow-nav-row') || anchor) : nl.lastElementChild).after(b);
    b.addEventListener('click', () => app.switchView('exam'));

    const onView = v => { if (v === 'exam') show(); else if (window.EFExam) window.EFExam.stop(); };
    if (typeof app.onViewChange === 'function') { app.onViewChange(onView); unWrap = () => {}; }
    else {
      const orig = app.switchView.bind(app);
      app.switchView = function (v) { const r = orig(v); onView(v); return r; };
      unWrap = () => { app.switchView = orig; };
    }
    return true;
  }

  function show() { renderHome(); }

  function stop() {
    stopTimer();
    try { EFVoice && EFVoice.stop(); } catch (e) {}
    stopSpeak(true);
  }

  /* ================= HOME ================= */
  function renderHome() {
    stopTimer();
    const v = $('view-exam'); if (!v) return;
    const hist = loadHistory();
    v.innerHTML = '<h2 class="section-title">Экзамен IELTS</h2>'
      + '<p class="section-desc">Полный симулятор Academic: Listening, Reading, Writing и Speaking. Сова Флоу — администратор экзамена: объявит секцию, проследит за таймером и покажет band score с разбором.</p>'
      + '<div class="ex-head">' + owl('idle') + '<div class="ex-say" id="exSay">Добро пожаловать! Выбери формат: полный экзамен или отдельная секция. Аудио в Listening проигрывается один раз — как в жизни.</div></div>'
      + '<div class="ex-variant"><span>Вариант:</span>'
      + '<button class="ex-seg on" data-v="0">Вариант 1</button><button class="ex-seg" data-v="1">Вариант 2</button></div>'
      + '<div class="ex-grid">'
      + '<button class="ex-card big" id="exFull"><b>Полный экзамен</b><span>все 4 секции, ~2 ч 45 мин, общий band score</span></button>'
      + SECS.map(s => '<button class="ex-card" data-sec="' + s.id + '"><b>' + s.name + '</b><span>' + s.desc + '</span></button>').join('')
      + '</div>'
      + '<div class="ex-hist"><h3>История попыток</h3><div id="exHist">' + historyHTML(hist) + '</div></div>';

    let variant = 0;
    v.querySelectorAll('.ex-seg').forEach(x => x.onclick = () => {
      variant = +x.dataset.v;
      v.querySelectorAll('.ex-seg').forEach(y => y.classList.toggle('on', y === x));
    });
    const begin = sections => startRun(sections, variant);
    $('exFull').onclick = () => begin(SECS.map(s => s.id));
    v.querySelectorAll('.ex-card[data-sec]').forEach(c => c.onclick = () => begin([c.dataset.sec]));
  }

  function historyHTML(hist) {
    if (!hist.length) return '<p class="ex-empty">Попыток пока нет. Пройди первую секцию — результат появится здесь и будет виден при следующем визите.</p>';
    return hist.slice(0, 8).map(h => '<div class="ex-hrow"><b>' + esc(h.date) + '</b><span>' + esc(h.mode) + '</span><b class="ex-band">' + (h.overall == null ? '—' : h.overall) + '</b></div>').join('');
  }

  function startRun(sections, variant) {
    run = { sections: sections.slice(), idx: 0, results: {}, variant: variant || 0 };
    try { EFVoice.prepareAudio(); } catch (e) {}
    announceSection();
  }

  function announceSection() {
    const id = run.sections[run.idx];
    const info = SECS.find(s => s.id === id);
    const v = $('view-exam'); if (!v) return;
    v.innerHTML = '<div class="ex-center">' + owl('announce')
      + '<div class="ex-say">' + (run.sections.length > 1 ? 'Секция ' + (run.idx + 1) + ' из ' + run.sections.length + '. ' : '') + 'Объявляю секцию <b>' + info.name + '</b>. ' + info.desc + '.</div>'
      + '<button class="btn-primary" id="exGo">Начать секцию</button>'
      + '<button class="btn-ghost" id="exQuit" style="margin-top:10px">Отмена</button></div>';
    $('exGo').onclick = () => { if (id === 'listening') renderListening(); else if (id === 'reading') renderReading(); else if (id === 'writing') renderWriting(); else renderSpeaking(); };
    $('exQuit').onclick = renderHome;
  }

  function sectionDone(result) {
    run.results[run.sections[run.idx]] = result;
    run.idx++;
    if (run.idx < run.sections.length) announceSection();
    else renderResults();
  }
  function quitRun(msg) {
    run = null;
    renderHome();
    const s = $('exSay'); if (s && msg) s.textContent = msg;
  }

  /* ================= LISTENING ================= */
  function renderListening() {
    const variant = window.EXAM_LISTENING[run.variant];
    listen = { variant, part: 0, answers: [], done: false };
    paintPart();
    startTimer(LIMIT.listening, () => finishListening(true));
  }

  function paintPart() {
    const v = $('view-exam'); if (!v) return;
    const p = listen.variant.parts[listen.part];
    v.innerHTML = '<div class="ex-topbar"><span class="ex-badge">Listening · ' + esc(listen.variant.title) + '</span><span class="ex-timer" id="exTimer"></span></div>'
      + '<h3 class="ex-ptitle">' + esc(p.title) + '</h3>'
      + '<p class="ex-pintro">' + esc(p.intro) + '</p>'
      + '<div class="ex-owlrow">' + owl('idle') + '<div class="ex-say" id="exSay">Аудио этой части будет проиграно <b>один раз</b>. Сначала прочитай вопросы — во время звучания вноси ответы.</div></div>'
      + '<div class="ex-card" id="exQ">' + groupsHTML(p) + '</div>'
      + '<div class="ex-actions"><button class="btn-primary" id="exPlay">▶ Проиграть аудио (1 раз)</button></div>';
    bindOptionButtons(v);
    $('exPlay').onclick = () => playPart(p);
  }

  function groupsHTML(p) {
    let offset = p.no === 1 ? 0 : p.no === 2 ? 10 : p.no === 3 ? 20 : 30;
    return p.groups.map(g => {
      const qs = g.questions.map((q, i) => {
        const n = offset + i;
        if (g.type === 'mc') {
          const opts = (g.opts && g.opts.length > 6 ? g.opts.map(o => o.split(' ')[0]) : q.opts);
          return '<div class="ex-q"><div class="ex-qt">' + esc(q.q) + '</div><div class="ex-opts">'
            + opts.map(o => '<button class="ex-opt" data-q="' + n + '" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('')
            + '</div></div>';
        }
        return '<div class="ex-q ex-gap"><div class="ex-qt">' + esc(q.q) + '</div><input class="ex-in" data-q="' + n + '" autocomplete="off" placeholder="Ответ…"></div>';
      }).join('');
      offset += g.questions.length;
      return '<div class="ex-group"><div class="ex-gt">' + esc(g.title) + '</div>' + qs + '</div>';
    }).join('');
  }

  function bindOptionButtons(scope) {
    scope.querySelectorAll('.ex-opt').forEach(b => b.onclick = () => {
      scope.querySelectorAll('.ex-opt[data-q="' + b.dataset.q + '"]').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
    });
  }

  async function playPart(p) {
    const btn = $('exPlay'); if (btn) { btn.disabled = true; btn.textContent = '♫ Аудио звучит…'; }
    const say = $('exSay'); if (say) say.innerHTML = 'Слушай внимательно: запись прозвучит <b>один раз</b>.';
    const o = document.querySelector('#view-exam .ex-owl'); if (o) o.classList.add('announce');
    try { EFVoice.prepareAudio(); } catch (e) {}
    for (let i = 0; i < p.script.length; i++) {
      if (!listen) return;
      try { await EFVoice.speakAsync(p.script[i], 'en'); } catch (e) {}
      await new Promise(r => setTimeout(r, 550));
    }
    if (!listen) return;
    if (o) { o.classList.remove('announce'); o.classList.add('congrats'); }
    if (btn) btn.textContent = '♫ Аудио завершено';
    // Пауза на проверку ответов, как в реальном экзамене, — потом автосбор.
    const left = listen.variant.parts.length;
    const check = $('exSay'); if (check) check.textContent = 'Запись закончилась. У тебя 30 секунд, чтобы проверить ответы…';
    let s = FAST ? 5 : 30;
    const iv = setInterval(() => {
      if (!listen) { clearInterval(iv); return; }
      s--;
      if (check) check.textContent = 'Проверь ответы: ' + s + ' сек…';
      if (s <= 0) { clearInterval(iv); collectPart(); }
    }, 1000);
  }

  function collectPart() {
    const v = $('view-exam'); if (!v || !listen) return;
    const p = listen.variant.parts[listen.part];
    let offset = p.no === 1 ? 0 : p.no === 2 ? 10 : p.no === 3 ? 20 : 30;
    p.groups.forEach(g => {
      listen.answers = listen.answers.concat(g.type === 'mc' ? collectMC(v, g, offset) : collectGaps(v, g, offset));
      offset += g.questions.length;
    });
    listen.part++;
    if (listen.part < listen.variant.parts.length) paintPart();
    else finishListening(false);
  }

  // Вопросы, оставшиеся без ответа (таймер истёк посреди части), тоже попадают
  // в разбор как неверные — иначе total и band считаются по неполной шкале.
  function padUnanswered(answers, total) {
    const out = answers.slice();
    while (out.length < total) out.push({ q: 'Вопрос ' + (out.length + 1), your: '', correct: '', why: '', ok: false });
    return out;
  }
  function finishListening(auto) {
    if (!listen) return;
    stopTimer();
    // Таймер мог истечь посреди части: сначала собираем то, что на экране.
    if (auto && !listen.done) { try { collectPartSilent(); } catch (e) {} }
    const totalQ = listen.variant.parts.reduce((n, p) => n + p.groups.reduce((m, g) => m + g.questions.length, 0), 0);
    const answers = padUnanswered(listen.answers, totalQ);
    const raw = answers.filter(a => a.ok).length;
    const res = { raw, total: totalQ, band: bandFromRaw(raw, 'listening'), answers, auto };
    listen = null;
    sectionDone({ kind: 'listening', name: 'Listening', ...res });
  }
  // collectPart без перехода к следующей части (для истечения таймера).
  function collectPartSilent() {
    const v = $('view-exam'); if (!v || !listen) return;
    const p = listen.variant.parts[listen.part];
    let offset = p.no === 1 ? 0 : p.no === 2 ? 10 : p.no === 3 ? 20 : 30;
    p.groups.forEach(g => {
      listen.answers = listen.answers.concat(g.type === 'mc' ? collectMC(v, g, offset) : collectGaps(v, g, offset));
      offset += g.questions.length;
    });
    listen.done = true;
  }

  /* ================= READING ================= */
  function renderReading() {
    const variant = window.EXAM_READING[run.variant];
    const st = { variant, text: 0, answers: [], done: false };
    run._reading = st;
    paintPassage();
    startTimer(LIMIT.reading, () => finishReading(true));
  }

  function paintPassage() {
    const st = run._reading; const v = $('view-exam'); if (!v || !st) return;
    const t = st.variant.texts[st.text];
    let offset = st.text === 0 ? 0 : st.text === 1 ? 13 : 26;
    v.innerHTML = '<div class="ex-topbar"><span class="ex-badge">Reading · ' + esc(st.variant.title) + ' · текст ' + (st.text + 1) + '/3</span><span class="ex-timer" id="exTimer"></span></div>'
      + '<h3 class="ex-ptitle">' + esc(t.title) + '</h3>'
      + '<p class="ex-pintro">' + esc(t.intro) + '</p>'
      + '<div class="ex-reading"><div class="ex-pass">' + t.paragraphs.map(p => '<p>' + esc(p) + '</p>').join('') + '</div>'
      + '<div class="ex-qcol" id="exQ">' + readingGroupsHTML(t, offset) + '</div></div>'
      + '<div class="ex-actions"><button class="btn-primary" id="exNext">' + (st.text < 2 ? 'Следующий текст →' : 'Завершить Reading') + '</button></div>';
    bindOptionButtons(v);
    $('exNext').onclick = () => {
      collectPassage();
      if (st.text < 2) { st.text++; paintPassage(); }
      else finishReading(false);
    };
  }

  function readingGroupsHTML(t, offset) {
    return t.groups.map(g => {
      const qs = g.questions.map((q, i) => {
        const n = offset + i;
        let opts = q.opts;
        if (g.type === 'headings') opts = t._h || (t._h = g.opts); // общий список заголовков на текст (лежит на группе)
        if (g.type === 'tfng') opts = ['TRUE', 'FALSE', 'NOT GIVEN'];
        if (g.type === 'gap') return '<div class="ex-q ex-gap"><div class="ex-qt">' + esc(q.q) + '</div><input class="ex-in" data-q="' + n + '" autocomplete="off" placeholder="Одно слово…"></div>';
        return '<div class="ex-q"><div class="ex-qt">' + esc(q.q) + '</div><div class="ex-opts">'
          + opts.map(o => '<button class="ex-opt' + (g.type === 'headings' ? ' wide' : '') + '" data-q="' + n + '" data-v="' + esc(o.split('.')[0]) + '">' + esc(o) + '</button>').join('')
          + '</div></div>';
      }).join('');
      offset += g.questions.length;
      return '<div class="ex-group"><div class="ex-gt">' + esc(g.title) + '</div>' + qs + '</div>';
    }).join('');
  }

  function collectPassage() {
    const st = run._reading; const v = $('view-exam'); if (!v || !st) return;
    const t = st.variant.texts[st.text];
    let offset = st.text === 0 ? 0 : st.text === 1 ? 13 : 26;
    t.groups.forEach(g => {
      g.questions.forEach((q, i) => {
        const n = offset + i;
        let your = '', ok = false;
        if (g.type === 'gap') {
          const inp = v.querySelector('[data-q="' + n + '"]');
          your = inp ? inp.value.trim() : '';
          ok = !!your && isGapOk(your, q.a);
        } else {
          const sel = v.querySelector('[data-q="' + n + '"].on');
          your = sel ? sel.dataset.v : '';
          ok = !!sel && norm(sel.dataset.v) === norm(q.a);
        }
        st.answers[n] = { q: q.q, your, correct: g.type === 'gap' ? q.a[0] : q.a, all: q.a, why: q.why || '', ok };
      });
      offset += g.questions.length;
    });
  }

  function finishReading(auto) {
    stopTimer();
    const st = run._reading; if (!st) return;
    const answers = [];
    st.variant.texts.forEach(t => {
      let offset = t.no === 1 ? 0 : t.no === 2 ? 13 : 26;
      t.groups.forEach(g => {
        g.questions.forEach((q, i) => {
          const a = st.answers[offset + i] || { q: q.q, your: '', correct: g.type === 'gap' ? q.a[0] : q.a, all: q.a, why: q.why || '', ok: false };
          a.all = q.a;
          answers.push(a);
        });
        offset += g.questions.length;
      });
    });
    const raw = answers.filter(a => a.ok).length;
    const res = { raw, total: answers.length, band: bandFromRaw(raw, 'reading'), answers, auto };
    run._reading = null;
    sectionDone({ kind: 'reading', name: 'Reading', ...res });
  }

  /* ================= WRITING ================= */
  const EXAM_WRITING = [
    { t1: 'The table below shows the number of international students at three universities in 2010 and 2020. University A: 4,200 → 7,900. University B: 2,800 → 8,400. University C: 6,100 → 5,300. Summarise the information and make comparisons where relevant. Write at least 150 words.',
      t2: 'Some people believe that children should learn a second language at primary school, while others think it is better to begin in secondary school. Discuss both views and give your own opinion. Write at least 250 words.' },
    { t1: 'The chart shows how people in one city commuted to work in 2000 and 2020. Car: 55% → 38%. Public transport: 22% → 34%. Bicycle: 8% → 19%. On foot: 15% → 9%. Summarise the information and make comparisons where relevant. Write at least 150 words.',
      t2: 'Online education is becoming the most common way to study. Do the advantages of this development outweigh the disadvantages? Give reasons and examples. Write at least 250 words.' }
  ];

  function renderWriting() {
    const w = EXAM_WRITING[run.variant];
    const v = $('view-exam'); if (!v) return;
    v.innerHTML = '<div class="ex-topbar"><span class="ex-badge">Writing · ' + (run.variant === 0 ? 'Вариант 1' : 'Вариант 2') + '</span><span class="ex-timer" id="exTimer"></span></div>'
      + '<h3 class="ex-ptitle">Task 1 <span class="ex-min">≈20 мин · 150+ слов</span></h3>'
      + '<div class="ex-card"><div class="ex-qt">' + esc(w.t1) + '</div><textarea class="ex-ta" id="exT1" rows="9" placeholder="Write your answer…"></textarea><div class="ex-wc" id="exW1">0 слов</div></div>'
      + '<h3 class="ex-ptitle">Task 2 <span class="ex-min">≈40 мин · 250+ слов</span></h3>'
      + '<div class="ex-card"><div class="ex-qt">' + esc(w.t2) + '</div><textarea class="ex-ta" id="exT2" rows="12" placeholder="Write your answer…"></textarea><div class="ex-wc" id="exW2">0 слов</div></div>'
      + '<div class="ex-actions"><button class="btn-primary" id="exWdone">Сдать на проверку</button></div>'
      + '<div class="ex-note" id="exWnote">Проверку выполняет ИИ по официальным критериям: Task Achievement / Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy.</div>';
    const wc = (id, out, min) => { $(id).oninput = () => { const n = ($(id).value.trim().match(/\S+/g) || []).length; const o = $(out); o.textContent = n + ' слов · ' + (n >= min ? 'минимум выполнен' : 'до минимума ' + min + ' не хватает ' + (min - n)); o.style.color = n >= min ? 'var(--success,#16a34a)' : 'var(--danger,#dc2626)'; }; };
    wc('exT1', 'exW1', 150); wc('exT2', 'exW2', 250);
    // Восстановление черновиков после ошибки ИИ-проверки: текст не должен пропадать.
    const draft = run._drafts;
    if (draft && (draft.t1 || draft.t2)) {
      if (draft.t1) { $('exT1').value = draft.t1; $('exT1').dispatchEvent(new Event('input')); }
      if (draft.t2) { $('exT2').value = draft.t2; $('exT2').dispatchEvent(new Event('input')); }
    }
    startTimer(LIMIT.writing, () => finishWriting(true));
    $('exWdone').onclick = () => finishWriting(false);
  }

  const W_CRIT = 'You are an IELTS Writing examiner (Academic). Evaluate the essay against the official criteria. Reply ONLY with JSON, no other text: {"ta": band 1-9 (Task Achievement for task 1 / Task Response for task 2), "cc": band 1-9 (Coherence and Cohesion), "lr": band 1-9 (Lexical Resource), "gra": band 1-9 (Grammatical Range and Accuracy), "band": overall band 1-9 (average, rounded to nearest .5), "advice": [3 short advice strings in Russian with English examples]}. Bands may use .5 steps. Be realistic, not generous.';
  async function evalTask(kind, prompt, text) {
    const user = 'Task (' + kind + '):\n' + prompt + '\n\nCandidate answer:\n' + text;
    const j = parseJSON(await askShared(W_CRIT, user, { maxTokens: 900, temperature: 0.4 }));
    const b = requireBands(j, ['ta', 'cc', 'lr', 'gra']);
    return {
      criteria: [
        { name: 'Task ' + (kind === 'Task 1' ? 'Achievement' : 'Response'), score: b.ta },
        { name: 'Coherence & Cohesion', score: b.cc },
        { name: 'Lexical Resource', score: b.lr },
        { name: 'Grammar', score: b.gra }
      ],
      band: j.band, advice: j.advice
    };
  }

  async function finishWriting(auto) {
    stopTimer();
    const t1 = $('exT1') ? $('exT1').value.trim() : '';
    const t2 = $('exT2') ? $('exT2').value.trim() : '';
    if (run) run._drafts = { t1, t2 }; // черновик переживёт «Вернуться к тексту» после ошибки ИИ
    const w = EXAM_WRITING[run.variant];
    const v = $('view-exam');
    if (!t1 && !t2) {
      // Время вышло и текста нет: закрываем секцию без оценки, а не оставляем
      // экран с мёртвым таймером. Ручная сдача пустого — просто подсказка.
      if (auto) { sectionDone({ kind: 'writing', name: 'Writing', band: null, tasks: [] }); return; }
      const n = $('exWnote'); if (n) n.textContent = 'Нужен хотя бы один ответ, чтобы сдать Writing.';
      startTimer(LIMIT.writing, () => finishWriting(true));
      return;
    }
    if (!hasAI()) {
      v.innerHTML = '<div class="ex-center">' + owl('idle') + '<div class="ex-say">Проверка Writing требует ИИ. Подключи его в репетиторе — бесплатный ключ Gemini или свой OpenAI-ключ (кнопка настроек источника ИИ в чате).</div>'
        + '<button class="btn-primary" id="exWtutor">Открыть репетитора</button><button class="btn-ghost" id="exWskip" style="margin-top:10px">Завершить без ИИ-оценки</button></div>';
      $('exWtutor').onclick = () => { app.switchView('tutor'); };
      $('exWskip').onclick = () => sectionDone({ kind: 'writing', name: 'Writing', band: null, tasks: [] });
      return;
    }
    v.innerHTML = '<div class="ex-center">' + owl('announce') + '<div class="ex-say">Сдаю работы на проверку… ИИ читает твой текст по критериям IELTS.</div><div class="ex-loading"></div></div>';
    const tasks = [];
    try {
      if (t1) tasks.push({ task: 'Task 1', ...(await evalTask('Task 1', w.t1, t1)) });
      if (t2) tasks.push({ task: 'Task 2', ...(await evalTask('Task 2', w.t2, t2)) });
      const bands = tasks.map(t => t.band).filter(b => typeof b === 'number');
      const band = bands.length ? Math.round(bands.reduce((a, b) => a + b, 0) / bands.length * 2) / 2 : null;
      sectionDone({ kind: 'writing', name: 'Writing', band, tasks });
    } catch (e) {
      v.innerHTML = '<div class="ex-center">' + owl('alert') + '<div class="ex-say">' + esc(friendly(e)) + '</div>'
        + '<button class="btn-primary" id="exWback">Вернуться к тексту</button><button class="btn-ghost" id="exWskip" style="margin-top:10px">Завершить без ИИ-оценки</button></div>';
      $('exWback').onclick = renderWriting;
      $('exWskip').onclick = () => sectionDone({ kind: 'writing', name: 'Writing', band: null, tasks: [] });
    }
  }

  /* ================= SPEAKING ================= */
  const EX_SYS = 'You are an IELTS Speaking examiner (Academic, live exam). Conduct the exam in English, one turn at a time, strictly in character: formal, polite but demanding. '
    + 'Structure you must follow across the conversation: Part 1 — ask 4 questions about the candidate\'s life (home, work/study, habits, preferences). Part 2 — the candidate gives a 2-minute long turn on a topic card the site provides; after the long turn ask 1 short follow-up question. Part 3 — ask 4 discussion questions on the same general theme, including inconvenient, challenging follow-ups that press for justification, examples and comparisons. '
    + 'Rules: ask exactly ONE question per reply. Never write more than the question itself plus at most one short prompt like "Can you give an example?". Never evaluate, never give feedback until the evaluation stage. If the candidate writes in Russian, gently insist on English. Keep each question under 30 words.';

  const S_TOPICS = [
    { t: 'Describe a decision you made that took a long time.', pts: ['what the decision was', 'how you made it', 'who or what helped you', 'and explain why it took so long'], theme: 'making decisions' },
    { t: 'Describe a skill you would like to learn in the future.', pts: ['what the skill is', 'how you would learn it', 'how long it might take', 'and explain why you want to learn it'], theme: 'learning and skills' },
    { t: 'Describe a place in your country that tourists should visit.', pts: ['where it is', 'what people can see and do there', 'when it is best to visit', 'and explain why tourists should go there'], theme: 'travel and tourism' }
  ];

  function renderSpeaking() {
    const v = $('view-exam'); if (!v) return;
    const hasKey = hasAI();
    v.innerHTML = '<div class="ex-topbar"><span class="ex-badge">Speaking</span><span class="ex-timer" id="exTimer"></span></div>'
      + '<div class="ex-owlrow">' + owl('idle') + '<div class="ex-say" id="exSay">' + (hasKey
        ? 'Экзаменатор говорит с тобой по-английски: Part 1 — знакомство, Part 2 — long turn по карточке, Part 3 — дискуссия. Отвечай голосом (микрофон) или текстом.'
        : 'Для живого экзаменатора нужен ИИ-источник. Подключи его в репетиторе (настройки источника ИИ в чате: ключ Gemini или свой ключ) и вернись — либо заверши Speaking без оценки.')
      + '</div></div>'
      + '<div class="ex-actions">' + (hasKey ? '<button class="btn-primary" id="exSstart">Начать Speaking</button>' : '<button class="btn-primary" id="exStutor">Подключить ИИ в репетиторе</button><button class="btn-ghost" id="exSskip" style="margin-top:10px">Завершить без Speaking</button>') + '</div>'
      + '<div id="exSarea"></div>';
    if (hasKey) $('exSstart').onclick = startSpeaking;
    else {
      $('exStutor').onclick = () => app.switchView('tutor');
      $('exSskip').onclick = () => sectionDone({ kind: 'speaking', name: 'Speaking', band: null, feedback: null });
    }
    // Таймер НЕ запускаем здесь: отсчёт идёт с начала разговора (startSpeaking),
    // иначе истёкший на экране-приглашении таймер уводил полный экзамен в тупик.
  }

  let sRec = null, sStream = null, sCtx = null, sAn = null, sRaf = 0;
  function stopSpeak(silent) {
    if (speak) speak.alive = false;
    try { sRec && sRec.stop(); } catch (e) {} sRec = null;
    if (sRaf) { cancelAnimationFrame(sRaf); sRaf = 0; }
    try { sStream && sStream.getTracks().forEach(t => t.stop()); } catch (e) {} sStream = null;
    if (sCtx) { try { sCtx.close(); } catch (e) {} sCtx = null; }
    if (!silent) { speak = null; }
  }

  function startSpeaking() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const card = S_TOPICS[Math.floor(Math.random() * S_TOPICS.length)];
    speak = { alive: true, phase: 1, turns: 0, acc: '', log: [], card, SR };
    paintSpeakChat();
    startTimer(LIMIT.speaking, () => finishSpeaking());
    examinerTurn('The exam begins. Greet the candidate briefly and ask your first Part 1 question.');
  }

  function paintSpeakChat() {
    const v = $('view-exam'); if (!v) return;
    const area = $('exSarea');
    area.innerHTML = '<div class="ex-chat" id="exChat"></div>'
      + '<div class="ai-miclv" id="exLv" aria-hidden="true"><i></i></div>'
      + '<div class="ai-dock"><button class="tu-mic" id="exMic" aria-label="Говорить"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>'
      + '<input id="exIn" placeholder="Отвечай по-английски…" autocomplete="off"><button class="tu-send" id="exSend" aria-label="Отправить"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>'
      + '<div class="ex-actions"><button class="btn-ghost" id="exSfin">Завершить Speaking</button></div>';
    $('exSend').onclick = () => { const i = $('exIn'); const val = i.value; i.value = ''; candidateAnswer(val); };
    $('exIn').onkeydown = e => { if (e.key === 'Enter') { const val = e.target.value; e.target.value = ''; candidateAnswer(val); } };
    $('exMic').onpointerdown = e => { e.preventDefault(); startListen(); };
    $('exMic').onpointerup = $('exMic').onpointerleave = () => { try { sRec && sRec.stop(); } catch (e) {} };
    $('exSfin').onclick = () => finishSpeaking();
    chatLine('ai', 'The examiner is ready. ' + speak.card.t);
  }

  function chatLine(role, text) {
    const c = $('exChat'); if (!c) return;
    const d = document.createElement('div');
    d.className = 'ex-msg ' + role;
    d.textContent = text;
    c.appendChild(d);
    d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  async function examinerTurn(userMsg) {
    if (!speak || !speak.alive) return;
    const area = $('exSarea'); if (!area) return;
    const loading = document.createElement('div'); loading.className = 'ex-msg ai dots'; loading.textContent = '…';
    $('exChat').appendChild(loading);
    let q;
    try {
      const convo = speak.log.map(x => (x.role === 'ex' ? 'Examiner: ' : 'Candidate: ') + x.text).join('\n');
      q = await askShared(EX_SYS, (convo ? 'Conversation so far:\n' + convo + '\n\n' : '') + userMsg, { maxTokens: 200, temperature: 0.8 });
    } catch (e) {
      loading.remove();
      chatLine('ai', friendly(e));
      return;
    }
    if (!speak || !speak.alive) return;
    loading.remove();
    speak.log.push({ role: 'ex', text: q });
    chatLine('ai', q);
    try { EFVoice.prepareAudio(); await EFVoice.speakAsync(q, 'en'); } catch (e) {}
    if (speak && speak.alive && speak.SR) startListen();
  }

  function startListen() {
    if (!speak || !speak.alive || !speak.SR || sRec) return;
    sRec = new speak.SR();
    sRec.lang = 'en-US'; sRec.interimResults = true; sRec.continuous = true;
    speak.acc = '';
    sRec.onresult = e => {
      let inter = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) speak.acc += (speak.acc ? ' ' : '') + r[0].transcript.trim();
        else inter += r[0].transcript;
      }
      const inp = $('exIn'); if (inp && speak) inp.value = (speak.acc + ' ' + inter).slice(-140);
    };
    sRec.onend = () => {
      if (sRec && speak && speak.alive && speak.acc.trim()) candidateAnswer(speak.acc.trim());
      sRec = null;
    };
    sRec.onerror = () => { sRec = null; };
    try { sRec.start(); startMeter(); } catch (e) { sRec = null; }
  }

  function startMeter() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(s => {
      sStream = s; sCtx = new (window.AudioContext || window.webkitAudioContext)();
      sAn = sCtx.createAnalyser(); sAn.fftSize = 512;
      sCtx.createMediaStreamSource(s).connect(sAn);
      const buf = new Float32Array(sAn.fftSize);
      const tick = () => {
        if (!sAn) return;
        try { sAn.getFloatTimeDomainData(buf); } catch (e) { return; }
        let sum = 0; for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const pct = Math.min(100, Math.round(Math.sqrt(sum / buf.length) * 280));
        const b = $('exLv');
        if (b) { b.classList.add('on'); b.style.setProperty('--lv', pct + '%'); }
        sRaf = requestAnimationFrame(tick);
      };
      sRaf = requestAnimationFrame(tick);
    }).catch(() => {});
  }

  function candidateAnswer(text) {
    text = String(text || '').trim();
    if (!speak || !speak.alive || !text) return;
    try { sRec && sRec.stop(); } catch (e) {} sRec = null;
    if (sRaf) { cancelAnimationFrame(sRaf); sRaf = 0; }
    const lv = $('exLv'); if (lv) { lv.classList.remove('on'); lv.style.setProperty('--lv', '0%'); }
    speak.log.push({ role: 'cand', text });
    chatLine('me', text);
    speak.turns++;

    if (speak.phase === 1 && speak.turns >= 4) { speak.phase = 2; return part2(); }
    if (speak.phase === 3 && speak.turns - speak.p2turns >= 4) return finishSpeaking();
    if (speak.phase === 2) return; // переходом управляет таймер long turn
    examinerTurn('Candidate answered. Ask the next question' + (Math.random() < 0.4 ? ' — if suitable, press with a short challenging follow-up first.' : '.'));
  }

  function part2() {
    speak.p2turns = speak.turns;
    const c = speak.card;
    chatLine('ai', 'Part 2. Topic card: ' + c.t + ' — You should say: ' + c.pts.join('; ') + '.');
    try { EFVoice.speakAsync('Now Part Two. ' + c.t + '. You have one minute to prepare.', 'en'); } catch (e) {}
    let prep = FAST ? 10 : 60;
    const say = $('exSay');
    const iv = setInterval(() => {
      if (!speak || !speak.alive) { clearInterval(iv); return; }
      prep--;
      if (say) say.textContent = 'Part 2 · подготовка: ' + prep + ' сек…';
      if (prep <= 0) {
        clearInterval(iv);
        chatLine('ai', 'Please start speaking now.');
        try { EFVoice.speakAsync('Please start speaking now.', 'en'); } catch (e) {}
        if (speak.SR) startListen();
        let talk = FAST ? 20 : 120;
        const iv2 = setInterval(() => {
          if (!speak || !speak.alive) { clearInterval(iv2); return; }
          talk--;
          if (say) say.textContent = 'Part 2 · говори: ' + talk + ' сек…';
          if (talk <= 0) {
            clearInterval(iv2);
            try { sRec && sRec.stop(); } catch (e) {}
            const long = speak.acc.trim() || '(no long-turn answer)';
            speak.log.push({ role: 'cand', text: long });
            chatLine('me', long);
            speak.phase = 3;
            examinerTurn('The long turn is over. Thank the candidate briefly and ask your first Part 3 discussion question on the theme "' + speak.card.theme + '".');
          }
        }, 1000);
      }
    }, 1000);
  }

  const SP_CRIT = 'You are an IELTS Speaking examiner writing the final assessment. Based on the transcript, evaluate: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation (note: transcript comes from speech-to-text, so pronunciation is an estimate). Reply ONLY with JSON: {"fluency": band 1-9, "lex": band 1-9, "gram": band 1-9, "pron": band 1-9, "band": overall band 1-9 (nearest .5), "examples": [2-4 short quotes from the candidate\'s answers], "advice": [3 short advice strings in Russian]}. Be realistic.';
  async function finishSpeaking() {
    stopTimer();
    if (!speak) { if (run) sectionDone({ kind: 'speaking', name: 'Speaking', band: null, feedback: null }); return; }
    const sp = speak; stopSpeak(true); speak = null;
    const transcript = sp.log.map(x => (x.role === 'ex' ? 'Examiner: ' : 'Candidate: ') + x.text).join('\n');
    if (!hasAI()) {
      sectionDone({ kind: 'speaking', name: 'Speaking', band: null, feedback: null });
      return;
    }
    const v = $('view-exam');
    v.innerHTML = '<div class="ex-center">' + owl('announce') + '<div class="ex-say">Экзаменатор готовит разбор ответов…</div><div class="ex-loading"></div></div>';
    try {
      const j = parseJSON(await askShared(SP_CRIT, 'Transcript:\n' + transcript, { maxTokens: 900, temperature: 0.4 }));
      const b = requireBands(j, ['fluency', 'lex', 'gram', 'pron']);
      sectionDone({
        kind: 'speaking', name: 'Speaking', band: j.band,
        criteria: [
          { name: 'Fluency & Coherence', score: b.fluency },
          { name: 'Lexical Resource', score: b.lex },
          { name: 'Grammar', score: b.gram },
          { name: 'Pronunciation (оценка по тексту)', score: b.pron }
        ],
        examples: j.examples, advice: j.advice, transcript
      });
    } catch (e) {
      v.innerHTML = '<div class="ex-center">' + owl('alert') + '<div class="ex-say">' + esc(friendly(e)) + '</div>'
        + '<button class="btn-primary" id="exSskip2">Завершить без ИИ-оценки</button></div>';
      $('exSskip2').onclick = () => sectionDone({ kind: 'speaking', name: 'Speaking', band: null, feedback: null });
    }
  }

  /* ================= RESULTS ================= */
  function renderResults() {
    stopTimer();
    const r = run.results;
    const bands = Object.values(r).filter(x => x && typeof x.band === 'number').map(x => x.band);
    const overall = bands.length ? Math.round(bands.reduce((a, b) => a + b, 0) / bands.length * 2) / 2 : null;
    const date = new Date().toLocaleDateString('ru-RU') + ' ' + new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    saveAttempt({
      date,
      mode: run.sections.length === 4 ? 'Полный экзамен' : run.sections.map(s => SECS.find(x => x.id === s).name).join(', '),
      overall,
      bands: Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v ? v.band : null]))
    });

    const v = $('view-exam');
    let html = '<div class="ex-center">' + owl('congrats')
      + '<div class="ex-say">Экзамен завершён. Вот твой результат — постараюсь быть объективным администратором.</div>'
      + '<div class="ex-overall">' + (overall == null ? '—' : overall) + '<span>общий band</span></div></div>';

    html += '<div class="ex-res-grid">' + run.sections.map(id => {
      const s = r[id]; if (!s) return '';
      let detail = '';
      if (s.kind === 'listening' || s.kind === 'reading') detail = '<div class="ex-res-raw">' + s.raw + ' / ' + s.total + ' верных</div>';
      if (s.tasks) detail = s.tasks.map(t => '<div class="ex-res-raw">' + t.task + ': band ' + t.band + '</div>').join('');
      return '<div class="ex-res-card"><b>' + esc(s.name) + '</b><div class="ex-res-band">' + (s.band == null ? '—' : s.band) + '</div>' + detail + '</div>';
    }).join('') + '</div>';

    // Разбор ошибок Listening/Reading
    ['listening', 'reading'].forEach(kind => {
      const s = r[kind]; if (!s) return;
      const wrong = s.answers.filter(a => !a.ok);
      html += '<div class="ex-group"><div class="ex-gt">Разбор: ' + (kind === 'listening' ? 'Listening' : 'Reading') + (wrong.length ? ' — ' + wrong.length + ' ошибок' : ' — без ошибок!') + '</div>'
        + (wrong.length ? wrong.slice(0, 20).map(a => '<div class="ex-wrong"><div class="ex-qt">' + esc(a.q) + '</div>'
          + '<div class="ex-ans">Твой ответ: <b>' + esc(a.your || '—') + '</b> · Правильно: <b>' + esc(a.correct) + '</b></div>'
          + '<div class="ex-why">' + esc(a.why) + '</div></div>').join('') : '<p class="ex-empty">Все верно — отличная работа.</p>')
        + '</div>';
    });

    // Критерии Writing/Speaking
    ['writing', 'speaking'].forEach(kind => {
      const s = r[kind]; if (!s) return;
      if (s.kind === 'writing') {
        html += s.tasks.map(t => '<div class="ex-group"><div class="ex-gt">' + t.task + ' — критерии ИИ</div>'
          + t.criteria.map(c => '<div class="ex-crit"><span>' + esc(c.name) + '</span><b>' + c.score + '</b></div>').join('')
          + (t.advice && t.advice.length ? '<div class="ex-why">' + t.advice.map(esc).join('<br>') + '</div>' : '')
          + '</div>').join('');
      } else if (s.criteria) {
        html += '<div class="ex-group"><div class="ex-gt">Speaking — критерии ИИ</div>'
          + s.criteria.map(c => '<div class="ex-crit"><span>' + esc(c.name) + '</span><b>' + c.score + '</b></div>').join('')
          + (s.examples && s.examples.length ? '<div class="ex-qt" style="margin-top:8px">Примеры из твоих ответов:</div>' + s.examples.map(x => '<div class="ex-why">«' + esc(x) + '»</div>').join('') : '')
          + (s.advice && s.advice.length ? '<div class="ex-why" style="margin-top:8px">' + s.advice.map(esc).join('<br>') + '</div>' : '')
          + '</div>';
      } else {
        html += '<div class="ex-group"><div class="ex-gt">' + esc(s.name) + '</div><p class="ex-empty">Секция завершена без ИИ-оценки (нужен ключ Gemini).</p></div>';
      }
    });

    html += '<div class="ex-actions"><button class="btn-primary" id="exAgain">Новая попытка</button></div>';
    v.innerHTML = html;
    $('exAgain').onclick = () => { run = null; renderHome(); };
  }

  /* ---- Запуск монтирования после готовности приложения ---- */
  const t0 = Date.now();
  const hook = setInterval(() => {
    if (mount()) { clearInterval(hook); }
    else if (Date.now() - t0 > 15000) clearInterval(hook);
  }, 150);

  return { show, stop, _state: () => ({ run, speak }) };
})();
