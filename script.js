"use strict";

/* =====================================================
   CONFIGURACIÓN
   ===================================================== */

const YEAR = 2026;

// true: abre todos los sobres para probar.
// false: respeta las fechas y comprueba la hora.
// Antes de publicar, déjalo en false.
const PREVIEW_MODE = false;

// Horario interno de apertura.
// No se muestra el nombre de la zona en la página.
const TIME_OFFSET = "-05:00";
const TIME_ZONE = "America/Lima";

// Revisión de la hora cada minuto.
const CLOCK_SYNC_INTERVAL = 60_000;

// Si pasan 5 minutos sin poder comprobar la hora,
// se bloquean nuevas aperturas hasta reconectar.
const CLOCK_MAX_AGE = 5 * 60_000;

/* =====================================================
   IMAGEN PREDETERMINADA
   ===================================================== */

const DEFAULT_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg"
         width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500"
            rx="28" fill="#fff3df"/>

      <circle cx="105" cy="90" r="45"
              fill="#e9c682" opacity=".3"/>
      <circle cx="720" cy="420" r="100"
              fill="#e9c682" opacity=".22"/>

      <g fill="#d5ae65">
        <path d="M175 120l7 19 19 7-19 7-7 19-7-19-19-7 19-7z"/>
        <path d="M615 105l6 16 16 6-16 6-6 16-6-16-16-6 16-6z"/>
        <path d="M660 315l7 19 19 7-19 7-7 19-7-19-19-7 19-7z"/>
      </g>

      <ellipse cx="400" cy="395" rx="150" ry="20"
               fill="#183c32" opacity=".1"/>

      <rect x="290" y="210" width="220" height="175"
            rx="10" fill="#a93e4e"/>
      <rect x="278" y="190" width="244" height="45"
            rx="8" fill="#c95563"/>
      <rect x="380" y="190" width="40" height="195"
            fill="#e5be72"/>

      <path d="M400 190c-85 0-98-70-52-70 30 0 52 45 52 70z"
            fill="none" stroke="#d7ac5d" stroke-width="17"/>
      <path d="M400 190c85 0 98-70 52-70-30 0-52 45-52 70z"
            fill="none" stroke="#d7ac5d" stroke-width="17"/>

      <path d="M180 345l55-115 55 115z"
            fill="#2f604c"/>
      <rect x="227" y="345" width="16" height="35"
            fill="#8c623e"/>

      <text x="400" y="455"
            text-anchor="middle"
            font-family="Georgia,serif"
            font-size="25"
            fill="#2b5143">
        Un detalle solo para ti
      </text>
    </svg>
  `);

/* =====================================================
   LOS 25 REGALOS
   ===================================================== */

const gifts = Array.from({ length: 25 }, (_, index) => ({
  day: index + 1,
  type: "gift",
  title: "Una sorpresa para ti",
  label: "SOON",
  message:
    "Aquí aparecerá tu sorpresa de este día.\n" +
    "La estoy preparando con mucho cariño.",
  image: DEFAULT_IMAGE,
  imageAlt: "Un regalo navideño preparado para ti"
}));

/* =====================================================
   DÍA 1 · CARTA DE BIENVENIDA
   ===================================================== */

gifts[0] = {
  day: 1,
  type: "letter",

  title: "Empecemos por una dedicatoria",

  greeting: "Hola, Milu:",

  paragraphs: [
    "Dicen que los libros comienzan con una historia, aunque muchos de ellos tienen algo muy bonito incluso antes de empezar: una dedicatoria. Esas pequeñas palabras que alguien escribe pensando en otra persona y que, de alguna manera, hacen que ese libro sea un poquito más especial.",

    "Y bueno, pensé que este calendario también merecía empezar así. Así como los libros tienen una dedicatoria en sus primeras páginas, estos 25 días quería comenzarlos con una para ti, Milu. La verdad, me hacía ilusión preparar algo diferente y no quería que simplemente empezaras a abrir los sobres sin antes contarte por qué hice todo esto.",

    "No sé qué te parecerán las sorpresas que encontrarás durante estos días, algunas tendrán palabras, otras serán pequeños detalles y quizás también haya alguna que otra cosa que podamos hacer juntos. Pero sí quiero que sepas que detrás de cada una hay tiempo, dedicación y, sobre todo, muchas ganas de que te guste. Me he tomado mi tiempo para preparar todo esto y espero que se note un poquito jajajaja.",

    "Quiero que cada día tengas esa curiosidad por descubrir qué hay en el siguiente sobre, que encuentres algún motivo para sonreír y que, entre tantas cosas que seguramente tendrás por hacer, puedas tomarte un momento para disfrutar de este pequeño detalle. No tienes que pensar en lo que viene después, vamos día por día, que para eso son 25 sorpresas.",

    "Y bueno, no sé si dentro de un tiempo volverás a encontrar este calendario o si recordarás exactamente qué había en cada sobre, pero sí espero que te quedes con un bonito recuerdo de estos días. Al final, eso es lo que quería conseguir: regalarte algo diferente, dedicarte un poquito de mi tiempo y hacer que diciembre tenga algo especial para ti. Así que nada, Milu, oficialmente empezamos."
  ],

  signature: "Con mucho cariño,\nCris"
};

/*
  MÁS ADELANTE PERSONALIZAREMOS LOS OTROS DÍAS.

  Ejemplo:

  gifts[1] = {
    day: 2,
    type: "gift",
    title: "Una cena contigo",
    label: "VALE POR",
    message: "Una cena juntos. Tú eliges el lugar.",
    image: "./img/dia2.jpg",
    imageAlt: "Nuestro próximo plan para cenar"
  };

  gifts[0]  = día 1.
  gifts[1]  = día 2.
  ...
  gifts[24] = día 25.
*/

/* =====================================================
   DÍA 2 · CUPÓN PARA HAMBURGUESAS
   

   gifts[1] = {
    day: 2,
    type: "coupon",
  
    title: "Tenemos una cita pendiente",
  
    label: "VALE POR UNA SALIDA A COMER HAMBURGUESAS",
  
    message:
      "Porque sé que te gustan mucho las hamburguesas, " +
      "sobre todo cuando vienen acompañadas de su cremita de ají, " +
      "este sobre tenía que guardar un antojito para ti.\n\n" +
  
      "Este cupón vale por una salida juntos a comer hamburguesas. " +
      "Tú eliges: Pikis o Carbonburger. Yo pongo la invitación " +
      "y tú vienes con hambre y con esa sonrisa que tanto me gusta.\n\n" +
  
      "La idea es simple: comer rico, conversar de cualquier tontería " +
      "y regalarnos otro ratito bonito juntos. " +
      "Eso sí, pide suficiente ají, que ya sabemos que esa parte es importante xd.\n\n" +
  
      "Válido durante todo diciembre de 2026.\n" +
      "Una salida para los dos, sin apuros y con mucho cariño.\n\n" +
  
      "Para canjearlo, solo dime: “Hoy usamos mi cupón”.",
  
    image: "./img/dia2-hamburguesa.png",
  
    imageAlt: "Una hamburguesa para nuestra próxima salida"
  };
===================================================== */
  /* =====================================================
   DÍA 3 · NUESTRA PRIMERA FOTO
   ===================================================== */

 gifts[1] = {
    day: 2,
    type: "puzzle",
  
    title: "Una tarde para recordar",
  
    image: "./img/dia2-reencuentro.jpg",
    imageAlt: "Nuestra foto del 27 de septiembre de 2025",
  
    size: 4,
  
    finalTitle: "27 de septiembre de 2025",
  
    finalMessage:
      "Después de tanto tiempo, finalmente llegó el día en que volvimos a encontrarnos. Y aunque seguramente ninguno imaginaba todo lo que terminaríamos conversando ese día, me alegra que se haya dado.\n\n" +
  
      "Terminamos pasando la tarde juntos y luego fuimos a Rústica a compartir una parrilla. Una tarde bastante bonita, de esas que quizás en el momento parecen un plan más, pero que con el tiempo uno termina recordando con mucho cariño.\n\n" +
  
      "Por eso quería guardar esta foto en el calendario. Porque no todos los días tienes la oportunidad de reencontrarte con alguien después de tanto tiempo y volver a compartir momentos como si no hubieran pasado tantos años.\n\n" +
  
      "Así que aquí está, Milu. Nuestra foto de aquel día, ahora convertida en un pequeño recuerdo que tendrás que descubrir pieza por pieza. Espero que te guste tanto como a mí me gusta recordarlo."
  };

/* =====================================================
   ELEMENTOS
   ===================================================== */

const calendar = document.getElementById("calendar");
const countdown = document.getElementById("countdown");
const countdownLabel = document.getElementById("countdown-label");
const calendarInfo = document.getElementById("calendar-info");
const previewBanner = document.getElementById("preview-banner");
const retryClockButton = document.getElementById("retry-clock");

const modal = document.getElementById("gift-modal");
const closeModalButton = document.getElementById("close-modal");
const modalDate = document.getElementById("modal-date");
const modalTitle = document.getElementById("modal-title");

const standardGift = document.getElementById("standard-gift");
const giftImage = document.getElementById("gift-image");
const giftLabel = document.getElementById("gift-label");
const giftMessage = document.getElementById("gift-message");

const letterGift = document.getElementById("letter-gift");
const letterGreeting = document.getElementById("letter-greeting");
const letterBody = document.getElementById("letter-body");
const letterSignature = document.getElementById("letter-signature");

const toast = document.getElementById("toast");

const STORAGE_KEY = `adviento-${YEAR}-sobres-abiertos`;

let openedDays = loadOpenedDays();
let lastCalendarState = "";
let toastTimer;
let animationFrame;

/* =====================================================
   RELOJ SINCRONIZADO
   ===================================================== */

let serverReference = null;
let performanceReference = null;
let syncingClock = false;
let clockAttempted = false;

function currentTime() {
  // Solo el modo de prueba utiliza la fecha del dispositivo.
  if (PREVIEW_MODE) {
    return Date.now();
  }

  if (
    serverReference === null ||
    performanceReference === null
  ) {
    return null;
  }

  const elapsed = performance.now() - performanceReference;

  if (elapsed < 0 || elapsed > CLOCK_MAX_AGE) {
    return null;
  }

  return serverReference + elapsed;
}

async function syncClock() {
  if (PREVIEW_MODE || syncingClock) {
    return;
  }

  syncingClock = true;

  retryClockButton.disabled = true;
  retryClockButton.textContent = "Comprobando…";

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 8000);

  try {
    if (!["http:", "https:"].includes(location.protocol)) {
      throw new Error(
        "La comprobación de hora requiere abrir la web por HTTP o HTTPS."
      );
    }

    // Consulta a la propia página, sin descargar su contenido.
    // El parámetro variable ayuda a evitar respuestas reutilizadas.
    const url = new URL("./index.html", location.href);

    url.searchParams.set(
      "_clock",
      `${Math.round(performance.now())}-${Math.random()
        .toString(36)
        .slice(2)}`
    );

    const response = await fetch(url, {
      method: "HEAD",
      cache: "no-store",
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error("No se pudo consultar el servidor.");
    }

    const dateHeader = response.headers.get("Date");

    if (!dateHeader) {
      throw new Error(
        "El servidor no proporcionó una cabecera Date."
      );
    }

    const timestamp = Date.parse(dateHeader);

    if (!Number.isFinite(timestamp)) {
      throw new Error("La fecha recibida no es válida.");
    }

    // No corregimos con el reloj del dispositivo.
    // Esta referencia puede llevar un pequeño retraso de red.
    serverReference = timestamp;
    performanceReference = performance.now();
  } catch (error) {
    console.warn(
      "No se pudo sincronizar el calendario:",
      error.message
    );
  } finally {
    clearTimeout(timeout);

    syncingClock = false;
    clockAttempted = true;

    retryClockButton.disabled = false;
    retryClockButton.textContent = "Reintentar conexión";

    lastCalendarState = "";
    updateCountdown();
  }
}

/* =====================================================
   FECHAS DE APERTURA
   ===================================================== */

function unlockTime(day) {
  const paddedDay = String(day).padStart(2, "0");

  return new Date(
    `${YEAR}-12-${paddedDay}T00:00:00${TIME_OFFSET}`
  ).getTime();
}

function isUnlocked(day, now = currentTime()) {
  return PREVIEW_MODE ||
    (now !== null && now >= unlockTime(day));
}

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

function calendarDate(timestamp) {
  const parts = dateFormatter.formatToParts(
    new Date(timestamp)
  );

  const values = {};

  for (const part of parts) {
    values[part.type] = part.value;
  }

  return `${values.year}-${values.month}-${values.day}`;
}

function isToday(day, now) {
  if (now === null) return false;

  return calendarDate(now) ===
    `${YEAR}-12-${String(day).padStart(2, "0")}`;
}

/* =====================================================
   SOBRES ABIERTOS EN ESTE NAVEGADOR
   ===================================================== */

function loadOpenedDays() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return new Set(
      Array.isArray(saved)
        ? saved.filter(day =>
            Number.isInteger(day) &&
            day >= 1 &&
            day <= 25
          )
        : []
    );
  } catch {
    return new Set();
  }
}

function rememberOpenedDay(day) {
  if (PREVIEW_MODE) return;

  openedDays.add(day);

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...openedDays])
    );
  } catch {
    // La sorpresa sigue funcionando sin almacenamiento.
  }
}

/* =====================================================
   CREAR LOS SOBRES
   ===================================================== */

function buildCalendar() {
  const fragment = document.createDocumentFragment();

  gifts.forEach(gift => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "day locked";
    button.dataset.day = gift.day;

    button.innerHTML = `
      <span class="day-number">${gift.day}</span>
      <span class="day-month">Diciembre</span>

      <span class="day-status">
        <span
          class="status-dot"
          aria-hidden="true"
        ></span>

        <span class="status-text">Comprobando</span>
      </span>
    `;

    button.setAttribute("aria-disabled", "true");

    button.addEventListener("click", () => {
      openGift(gift.day);
    });

    fragment.appendChild(button);
  });

  calendar.appendChild(fragment);
}

function updateEnvelopes(now = currentTime()) {
  calendar.querySelectorAll(".day").forEach(button => {
    const day = Number(button.dataset.day);
    const unlocked = isUnlocked(day, now);
    const opened = unlocked && openedDays.has(day);

    button.classList.toggle("locked", !unlocked);
    button.classList.toggle("available", unlocked);
    button.classList.toggle("opened", opened);
    button.classList.toggle("today", isToday(day, now));

    button.setAttribute(
      "aria-disabled",
      String(!unlocked)
    );

    let status;

    if (now === null && !PREVIEW_MODE) {
      status = "Comprobando";
    } else if (!unlocked) {
      status = "Aún no";
    } else if (opened) {
      status = "Volver a ver";
    } else {
      status = "Abrir sobre";
    }

    button.querySelector(".status-text").textContent = status;

    button.setAttribute(
      "aria-label",
      `${day} de diciembre. ${
        now === null && !PREVIEW_MODE
          ? "Pendiente de comprobar la hora"
          : unlocked
            ? status
            : "Bloqueado hasta las 00:00"
      }`
    );
  });
}

/* =====================================================
   CONTADOR
   ===================================================== */

function updateCountdown() {
  const now = currentTime();

  if (PREVIEW_MODE) {
    if (lastCalendarState !== "preview") {
      updateEnvelopes(now);
      lastCalendarState = "preview";
    }

    countdownLabel.textContent = "Vista de prueba";
    countdown.textContent = "Los 25 sobres están disponibles";

    calendarInfo.textContent =
      "Desactiva el modo de prueba antes de publicar.";

    retryClockButton.hidden = true;
    return;
  }

  if (now === null) {
    if (lastCalendarState !== "waiting") {
      updateEnvelopes(null);
      lastCalendarState = "waiting";
    }

    countdownLabel.textContent = clockAttempted
      ? "Necesitamos comprobar la hora"
      : "Comprobando la hora…";

    countdown.textContent = clockAttempted
      ? "Conéctate para abrir tus sobres"
      : "Un momentito…";

    calendarInfo.textContent =
      "Cada sobre se abre a las 00:00.";

    retryClockButton.hidden = !clockAttempted;
    return;
  }

  retryClockButton.hidden = true;

  const available = gifts.filter(
    gift => now >= unlockTime(gift.day)
  ).length;

  const state = `${available}-${calendarDate(now)}`;

  if (state !== lastCalendarState) {
    updateEnvelopes(now);
    lastCalendarState = state;
  }

  calendarInfo.textContent =
    `${available} de 25 sobres disponibles · ` +
    "Se abren a las 00:00.";

  const nextGift = gifts.find(
    gift => now < unlockTime(gift.day)
  );

  if (!nextGift) {
    countdownLabel.textContent =
      "Ya están todos tus regalos";

    countdown.textContent =
      "25 detalles. Todos para ti.";

    return;
  }

  countdownLabel.textContent = available === 0
    ? "El primer sobre se abre en"
    : `El sobre ${nextGift.day} se abre en`;

  const remaining = Math.max(
    0,
    Math.ceil((unlockTime(nextGift.day) - now) / 1000)
  );

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const pad = value => String(value).padStart(2, "0");

  countdown.textContent =
    `${days} d · ${pad(hours)} h · ` +
    `${pad(minutes)} min · ${pad(seconds)} s`;
}

/* =====================================================
   CONTENIDO DEL REGALO
   ===================================================== */

 function renderGift(gift) {
  // Invalidar cualquier rompecabezas anterior.
  puzzleState = null;

  const isLetter = gift.type === "letter";
  const isPuzzle = gift.type === "puzzle";

  modal.classList.toggle(
    "is-coupon",
    gift.type === "coupon"
  );

  modal.classList.toggle(
    "is-puzzle",
    isPuzzle
  );

  standardGift.hidden = isLetter || isPuzzle;
  letterGift.hidden = !isLetter;

  const puzzleGift = document.getElementById("puzzle-gift");
  puzzleGift.hidden = !isPuzzle;

  if (isPuzzle) {
    setupPuzzle(gift);
    return;
  }

  if (isLetter) {
    letterGreeting.textContent = gift.greeting;
    letterSignature.textContent = gift.signature;

    letterBody.replaceChildren();

    gift.paragraphs.forEach(text => {
      const paragraph = document.createElement("p");

      paragraph.textContent = text;
      letterBody.appendChild(paragraph);
    });

    return;
  }

  giftImage.classList.toggle(
    "show-full-image",
    gift.imageFit === "contain"
  );

  giftImage.alt = gift.imageAlt;
  giftImage.src = gift.image || DEFAULT_IMAGE;

  giftLabel.textContent = gift.label;
  giftMessage.textContent = gift.message;
}

/* =====================================================
   ABRIR EL MODAL
   ===================================================== */

function openGift(day) {
  if (modal.open) return;

  const now = currentTime();

  if (now === null && !PREVIEW_MODE) {
    showToast(
      "Necesito comprobar la hora antes de abrir tu sobre. " +
      "Revisa tu conexión y vuelve a intentarlo."
    );

    void syncClock();
    return;
  }

  if (!isUnlocked(day, now)) {
    showToast(
      `No comas ansias. Este sobre se abre el ${day} ` +
      `de diciembre a las 00:00.`
    );

    return;
  }

  const gift = gifts.find(item => item.day === day);

  if (!gift) return;

  clearTimeout(toastTimer);
  toast.hidden = true;

  modalDate.textContent = `${day} de diciembre`;
  modalTitle.textContent = gift.title;

  renderGift(gift);
  rememberOpenedDay(day);
  updateEnvelopes(now);

  modal.classList.remove("revealing");
  modal.showModal();
  modal.scrollTop = 0;

  document.body.classList.add("modal-open");

  // Reiniciar la animación en cada apertura.
  void modal.offsetWidth;

  animationFrame = requestAnimationFrame(() => {
    if (modal.open) {
      modal.classList.add("revealing");
    }
  });
}

giftImage.addEventListener("error", () => {
  if (giftImage.src !== DEFAULT_IMAGE) {
    giftImage.src = DEFAULT_IMAGE;
  }
});

closeModalButton.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", event => {
  if (event.target !== modal) return;

  const bounds = modal.getBoundingClientRect();

  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;

  if (outside) {
    modal.close();
  }
});

modal.addEventListener("close", () => {
  cancelAnimationFrame(animationFrame);

  modal.classList.remove("revealing");
  document.body.classList.remove("modal-open");
});

/* =====================================================
   AVISOS
   ===================================================== */

function showToast(message) {
  clearTimeout(toastTimer);

  toast.textContent = message;
  toast.hidden = false;

  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 5500);
}

/* =====================================================
   NIEVE
   ===================================================== */

function createSnow() {
  const container = document.getElementById("snow");

  for (let i = 0; i < 24; i++) {
    const flake = document.createElement("span");

    flake.style.setProperty(
      "--left",
      `${Math.random() * 100}%`
    );

    flake.style.setProperty(
      "--size",
      `${2 + Math.random() * 4}px`
    );

    flake.style.setProperty(
      "--duration",
      `${12 + Math.random() * 15}s`
    );

    flake.style.setProperty(
      "--delay",
      `${-Math.random() * 25}s`
    );

    container.appendChild(flake);
  }
}

/* =====================================================
   EVENTOS DE CONEXIÓN
   ===================================================== */

retryClockButton.addEventListener("click", () => {
  void syncClock();
});

window.addEventListener("online", () => {
  void syncClock();
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    // Al volver a la página, confirmar otra vez la hora.
    if (!PREVIEW_MODE) {
      serverReference = null;
      performanceReference = null;
      lastCalendarState = "";
    }

    updateCountdown();
    void syncClock();
  }
});
/* =====================================================
   MOTOR DE ROMPECABEZAS
   ===================================================== */

   let puzzleState = null;

   function setupPuzzle(gift) {
     const board = document.getElementById("puzzle-board");
     const status = document.getElementById("puzzle-status");
     const reward = document.getElementById("puzzle-reward");
   
     const state = {
       gift,
       size: gift.size || 4,
       pieces: [],
       selected: null,
       moves: 0,
       solved: false
     };
   
     puzzleState = state;
   
     board.hidden = true;
     board.classList.remove("solved");
     board.replaceChildren();
   
     reward.hidden = true;
   
     // No colocar el mensaje en la página hasta resolverlo.
     document.getElementById("puzzle-reward-title").textContent = "";
     document.getElementById("puzzle-reward-message").textContent = "";
   
     status.textContent = "Preparando tu recuerdo…";
   
     const image = new Image();
   
     image.onload = () => {
       // Evitar que una carga anterior modifique otro regalo.
       if (puzzleState !== state) return;
   
       board.style.setProperty(
         "--puzzle-size",
         String(state.size)
       );
   
       // Usar la proporción auténtica, sin recortar.
       board.style.setProperty(
         "--photo-ratio",
         `${image.naturalWidth} / ${image.naturalHeight}`
       );
   
       const total = state.size * state.size;
   
       state.pieces = Array.from(
         { length: total },
         (_, index) => index
       );
   
       // Mezclar todas las piezas.
       do {
         for (let i = total - 1; i > 0; i--) {
           const randomIndex = Math.floor(
             Math.random() * (i + 1)
           );
   
           [
             state.pieces[i],
             state.pieces[randomIndex]
           ] = [
             state.pieces[randomIndex],
             state.pieces[i]
           ];
         }
       } while (
         state.pieces.every((piece, index) => piece === index)
       );
   
       board.hidden = false;
       paintPuzzle(state);
     };
   
     image.onerror = () => {
       if (puzzleState !== state) return;
   
       status.textContent =
         "No pude cargar la foto. Cierra el sobre y vuelve a " +
         "intentarlo. Si sigue pasando, hay que revisar su ruta.";
     };
   
     image.src = gift.image;
   }
   
   function paintPuzzle(state, focusIndex = null) {
     if (puzzleState !== state) return;
   
     const board = document.getElementById("puzzle-board");
     const status = document.getElementById("puzzle-status");
   
     const fragment = document.createDocumentFragment();
   
     state.pieces.forEach((piece, position) => {
       const button = document.createElement("button");
   
       button.type = "button";
       button.className = "puzzle-tile";
   
       button.classList.toggle(
         "correct",
         piece === position
       );
   
       button.classList.toggle(
         "selected",
         state.selected === position
       );
   
       button.setAttribute(
         "aria-pressed",
         String(state.selected === position)
       );
   
       button.setAttribute(
         "aria-label",
         `Pieza en fila ${
           Math.floor(position / state.size) + 1
         }, columna ${
           (position % state.size) + 1
         }${piece === position ? ". Bien colocada" : ""}`
       );
   
       button.setAttribute(
         "aria-disabled",
         String(state.solved)
       );
   
       const image = document.createElement("img");
   
       image.src = state.gift.image;
       image.alt = "";
       image.draggable = false;
   
       /*
         Cada pieza muestra una zona de la misma foto.
         No se usa cover ni se convierte la foto en cuadrada.
       */
       image.style.width = `${state.size * 100}%`;
       image.style.height = `${state.size * 100}%`;
   
       image.style.left =
         `${-(piece % state.size) * 100}%`;
   
       image.style.top =
         `${-Math.floor(piece / state.size) * 100}%`;
   
       button.appendChild(image);
   
       button.addEventListener("click", () => {
         selectPuzzlePiece(state, position);
       });
   
       fragment.appendChild(button);
     });
   
     board.replaceChildren(fragment);
     board.classList.toggle("solved", state.solved);
   
     const correct = state.pieces.filter(
       (piece, position) => piece === position
     ).length;
   
     status.textContent = state.solved
       ? "Recuerdo completado. Tu mensajito está debajo."
       : `${correct} de ${state.pieces.length} piezas en su lugar` +
         ` · ${state.moves} intercambios`;
   
     if (focusIndex !== null) {
       board.children[focusIndex]?.focus({
         preventScroll: true
       });
     }
   }
   
   function selectPuzzlePiece(state, position) {
     if (puzzleState !== state || state.solved) return;
   
     // Primer toque: seleccionar.
     if (state.selected === null) {
       state.selected = position;
       paintPuzzle(state, position);
       return;
     }
   
     // Tocar la misma pieza cancela la selección.
     if (state.selected === position) {
       state.selected = null;
       paintPuzzle(state, position);
       return;
     }
   
     // Segundo toque: intercambiar ambas piezas.
     const firstPosition = state.selected;
   
     [
       state.pieces[firstPosition],
       state.pieces[position]
     ] = [
       state.pieces[position],
       state.pieces[firstPosition]
     ];
   
     state.selected = null;
     state.moves++;
   
     state.solved = state.pieces.every(
       (piece, index) => piece === index
     );
   
     paintPuzzle(state, position);
   
     if (state.solved) {
       revealPuzzleReward(state);
     }
   }
   
   function revealPuzzleReward(state) {
     if (puzzleState !== state) return;
   
     const reward = document.getElementById("puzzle-reward");
   
     document.getElementById(
       "puzzle-reward-title"
     ).textContent = state.gift.finalTitle;
   
     document.getElementById(
       "puzzle-reward-message"
     ).textContent = state.gift.finalMessage;
   
     reward.hidden = false;
   
     const reduceMotion = window.matchMedia(
       "(prefers-reduced-motion: reduce)"
     ).matches;
   
     reward.scrollIntoView({
       behavior: reduceMotion ? "auto" : "smooth",
       block: "nearest"
     });
   }
/* =====================================================
   INICIAR
   ===================================================== */

previewBanner.hidden = !PREVIEW_MODE;

buildCalendar();
createSnow();
updateCountdown();

void syncClock();

setInterval(updateCountdown, 1000);

setInterval(() => {
  if (!document.hidden) {
    void syncClock();
  }
}, CLOCK_SYNC_INTERVAL);
