// ===================== DATA =====================
const monthsData = [
  {
    id: 0, name: "ЯНВАРЬ", short: "ЯНВ",
    sub: "Горячий шоколад в снегопад",
    pos: { x: 12, y: 78 },
    memories: [
      { day: 4, text: "Первый снег в этом году. Мы пили горячий шоколад у окна." },
      { day: 10, text: "Долгая прогулка. Ты смеялась, и весь мир стал теплее." },
      { day: 17, text: "Вечер с фильмом и пледом. Идеальный январь." },
      { day: 25, text: "Маленький сюрприз, который ты так ждала." }
    ]
  },
  {
    id: 1, name: "ФЕВРАЛЬ", short: "ФЕВ",
    sub: "14 февраля, помнишь?)",
    pos: { x: 22, y: 68 },
    memories: [
      { day: 14, text: "День, который я никогда не забуду. Ты была самой красивой." },
      { day: 22, text: "Морозный воздух и наши руки в одной варежке." }
    ]
  },
  {
    id: 2, name: "МАРТ", short: "МАР",
    sub: "Когда всё начинает просыпаться",
    pos: { x: 30, y: 55 },
    memories: [
      { day: 8, text: "Цветы, которые я тебе подарил." },
      { day: 20, text: "Первый по-настоящему весенний день." }
    ]
  },
  {
    id: 3, name: "АПРЕЛЬ", short: "АПР",
    sub: "Дожди и разговоры до утра",
    pos: { x: 38, y: 48 },
    memories: [
      { day: 12, text: "Под зонтом было тесно, но так уютно." }
    ]
  },
  {
    id: 4, name: "МАЙ", short: "МАЙ",
    sub: "Цветение и долгие прогулки",
    pos: { x: 48, y: 42 },
    memories: [
      { day: 1, text: "Праздник весны. И ты — самое яркое в нём." },
      { day: 19, text: "Пикник на траве. Солнце и твой смех." }
    ]
  },
  {
    id: 5, name: "ИЮНЬ", short: "ИЮН",
    sub: "Белые ночи и наши секреты",
    pos: { x: 55, y: 38 },
    memories: [
      { day: 15, text: "Самый длинный день года. Мы не хотели спать." }
    ]
  },
  {
    id: 6, name: "ИЮЛЬ", short: "ИЮЛ",
    sub: "Самые солнечные дни",
    pos: { x: 63, y: 32 },
    memories: [
      { day: 7, text: "Море / река / просто жара и мороженое." },
      { day: 28, text: "Звёзды. И ты рядом." }
    ]
  },
  {
    id: 7, name: "АВГУСТ", short: "АВГ",
    sub: "Последние тёплые вечера",
    pos: { x: 70, y: 28 },
    memories: [
      { day: 20, text: "Закат, который хотелось остановить." }
    ]
  },
  {
    id: 8, name: "СЕНТЯБРЬ", short: "СЕН",
    sub: "Золото и новые страницы",
    pos: { x: 78, y: 24 },
    memories: [
      { day: 1, text: "Новое начало. Но с тобой." }
    ]
  },
  {
    id: 9, name: "ОКТЯБРЬ", short: "ОКТ",
    sub: "Уют и пледы",
    pos: { x: 85, y: 22 },
    memories: [
      { day: 15, text: "Дождь за окном. Мы — внутри." }
    ]
  },
  {
    id: 10, name: "НОЯБРЬ", short: "НОЯ",
    sub: "Серые дни и яркие моменты",
    pos: { x: 90, y: 18 },
    memories: [
      { day: 10, text: "Даже в пасмурный день рядом с тобой светло." }
    ]
  },
  {
    id: 11, name: "ДЕКАБРЬ", short: "ДЕК",
    sub: "Теперь очень снежные вайбы",
    pos: { x: 94, y: 14 },
    memories: [
      { day: 20, text: "Гирлянды, мандарины и ты." },
      { day: 31, text: "Последний день года. И целое будущее впереди." }
    ]
  }
];

// ===================== STATE =====================
let opened = JSON.parse(localStorage.getItem("ny2026_opened") || "[]");
let currentMonth = 0;

// ===================== DOM =====================
const screens = {
  title:   document.getElementById("screen-title"),
  map:     document.getElementById("screen-map"),
  chapter: document.getElementById("screen-chapter"),
  month:   document.getElementById("screen-month"),
  letter:  document.getElementById("screen-letter")
};

function show(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

// ===================== SNOW =====================
function createSnow(n = 50) {
  const box = document.getElementById("snow");
  box.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const f = document.createElement("div");
    f.className = "snowflake";
    f.textContent = "❄";
    f.style.left = Math.random() * 100 + "%";
    f.style.fontSize = (0.4 + Math.random() * 1) + "rem";
    f.style.opacity = 0.25 + Math.random() * 0.5;
    f.style.animationDuration = (8 + Math.random() * 14) + "s";
    f.style.animationDelay = Math.random() * 10 + "s";
    box.appendChild(f);
  }
}

// ===================== MAP / CHESTS =====================
function buildChests() {
  const layer = document.getElementById("chests-layer");
  layer.innerHTML = "";
  monthsData.forEach((m, i) => {
    const el = document.createElement("div");
    el.className = "chest";
    el.style.left = m.pos.x + "%";
    el.style.top  = m.pos.y + "%";

    const isOpened = opened.includes(i);
    const isAvailable = i === 0 || opened.includes(i - 1) || isOpened;

    if (isOpened) el.classList.add("opened");
    else if (isAvailable) el.classList.add("available");
    else el.classList.add("locked");

    el.innerHTML = `
      <div class="chest-icon">${isOpened ? "📦" : "🎁"}</div>
      <div class="chest-label">${m.short}</div>
    `;

    if (isAvailable) {
      el.addEventListener("click", () => openChapter(i));
    }
    layer.appendChild(el);
  });

  document.getElementById("opened-count").textContent = opened.length;

  // move map characters near last opened
  const last = opened.length > 0 ? opened[opened.length - 1] : 0;
  const pos = monthsData[last].pos;
  const chars = document.getElementById("map-chars");
  chars.style.left = (pos.x - 3) + "%";
  chars.style.top  = (pos.y - 5) + "%";
}

// ===================== CHAPTER =====================
function openChapter(index) {
  currentMonth = index;
  const m = monthsData[index];
  document.getElementById("ch-num").textContent = index + 1;
  document.getElementById("ch-month").textContent = m.name;
  document.getElementById("ch-sub").textContent = m.sub;
  show("chapter");
}

// ===================== CALENDAR =====================
function openCalendar() {
  const m = monthsData[currentMonth];
  document.getElementById("cal-month-name").innerHTML = `${m.name} <span>2026</span>`;
  document.getElementById("cal-subtitle").textContent = m.sub;

  const cal = document.getElementById("calendar");
  cal.innerHTML = "";

  // day names
  ["ПН","ВТ","СР","ЧТ","ПТ","СБ","ВС"].forEach(d => {
    const el = document.createElement("div");
    el.className = "cal-day-name";
    el.textContent = d;
    cal.appendChild(el);
  });

  // simple calendar: start from day 1, assume starts on Thursday for demo feel
  const daysInMonth = [31,28,31,30,31,30,31,31,30,31,30,31][currentMonth];
  const startOffset = (currentMonth * 2 + 3) % 7; // fake offset for variety

  for (let i = 0; i < startOffset; i++) {
    const empty = document.createElement("div");
    empty.className = "cal-day empty";
    cal.appendChild(empty);
  }

  const memoryDays = m.memories.map(mem => mem.day);

  for (let d = 1; d <= daysInMonth; d++) {
    const day = document.createElement("div");
    day.className = "cal-day";
    day.textContent = d;

    if (memoryDays.includes(d)) {
      day.classList.add("has-memory");
      day.addEventListener("click", () => showMemory(d));
    }
    cal.appendChild(day);
  }

  document.getElementById("cal-progress").textContent =
    `${m.memories.length} воспоминаний`;

  // mark as opened
  if (!opened.includes(currentMonth)) {
    opened.push(currentMonth);
    localStorage.setItem("ny2026_opened", JSON.stringify(opened));
  }

  show("month");
}

function showMemory(day) {
  const m = monthsData[currentMonth];
  const mem = m.memories.find(x => x.day === day);
  if (!mem) return;
  document.getElementById("popup-date").textContent = `${day} ${m.name.toLowerCase()}`;
  document.getElementById("popup-text").textContent = mem.text;
  document.getElementById("memory-popup").classList.remove("hidden");
}

// ===================== EVENTS =====================
document.getElementById("btn-start").addEventListener("click", () => {
  buildChests();
  show("map");
});

document.getElementById("btn-back-map").addEventListener("click", () => {
  buildChests();
  show("map");
});

document.getElementById("btn-open-month").addEventListener("click", () => {
  openCalendar();
});

document.getElementById("btn-close-cal").addEventListener("click", () => {
  buildChests();
  show("map");
});

document.getElementById("btn-to-map").addEventListener("click", () => {
  buildChests();
  // if all 12 opened → letter
  if (opened.length >= 12) {
    show("letter");
  } else {
    show("map");
  }
});

document.getElementById("btn-close-popup").addEventListener("click", () => {
  document.getElementById("memory-popup").classList.add("hidden");
});

document.getElementById("btn-restart").addEventListener("click", () => {
  opened = [];
  localStorage.removeItem("ny2026_opened");
  show("title");
});

// ===================== INIT =====================
createSnow(55);
