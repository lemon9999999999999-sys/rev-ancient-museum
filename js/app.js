(() => {
  'use strict';

  const YEAR = new Date().getFullYear();

  const CIVS = [
    { key: 'egypt', label: 'مصر القديمة' },
    { key: 'meso', label: 'بلاد الرافدين' },
    { key: 'china', label: 'الصين القديمة' },
    { key: 'greece', label: 'اليونان القديمة' }
  ];

  const PIECES = [
    {
      id: 'tut',
      name: 'قناع توت عنخ آمون',
      en: 'Mask of Tutankhamun',
      civ: 'egypt',
      year: -1323,
      date: 'نحو 1323 ق.م',
      img: 'img/tut.jpg', w: 960, h: 1200,
      material: 'ذهب مطعّم بأحجار شبه كريمة وزجاج ملوّن',
      size: 'الارتفاع 54 سم، والوزن أكثر من 10 كغ',
      found: 'وادي الملوك، الأقصر (1922–1925)',
      place: 'المتحف المصري الكبير، مصر',
      summary: 'قناع جنائزي من الذهب صُنع ليغطي وجه مومياء الملك الشاب توت عنخ آمون، وهو من أشهر القطع الأثرية في العالم.',
      story: [
        'صُنع القناع من الذهب المطعّم باللازورد والعقيق والكوارتز والأوبسيديان والفيروز والزجاج الملوّن. يصوّر الملك في هيئة الإله أوزيريس، وعلى جبينه النسر والكوبرا، رمزا مصر العليا والسفلى.',
        'عثر هوارد كارتر على مقبرة الملك في وادي الملوك عام 1922. وظل القناع فوق وجه المومياء داخل التوابيت المتداخلة حتى كُشف عنه عام 1925، بعد أكثر من ثلاثة آلاف سنة في الظلام.',
        'نُقشت على كتفيه وظهره تعويذة من «كتاب الموتى» لحماية الملك في رحلته إلى العالم الآخر.'
      ],
      fact: 'تزن لحيته المضفورة وحدها نحو 2.5 كيلوغرام. انفصلت عن القناع عام 2014، ثم أعادها المرمّمون إلى مكانها عام 2015.'
    },
    {
      id: 'rosetta',
      name: 'حجر رشيد',
      en: 'Rosetta Stone',
      civ: 'egypt',
      year: -196,
      date: '196 ق.م',
      img: 'img/rosetta.jpg', w: 960, h: 1123,
      material: 'حجر الغرانوديوريت',
      size: 'نحو 112 × 76 × 28 سم، ونحو 760 كغ',
      found: 'مدينة رشيد، مصر (1799)',
      place: 'المتحف البريطاني، لندن',
      summary: 'لوح حجري نُقش عليه مرسوم واحد بثلاثة خطوط، وكان المفتاح الذي فُكّت به رموز الكتابة الهيروغليفية.',
      story: [
        'صدر المرسوم في مدينة منف عام 196 ق.م باسم الملك بطليموس الخامس، وكُتب بالهيروغليفية والديموطيقية واليونانية القديمة.',
        'عثر عليه جنود الحملة الفرنسية في يوليو 1799 قرب مدينة رشيد في دلتا النيل. انتقل بعدها إلى بريطانيا، وهو معروض في المتحف البريطاني منذ عام 1802.',
        'كان العلماء يقرؤون اليونانية، فقارنوا بها النصين الآخرين. وفي عام 1822 أعلن جان فرانسوا شامبليون نجاحه في فك رموز الهيروغليفية.'
      ],
      fact: 'الحجر ليس كاملًا. الجزء العلوي المكتوب بالهيروغليفية هو الأكثر تضررًا، ولم يبقَ منه سوى 14 سطرًا.'
    },
    {
      id: 'hammurabi',
      name: 'مسلة حمورابي',
      en: 'Code of Hammurabi',
      civ: 'meso',
      year: -1754,
      date: 'نحو 1754 ق.م',
      img: 'img/hammurabi.jpg', w: 960, h: 1580, pos: 'top',
      material: 'حجر البازلت الأسود',
      size: 'الارتفاع 2.25 متر',
      found: 'مدينة سوسة، إيران (1901)',
      place: 'متحف اللوفر، باريس',
      summary: 'نصب حجري يحمل واحدة من أقدم مجموعات القوانين المكتوبة وأكملها في التاريخ.',
      story: [
        'أمر الملك البابلي حمورابي بنقش 282 مادة قانونية بالخط المسماري وباللغة الأكدية. تنظّم هذه المواد التجارة والأسرة والملكية والعقوبات.',
        'يعلو النصب مشهد منحوت يظهر فيه حمورابي واقفًا أمام شمش، إله الشمس والعدل عند البابليين.',
        'في القرن الثاني عشر قبل الميلاد حمله ملك عيلامي غنيمةً إلى مدينة سوسة. وهناك عثرت عليه بعثة فرنسية عام 1901.'
      ],
      fact: 'تتضمن هذه القوانين مبدأ القصاص المعروف بعبارة «العين بالعين».'
    },
    {
      id: 'terracotta',
      name: 'جيش التيراكوتا',
      en: 'Terracotta Army',
      civ: 'china',
      year: -210,
      date: 'نحو 210 ق.م',
      img: 'img/terracotta.jpg', w: 960, h: 636,
      material: 'طين مشوي (تيراكوتا)',
      size: 'تماثيل بالحجم الطبيعي تقريبًا',
      found: 'لينتونغ قرب شيآن، الصين (1974)',
      place: 'متحف ضريح الإمبراطور تشين شي هوانغ، شيآن',
      summary: 'آلاف التماثيل الطينية بالحجم الطبيعي دُفنت لتحرس أول إمبراطور للصين في العالم الآخر.',
      story: [
        'صُنع الجيش للإمبراطور تشين شي هوانغ، الذي وحّد الصين، ودُفن معه نحو عام 210 ق.م قرب مدينة شيآن.',
        'يقدّر علماء الآثار أن الحفر تضم أكثر من 8000 جندي و130 عربة و520 حصانًا للعربات و150 حصانًا للفرسان. وما زال معظمها مدفونًا.',
        'اكتشفه مزارعون مصادفةً في مارس 1974 وهم يحفرون بئرًا. وأُدرج الموقع في قائمة التراث العالمي لليونسكو عام 1987.'
      ],
      fact: 'كانت التماثيل مطلية بألوان زاهية، لكن معظم الطلاء تقشّر وبهت بعد تعرضه للهواء عند التنقيب.'
    },
    {
      id: 'nefertiti',
      name: 'تمثال نفرتيتي النصفي',
      en: 'Nefertiti Bust',
      civ: 'egypt',
      year: -1345,
      date: 'نحو 1345 ق.م',
      img: 'img/nefertiti.jpg', w: 960, h: 1406, pos: 'top',
      material: 'حجر جيري مغطى بجص ملوّن',
      size: 'الارتفاع نحو 48 سم، والوزن نحو 20 كغ',
      found: 'تل العمارنة، مصر (1912)',
      place: 'المتحف الجديد، برلين',
      summary: 'تمثال نصفي ملوّن للملكة نفرتيتي، زوجة الملك إخناتون، وهو من أشهر الأعمال الفنية في مصر القديمة.',
      story: [
        'يُنسب التمثال إلى النحات تحتمس. نُحت من الحجر الجيري وغُطّي بطبقة من الجص الملوّن نحو عام 1345 ق.م.',
        'عثرت عليه بعثة ألمانية بقيادة لودفيغ بورشارت في 6 ديسمبر 1912 داخل ورشة النحات في تل العمارنة.',
        'يظهر فيه التاج الأزرق المسطّح الذي اشتهرت به الملكة. وما زالت ألوانه واضحة بعد أكثر من 3300 سنة.'
      ],
      fact: 'العين اليسرى للتمثال بلا تطعيم، ولا يعرف الباحثون سبب ذلك على وجه اليقين.'
    },
    {
      id: 'ishtar',
      name: 'بوابة عشتار',
      en: 'Ishtar Gate',
      civ: 'meso',
      year: -575,
      date: 'نحو 575 ق.م',
      img: 'img/ishtar.jpg', w: 960, h: 597,
      material: 'طوب مزجّج ملوّن',
      size: 'ارتفاع الجزء المعاد بناؤه نحو 14 مترًا',
      found: 'بابل، العراق (1902–1914)',
      place: 'متحف بيرغامون، برلين',
      summary: 'بوابة ضخمة من الطوب المزجّج الأزرق، كانت المدخل الثامن لمدينة بابل الداخلية.',
      story: [
        'شيّدها الملك نبوخذ نصر الثاني نحو عام 575 ق.م، وكرّسها للإلهة عشتار.',
        'تزيّنها صفوف من الثيران والتنانين البارزة. وكان يمتد أمامها شارع الموكب الذي تصطف الأسود على جانبيه.',
        'نقّب عنها عالم الآثار الألماني روبرت كولدفاي بين عامي 1902 و1914. وأُعيد بناء جزئها الأمامي من الطوب الأصلي في متحف بيرغامون ببرلين عام 1930.'
      ],
      fact: 'عُدّت أسوار بابل، ومعها هذه البوابة، من عجائب الدنيا السبع في بعض القوائم القديمة.'
    },
    {
      id: 'antikythera',
      name: 'آلية أنتيكيثيرا',
      en: 'Antikythera Mechanism',
      civ: 'greece',
      year: -100,
      date: 'القرن الثاني أو الأول ق.م',
      img: 'img/antikythera.jpg', w: 960, h: 960,
      material: 'برونز',
      size: 'أكبر مسنناتها قطره نحو 13 سم',
      found: 'حطام سفينة قرب جزيرة أنتيكيثيرا، اليونان (1901)',
      place: 'المتحف الأثري الوطني، أثينا',
      summary: 'جهاز برونزي من المسننات المتشابكة صنعه الإغريق لحساب مواقع الأجرام السماوية، ويوصف بأنه أقدم حاسوب تناظري معروف.',
      story: [
        'انتُشلت الآلية عام 1901 من حطام سفينة غارقة قرب جزيرة أنتيكيثيرا اليونانية، وكان غوّاصو الإسفنج قد عثروا على الحطام عام 1900.',
        'بقي منها 82 قطعة تضم 30 مسننًا برونزيًا. وكشفت صور الأشعة الحديثة نقوشًا تشرح طريقة عملها.',
        'كانت تتتبع حركة الشمس والقمر، وتتنبأ بالكسوف والخسوف، وتحسب مواعيد الألعاب الأولمبية.'
      ],
      fact: 'لم يعرف العالم آلات بهذا التعقيد مرة أخرى إلا بعد أكثر من ألف سنة، مع ظهور الساعات الفلكية في أوروبا.'
    },
    {
      id: 'ur',
      name: 'راية أور',
      en: 'Standard of Ur',
      civ: 'meso',
      year: -2600,
      date: 'نحو 2600 ق.م',
      img: 'img/ur.jpg', w: 960, h: 720,
      material: 'صدف وحجر جيري أحمر ولازورد على خشب',
      size: 'نحو 21.6 × 49.5 سم',
      found: 'المقبرة الملكية في أور، العراق (1927–1928)',
      place: 'المتحف البريطاني، لندن',
      summary: 'صندوق خشبي صغير مطعّم بالصدف واللازورد، يروي بمشاهد مصوّرة حياة السومريين في الحرب والسلم.',
      story: [
        'عثر عليه عالم الآثار ليونارد وولي في موسم 1927–1928 في المقبرة الملكية بمدينة أور جنوب العراق.',
        'يحمل وجهاه الرئيسان لوحتين. الأولى «الحرب»، وفيها العربات والجنود والأسرى. والثانية «السلم»، وفيها مأدبة وموكب يحمل الهدايا والمواشي.',
        'رُكّبت القطع الصغيرة من الصدف والحجر الجيري الأحمر واللازورد فوق طبقة من القار.'
      ],
      fact: 'لا أحد يعرف وظيفته الحقيقية. ظنّه وولي راية تُحمل على عمود، ومن هنا جاء اسمه، ورأى باحثون آخرون أنه صندوق لآلة موسيقية.'
    }
  ];

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const fmt = n => n.toLocaleString('en-US');
  const ageOf = p => Math.round((YEAR + Math.abs(p.year) - 1) / 10) * 10;
  const civLabel = key => (CIVS.find(c => c.key === key) || { label: '' }).label;
  const byId = id => PIECES.find(p => p.id === id);
  const chrono = PIECES.slice().sort((a, b) => a.year - b.year);
  const norm = s => (s || '').toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();

  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.600-7.5 10.200-7.5 10.200z"/></svg>';

  /* ---------- Favourites ---------- */
  const FAV_KEY = 'azmina-museum-favs';
  let favs = new Set();
  try { favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')); } catch (e) { favs = new Set(); }
  const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(favs))); } catch (e) { /* storage unavailable */ } };

  /* ---------- State ---------- */
  const state = { civ: 'all', q: '', sort: 'old' };

  const els = {
    stats: $('#stats'), featured: $('#featured'), chips: $('#chips'), grid: $('#grid'),
    empty: $('#empty'), count: $('#count'), timeline: $('#timeline-list'),
    search: $('#search'), sort: $('#sort'), modal: $('#modal'), mImg: $('#m-img'),
    mBody: $('#m-body'), tour: $('#tour-btn'), year: $('#year')
  };

  /* ---------- Renderers ---------- */
  function renderStats() {
    const oldest = chrono[0];
    const newest = chrono[chrono.length - 1];
    const span = Math.abs(oldest.year) - Math.abs(newest.year);
    const items = [
      [fmt(PIECES.length), 'قطع أثرية'],
      [fmt(CIVS.length), 'حضارات قديمة'],
      [fmt(ageOf(oldest)), 'سنة عمر أقدم قطعة'],
      [fmt(span), 'سنة بين أقدمها وأحدثها']
    ];
    els.stats.innerHTML = items.map(i => `<div class="stat"><b>${i[0]}</b><span>${i[1]}</span></div>`).join('');
  }

  function renderFeatured() {
    const p = byId('tut');
    els.featured.innerHTML = `
      <a class="featured-media" href="#piece=${p.id}" aria-label="افتح بطاقة ${p.name}">
        <img src="${p.img}" alt="${p.name}" width="${p.w}" height="${p.h}">
      </a>
      <div class="featured-text">
        <h3>${p.name}</h3>
        <p class="en">${p.en}</p>
        <p class="sum">${p.summary}</p>
        <div class="meta-row">
          <span class="pill">${civLabel(p.civ)}</span>
          <span class="pill">${p.date}</span>
          <span class="pill">عمرها نحو ${fmt(ageOf(p))} سنة</span>
        </div>
        <a class="btn btn-gold" href="#piece=${p.id}">اقرأ قصتها</a>
      </div>`;
  }

  function renderChips() {
    const chips = [{ key: 'all', label: 'الكل' }].concat(CIVS, [{ key: 'fav', label: `المفضلة (${favs.size})` }]);
    els.chips.innerHTML = chips.map(c =>
      `<button type="button" class="chip" data-civ="${c.key}" aria-pressed="${state.civ === c.key}">${c.label}</button>`
    ).join('');
  }

  function cardHTML(p) {
    const fav = favs.has(p.id);
    const pos = p.pos ? ` style="object-position:${p.pos}"` : '';
    return `
      <article class="card">
        <a class="card-link" href="#piece=${p.id}">
          <div class="card-media">
            <img src="${p.img}" alt="${p.name}" width="${p.w}" height="${p.h}" decoding="async"${pos}>
            <span class="badge">${civLabel(p.civ)}</span>
          </div>
          <div class="card-body">
            <h3>${p.name}</h3>
            <p class="card-date">${p.date} · عمرها نحو ${fmt(ageOf(p))} سنة</p>
            <p class="card-sum">${p.summary}</p>
            <span class="card-more">اقرأ القصة ←</span>
          </div>
        </a>
        <button type="button" class="fav-btn" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${fav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}: ${p.name}">${HEART}</button>
      </article>`;
  }

  function renderGrid() {
    const q = norm(state.q);
    const list = PIECES.filter(p => {
      if (state.civ === 'fav') { if (!favs.has(p.id)) return false; }
      else if (state.civ !== 'all' && p.civ !== state.civ) return false;
      if (q) {
        const hay = norm([p.name, p.en, civLabel(p.civ), p.summary, p.material, p.place, p.found, p.date].join(' '));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    if (state.sort === 'old') list.sort((a, b) => a.year - b.year);
    else if (state.sort === 'new') list.sort((a, b) => b.year - a.year);
    else list.sort((a, b) => a.name.localeCompare(b.name, 'ar'));

    els.grid.innerHTML = list.map(cardHTML).join('');
    els.empty.hidden = list.length > 0;
    els.count.textContent = list.length ? `عدد القطع المعروضة: ${list.length} من ${PIECES.length}` : '';
  }

  function renderTimeline() {
    els.timeline.innerHTML = chrono.map(p => `
      <li class="tl-item">
        <a class="tl-link" href="#piece=${p.id}">
          <img src="${p.img}" alt="" width="76" height="76" decoding="async"${p.pos ? ` style="object-position:${p.pos}"` : ''}>
          <div>
            <span class="tl-year">${p.date}</span>
            <h3>${p.name}</h3>
            <span class="tl-civ">${civLabel(p.civ)}</span>
          </div>
        </a>
      </li>`).join('');
  }

  /* ---------- Modal ---------- */
  let current = null;
  let lastFocus = null;

  function showPiece(p) {
    const wasOpen = !els.modal.hidden;
    current = p;
    const i = chrono.indexOf(p);
    const prev = chrono[i - 1];
    const next = chrono[i + 1];
    const fav = favs.has(p.id);

    els.mImg.src = p.img;
    els.mImg.alt = p.name;
    els.mImg.width = p.w;
    els.mImg.height = p.h;

    els.mBody.innerHTML = `
      <span class="m-civ">${civLabel(p.civ)} · القطعة ${i + 1} من ${chrono.length} في الجولة الزمنية</span>
      <h2 class="m-title" id="m-title">${p.name}</h2>
      <p class="m-en">${p.en}</p>
      <p class="m-sum">${p.summary}</p>
      <dl class="facts">
        <div><dt>التاريخ</dt><dd>${p.date} (عمرها نحو ${fmt(ageOf(p))} سنة)</dd></div>
        <div><dt>الحضارة</dt><dd>${civLabel(p.civ)}</dd></div>
        <div><dt>المادة</dt><dd>${p.material}</dd></div>
        <div><dt>القياسات</dt><dd>${p.size}</dd></div>
        <div><dt>مكان الاكتشاف</dt><dd>${p.found}</dd></div>
        <div><dt>مكان العرض</dt><dd>${p.place}</dd></div>
      </dl>
      <h3 class="m-h">القصة</h3>
      <div class="m-story">${p.story.map(t => `<p>${t}</p>`).join('')}</div>
      <div class="m-fact"><b>هل تعلم؟</b>${p.fact}</div>
      <div class="m-actions">
        <button type="button" class="btn btn-ghost btn-small m-fav" data-fav="${p.id}" aria-pressed="${fav}">${fav ? 'في المفضلة ♥' : 'أضف إلى المفضلة ♡'}</button>
        <span class="spacer"></span>
        ${prev ? `<button type="button" class="btn btn-ghost btn-small" data-go="${prev.id}">→ الأقدم</button>` : ''}
        ${next ? `<button type="button" class="btn btn-gold btn-small" data-go="${next.id}">الأحدث ←</button>` : ''}
      </div>`;

    if (!wasOpen) {
      lastFocus = document.activeElement;
      els.modal.hidden = false;
      document.body.classList.add('no-scroll');
      const closeBtn = $('.modal-close', els.modal);
      if (closeBtn) closeBtn.focus();
    }
    const panel = $('.modal-panel', els.modal);
    panel.scrollTop = 0;
    els.mBody.scrollTop = 0;
  }

  function hideModal() {
    if (els.modal.hidden) return;
    els.modal.hidden = true;
    document.body.classList.remove('no-scroll');
    current = null;
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function closePiece() {
    if (location.hash.indexOf('#piece=') === 0) {
      history.replaceState(null, '', location.pathname + location.search);
    }
    hideModal();
  }

  function goTo(id) {
    const p = byId(id);
    if (!p) return;
    history.replaceState(null, '', '#piece=' + id);
    showPiece(p);
  }

  function route() {
    const m = location.hash.match(/^#piece=([\w-]+)$/);
    const p = m ? byId(m[1]) : null;
    if (p) showPiece(p); else hideModal();
  }

  /* ---------- Events ---------- */
  function toggleFav(id) {
    if (favs.has(id)) favs.delete(id); else favs.add(id);
    saveFavs();
    renderChips();
    renderGrid();
    if (current && current.id === id) showPiece(current);
  }

  document.addEventListener('click', e => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) { e.preventDefault(); toggleFav(favBtn.getAttribute('data-fav')); return; }

    const chip = e.target.closest('[data-civ]');
    if (chip) { state.civ = chip.getAttribute('data-civ'); renderChips(); renderGrid(); return; }

    const go = e.target.closest('[data-go]');
    if (go) { goTo(go.getAttribute('data-go')); return; }

    if (e.target.closest('[data-close]')) { closePiece(); }
  });

  document.addEventListener('keydown', e => {
    if (els.modal.hidden || !current) return;
    if (e.key === 'Escape') { closePiece(); return; }
    const i = chrono.indexOf(current);
    if (e.key === 'ArrowLeft' && chrono[i + 1]) goTo(chrono[i + 1].id);
    if (e.key === 'ArrowRight' && chrono[i - 1]) goTo(chrono[i - 1].id);
  });

  els.search.addEventListener('input', () => { state.q = els.search.value; renderGrid(); });
  els.sort.addEventListener('change', () => { state.sort = els.sort.value; renderGrid(); });
  els.tour.addEventListener('click', () => { location.hash = '#piece=' + chrono[0].id; });
  window.addEventListener('hashchange', route);

  /* ---------- Start ---------- */
  els.year.textContent = YEAR;
  renderStats();
  renderFeatured();
  renderChips();
  renderGrid();
  renderTimeline();
  route();
})();
