// ===== ДАННЫЕ МЕСЯЦЕВ =====
const months = [
  { name: "Январь",   icon: "❄️", text: "Начало года. Морозный воздух, первые планы и ощущение, что впереди целая жизнь, которую мы будем писать вместе." },
  { name: "Февраль",  icon: "🤍", text: "Самый короткий месяц, но иногда он кажется самым тёплым. Маленькие моменты, которые хочется сохранять." },
  { name: "Март",     icon: "🌱", text: "Просыпается всё вокруг. И внутри тоже. Словно мир снова начинает дышать." },
  { name: "Апрель",   icon: "🌧️", text: "Дожди и первые лучи. Месяц переменчивый, как настроение, но от этого только интереснее." },
  { name: "Май",      icon: "🌸", text: "Цветение. Воздух становится легче, а дни — длиннее. Хочется больше гулять и меньше торопиться." },
  { name: "Июнь",     icon: "☀️", text: "Начало лета. Долгие вечера, тёплый свет и ощущение, что время можно немного замедлить." },
  { name: "Июль",     icon: "🌻", text: "Самый солнечный месяц. Моменты, от которых остаётся только свет и улыбка." },
  { name: "Август",   icon: "🍉", text: "Последние тёплые дни. Хочется насладиться каждым из них чуть сильнее обычного." },
  { name: "Сентябрь", icon: "🍂", text: "Золото и лёгкая грусть. Новый ритм, новые мысли, но то же самое тёплое чувство рядом." },
  { name: "Октябрь",  icon: "🎃", text: "Уютный месяц. Пледы, горячие напитки и разговоры, которые никуда не спешат." },
  { name: "Ноябрь",   icon: "🌫️", text: "Серые дни снаружи — и особенно важно, чтобы внутри было светло. С тобой это получается." },
  { name: "Декабрь",  icon: "🎄", text: "Финал года. Огоньки, ожидание чуда и понимание, что самое важное уже рядом." }
];

// Позиции точек на карте (в % от ширины/высоты сцены) — повторяют извилистый путь
const giftPositions = [
  { x: 10,  y: 84 },  // 1  Январь
  { x: 17.5,y: 84 },  // 2  Февраль
  { x: 22.5,y: 80 },  // 3  Март
  { x: 27.5,y: 80 },  // 4  Апрель
  { x: 31,  y: 72 },  // 5  Май
  { x: 31,  y: 60 },  // 6  Июнь
  { x: 35,  y: 56 },  // 7  Июль
  { x: 42.5,y: 56 },  // 8  Август
  { x: 50,  y: 56 },  // 9  Сентябрь
  { x: 56,  y: 50 },  // 10 Октябрь
  { x: 62.5,y: 44 },  // 11 Ноябрь
  { x: 70,  y: 36 }   // 12 Декабрь (перед большим подарком)
];

// ===== СОСТОЯНИЕ =====
let currentStep = 0; // сколько шагов уже пройдено (0 = стоим на первой точке)
let isMoving = false;

// ===== DOM =====
const startScreen   = document.getElementById("start-screen");
const gameScreen    = document.getElementById("game-screen");
const letterScreen  = document.getElementById("letter-screen");
const startBtn      = document.getElementById("start-btn");
const restartBtn    = document.getElementById("restart-btn");
const monthLabel    = document.getElementById("month-label");
const currentStepEl = document.getElementById("current-step");
const progressFill  = document.getElementById("progress-fill");
const giftsLayer    = document.getElementById("gifts-layer");
const char1         = document.getElementById("char1");
const char2         = document.getElementById("char2");
const bigGift       = document.getElementById("big-gift");
const monthCard     = document.getElementById("month-card");
const monthIcon     = document.getElementById("month-icon");
const monthTitle    = document.getElementById("month-title");
const monthText     = document.getElementById("month-text");

// ===== СНЕГ =====
function createSnow(count = 55) {
  const snow = document.getElementById("snow");
  snow.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("div");
    flake.classList.add("snowflake");
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (0.45 + Math.random() * 1.1) + "rem";
    flake.style.opacity = 0.25 + Math.random() * 0.55;
    flake.style.animationDuration = (9 + Math.random() * 14) + "s";
    flake.style.animationDelay = (Math.random() * 12) + "s";
    snow.appendChild(flake);
  }
}

// ===== СОЗДАНИЕ ПОДАРКОВ =====
function buildGifts() {
  giftsLayer.innerHTML = "";
  giftPositions.forEach((pos, i) => {
    const gift = document.createElement("div");
    gift.className = "gift";
    gift.dataset.index = i;
    gift.style.left = pos.x + "%";
    gift.style.top  = pos.y + "%";

    const emoji = document.createElement("div");
    emoji.className = "gift-emoji";
    emoji.textContent = "🎁";

    const label = document.createElement("div");
    label.className = "gift-month";
    label.textContent = months[i].name.slice(0, 3);

    gift.appendChild(emoji);
    gift.appendChild(label);

    gift.addEventListener("click", () => onGiftClick(i));
    giftsLayer.appendChild(gift);
  });
  updateGiftsState();
}

// ===== СОСТОЯНИЕ ПОДАРКОВ =====
function updateGiftsState() {
  const gifts = giftsLayer.querySelectorAll(".gift");
  gifts.forEach((g, i) => {
    g.classList.remove("available", "passed", "current", "locked");
    if (i < currentStep) {
      g.classList.add("passed");
    } else if (i === currentStep) {
      g.classList.add("current", "available");
    } else if (i === currentStep + 1) {
      // можно кликнуть следующий
      g.classList.add("available");
    } else {
      g.classList.add("locked");
    }
  });

  // Большой подарок становится активным после 11-го шага (когда currentStep === 11)
  if (currentStep >= 11) {
    bigGift.classList.add("ready");
  } else {
    bigGift.classList.remove("ready");
  }
}

// ===== ПЕРЕМЕЩЕНИЕ ПЕРСОНАЖЕЙ =====
function moveCharactersTo(index) {
  const pos = giftPositions[index];
  // Небольшой сдвиг, чтобы два человечка стояли рядом
  char1.style.left = (pos.x - 2.2) + "%";
  char1.style.top  = pos.y + "%";
  char2.style.left = (pos.x + 2.2) + "%";
  char2.style.top  = pos.y + "%";

  char1.classList.add("jumping");
  char2.classList.add("jumping");

  setTimeout(() => {
    char1.classList.remove("jumping");
    char2.classList.remove("jumping");
  }, 700);
}

// ===== ОБНОВЛЕНИЕ КАРТОЧКИ =====
function updateCard(index) {
  const data = months[index];
  monthCard.classList.add("animating");

  setTimeout(() => {
    monthIcon.textContent = data.icon;
    monthTitle.textContent = data.name;
    monthText.textContent = data.text;
    monthLabel.textContent = data.name;
    currentStepEl.textContent = index + 1;

    const percent = ((index + 1) / 12) * 100;
    progressFill.style.width = percent + "%";

    monthCard.classList.remove("animating");
  }, 260);
}

// ===== КЛИК ПО ПОДАРКУ =====
function onGiftClick(index) {
  if (isMoving) return;

  // Можно кликнуть только текущий (чтобы посмотреть) или следующий
  if (index === currentStep) {
    // просто обновить карточку
    updateCard(index);
    return;
  }

  if (index !== currentStep + 1) return; // только следующий шаг

  isMoving = true;
  currentStep = index;
  moveCharactersTo(currentStep);
  updateGiftsState();
  updateCard(currentStep);

  setTimeout(() => {
    isMoving = false;
    // Если дошли до последнего маленького подарка — ждём клика по большому
    if (currentStep === 11) {
      // ничего, ждём клик по big-gift
    }
  }, 750);
}

// ===== БОЛЬШОЙ ПОДАРОК → ПИСЬМО =====
bigGift.addEventListener("click", () => {
  if (currentStep < 11) return;
  showScreen(letterScreen);
});

// ===== ЭКРАНЫ =====
function showScreen(screen) {
  [startScreen, gameScreen, letterScreen].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

// ===== СТАРТ =====
startBtn.addEventListener("click", () => {
  currentStep = 0;
  buildGifts();
  moveCharactersTo(0);
  updateCard(0);
  updateGiftsState();
  showScreen(gameScreen);
});

// ===== РЕСТАРТ =====
restartBtn.addEventListener("click", () => {
  currentStep = 0;
  isMoving = false;
  bigGift.classList.remove("ready");
  showScreen(startScreen);
});

// ===== ИНИЦИАЛИЗАЦИЯ =====
createSnow(55);
