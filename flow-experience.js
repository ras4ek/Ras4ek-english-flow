// Optional presentation and practice features for the static EnglishFlow site.
(() => {
  const scenes = {
    lagoon: ['Лагуна', '#c9fff4', '#8fdacc', '#072b36', '#11483f', '#29bfa6', 'waves'],
    meadow: ['Луг', '#fff6c9', '#cceeb1', '#213a2a', '#0c251f', '#75b842', 'leaves'],
    autumn: ['Осенний парк', '#fff1d6', '#ffccb0', '#40201d', '#35261c', '#ef8837', 'leaves'],
    clouds: ['Облака', '#dbf3ff', '#b7d5fe', '#17243c', '#242754', '#e5f5ff', 'clouds'],
    desert: ['Дюны', '#fff0c9', '#f8c48e', '#442b2b', '#3b2236', '#e09249', 'waves'],
    lanterns: ['Фонарики', '#ffecd9', '#fdc5cf', '#321826', '#250e28', '#f78150', 'lanterns'],
    bubbles: ['Пузырьки', '#e2edff', '#d6c2fa', '#20204e', '#26143d', '#9e82e8', 'bubbles']
  };

  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

  function paint(ctx, key, width, height, time) {
    if (!own(scenes, key)) key = 'lagoon';
    const [, , , , , tint, kind] = scenes[key];
    const t = time / 1000;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.fillStyle = ctx.strokeStyle = tint;
    if (kind === 'waves') {
      for (let layer = 0; layer < 4; layer++) {
        ctx.globalAlpha = .17 + layer * .075;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width + 14; x += 14) {
          const phase = x / (90 + layer * 37) + t * (key === 'desert' ? .2 : .65) + layer;
          ctx.lineTo(x, height * (.56 + layer * .1) + Math.sin(phase) * (12 + layer * 6));
        }
        ctx.lineTo(width, height);
        ctx.fill();
      }
    } else {
      const count = kind === 'clouds' ? 7 : width < 700 ? 16 : 30;
      for (let i = 0; i < count; i++) {
        const p = i * 2.39996;
        const drift = Math.sin(t * .6 + p) * 29;
        const x = ((i * 97.31 + (kind === 'clouds' ? t * 8 : drift) + width + 150) % (width + 150)) - 70;
        const speed = kind === 'leaves' ? 10 : -9;
        const period = height + 100;
        const y = kind === 'clouds' ? height * (.12 + i * .09) :
          ((i * 119.7 + t * speed) % period + period) % period - 45;
        const r = 4 + i % 8;
        ctx.globalAlpha = .24 + i % 4 * .12;
        ctx.beginPath();
        if (kind === 'clouds') {
          const cloud = ctx.createRadialGradient(x, y, 0, x, y, 70 + i * 10);
          cloud.addColorStop(0, tint);
          cloud.addColorStop(1, tint + '00');
          ctx.fillStyle = cloud;
          ctx.arc(x, y, 70 + i * 10, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === 'leaves') {
          ctx.ellipse(x, y, r * 1.5, r * .55, p + t * .4, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === 'lanterns') {
          // Glow without shadowBlur: that is very slow on old phones.
          ctx.arc(x + r * .6, y + r * .75, r * 1.9, 0, Math.PI * 2);
          ctx.globalAlpha *= .35;
          ctx.fill();
          ctx.beginPath();
          ctx.globalAlpha = .24 + i % 4 * .12;
          if (ctx.roundRect) ctx.roundRect(x, y, r * 1.25, r * 1.55, 3);
          else ctx.rect(x, y, r * 1.25, r * 1.55);
          ctx.fill();
        } else {
          ctx.arc(x, y, r * 1.7, 0, Math.PI * 2);
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  const soundGroups = {
    'Природа': {
      rain: 'Дождь', storm: 'Дождь с дальним громом', forest: 'Лес',
      ocean: 'Океан', fire: 'Костёр', night: 'Ночная тишь'
    },
    'Космос': { space: 'Космос / Аврора' }
  };

  // Storage key for the topbar ambient panel.
  const AMBIENCE_KEY = 'ef_ambience';

  // Each soundscape builds live nodes on a shared AudioContext. All chains end
  // in one master gain so volume changes and fades stay smooth. The TTS engine
  // (EFVoice in index.html) uses its own context, so they never fight.
  function buildSoundscape(ctx, master, id, level) {
    const nodes = [];
    const now = ctx.currentTime;
    // Gentle fade-in so switching soundscapes never clicks or jumps.
    master.gain.setValueAtTime(0, now);
    master.gain.linearRampToValueAtTime(level, now + 2.4);
    const noise = seconds => {
      const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let pink = 0, mid = 0, low = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        low += .004 * (white - low); mid += .06 * (white - mid); pink += .2 * (white - pink);
        data[i] = (white + pink + mid + low) / 4;
      }
      return buffer;
    };
    const loop = seconds => {
      const source = ctx.createBufferSource();
      source.buffer = noise(seconds); source.loop = true; nodes.push(source);
      return source;
    };
    const tone = (freq, level, detune = 0) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = freq; osc.detune.value = detune;
      gain.gain.value = level; osc.connect(gain); nodes.push(osc, gain);
      return {osc, gain};
    };
    const lfo = (target, freq, depth) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.frequency.value = freq; gain.gain.value = depth;
      osc.connect(gain); gain.connect(target); nodes.push(osc, gain);
      return {osc, gain};
    };
    const filtered = (type, freq, seconds = 4) => {
      const src = loop(seconds), filter = ctx.createBiquadFilter();
      filter.type = type; filter.frequency.value = freq;
      src.connect(filter); nodes.push(filter);
      return {src, filter};
    };

    if (id === 'rain' || id === 'storm' || id === 'night') {
      const {filter} = filtered('lowpass', id === 'night' ? 480 : 1600, 5);
      const wash = ctx.createGain(); wash.gain.value = id === 'night' ? .1 : .3;
      filter.connect(wash); wash.connect(master);
      if (id === 'night') {
        // Faraway cricket, soft and slow: a quiet ambling tone under the low wash.
        const {gain: cricket} = tone(4100, .012);
        lfo(cricket.gain, 14, .012);
        cricket.connect(master);
      }
    }
    if (id === 'storm') {
      // Thunder stays distant: low sine rumble only, rare, never loud.
      let timeout = 0;
      const roll = () => {
        timeout = setTimeout(() => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(56 + Math.random() * 18, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 3);
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(.05, ctx.currentTime + 1.2);
          gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + 3.6);
          osc.connect(gain); gain.connect(master); osc.start(); osc.stop(ctx.currentTime + 4);
          roll();
        }, 12000 + Math.random() * 20000);
      };
      roll();
      nodes.push({stop: () => clearTimeout(timeout)});
    }
    if (id === 'forest') {
      const {filter} = filtered('bandpass', 900, 4);
      filter.Q.value = .6;
      const leaves = ctx.createGain(); leaves.gain.value = .35; filter.connect(leaves); leaves.connect(master);
      lfo(filter.frequency, .07, 260);
      // Occasional soft bird calls: one short tone gliding down, far from loud.
      let timeout = 0;
      const call = () => {
        timeout = setTimeout(() => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = 'sine';
          const base = 1900 + Math.random() * 700;
          osc.frequency.setValueAtTime(base, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(base * .72, ctx.currentTime + .32);
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(.028, ctx.currentTime + .07);
          gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .45);
          osc.connect(gain); gain.connect(master); osc.start(); osc.stop(ctx.currentTime + .5);
          call();
        }, 5000 + Math.random() * 9000);
      };
      call();
      nodes.push({stop: () => clearTimeout(timeout)});
    }
    if (id === 'space') {
      // Slow sine drones with a faint shimmer: a calm pad, no rhythm, no attack.
      [[110, .085], [164.8, .055], [220, .04], [329.6, .022]].forEach(([freq, drone], index) => {
        const {gain: pad} = tone(freq, drone, index * 4 - 6);
        lfo(pad.gain, .05 + index * .03, drone * .5);
        pad.connect(master);
      });
      const {filter} = filtered('highpass', 5200, 6);
      const shimmer = ctx.createGain(); shimmer.gain.value = .015;
      filter.connect(shimmer); shimmer.connect(master);
      lfo(shimmer.gain, .11, .009);
    }
    if (id === 'fire') {
      // Warm low body plus gentle crackles; pops stay small and quiet.
      const {filter} = filtered('lowpass', 320, 5);
      const body = ctx.createGain(); body.gain.value = .5; filter.connect(body); body.connect(master);
      lfo(body.gain, .16, .1);
      let timeout = 0;
      const crackle = () => {
        timeout = setTimeout(() => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(700 + Math.random() * 900, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + .06);
          gain.gain.setValueAtTime(.05 + Math.random() * .03, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .1);
          osc.connect(gain); gain.connect(master); osc.start(); osc.stop(ctx.currentTime + .12);
          crackle();
        }, 250 + Math.random() * 700);
      };
      crackle();
      nodes.push({stop: () => clearTimeout(timeout)});
    }
    if (id === 'ocean') {
      const {filter} = filtered('lowpass', 700, 6);
      const surf = ctx.createGain(); surf.gain.value = .5; filter.connect(surf); surf.connect(master);
      // Breathing swell: one slow LFO on level, another on brightness.
      lfo(surf.gain, 1 / 9, .22);
      lfo(filter.frequency, 1 / 9, 220);
    }
    nodes.forEach(node => node.start && node.start());
    return () => nodes.forEach(node => node.stop && node.stop());
  }

  function mountSound(host) {
    const saved = Storage.get(AMBIENCE_KEY, {}) || {};
    const valid = Object.values(soundGroups).some(items => own(items, saved.sound));
    const prefs = {
      // Sound never autostarts: a fresh page load always begins silent.
      enabled: false,
      sound: valid ? saved.sound : 'rain',
      volume: Number.isFinite(saved.volume) ? Math.max(0, Math.min(100, saved.volume)) : 40
    };
    const peak = () => (prefs.volume / 100) * .6;
    const soundNames = Object.entries(soundGroups).flatMap(([, items]) => Object.entries(items));
    host.innerHTML = '<p>Тихий фон для учёбы. Включается только по твоему нажатию.</p>'
      + '<div class="flow-sound-list" role="radiogroup" aria-label="Саундскейп">'
      + soundNames.map(([id, name]) =>
        `<button type="button" role="radio" aria-checked="false" data-sound="${id}" class="flow-sound-item">${name}</button>`).join('')
      + '</div>'
      + '<div class="flow-controls"><button type="button" class="xo" id="flowSoundToggle">Включить</button>'
      + `<label class="flow-sound-volume">Громкость <input type="range" id="flowSoundVolume" min="0" max="100" value="${prefs.volume}"></label></div>`
      + '<p role="status" id="flowSoundStatus"></p>';
    const buttons = [...host.querySelectorAll('[data-sound]')];
    const toggle = host.querySelector('#flowSoundToggle');
    const volume = host.querySelector('#flowSoundVolume');
    const status = host.querySelector('[role=status]');
    let context, master, stopCurrent = null;
    const save = () => Storage.set(AMBIENCE_KEY, prefs);
    const mark = () => {
      for (const button of buttons) {
        const on = prefs.enabled && button.dataset.sound === prefs.sound;
        button.setAttribute('aria-checked', String(on));
        button.classList.toggle('on', on);
      }
      toggle.textContent = prefs.enabled ? 'Выключить' : 'Включить';
      toggle.setAttribute('aria-pressed', String(prefs.enabled));
      status.textContent = prefs.enabled
        ? 'Играет: ' + soundNames.find(([id]) => id === prefs.sound)[1] : '';
    };
    function stop() {
      if (master && context) {
        // Fade out first; nodes stop after the fade so the end never clicks.
        master.gain.setTargetAtTime(0, context.currentTime, .18);
      }
      const current = stopCurrent; stopCurrent = null;
      if (current) setTimeout(() => { try { current(); } catch (e) {} }, 550);
      if (prefs.enabled) { prefs.enabled = false; save(); }
    }
    function play() {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw new Error('no audio');
      context = context || new Audio();
      if (context.state === 'suspended') context.resume().catch(() => {});
      const previous = stopCurrent; stopCurrent = null;
      if (previous) { try { previous(); } catch (e) {} }
      master = master || context.createGain();
      master.disconnect(); master.connect(context.destination);
      master.gain.cancelScheduledValues(context.currentTime);
      const stopScape = buildSoundscape(context, master, prefs.sound, peak());
      stopCurrent = () => { stopScape(); try { master.disconnect(); } catch (e) {} };
    }
    function setEnabled(on) {
      if (on) {
        try { play(); prefs.enabled = true; save(); }
        catch (e) { status.textContent = 'Браузер не смог включить звук. Попробуй ещё раз.'; prefs.enabled = false; }
      } else stop();
      mark();
    }
    toggle.onclick = () => setEnabled(!prefs.enabled);
    buttons.forEach(button => button.onclick = () => {
      if (button.dataset.sound === prefs.sound && prefs.enabled) return setEnabled(false);
      prefs.sound = button.dataset.sound;
      save();
      if (prefs.enabled) play(); else setEnabled(true);
      mark();
    });
    volume.oninput = () => {
      prefs.volume = Number(volume.value);
      if (master && context && prefs.enabled)
        master.gain.setTargetAtTime(peak(), context.currentTime, .06);
      save();
    };
    window.addEventListener('pagehide', () => stop());
    mark();
    return () => stop();
  }

  function navigation(app) {
    const nav = document.querySelector('.nav-links');
    const menu = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    menu.setAttribute('aria-label', 'Открыть меню разделов');
    menu.setAttribute('aria-controls', sidebar.id);
    const rows = new Map();
    function refresh() {
      const active = app.currentView || 'dashboard';
      for (const [id, {link}] of rows) {
        if (id === active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
      menu.setAttribute('aria-expanded', String(sidebar.classList.contains('open')));
    }
    function addLinks() {
      let changed = false;
      for (const link of nav.querySelectorAll(':scope > .nav-link')) {
        const id = link.dataset.view;
        if (!id || rows.has(id)) continue;
        rows.set(id, {link});
        changed = true;
      }
      if (changed) refresh();
    }
    addLinks();
    new MutationObserver(addLinks).observe(nav, {childList:true});
    new MutationObserver(() => {
      menu.setAttribute('aria-expanded', String(sidebar.classList.contains('open')));
    }).observe(sidebar, {attributes:true, attributeFilter:['class']});
    const original = app.switchView.bind(app);
    app.switchView = view => {
      original(view);
      const heading = document.querySelector('.view.active .section-title');
      if (heading) heading.tabIndex = -1;
      refresh();
    };
    document.addEventListener('keydown', e => {
      if (e.defaultPrevented) return;
      if (e.key === 'Escape' && !document.querySelector('.modal-overlay.active')) {
        if (sidebar.classList.contains('open')) { overlay.click(); menu.focus(); }
      }
    });
  }

  const phrases = {
    'я опаздываю': 'I’m running late.',
    'спасибо': 'Thank you.',
    'доброе утро': 'Good morning.',
    'как дела': 'How are you?',
    'пожалуйста': 'Please — в просьбе; You’re welcome — в ответ на спасибо.'
  };
  const grammar = [
    [/present perfect/i, 'Present Perfect: have/has + третья форма. I have lost my keys. Важен результат сейчас — ключей нет. Для конкретного времени в прошлом: I lost my keys yesterday.'],
    [/past simple/i, 'Past Simple: вторая форма глагола или окончание -ed. I walked home yesterday. В вопросе: Did you walk home? После did нужна начальная форма.'],
    [/present simple/i, 'Present Simple: регулярные действия и факты. I walk to school. She walks to school. В вопросе: Does she walk to school?'],
    [/present continuous/i, 'Present Continuous: am/is/are + -ing. I am reading now. Это происходит прямо сейчас.'],
    [/conditionals?|условн/i, 'Первый тип: If + Present Simple, затем will + глагол. If it rains, we’ll stay home. Возможное условие в будущем.'],
    [/артикл|articles?/i, 'A/an — один неспецифичный предмет (a book, an apple). The — предмет, который собеседник уже может определить (the book on my desk).']
  ];
  /* ---- Живой разговорный слой без ИИ ---- */
  const rnd=a=>a[Math.floor(Math.random()*a.length)];
  // Память диалога: не повторять недавние формулировки одной ветки.
  function fresh(state,key,variants){
    const used=state.used||(state.used={});
    const seen=used[key]||(used[key]=[]);
    const rest=variants.filter(v=>!seen.includes(v));
    const pick=rest.length?rnd(rest):rnd(variants);
    seen.push(pick); if(seen.length>Math.max(1,variants.length-1)) seen.shift();
    return pick;
  }
  const OFFENSE_RE=/(дурак|идиот|дебил|кретин|туп(ой|ая|ое|ица|ые)|лох\b|урод|чмо|задрот|бесполезн|мраз|гнид|говн|оприл|хуй|хуе|бля|пизд|[её]б[ааи]|сук[аи]\b|на[хх]ер|fuck|shit\b|bitch|bastard|idiot|stupid|dumb|moron|loser|useless|trash)/i;
  const OFFENSE=[
    'Стоп. Я здесь, чтобы помогать с английским, а не терпеть грубость. Извинишься — продолжим.',
    'Так со мной не разговаривают. Готов заниматься дальше, но сначала извини.',
    'Грубость я не принимаю. Напиши «извини» — и вернёмся к практике.'
  ];
  const WHO=[
    'Я Флоу — репетитор EnglishFlow. Живу прямо в браузере: подсказываю слова, объясняю грамматику и разговариваю с тобой даже без интернета. Чем займёмся?',
    'Меня зовут Флоу, я встроенный репетитор сайта. Умею проверять фразы, рассказывать грамматику и вести диалог. Потренируемся?'
  ];
  const CANDO=[
    'Без интернета я умею: перевод («как сказать спасибо»), грамматику («объясни Present Perfect»), исправления («исправь: I goed») и разговор («давай поговорим»). С чего начнём?',
    'Спроси перевод, попроси объяснить время или напиши фразу с ошибкой — разберу. Для свободной болтовни напиши «давай поговорим». А ещё словарь живёт в разделе [[open:list]].'
  ];
  const DOING=[
    'Жду тебя на связи: перебираю словарные карточки и придумываю вопросы для практики. А ты чем занят? Ответь по-английски, если хочешь.',
    'Сижу тихо и репетирую фразы. Расскажи лучше, как прошёл твой день — по-английски.',
    'У меня всё спокойно. Как сам(а)? И расскажи, что сегодня было интересного — попробуй по-английски.'
  ];
  const HELLO=[
    'Привет! Рада тебя видеть. Хочешь перевод, грамматику или поболтаем по-английски? Напиши «давай поговорим».',
    'Привет-привет! Начнём с разминки: скажи по-английски, какое у тебя настроение.',
    'И тебе привет! Могу задать вопрос для практики: What did you do today?'
  ];
  const THANKS=[
    'Всегда пожалуйста! Продолжим?',
    'Обращайся — для этого я и здесь. Кстати, «you’re welcome» — самый частый ответ на спасибо.',
    'Пожалуйста! Ещё подсказать что-то?'
  ];
  const BYE=[
    'До связи! Возвращайся — слова подождут, но лучше повторить их сегодня: [[open:review]].',
    'Пока! Заходи завтра: пять минут практики в день работают лучше часа раз в неделю.'
  ];
  const EMOTIONS=[
    [/(устал|грустн|плох(ое|ая)? настроение|тяжел|скучн|одинок|sad|tired|exhaust|depress|upset|lonely)/i, [
      'Бывает. Силком учиться не надо, но одно крошечное упражнение поднимает настроение: назови по-английски три предмета вокруг тебя.',
      'Сочувствую. Давай без нагрузки: напиши по-английски, что ты сегодня ел(а). Просто и полезно.'
    ]],
    [/(рад\b|счастл|круто|класс|отлично|получилось|ура|happy|great|awesome|amazing|excited)/i, [
      'Здорово! На эмоциях слова запоминаются лучше всего: расскажи, что случилось, по-английски.',
      'Отличное настроение — используем его! Опиши свой день двумя английскими предложениями.'
    ]]
  ];
  const TOPICS=[
    [/(погод|дожд|снег|жар[ае]|холод|ветер|weather|rain|snow|sunny|cloudy)/i, [
      'Погода — тема, с которой носители начинают разговор чаще всего. «It’s pouring outside» — льёт как из ведра. А какая погода у тебя сейчас? Ответь по-английски.',
      'Кстати: «What’s the weather like?» — так спрашивают о погоде. Посмотри в окно и опиши её одним английским предложением.'
    ]],
    [/(еда|кушал|голод|кофе|чай|завтрак|обед|ужин|food|hungry|coffee|tea|breakfast|lunch|dinner)/i, [
      'Вкусная тема! «I’m starving» — «умираю от голода». Что ты обычно ешь на завтрак? Ответь по-английски.',
      'Еда — самый благодарный источник словарного запаса. Какое блюдо ты мог(ла) бы есть каждый день? Попробуй по-английски.'
    ]],
    [/(фильм|сериал|кино|музык|песн|movie|film|series|music|song)/i, [
      'Сериалы — лучший бесплатный тренажёр языка. «I binge-watched the whole season» — пересмотрел весь сезон. Что смотришь или слушаешь сейчас? Ответь по-английски.',
      'Музыка и кино приучают ухо к живой речи. Назови любимый фильм или группу — по-английски, конечно.'
    ]],
    [/(работ|учеб|школ|универ|экзамен|job|work|study|school|university|exam)/i, [
      'Работа и учёба — темы №1 на собеседованиях. «I work as a …» — я работаю кем-то. Кем ты работаешь или учишься? Напиши по-английски.',
      'Про работу спрашивают даже на IELTS Part 1. Попробуй ответить на «What do you do for a living?» двумя предложениями.'
    ]],
    [/(выходн|суббот|воскрес|weekend)/i, [
      '«How was your weekend?» — этот вопрос задаст любой носитель. Расскажи о своих выходных по-английски.',
      'Weekend — идеальная тренировка прошедшего времени. Что ты делал(а) в прошлые выходные? По-английски.'
    ]],
    [/(спорт|футбол|зал|бег\b|трениров|sport|football|gym|training)/i, [
      'Спорт и язык держатся на регулярности. «I work out twice a week» — тренируюсь дважды в неделю. А ты? Ответь по-английски.'
    ]],
    [/(путешеств|поездк|отпуск|travel|trip|vacation|holiday)/i, [
      '«Have you ever been abroad?» — был(а) ли ты за границей? Расскажи о самой запомнившейся поездке по-английски.'
    ]],
    [/(\bкот\b|кошк|собак|питом|cat|dog|\bpet)/i, [
      '«Do you have any pets?» — есть ли у тебя питомцы? Опиши своего (или того, о котором мечтаешь) по-английски.'
    ]],
    [/(выуч\w* англ|изуч\w* англ|выучить|с чего начать|как учить|как лучше учить|how (do i |to )?(learn|study|improve)|learn english|become fluent|fluently)/i, [
      'Короткий честный план: 10 новых слов в день с повтором через день ([[open:review]]), одна грамматическая тема в неделю ([[open:grammar]]) и 5 минут разговора со мной ежедневно. С чего начнём сегодня?',
      'Лучше всего работает связка: карточки для слов ([[open:flashcards]]), тексты для грамматики ([[open:reading]]) и разговор для смелости — как раз то, что мы делаем. Скажи по-английски, какой навык тебе даётся труднее всего.',
      'Главный секрет — регулярность: 15 минут каждый день сильнее трёх часов раз в неделю. Начни сегодня: расскажи по-английски, что ты уже пробовал(а), а что нет.'
    ]],
    [/(игр|game|играл)/i, [
      'В игры весь мир играет по-английски: «game over», «level up», «player». Во что сейчас играешь? Одно предложение по-английски — и я проверю.'
    ]]
  ];
  const SHORTACK=['Понятно. Расскажи чуть подробнее — почему так?','Хорошо! А если бы было наоборот, что бы изменилось?','Ясно. Давай глубже: с чем это у тебя связано?','Принято. И как часто у тебя так бывает?'];
  const TALK_PROMPTS=['What did you do last weekend?','What kind of music do you like?','Describe your best friend.','What is your favourite food, and why?','Where would you like to travel someday?','What did you watch or read recently?','What makes you happy?'];
  const IELTS_PROMPTS=['Where do you live?','What do you like about your hometown?','What would you change about it?','Do you work or study?','Why did you choose that job or subject?'];
  const ACKS=['Хорошо! А добавь деталь — почему именно так?','Понял тебя. А как ты к этому относишься?','Отлично! Развей мысль ещё одним предложением.','Принято! А что было самым неожиданным?','Звучит интересно. А раньше было так же?','Супер. Возьми одно слово из своего ответа и скажи его в новом предложении.'];
  const OFFERS=[
    'Давай потренируемся без ИИ: спроси перевод («как сказать спасибо»), грамматику («объясни Present Perfect») или напиши «давай поговорим» — поболтаем. Грамматика живёт в разделе [[open:grammar]].',
    'Я на связи и без интернета: попробуй «исправь: …», «объясни Present Simple» или расскажи, как прошёл день, по-английски — отвечу и поправлю.',
    'Давай знакомиться: скажи по-английски, чем ты занимаешься по вечерам, — а я поддержу разговор и подскажу слова.',
    'Могу проверить фразу, объяснить время или поболтать. Для новых слов открой карточки: [[open:flashcards]].'
  ];

  function practice(question, state, dictionary) {
    const q = question.trim().toLowerCase();
    const backToPractice = /^(давай|начн|практик|ielts|разговор)/i.test(q);
    if (backToPractice) {
      const pool = /ielts/i.test(q) ? IELTS_PROMPTS : TALK_PROMPTS;
      // Каждый заход начинаем с нового вопроса: перемешиваем список.
      const prompts = pool.slice();
      for (let i = prompts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [prompts[i], prompts[j]] = [prompts[j], prompts[i]]; }
      state.dialogue = prompts.slice(1);
      return 'Практика без ИИ. Ответь полным предложением на английском.\n\n' + prompts[0];
    }
    // Оскорбления: резкий отпор. Флаг offence включает анимацию злости в EFChat.
    if (OFFENSE_RE.test(q)) { state.offence = true; return fresh(state, 'offense', OFFENSE); }
    // Явный запрос перевода — прежде чем принять «спасибо» за вежливость.
    if (/^(как сказать|как будет|переведи|перевод)/i.test(q)) {
      const tq = q.replace(/^(как сказать|как будет|переведи|перевод)\s*[:–-]?\s*/i, '').replace(/^[«"' ]+|[»"'?!. ]+$/g, '');
      if (own(phrases, tq)) return phrases[tq];
      const dict = dictionary(tq); if (dict) return dict;
    }
    const rule = grammar.find(([pattern]) => pattern.test(q));
    if (rule) return rule[1] + '\n\nЕщё примеры и упражнения: [[open:grammar]]';
    const afterHelper = /\b(?:do|does|did|don'?t|doesn'?t|didn'?t|can|could|will|would|should|must|may|might|to|let)\s+(?:he|she|it)\s+(?:go|have)\b/i;
    const corrections = [[/\b(he|she|it) go\b/i, '$1 goes', 'после he/she/it в Present Simple добавляем -es', afterHelper],
      [/\bgoed\b/i, 'went', 'у глагола go неправильная форма прошедшего времени'],
      [/\b(did(?: not|n.t)?) went\b/i, '$1 go', 'после did берём начальную форму'],
      [/\bi am agree\b/i, 'I agree', 'agree — самостоятельный глагол'],
      [/\b(he|she|it) have\b/i, '$1 has', 'с he/she/it используется has', afterHelper]];
    const original = question.replace(/^(исправь|проверь|correct)\s*:?\s*/i, '');
    const fix = corrections.find(([pattern, , , skip]) => pattern.test(original) && !(skip && skip.test(original)));
    if (fix) {
      const [pattern, change, reason] = fix;
      const prompt = state.dialogue?.shift();
      return original.replace(pattern, change) + ' — ' + reason + '.' + (prompt ? '\n\n' + prompt : '');
    }
    // Живой разговор: сначала продолжаем активный сценарий.
    if (state.dialogue && /[a-z]/i.test(q) && !/[а-яё]/i.test(q)) {
      const next = state.dialogue.shift();
      if (!next) delete state.dialogue;
      if (next) return fresh(state, 'ack', ACKS) + '\n\n' + next;
      return 'Практика завершена. Перечитай ответы вслух и проверь время глаголов. Новая тема — напиши «Давай поговорим».';
    }
    // «Кто ты / что умеешь / что делаешь / приветствия»
    if (/(кто ты|как тебя зовут|ты кто|who are you|тво[её] имя)/i.test(q)) return fresh(state, 'who', WHO);
    if (/(что ты умеешь|что можешь|чем можешь помочь|что умеешь|what can you do)/i.test(q)) return fresh(state, 'can', CANDO);
    if (/(что делаешь|чем занят|как дела|как жизнь|как настроение|как ты\b|что нового|how are you)/i.test(q)) return fresh(state, 'mood', DOING);
    if (/^(привет|здравств|доброе утро|добрый день|добрый вечер|хай|hello|hi\b|hey)/i.test(q)) return fresh(state, 'hi', HELLO);
    if (/(спасибо|благодар|thank)/i.test(q)) return fresh(state, 'ty', THANKS);
    if (/^(пока|до свидан|прощай|bye|goodbye|see you)/i.test(q)) return fresh(state, 'bye', BYE);
    // Короткие ответы (да/нет/ok) — не глотаем, а вытягиваем продолжение.
    if (/^(да|нет|ага|ну да|ок|окей|хорошо|ладно|maybe|yes|no\b|ok\b|okay|sure|right)\s*[.!]?\s*$/i.test(q)) return fresh(state, 'short', SHORTACK);
    // Эмоции собеседника и светские темы.
    for (const [pattern, replies] of EMOTIONS) if (pattern.test(q)) return fresh(state, 'emo', replies);
    for (let ti = 0; ti < TOPICS.length; ti++) if (TOPICS[ti][0].test(q)) return fresh(state, 'topic' + ti, TOPICS[ti][1]);
    const query = q.replace(/^(как сказать|как будет|переведи|перевод)\s*[:–-]?\s*/i, '').replace(/^[«"' ]+|[»"'?!. ]+$/g, '');
    if (own(phrases, query)) return phrases[query];
    const results = dictionary(query);
    if (results) return results;
    return fresh(state, 'offer', OFFERS);
  }
  window.EFExperience = {scenes, paint, mountSound, navigation, practice};
})();
