// ==========================================
// 1. МАЪЛУМОТИ БАРНОМА
// ==========================================

const tours = [
  { title: 'Тоҷикистони Кӯҳӣ', category: 'Турҳои кӯҳӣ', country: 'Тоҷикистон', price: '$420', days: '5 рӯз', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop' },
  { title: 'Саргузашти Помир', category: 'Экстремалӣ', country: 'Тоҷикистон', price: '$890', days: '9 рӯз', image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1200&auto=format&fit=crop' },
  { title: 'Кӯлҳои Фон', category: 'Табиат', country: 'Тоҷикистон', price: '$520', days: '4 рӯз', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop' },
  { title: 'Тури Люкси Дубай', category: 'Люкс', country: 'АМА', price: '$1450', days: '7 рӯз', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop' },
  { title: 'Истироҳати Истанбул', category: 'Турҳои шаҳрӣ', country: 'Туркия', price: '$690', days: '3 рӯз', image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1200&auto=format&fit=crop' },
  { title: 'Алпҳои Премиум', category: 'Люкс', country: 'Швейтсария', price: '$2450', days: '10 рӯз', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop' },
  { title: 'Парижи Романтикӣ', category: 'Романтикӣ', country: 'Франсия', price: '$2850', days: '8 рӯз', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1200&auto=format&fit=crop' },
  { title: 'Балии Тропикӣ', category: 'Соҳилӣ', country: 'Индонезия', price: '$1980', days: '11 рӯз', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop' }
];

const gallery = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop'
];

const faq = [
  { question: 'Чӣ тавр турро брон кардан мумкин аст?', answer: 'Шумо метавонед тавассути шакли сайт дархост гузоред, менеҷерони мо барои аниқ кардани тафсилот бо шумо тамос мегиранд.' },
  { question: 'Оё турҳои байналмилалӣ мавҷуданд?', answer: 'Бале, мо саёҳатҳоро ҳам дар дохили Тоҷикистон (аз ҷумла Помир) ва ҳам ба самтҳои машҳури ҷаҳонӣ ташкил мекунем.' },
  { question: 'Оё метавон тахфифи инфиродӣ гирифт?', answer: 'Барои мизоҷони доимӣ, инчунин барои бронкунии гурӯҳӣ (аз 5 нафар боло) мо системаи чандири тахфифҳоро пешниҳод менамоем.' },
  { question: 'Одатан ба нархи тур чӣ чизҳо дохил мешаванд?', answer: 'Ба маҷмӯи стандартии тури премиум инҳо дохил мешаванд: истиқомат дар меҳмонхонаҳои санҷидашуда, трансфер бо мошинҳои бароҳат, хидматрасонии роҳбалад (гид) ва суғуртаи тиббии аввалия.' },
  { question: 'Оё метавон турро бекор кард ё вақти онро тағйир дод?', answer: 'Бале, шартҳои бекоркунӣ аз самти интихобшуда вобастаанд. Тағйири ройгони санаҳо на дертар аз 14 рӯз қабл аз парвоз имконпазир аст.' }
];

const reviews = [
  { name: 'Алишер Раҳмонов', country: 'Душанбе', text: 'Беҳтарин хидматрасоние, ки ман дидаам. Ҳама чиз ба таври олӣ ташкил карда шуда буд — аз трансфери инфиродӣ то экскурсияҳо.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop' },
  { name: 'Сабина Юсуфова', country: 'Хуҷанд', text: 'Саёҳат ба Помир бо Sky Tour беҳтарин рӯйдоди сол гардид. Роҳбаладони жудо масъулиятшинос, мошинҳои бароҳат ва атмосфераи аҷиб!', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop' },
  { name: 'Муҳаммад Алиев', country: 'Тошканд', text: 'Муносибати муосир ба туризм, дастгирии менеҷерон 24/7. Ба Дубай сафар кардем, ҳама чиз дар сатҳи олии люкс буд.', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop' }
];

// ==========================================
// 2. СЕЛЕКТОРҲОИ ЭЛЕМЕНТҲОИ DOM
// ==========================================

const toursGrid = document.getElementById('tours-grid');
const noToursMessage = document.getElementById('no-tours-message');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const searchPopup = document.getElementById('search-popup');
const searchResultsList = document.getElementById('search-results-list');
const resetFilterBtn = document.getElementById('reset-filter-btn');

const floatingWidget = document.getElementById('floating-widget');
const tourInput = document.getElementById('booking-tour');
const tourBadge = document.getElementById('selected-tour-badge');
const badgeTitle = document.getElementById('badge-tour-title');

const bookingForm = document.getElementById('booking-form');
const submitBtn = document.getElementById('submit-btn');

// ==========================================
// 3. ФУНКСИОНАЛИ КАТАЛОГИ ТУРҲО
// ==========================================

// Рендеринги кортҳои турҳо
function renderTours(filteredData) {
  toursGrid.innerHTML = '';
  if (filteredData.length === 0) {
    noToursMessage.classList.remove('hidden');
    return;
  }
  noToursMessage.classList.add('hidden');

  filteredData.forEach((tour) => {
    const card = document.createElement('div');
    card.className = 'group cursor-pointer overflow-hidden rounded-[32px] bg-white/5 border border-white/10 transition duration-300 hover:-translate-y-3 hover:border-sky-400 hover:shadow-2xl hover:shadow-sky-500/20';
    
    card.innerHTML = `
      <div class="relative overflow-hidden h-80 card-img-click">
        <img src="${tour.image}" alt="${tour.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
        <div class="absolute top-4 right-4 bg-black/50 backdrop-blur-xl px-4 py-2 rounded-full text-sm">${tour.days}</div>
      </div>
      <div class="p-6">
        <div class="flex items-center justify-between mb-3 gap-3">
          <h3 class="text-2xl font-semibold leading-tight">${tour.title}</h3>
          <div class="text-sky-400 font-bold whitespace-nowrap">${tour.price}</div>
        </div>
        <div class="flex flex-wrap gap-2 mb-4">
          <span class="bg-sky-500/15 border border-sky-400/20 text-sky-300 text-xs px-3 py-1 rounded-full">${tour.category}</span>
          <span class="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-full">${tour.country}</span>
        </div>
        <div class="flex items-center gap-2 text-white/50 text-sm mb-5">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16.5 12"/></svg>
          ${tour.days}
        </div>
        <button class="book-tour-btn w-full bg-white text-black py-3 rounded-2xl font-semibold hover:scale-[1.02] transition flex items-center justify-center gap-2">
          Брон кардан
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    `;

    // Ҳангоми клик ба акс виҷети шинокунандаи маълумотиро мекушоем
    card.querySelector('.card-img-click').addEventListener('click', () => showFloatingWidget(tour));
    
    // Ҳангоми клик ба тугмаи «Брон кардан» ба сӯи шакл (форма) скролл мекунем
    card.querySelector('.book-tour-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      selectTourForBooking(tour.title);
    });

    toursGrid.appendChild(card);
  });
}

// Филтратсия ҳангоми клик ба тегҳои категорияҳо
document.querySelectorAll('.tag-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tag = btn.getAttribute('data-tag');
    if (tag === 'Ҳама') {
      renderTours(tours);
    } else {
      const filtered = tours.filter(t => t.category === tag);
      renderTours(filtered);
    }
  });
});

// Тугмаи «Дидани ҳама»
resetFilterBtn.addEventListener('click', () => {
  searchInput.value = '';
  renderTours(tours);
});

// ==========================================
// 4. ҶУСТУҶӮИ ЗИНДА ВА РӮЙХАТИ АФТОДА
// ==========================================

function handleSearch(query) {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) {
    searchPopup.classList.add('hidden');
    return tours;
  }

  const filtered = tours.filter(tour => 
    tour.title.toLowerCase().includes(cleanQuery) ||
    tour.category.toLowerCase().includes(cleanQuery) ||
    tour.country.toLowerCase().includes(cleanQuery)
  );

  // Рӯйхати афтодаи натиҷаҳои ҷустуҷӯи фавриро тоза карда, аз нав месозем
  searchResultsList.innerHTML = '';
  if (filtered.length > 0) {
    filtered.forEach(tour => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-full flex items-center gap-4 p-4 hover:bg-white/5 transition text-left border-b border-white/5 text-white';
      btn.innerHTML = `
        <img src="${tour.image}" alt="${tour.title}" class="w-20 h-16 object-cover rounded-2xl">
        <div>
          <div class="font-semibold text-lg">${tour.title}</div>
          <div class="text-white/50 text-sm flex gap-3 mt-1">
            <span>${tour.country}</span>
            <span>${tour.days}</span>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => {
        selectTourForBooking(tour.title);
        searchInput.value = tour.title;
        showFloatingWidget(tour);
        searchPopup.classList.add('hidden');
      });
      searchResultsList.appendChild(btn);
    });
  } else {
    searchResultsList.innerHTML = '<div class="p-8 text-center text-white/50">Турҳо ёфт нашуданд.</div>';
  }

  searchPopup.classList.remove('hidden');
  return filtered;
}

// Шунавандагон (listeners) барои воридшавӣ ба сатри ҷустуҷӯ
searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
searchInput.addEventListener('focus', (e) => handleSearch(e.target.value));

// Тугмаи ҷустуҷӯи асосӣ (шабакаро маҷбурӣ филтр мекунад)
searchBtn.addEventListener('click', () => {
  const results = handleSearch(searchInput.value);
  renderTours(results);
  document.getElementById('tours').scrollIntoView({ behavior: 'smooth' });
  searchPopup.classList.add('hidden');
});

// Пӯшидани рӯйхати афтодаи ҷустуҷӯ ҳангоми клик берун аз он
document.addEventListener('mousedown', (e) => {
  const container = document.getElementById('search-container');
  if (container && !container.contains(e.target)) {
    searchPopup.classList.add('hidden');
  }
});

// ==========================================
// 5. ВИҶЕТИ ШИНОКУНАНДАИ МАЪЛУМОТӢ
// ==========================================

function showFloatingWidget(tour) {
  document.getElementById('widget-img').src = tour.image;
  document.getElementById('widget-img').alt = tour.title;
  document.getElementById('widget-title').innerText = tour.title;
  document.getElementById('widget-country').innerText = tour.country;
  document.getElementById('widget-days').innerText = tour.days;
  document.getElementById('widget-price').innerText = tour.price;
  floatingWidget.classList.remove('hidden');
}

document.getElementById('close-widget-btn').addEventListener('click', () => {
  floatingWidget.classList.add('hidden');
});

// ==========================================
// 6. ШАКЛИ (ФОРМАИ) БРОНКУНӢ
// ==========================================

function selectTourForBooking(title) {
  tourInput.value = title;
  badgeTitle.innerText = title;
  tourBadge.classList.remove('hidden');
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Пинҳон кардан/нишон додани лавҳаи тури интихобшуда вобаста ба воридкунии дастӣ дар майдони самт
tourInput.addEventListener('input', (e) => {
  if (e.target.value.trim() === '') {
    tourBadge.classList.add('hidden');
  } else {
    badgeTitle.innerText = e.target.value;
    tourBadge.classList.remove('hidden');
  }
});

// Фиристодани шакл бо тақлиди ҷавоби муваффақона
bookingForm.addEventListener('submit', () => {
  submitBtn.innerText = 'Дархост фиристода шуд ✓';
  submitBtn.style.backgroundColor = '#10B981'; // Имитацияи ранги сабзи муваффақият (green-500)
  submitBtn.style.color = '#FFFFFF';
  submitBtn.disabled = true;
  
  // Тоза кардани шакл
  document.getElementById('booking-name').value = '';
  document.getElementById('booking-phone').value = '';
  document.getElementById('booking-count').value = '';
  document.getElementById('booking-comment').value = '';
  tourInput.value = '';
  tourBadge.classList.add('hidden');

  setTimeout(() => {
    submitBtn.innerText = 'Фиристодани дархост';
    submitBtn.style.backgroundColor = '#FFFFFF'; // Бозгашт ба ранги сафед
    submitBtn.style.color = '#000000';
    submitBtn.disabled = false;
  }, 3500);
});

// ==========================================
// 7. МЕНЮИ МОБИЛИИ НАВИГАТСИЯ
// ==========================================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');

mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.contains('hidden');
  if (isHidden) {
    mobileMenu.classList.remove('hidden');
    menuIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  } else {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }
});

// Пӯшидани пардаи меню ҳангоми гузариш тавассути пайванд
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  });
});

// ==========================================
// 8. СОХТМОНИ ДИНАМИКИИ КИСМҲО (ГАЛЛЕРЕЯ, ФИКРУ МУЛОҲИЗАҲО, FAQ)
// ==========================================

// Сохтмони Галлерея
const galleryContainer = document.getElementById('gallery-container');
gallery.forEach(imgUrl => {
  const img = document.createElement('img');
  img.src = imgUrl;
  img.alt = 'Атмосфераи Sky Tour';
  img.className = 'rounded-[28px] w-full hover:scale-[1.02] transition duration-500 cursor-pointer';
  galleryContainer.appendChild(img);
});

// Сохтмони Фикру мулоҳизаҳо
const reviewsContainer = document.getElementById('reviews-container');
reviews.forEach(r => {
  const div = document.createElement('div');
  div.className = 'bg-white/5 border border-white/10 rounded-[36px] p-8 backdrop-blur-2xl hover:border-sky-400/30 transition duration-300';
  div.innerHTML = `
    <div class="flex items-center gap-4 mb-6">
      <img src="${r.image}" alt="${r.name}" class="w-16 h-16 rounded-2xl object-cover">
      <div>
        <div class="text-xl font-semibold">${r.name}</div>
        <div class="text-white/50 text-sm mt-1">${r.country}</div>
      </div>
    </div>
    <div class="flex gap-1 text-yellow-400 mb-5">
      ${'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'.repeat(5)}
    </div>
    <p class="text-white/65 leading-relaxed text-lg">“${r.text}”</p>
  `;
  reviewsContainer.appendChild(div);
});

// Сохтмони Аккордеони FAQ
const faqContainer = document.getElementById('faq-container');
faq.forEach((item) => {
  const itemDiv = document.createElement('div');
  itemDiv.className = 'bg-white/5 border border-white/10 rounded-[28px] overflow-hidden transition-all duration-300';
  itemDiv.innerHTML = `
    <button class="faq-toggle-btn w-full flex items-center justify-between px-7 py-6 text-left hover:bg-white/5 transition">
      <span class="text-xl font-semibold pr-4">${item.question}</span>
      <svg class="chevron-icon transition duration-300 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div class="faq-answer hidden px-7 pb-6 text-white/65 leading-relaxed text-lg border-t border-white/5 pt-4">${item.answer}</div>
  `;

  const btn = itemDiv.querySelector('.faq-toggle-btn');
  const answer = itemDiv.querySelector('.faq-answer');
  const chevron = itemDiv.querySelector('.chevron-icon');

  btn.addEventListener('click', () => {
    const wasHidden = answer.classList.contains('hidden');
    
    // Ҳамаи варақҳои дигари кушодаро мепӯшем (аккордеони классикӣ)
    document.querySelectorAll('.faq-answer').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.chevron-icon').forEach(el => el.classList.remove('rotate-180'));

    // Варақаи ҷориро иваз мекунем
    if (wasHidden) {
      answer.classList.remove('hidden');
      chevron.classList.add('rotate-180');
    }
  });

  faqContainer.appendChild(itemDiv);
});

// Намоиши аввалияи каталоги турҳо ҳангоми боркунии саҳифа
renderTours(tours);