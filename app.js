(function () {
  const I18N = {
    en: {
      title: 'Welcome Home, Ken',
      timeLabel: 'TIME',
      morning: 'Morning',
      afternoon: 'Afternoon',
      sunset: 'Sunset',
      night: 'Night',
      carLabel: 'CAR',
      replay: 'Replay',
      hospital: 'HOSPITAL',
      pressToMove: 'Press to move',
      welcomeMat: 'WELCOME',
      pressHere: 'Press here',
      useKey: 'Use it to open the door',
      openDoor: 'Open Door',
      openFridge: 'Open fridge',
      closeFridge: 'Close fridge',
      turnOff: 'Turn it off',
      turnOn: 'Turn it on',
      roastedLabel: 'Roasted Sweet Potatoes',
      blow: 'Blow',
      cut: 'Cut',
      openGift: 'Open',
      catGreeting: 'Meow! Welcome home!',
      danceMsg: 'welcome home ~',
      tapEnvelope: 'Tap to open envelope',
      letterHeading: 'Welcome Home, Ken',
      p1: 'The winter snow kept falling outside while we waited for your safe return.',
      p2: 'Every light in the room is warm tonight, with sweet potato treats and memories waiting for you.',
      p3: 'Rest easy, enjoy the celebration, and know that you are always home.'
    },
    ru: {
      title: 'С возвращением домой, Кен',
      timeLabel: 'ВРЕМЯ',
      morning: 'Утро',
      afternoon: 'День',
      sunset: 'Закат',
      night: 'Ночь',
      carLabel: 'АВТО',
      replay: 'Заново',
      hospital: 'БОЛЬНИЦА',
      pressToMove: 'Нажми, чтобы ехать',
      welcomeMat: 'ДОБРО ПОЖАЛОВАТЬ',
      pressHere: 'Нажми здесь',
      useKey: 'Используй ключ, чтобы открыть дверь',
      openDoor: 'Открыть дверь',
      openFridge: 'Открыть холодильник',
      closeFridge: 'Закрыть холодильник',
      turnOff: 'Выключить свет',
      turnOn: 'Включить свет',
      roastedLabel: 'Печёный батат',
      blow: 'Задуть',
      cut: 'Разрезать',
      openGift: 'Открыть',
      catGreeting: 'Мяу! С возвращением домой!',
      danceMsg: 'welcome home ~',
      tapEnvelope: 'Нажми, чтобы открыть конверт',
      letterHeading: 'С возвращением домой, Кен',
      p1: 'За окном шёл зимний снег, пока мы ждали твоего благополучного возвращения.',
      p2: 'Сегодня в комнате тепло и уютно — сладкий батат и тёплые воспоминания уже ждут тебя.',
      p3: 'Отдыхай, радуйся празднику и помни, что тебя всегда ждут дома.'
    }
  };

  const state = {
    lang: 'en',
    tod: 'afternoon',
    carMoved: false,
    keyFound: false,
    fridgeOpen: false,
    lampOff: false,
    candleBlown: false,
    cakeCut: false,
    giftOpened: false,
    envelopeOpened: false
  };

  const stage1 = document.getElementById('stage-1');
  const stage2 = document.getElementById('stage-2');
  const stage3 = document.getElementById('stage-3');

  function applyLanguage() {
    const t = I18N[state.lang];
    document.getElementById('ui-title').textContent = t.title;
    document.getElementById('label-time').textContent = t.timeLabel;
    document.getElementById('btn-morning').textContent = t.morning;
    document.getElementById('btn-afternoon').textContent = t.afternoon;
    document.getElementById('btn-sunset').textContent = t.sunset;
    document.getElementById('btn-night').textContent = t.night;
    document.getElementById('label-car').textContent = t.carLabel;
    document.getElementById('btn-replay').textContent = t.replay;
    document.getElementById('hospital-sign').textContent = t.hospital;
    document.querySelector('#hint-move .hint-text').textContent = t.pressToMove;
    document.getElementById('mat-text').textContent = t.welcomeMat;
    document.getElementById('btn-find-key').textContent = t.pressHere;
    document.getElementById('key-instruction').textContent = t.useKey;
    document.getElementById('btn-open-door').textContent = t.openDoor;
    document.getElementById('btn-toggle-fridge').textContent = state.fridgeOpen ? t.closeFridge : t.openFridge;
    document.getElementById('btn-toggle-lamp').textContent = state.lampOff ? t.turnOn : t.turnOff;
    document.getElementById('roasted-label').textContent = t.roastedLabel;
    document.getElementById('btn-blow-candle').textContent = t.blow;
    document.getElementById('btn-cut-cake').textContent = t.cut;
    document.getElementById('btn-open-gift').textContent = t.openGift;
    document.getElementById('cat-bubble').textContent = t.catGreeting;
    document.getElementById('envelope-label').textContent = t.tapEnvelope;
    document.getElementById('letter-heading').textContent = t.letterHeading;
    document.getElementById('letter-p1').textContent = t.p1;
    document.getElementById('letter-p2').textContent = t.p2;
    document.getElementById('letter-p3').textContent = t.p3;

    document.querySelectorAll('.item-bubble').forEach(el => {
      el.textContent = t.danceMsg;
    });
  }

  function renderBunting() {
    const row1 = document.getElementById('bunting-row-1');
    const row2 = document.getElementById('bunting-row-2');
    const colors = ['#fde047', '#f472b6', '#38bdf8', '#86efac', '#c084fc'];
    const word1 = 'Welcomehome';
    const word2 = 'Ken';

    row1.innerHTML = '';
    word1.split('').forEach((ch, idx) => {
      const flag = document.createElement('div');
      flag.className = 'bunting-flag';
      flag.style.background = colors[idx % colors.length];
      flag.textContent = ch;
      row1.appendChild(flag);
    });

    row2.innerHTML = '';
    word2.split('').forEach((ch, idx) => {
      const flag = document.createElement('div');
      flag.className = 'bunting-flag';
      flag.style.background = colors[(idx + 2) % colors.length];
      flag.textContent = ch;
      row2.appendChild(flag);
    });
  }

  function spawnConfetti(originX, originY) {
    const palette = ['#f43f5e', '#fbbf24', '#38bdf8', '#34d399', '#a855f7'];
    for (let i = 0; i < 18; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = originX + 'px';
      piece.style.top = originY + 'px';
      piece.style.background = palette[i % palette.length];
      piece.style.setProperty('--dx', ((Math.random() - 0.5) * 180).toFixed(0) + 'px');
      piece.style.setProperty('--dy', (90 + Math.random() * 150).toFixed(0) + 'px');
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1350);
    }
  }

  function goToStage(num) {
    stage1.classList.toggle('active', num === 1);
    stage2.classList.toggle('active', num === 2);
    stage3.classList.toggle('active', num === 3);
    window.SnowEngine.setOutdoorEnabled(num === 1);
  }

  // Top Controls
  document.querySelectorAll('#time-controls .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.tod = btn.dataset.time;
      stage1.setAttribute('data-tod', state.tod);
      document.querySelectorAll('#time-controls .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      sfx.playAlert();
    });
  });

  document.querySelectorAll('#car-controls .swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.documentElement.style.setProperty('--car-color', btn.dataset.color);
      document.documentElement.style.setProperty('--car-roof', btn.dataset.roof);
      document.querySelectorAll('#car-controls .swatch-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      sfx.playAlert();
    });
  });

  document.getElementById('btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ru' : 'en';
    applyLanguage();
    sfx.playAlert();
  });

  document.getElementById('btn-mute').addEventListener('click', e => {
    const muted = sfx.toggleMute();
    e.currentTarget.textContent = muted ? '🔇' : '🔊';
  });

  function resetAll() {
    state.carMoved = false;
    state.keyFound = false;
    state.fridgeOpen = false;
    state.lampOff = false;
    state.candleBlown = false;
    state.cakeCut = false;
    state.giftOpened = false;
    state.envelopeOpened = false;

    const car = document.getElementById('car-entity');
    car.classList.remove('at-house');
    car.classList.add('at-hospital');
    document.getElementById('hint-move').classList.remove('hidden');

    document.getElementById('front-door-panel').classList.remove('opened');
    document.getElementById('key-slot').classList.add('hidden');
    document.getElementById('btn-open-door').classList.add('hidden');

    document.getElementById('fridge-door').classList.remove('open');
    document.getElementById('room-darkness').classList.remove('dimmed');
    document.getElementById('floor-lamp-wrap').classList.remove('off');
    document.getElementById('candle-flame').classList.remove('blown');
    document.getElementById('btn-blow-candle').classList.remove('hidden');
    document.getElementById('btn-cut-cake').classList.add('hidden');
    document.getElementById('cake-slice').classList.add('hidden');
    document.querySelectorAll('.cake-layer').forEach(l => l.classList.remove('hidden'));
    document.querySelectorAll('.roasted-piece').forEach(p => p.classList.remove('hidden'));
    document.getElementById('gift-box-wrap').classList.remove('opened');
    document.getElementById('letter-modal').classList.add('hidden');
    document.getElementById('envelope-stage').classList.remove('hidden');
    document.getElementById('letter-paper').classList.add('hidden');

    applyLanguage();
    goToStage(1);
    sfx.playAlert();
  }

  document.getElementById('btn-replay').addEventListener('click', resetAll);

  // Stage 1: Car Movement
  const carEntity = document.getElementById('car-entity');
  carEntity.addEventListener('click', () => {
    if (state.carMoved) return;
    state.carMoved = true;
    document.getElementById('hint-move').classList.add('hidden');
    carEntity.classList.remove('at-hospital');
    carEntity.classList.add('at-house');
    sfx.playCarMove();

    setTimeout(() => {
      sfx.playDoorOpen();
      goToStage(2);
    }, 2350);
  });

  // Stage 2: Key & Door
  document.getElementById('btn-find-key').addEventListener('click', () => {
    state.keyFound = true;
    document.getElementById('key-slot').classList.remove('hidden');
    sfx.playAlert();
  });

  document.getElementById('golden-key').addEventListener('click', () => {
    document.getElementById('btn-open-door').classList.remove('hidden');
    sfx.playAlert();
  });

  document.getElementById('btn-open-door').addEventListener('click', () => {
    document.getElementById('front-door-panel').classList.add('opened');
    sfx.playDoorOpen();
    setTimeout(() => {
      goToStage(3);
    }, 650);
  });

  // Stage 3: Party Poppers
  document.querySelectorAll('.party-popper').forEach(popper => {
    popper.addEventListener('click', e => {
      const rect = popper.getBoundingClientRect();
      spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
      sfx.playPopper();
    });
  });

  // Stage 3: White Cat
  const catSpot = document.getElementById('white-cat');
  const catBubble = document.getElementById('cat-bubble');
  const catEyesNormal = document.getElementById('cat-eyes-normal');
  const catEyesHappy = document.getElementById('cat-eyes-happy');
  let catTimer = null;

  catSpot.addEventListener('click', () => {
    sfx.playMeow();
    catEyesNormal.classList.add('hidden');
    catEyesHappy.classList.remove('hidden');
    catBubble.classList.remove('hidden');
    clearTimeout(catTimer);
    catTimer = setTimeout(() => {
      catEyesHappy.classList.add('hidden');
      catEyesNormal.classList.remove('hidden');
      catBubble.classList.add('hidden');
    }, 1800);
  });

  // Stage 3: Refrigerator Toggle & Dancing Items
  const fridgeDoor = document.getElementById('fridge-door');
  const fridgeBody = document.querySelector('.fridge-body');
  const btnFridge = document.getElementById('btn-toggle-fridge');

  function setFridgeState(open) {
    state.fridgeOpen = open;
    fridgeDoor.classList.toggle('open', open);
    btnFridge.textContent = open ? I18N[state.lang].closeFridge : I18N[state.lang].openFridge;
    sfx.playDoorOpen();
  }

  btnFridge.addEventListener('click', e => {
    e.stopPropagation();
    setFridgeState(!state.fridgeOpen);
  });

  fridgeDoor.addEventListener('click', e => {
    e.stopPropagation();
    if (state.fridgeOpen) {
      setFridgeState(false);
    } else {
      setFridgeState(true);
    }
  });

  fridgeBody.addEventListener('click', () => {
    if (state.fridgeOpen) {
      setFridgeState(false);
    }
  });

  document.querySelectorAll('.fridge-item').forEach(item => {
    item.addEventListener('click', e => {
      e.stopPropagation();
      const bubble = item.querySelector('.item-bubble');
      item.classList.remove('dancing');
      void item.offsetWidth;
      item.classList.add('dancing');
      if (bubble) {
        bubble.classList.remove('hidden');
        setTimeout(() => bubble.classList.add('hidden'), 1400);
      }
      sfx.playAlert();
    });
  });

  // Stage 3: Floor Lamp
  const btnLamp = document.getElementById('btn-toggle-lamp');
  const lampWrap = document.getElementById('floor-lamp-wrap');
  const darkness = document.getElementById('room-darkness');

  btnLamp.addEventListener('click', () => {
    state.lampOff = !state.lampOff;
    lampWrap.classList.toggle('off', state.lampOff);
    darkness.classList.toggle('dimmed', state.lampOff);
    btnLamp.textContent = state.lampOff ? I18N[state.lang].turnOn : I18N[state.lang].turnOff;
    sfx.playAlert();
  });

  // Stage 3: Cake & Roasted Sweet Potatoes
  document.getElementById('btn-blow-candle').addEventListener('click', e => {
    state.candleBlown = true;
    document.getElementById('candle-flame').classList.add('blown');
    e.currentTarget.classList.add('hidden');
    document.getElementById('btn-cut-cake').classList.remove('hidden');
    if (state.lampOff) {
      state.lampOff = false;
      lampWrap.classList.remove('off');
      darkness.classList.remove('dimmed');
      btnLamp.textContent = I18N[state.lang].turnOff;
    }
    sfx.playBlow();
  });

  document.getElementById('btn-cut-cake').addEventListener('click', e => {
    state.cakeCut = true;
    e.currentTarget.classList.add('hidden');
    document.querySelectorAll('.cake-layer').forEach(l => l.classList.add('hidden'));
    document.getElementById('cake-candle').classList.add('hidden');
    document.getElementById('cake-slice').classList.remove('hidden');
    sfx.playAlert();
  });

  document.getElementById('cake-slice').addEventListener('click', e => {
    e.currentTarget.classList.add('hidden');
    sfx.playAlert();
  });

  document.querySelectorAll('.roasted-piece').forEach(piece => {
    piece.addEventListener('click', () => {
      piece.classList.add('hidden');
      sfx.playAlert();
    });
  });

  // Stage 3: Gift, Envelope & Final Letter
  function openGiftFlow() {
    state.giftOpened = true;
    document.getElementById('gift-box-wrap').classList.add('opened');
    sfx.playAlert();
    setTimeout(() => {
      document.getElementById('letter-modal').classList.remove('hidden');
    }, 350);
  }

  document.getElementById('btn-open-gift').addEventListener('click', openGiftFlow);
  document.getElementById('gift-box-wrap').addEventListener('click', openGiftFlow);

  document.getElementById('envelope-box').addEventListener('click', () => {
    state.envelopeOpened = true;
    document.getElementById('envelope-stage').classList.add('hidden');
    document.getElementById('letter-paper').classList.remove('hidden');
    sfx.playDoorOpen();
  });

  document.getElementById('btn-close-letter').addEventListener('click', () => {
    document.getElementById('letter-modal').classList.add('hidden');
  });

  renderBunting();
  applyLanguage();
  window.SnowEngine.setOutdoorEnabled(true);
})();
