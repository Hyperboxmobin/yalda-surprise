/* ==========================================================================
   YALDA SURPRISE — Interactive experience controller
   Pure vanilla JS, zero dependencies, offline-ready, reduced-motion aware
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PERSONAL_MESSAGES = [
    'بعضی آدما بدون اینکه خودشون بدونن، حضورشون حال بعضی روزا رو قشنگ‌تر می‌کنه.',
    'امیدوارم همیشه بهونه‌های زیادی برای خندیدن داشته باشی؛ حتی وسط شلوغ‌ترین روزات.',
    'اینم یه سورپرایز کوچیک برای اینکه یادت نره آدمای خوب، لایق اتفاقای خوبن.'
  ];

  const PERSIAN_DIGITS = ['۱', '۲', '۳', '۴', '۵'];

  // State
  let currentScreen = 1;
  let currentMessageIndex = 0;
  let pomegranateOpened = false;
  let bookOpened = false;
  let celebrationMode = false;
  let transitionLock = false;

  // DOM Elements
  const screens = Array.from(document.querySelectorAll('.screen'));
  const progressDots = Array.from(document.querySelectorAll('.progress-dot'));
  const startBtn = document.getElementById('startBtn');
  const pomegranateBtn = document.getElementById('pomegranateBtn');
  const pomegranateStage = document.querySelector('.pomegranate-stage');
  const pomHint = document.getElementById('pomHint');
  const pomSeedsCore = document.getElementById('pomSeedsCore');
  const seedBurst = document.getElementById('seedBurst');
  const messageText = document.getElementById('messageText');
  const messageIndexEl = document.getElementById('messageIndex');
  const messageDots = Array.from(document.querySelectorAll('[data-msg-dot]'));
  const nextMsgBtn = document.getElementById('nextMsgBtn');
  const nextMsgLabel = document.getElementById('nextMsgLabel');
  const hafezBookBtn = document.getElementById('hafezBookBtn');
  const fortuneSheet = document.getElementById('fortuneSheet');
  const fortuneBadge = document.getElementById('fortuneBadge');
  const fortuneRef = document.getElementById('fortuneRef');
  const poemBody = document.getElementById('poemBody');
  const interpretationText = document.getElementById('interpretationText');
  const categoryChips = Array.from(document.querySelectorAll('.category-chip'));
  const anotherFortuneBtn = document.getElementById('anotherFortuneBtn');
  const bookHint = document.getElementById('bookHint');
  const hafezActions = document.getElementById('hafezActions');
  const toFinalBtn = document.getElementById('toFinalBtn');
  const replayBtn = document.getElementById('replayBtn');
  const audioToggle = document.getElementById('audioToggle');

  /* -------------------- CURATED AUTHENTIC HAFEZ COLLECTION -------------------- */
  // All verses verified against Divan-e Hafez (Qazvini-Ghani / Ganjoor edition).
  const HAFEZ_CATEGORIES = {
    'bright-days': {
      label: 'روزهای روشن',
      poems: [
        {
          id: 'bd-179',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۱۷۹',
          bayts: [
            { featured: true, lines: ['رسید مژده که ایّامِ غم نخواهد ماند', 'چنان نماند، چنین نیز هم نخواهد ماند'] },
            { featured: false, lines: ['بدین رواقِ زبرجد نوشته‌اند به زر', 'که «جز نکوییِ اهلِ کَرَم نخواهد ماند»'] },
            { featured: false, lines: ['ز مهربانیِ جانان طمع مبر حافظ!', 'که نقشِ جور و نشانِ ستم نخواهد ماند'] }
          ],
          interpretation: 'اگر روزهای گذشته سنگین‌تر از همیشه بوده‌اند، این شعر یادآوری آرامی است که هیچ فصل سختی همیشگی نیست. مهربانی و کارهای خوب اثرشان ماندگارتر از هر نگرانی‌ای است، و آرام‌آرام جای خودشان را در روزهای پیش رو پیدا می‌کنند.'
        },
        {
          id: 'bd-167',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۱۶۷',
          bayts: [
            { featured: true, lines: ['ستاره‌ای بدرخشید و ماهِ مجلس شد', 'دل رمیدهٔ ما را رفیق و مونس شد'] },
            { featured: false, lines: ['به صدرِ مَصطَبه‌ام می‌نِشانَد اکنون دوست', 'گدایِ شهر نِگَه کُن که میرِ مجلس شد'] },
            { featured: false, lines: ['چو زر عزیزِ وجود است نظمِ من، آری', 'قبولِ دولتیان کیمیایِ این مس شد'] }
          ],
          interpretation: 'گاهی حتی یک نور کوچک وسط یک شب طولانی کافی است تا حال فضا عوض شود. حضور آدم‌های خوب و لحظه‌های سادهٔ دلگرمی، می‌توانند آرام‌آرام دوباره روشنایی را به روزهایت برگردانند.'
        }
      ]
    },
    'peace-of-heart': {
      label: 'آرامش دل',
      poems: [
        {
          id: 'ph-255b',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۲۵۵',
          bayts: [
            { featured: true, lines: ['دورِ گردون گر دو روزی بر مرادِ ما نرفت', 'دائماً یکسان نباشد حالِ دوران غم مخور'] },
            { featured: false, lines: ['هان مَشو نومید چون واقِف نِه‌ای از سِرِّ غیب', 'باشد اندر پرده بازی‌هایِ پنهان غم مخور'] },
            { featured: false, lines: ['گرچه منزل بس خطرناک است و مقصد بس بعید', 'هیچ راهی نیست کآن را نیست پایان، غم مخور'] }
          ],
          interpretation: 'قرار نیست همیشه همه چیز مطابق خواستهٔ ما پیش برود و خسته شدن در روزهای شلوغ و پرفکر کاملاً طبیعی است. این بیت‌ها فقط می‌خواهند کنارت بایستند و یادآوری کنند که این روزها هم در حرکت‌اند و قرار نیست همیشه همین‌طور سنگین بمانند.'
        },
        {
          id: 'ph-25',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۲۵',
          bayts: [
            { featured: false, lines: ['شکفته شد گُل حَمرا و گشت بلبل، مست', 'صَلایِ سرخوشی ای صوفیانِ باده‌پرست!'] },
            { featured: true, lines: ['به هست و نیست مَرنجان ضمیر و خوش می‌باش!', 'که نیستی‌ست سرانجامِ هر کمال که هست'] },
            { featured: false, lines: ['زبانِ کِلکِ تو، «حافظ»! چه شُکرِ آن گوید؟', 'که گفتهٔ سخنت می‌بَرند دست به دست'] }
          ],
          interpretation: 'لازم نیست همهٔ بار فکرها و نگرانی‌های دنیا را یک‌جا روی دوش خودت نگه داری. گاهی یک نفس عمیق و اجازه دادن به خودت برای چند دقیقه آرامش، بیش از هر چیزی به دلت کمک می‌کند.'
        }
      ]
    },
    'spring-again': {
      label: 'بهار دوباره',
      poems: [
        {
          id: 'sa-164',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۱۶۴',
          bayts: [
            { featured: true, lines: ['نفس باد صبا مشک‌فشان خواهد شد', 'عالم پیر دگرباره جوان خواهد شد'] },
            { featured: false, lines: ['ارغوان جام عقیقی به سمن خواهد داد', 'چشم نرگس به شقایق نگران خواهد شد'] },
            { featured: false, lines: ['گل عزیز است غنیمت شمریدش صحبت', 'که به باغ آمد از این راه و از آن خواهد شد'] }
          ],
          interpretation: 'زمستان هر قدر هم طولانی باشد، طبیعتِ خودش را دارد و بهار بالاخره از راه می‌رسد. حق داری خسته باشی، اما این شعر به نرمی یادت می‌اندازد که بعد از هر فصل سرد، دوباره نوبت تازگی و جوانه زدن است.'
        },
        {
          id: 'sa-174',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۱۷۴',
          bayts: [
            { featured: true, lines: ['مژده ای دل که دگر بادِ صبا بازآمد', 'هدهد خوش‌خبر از طَرْفِ سبا بازآمد'] },
            { featured: false, lines: ['برکش ای مرغِ سحر نغمهٔ داوودی باز', 'که سلیمانِ گل از بادِ هوا بازآمد'] },
            { featured: false, lines: ['چشمِ من در رهِ این قافلهٔ راه بماند', 'تا به گوشِ دلم آوازِ دَرا بازآمد'] }
          ],
          interpretation: 'گاه یک خبر کوچک و ساده، مثل وزیدن یک نسیم تازه، می‌تواند روحیه را کمی سبک‌تر کند. به خودت زمان بده؛ حتی دلگرمی‌های آرام و کوچک هم ارزشمندند و کم‌کم حالِ دل را بهتر می‌کنند.'
        }
      ]
    },
    'hope-patience': {
      label: 'امید و صبر',
      poems: [
        {
          id: 'hp-255a',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۲۵۵',
          bayts: [
            { featured: true, lines: ['یوسفِ گم‌گشته بازآید به کنعان، غم مخور', 'کلبهٔ احزان شَوَد روزی گلستان، غم مخور'] },
            { featured: false, lines: ['ای دل غمدیده، حالت بِه شود، دل بَد مکن', 'وین سرِ شوریده باز آید به سامان غم مخور'] },
            { featured: false, lines: ['گر بهارِ عمر باشد باز بر تختِ چمن', 'چتر گل در سر کَشی، ای مرغِ خوشخوان غم مخور'] }
          ],
          interpretation: 'صبر یعنی فقط قدم‌به‌قدم جلو رفتن، حتی وقتی همه چیز مبهم است. قرار نیست یک‌شبه همه‌چیز آسان شود؛ اما حافظ با لحنی مهربان یادت می‌آورد که روزهای آرام‌تر و روشن‌تر هم در همین مسیر حضور دارند.'
        },
        {
          id: 'hp-374',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۳۷۴',
          bayts: [
            { featured: true, lines: ['بیا تا گل برافشانیم و می در ساغر اندازیم', 'فلک را سقف بشکافیم و طرحی نو دراندازیم'] },
            { featured: false, lines: ['شراب ارغوانی را گلاب اندر قدح ریزیم', 'نسیم عطرگردان را، شکر در مِجمَر اندازیم'] },
            { featured: false, lines: ['چو در دست است رودی خوش، بزن مطرب سرودی خوش', 'که دست‌افشان غزل خوانیم و پاکوبان سر اندازیم'] }
          ],
          interpretation: 'وقتی زمانش برسد، آدم دوباره می‌تواند از نو نفس بکشد و برای روزهای تازه برنامه بچیند. هیچ ایرادی ندارد اگر فعلاً فقط استراحت کنی؛ همین که در این مسیر ایستاده‌ای، خیلی ارزشمند است.'
        }
      ]
    },
    'good-people': {
      label: 'آدم‌های خوب',
      poems: [
        {
          id: 'gp-115',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۱۱۵',
          bayts: [
            { featured: true, lines: ['درختِ دوستی بنشان که کامِ دل به بار آرد', 'نهالِ دشمنی بَرکَن که رنج بی‌شمار آرد'] },
            { featured: true, lines: ['شبِ صحبت غنیمت دان که بعد از روزگارِ ما', 'بسی گردش کُنَد گردون، بسی لیل و نهار آرد'] },
            { featured: false, lines: ['بهارِ عمر خواه ای دل! و گر نه این چمن هر سال', 'چو نسرین صد گل آرد بار و چون بلبل هِزار آرد'] }
          ],
          interpretation: 'در روزهای پرفکر، حضور آدم‌های مهربان و بی‌توقع بزرگ‌ترین تکیه‌گاه است. تو هم از همان آدم‌هایی هستی که بودنت به دیگران گرما می‌دهد و این مهربانی هیچ‌وقت بی‌اثر نمی‌ماند.'
        },
        {
          id: 'gp-5',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۵',
          bayts: [
            { featured: false, lines: ['ده‌روزه مِهر گردون افسانه است و افسون', 'نیکی به جای یاران فرصت شمار یارا'] },
            { featured: true, lines: ['آسایش دو گیتی تفسیر این دو حرف است', 'با دوستان مروت با دشمنان مدارا'] },
            { featured: false, lines: ['خوبان پارسی‌گو بخشندگان عمرند', 'ساقی بده بشارت رندان پارسا را'] }
          ],
          interpretation: 'ارزش حقیقی زندگی در همین همراهی‌های ساده و محبت‌های صادقانه است. هر گاه احساس تنهایی یا سنگینی کردی، یادت باشد کسانی هستند که برایت از ته دل آرزوی حال خوب دارند.'
        }
      ]
    },
    'beautiful-tomorrow': {
      label: 'فردای قشنگ',
      poems: [
        {
          id: 'bt-18',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۱۸',
          bayts: [
            { featured: true, lines: ['ساقیا آمدن عید مبارک بادت', 'وان مواعید که کردی مرواد از یادت'] },
            { featured: false, lines: ['شادی مجلسیان در قدم و مقدم توست', 'جای غم باد، مر آن دل که نخواهد شادت'] },
            { featured: false, lines: ['شکر ایزد که ز تاراج خزان رخنه نیافت', 'بوستان سمن و سرو و گل و شمشادت'] }
          ],
          interpretation: 'این شعر شبیه یک دعای خیر صمیمی برای روزهای پیش روست؛ برای لحظه‌هایی که دوباره با خیال راحت‌تر لبخند بزنی و اتفاق‌های شیرین آرام‌آرام سر راهت قرار بگیرند.'
        },
        {
          id: 'bt-295',
          ref: 'خواجه حافظ شیرازی — گزیدهٔ غزل ۲۹۵',
          bayts: [
            { featured: true, lines: ['سَحَر به بویِ گلستان دَمی شدم در باغ', 'که تا چو بلبلِ بیدل کُنَم عِلاجِ دِماغ'] },
            { featured: false, lines: ['به جلوهٔ گلِ سوری نگاه می‌کردم', 'که بود در شبِ تیره به روشنی چو چراغ'] },
            { featured: false, lines: ['نشاط و عیش و جوانی چو گل غنیمت دان', 'که حافظا نبود بر رسول غیر بلاغ'] }
          ],
          interpretation: 'فرداهای قشنگ همیشه با اتفاق‌های بزرگ شروع نمی‌شوند؛ گاهی از یک صبح آرام، یک پیاده‌روی کوتاه، یا یک خندهٔ بی‌دلیل آغاز می‌شوند. دلت لایق همین لحظه‌های سبک و شیرین است.'
        }
      ]
    }
  };

  let activeCategory = 'bright-days';
  const lastPoemByCategory = {};

  /* -------------------- BUILD INNER POMEGRANATE SEEDS SVG -------------------- */
  function buildPomegranateSeeds() {
    if (!pomSeedsCore) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const seedCoords = [
      // center heart-like ruby cluster
      [160, 126, 8], [148, 134, 7.5], [172, 134, 7.5],
      [137, 146, 8.2], [154, 148, 8.8], [168, 148, 8.8], [183, 146, 8.2],
      [129, 162, 8], [145, 163, 9], [160, 164, 9.2], [175, 163, 9], [191, 162, 8],
      [126, 179, 8.2], [141, 180, 9.2], [157, 181, 9], [173, 180, 9.2], [190, 179, 8.4],
      [131, 196, 8.5], [147, 197, 9], [163, 197, 9], [179, 196, 8.6], [193, 195, 7.4],
      [139, 212, 8], [154, 213, 8.8], [169, 213, 8.8], [183, 211, 7.8],
      [148, 227, 7.8], [162, 228, 8], [175, 226, 7.4],
      [160, 240, 6.8]
    ];

    seedCoords.forEach(([x, y, r], i) => {
      const g = document.createElementNS(svgNS, 'g');
      const aril = document.createElementNS(svgNS, 'ellipse');
      const angle = ((i * 37) % 50) - 25;
      aril.setAttribute('cx', x);
      aril.setAttribute('cy', y);
      aril.setAttribute('rx', (r * 0.92).toFixed(1));
      aril.setAttribute('ry', (r * 1.08).toFixed(1));
      aril.setAttribute('fill', 'url(#arilGlow)');
      aril.setAttribute('transform', `rotate(${angle} ${x} ${y})`);
      g.appendChild(aril);

      const glint = document.createElementNS(svgNS, 'circle');
      glint.setAttribute('cx', (x - r * 0.28).toFixed(1));
      glint.setAttribute('cy', (y - r * 0.32).toFixed(1));
      glint.setAttribute('r', (r * 0.24).toFixed(1));
      glint.setAttribute('fill', '#ffe2e8');
      glint.setAttribute('fill-opacity', '0.78');
      g.appendChild(glint);

      pomSeedsCore.appendChild(g);
    });
  }

  /* -------------------- SCREEN TRANSITIONS -------------------- */
  function goToScreen(targetNumber) {
    if (transitionLock || targetNumber === currentScreen) return;
    if (targetNumber < 1 || targetNumber > screens.length) return;

    const currentEl = screens[currentScreen - 1];
    const nextEl = screens[targetNumber - 1];
    transitionLock = true;

    currentEl.classList.add('is-leaving');
    currentEl.classList.remove('is-active');

    setTimeout(() => {
      currentEl.hidden = true;
      currentEl.classList.remove('is-leaving');

      nextEl.hidden = false;
      // Trigger reflow for smooth CSS entrance
      void nextEl.offsetWidth;
      nextEl.classList.add('is-active');

      currentScreen = targetNumber;
      celebrationMode = targetNumber === 5;
      if (celebrationMode && !prefersReducedMotion) {
        spawnCelebrationBurst();
      }
      updateProgressDots();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      transitionLock = false;
    }, prefersReducedMotion ? 40 : 380);
  }

  function updateProgressDots() {
    progressDots.forEach((dot) => {
      const target = Number(dot.dataset.goto);
      dot.classList.toggle('is-active', target === currentScreen);
    });
  }

  /* -------------------- SCREEN 2: POMEGRANATE BURST -------------------- */
  function triggerSeedBurst() {
    if (!seedBurst || prefersReducedMotion) return;
    seedBurst.innerHTML = '';

    const count = 26;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      const isGold = i % 3 === 0;
      el.className = isGold ? 'burst-aril is-gold' : 'burst-aril';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 75 + Math.random() * 115;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 28;
      const rot = Math.round((Math.random() - 0.5) * 160);
      const sz = isGold ? 4 + Math.random() * 4 : 8 + Math.random() * 6;
      const dur = 1.0 + Math.random() * 0.55;
      const del = Math.random() * 0.12;

      el.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      el.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      el.style.setProperty('--rot', `${rot}deg`);
      el.style.setProperty('--sz', `${sz.toFixed(1)}px`);
      el.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      el.style.setProperty('--del', `${del.toFixed(2)}s`);
      seedBurst.appendChild(el);
    }
  }

  function handleOpenPomegranate() {
    if (pomegranateOpened) return;
    pomegranateOpened = true;
    pomegranateBtn.classList.add('is-open');
    pomegranateStage.classList.add('is-open');
    pomegranateBtn.setAttribute('aria-expanded', 'true');
    pomHint.classList.add('is-hidden');
    triggerSeedBurst();

    if (audioEnabled) playChimeNote(587.33, 0.08, 1.4);

    setTimeout(() => {
      goToScreen(3);
    }, prefersReducedMotion ? 250 : 1550);
  }

  /* -------------------- SCREEN 3: PERSONAL MESSAGES -------------------- */
  function renderMessage(index, animate = true) {
    if (!animate || prefersReducedMotion) {
      messageText.textContent = PERSONAL_MESSAGES[index];
    } else {
      messageText.classList.add('is-switching');
      setTimeout(() => {
        messageText.textContent = PERSONAL_MESSAGES[index];
        messageText.classList.remove('is-switching');
      }, 240);
    }

    messageIndexEl.textContent = `${PERSIAN_DIGITS[index]} از ${PERSIAN_DIGITS[PERSONAL_MESSAGES.length - 1]}`;
    messageDots.forEach((dot, i) => {
      dot.classList.toggle('is-current', i === index);
      dot.classList.toggle('is-done', i < index);
    });

    if (index === PERSONAL_MESSAGES.length - 1) {
      nextMsgLabel.textContent = 'بریم سراغ فال حافظ';
    } else {
      nextMsgLabel.textContent = 'پیام بعدی';
    }
  }

  function handleNextMessage() {
    if (currentMessageIndex < PERSONAL_MESSAGES.length - 1) {
      currentMessageIndex += 1;
      renderMessage(currentMessageIndex, true);
      if (audioEnabled) playChimeNote(440 + currentMessageIndex * 65, 0.055, 1.1);
    } else {
      goToScreen(4);
    }
  }

  /* -------------------- SCREEN 4: HAFEZ BOOK & CURATED FORTUNES -------------------- */
  function pickRandomFortune(categoryKey) {
    const cat = HAFEZ_CATEGORIES[categoryKey] || HAFEZ_CATEGORIES['bright-days'];
    const pool = cat.poems;
    const lastId = lastPoemByCategory[categoryKey];
    let candidates = pool.length > 1 ? pool.filter((p) => p.id !== lastId) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    lastPoemByCategory[categoryKey] = chosen.id;
    return { label: cat.label, poem: chosen };
  }

  function renderFortune(categoryKey, animate = false) {
    const { label, poem } = pickRandomFortune(categoryKey);

    const applyContent = () => {
      fortuneBadge.textContent = label;
      fortuneRef.textContent = poem.ref;
      poemBody.innerHTML = '';

      poem.bayts.forEach((b) => {
        const div = document.createElement('div');
        div.className = b.featured ? 'bayt is-featured' : 'bayt';
        b.lines.forEach((line) => {
          const p = document.createElement('p');
          p.textContent = line;
          div.appendChild(p);
        });
        poemBody.appendChild(div);
      });

      interpretationText.textContent = poem.interpretation;
    };

    if (animate && !prefersReducedMotion) {
      fortuneSheet.classList.add('is-refreshing');
      setTimeout(() => {
        applyContent();
        fortuneSheet.classList.remove('is-refreshing');
      }, 220);
    } else {
      applyContent();
    }
  }

  function selectCategory(categoryKey) {
    if (!HAFEZ_CATEGORIES[categoryKey]) return;
    activeCategory = categoryKey;
    categoryChips.forEach((chip) => {
      const selected = chip.dataset.category === categoryKey;
      chip.classList.toggle('is-selected', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });

    if (bookOpened) {
      renderFortune(activeCategory, true);
      if (audioEnabled) playChimeNote(493.88, 0.055, 1.2);
    }
  }

  function handleOpenBook() {
    if (bookOpened) return;
    bookOpened = true;
    renderFortune(activeCategory, false);
    hafezBookBtn.classList.add('is-opening');
    bookHint.classList.add('is-hidden');
    if (audioEnabled) playChimeNote(523.25, 0.07, 1.6);

    setTimeout(() => {
      hafezBookBtn.hidden = true;
      fortuneSheet.hidden = false;
      hafezActions.hidden = false;
    }, prefersReducedMotion ? 50 : 540);
  }

  function handleAnotherFortune() {
    renderFortune(activeCategory, true);
    if (audioEnabled) playChimeNote(523.25, 0.06, 1.3);
  }

  /* -------------------- REPLAY -------------------- */
  function handleReplay() {
    pomegranateOpened = false;
    bookOpened = false;
    currentMessageIndex = 0;

    pomegranateBtn.classList.remove('is-open');
    pomegranateStage.classList.remove('is-open');
    pomHint.classList.remove('is-hidden');
    seedBurst.innerHTML = '';

    renderMessage(0, false);

    hafezBookBtn.hidden = false;
    hafezBookBtn.classList.remove('is-opening');
    fortuneSheet.hidden = true;
    hafezActions.hidden = true;
    bookHint.classList.remove('is-hidden');

    goToScreen(1);
  }

  /* -------------------- AMBIENT STARS & GLOWING PARTICLES CANVAS -------------------- */
  const canvas = document.getElementById('ambientCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let width = 0;
  let height = 0;
  let stars = [];
  let embers = [];
  let celebSparks = [];
  let rafId = null;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = Math.min(68, Math.max(30, Math.floor((width * height) / 14000)));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.4,
      baseA: 0.22 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.018
    }));

    const emberCount = Math.min(22, Math.max(10, Math.floor(width / 55)));
    embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.2,
      vy: -(0.16 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.16,
      alpha: 0.18 + Math.random() * 0.34,
      isPink: Math.random() > 0.66
    }));
  }

  function spawnCelebrationBurst() {
    const cx = width * 0.5;
    const cy = height * 0.38;
    for (let i = 0; i < 42; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.6 + Math.random() * 2.2;
      celebSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.9,
        r: 1.8 + Math.random() * 2.8,
        life: 1,
        decay: 0.005 + Math.random() * 0.006,
        color: i % 3 === 0 ? '245, 221, 168' : i % 3 === 1 ? '232, 93, 117' : '255, 240, 204'
      });
    }
  }

  function drawFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Subtle twinkling stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.phase += s.speed;
      const a = s.baseA * (0.55 + 0.45 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 236, 198, ${a.toFixed(3)})`;
      ctx.fill();
    }

    // Soft floating Yalda embers/particles
    for (let i = 0; i < embers.length; i++) {
      const e = embers[i];
      e.y += e.vy;
      e.x += e.vx + Math.sin(e.y * 0.015) * 0.12;
      if (e.y < -12) {
        e.y = height + 12;
        e.x = Math.random() * width;
      }
      if (e.x < -12) e.x = width + 12;
      if (e.x > width + 12) e.x = -12;

      const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.2);
      const rgb = e.isPink ? '232, 93, 117' : '238, 192, 108';
      grad.addColorStop(0, `rgba(${rgb}, ${e.alpha})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle celebration sparkles on Screen 5
    if (celebrationMode && celebSparks.length < 28 && Math.random() < 0.08) {
      celebSparks.push({
        x: Math.random() * width,
        y: height * (0.18 + Math.random() * 0.52),
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.3 + Math.random() * 0.55),
        r: 1.5 + Math.random() * 2.2,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
        color: Math.random() > 0.45 ? '245, 221, 168' : '232, 93, 117'
      });
    }

    for (let i = celebSparks.length - 1; i >= 0; i--) {
      const sp = celebSparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.006;
      sp.life -= sp.decay;
      if (sp.life <= 0) {
        celebSparks.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${sp.color}, ${(sp.life * 0.85).toFixed(3)})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function startAmbient() {
    if (!ctx) return;
    resizeCanvas();
    if (prefersReducedMotion) {
      // Static calm starfield only
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 236, 198, ${(s.baseA * 0.7).toFixed(3)})`;
        ctx.fill();
      });
      return;
    }
    if (!rafId) rafId = requestAnimationFrame(drawFrame);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !prefersReducedMotion && !rafId) {
      rafId = requestAnimationFrame(drawFrame);
    }
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
  }, { passive: true });

  /* -------------------- OPTIONAL OFFLINE WEB AUDIO (NO AUTOPLAY) -------------------- */
  let audioCtx = null;
  let audioEnabled = false;
  let melodyTimer = null;
  // Gentle D-Hijaz-inspired warm plucked notes
  const SCALE = [293.66, 311.13, 369.99, 392.00, 440.00, 466.16, 554.37, 587.33];
  const PATTERN = [0, 2, 4, 3, 2, 4, 5, 4, 2, 1, 0, 4, 7, 4, 2, 0];
  let stepIdx = 0;

  function ensureAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playChimeNote(freq, gainLevel = 0.045, duration = 2.0) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const oscHarm = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    oscHarm.type = 'sine';
    oscHarm.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(380, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainLevel, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    oscHarm.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    oscHarm.start(now);
    osc.stop(now + duration + 0.05);
    oscHarm.stop(now + duration + 0.05);
  }

  function toggleAudio() {
    ensureAudioContext();
    if (!audioCtx) return;

    audioEnabled = !audioEnabled;
    audioToggle.setAttribute('aria-pressed', String(audioEnabled));

    if (audioEnabled) {
      playChimeNote(SCALE[PATTERN[stepIdx % PATTERN.length]], 0.042, 2.2);
      stepIdx += 1;
      melodyTimer = window.setInterval(() => {
        if (!audioEnabled || document.hidden) return;
        const note = SCALE[PATTERN[stepIdx % PATTERN.length]];
        playChimeNote(note, 0.036, 2.4);
        stepIdx += 1;
      }, 1650);
    } else if (melodyTimer) {
      clearInterval(melodyTimer);
      melodyTimer = null;
    }
  }

  /* -------------------- WIRE EVENTS -------------------- */
  startBtn.addEventListener('click', () => goToScreen(2));
  pomegranateBtn.addEventListener('click', handleOpenPomegranate);
  nextMsgBtn.addEventListener('click', handleNextMessage);
  hafezBookBtn.addEventListener('click', handleOpenBook);
  anotherFortuneBtn.addEventListener('click', handleAnotherFortune);
  categoryChips.forEach((chip) => {
    chip.addEventListener('click', () => selectCategory(chip.dataset.category));
  });
  toFinalBtn.addEventListener('click', () => goToScreen(5));
  replayBtn.addEventListener('click', handleReplay);
  audioToggle.addEventListener('click', toggleAudio);

  progressDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = Number(dot.dataset.goto);
      goToScreen(target);
    });
  });

  // Init
  buildPomegranateSeeds();
  renderMessage(0, false);
  startAmbient();
})();
