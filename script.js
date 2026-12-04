"use strict";

/* =====================================================
   CONFIGURACIÓN
   ===================================================== */

const YEAR = 2026;

// true: abre todos los sobres para probar.
// false: respeta las fechas y comprueba la hora.
const PREVIEW_MODE = false; //defecto en false

// Horario interno de apertura.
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
  imageAlt: "Un regalo navideño preparado para ti",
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

    "Y bueno, no sé si dentro de un tiempo volverás a encontrar este calendario o si recordarás exactamente qué había en cada sobre, pero sí espero que te quedes con un bonito recuerdo de estos días. Al final, eso es lo que quería conseguir: regalarte algo diferente, dedicarte un poquito de mi tiempo y hacer que diciembre tenga algo especial para ti. Así que nada, Milu, oficialmente empezamos.",
  ],

  signature: "Con mucho cariño,\nCris",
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
    "Así que aquí está, Milu. Nuestra foto de aquel día, ahora convertida en un pequeño recuerdo que tendrás que descubrir pieza por pieza. Espero que te guste tanto como a mí me gusta recordarlo.",
};

/* =====================================================
   DÍA 3 · A LITTLE NOTE FOR A BIG DAY
   ===================================================== */

gifts[2] = {
  day: 3,
  type: "exam",

  title: "A little note for a big day",
};

/* =====================================================
   DÍA 4 · PLAYLIST
   ===================================================== */

gifts[3] = {
  day: 4,
  type: "music",

  title: "Unas canciones para ti",

  playlistUrl: "https://open.spotify.com/playlist/74UL6Rpoq6QfOA6c6tVxpa",

  tracks: [
    {
      title: "Nice to Each Other",
      artist: "Olivia Dean",
      image: "./img/olivia-nice-to-each-other.jpg",

      note: "Me acuerdo de que me compartiste la entrevista de Olivia y de lo emocionada que estabas hablando de ella. Después escuché el álbum que me recomendaste y esta terminó siendo mi favorita. Tiene una energía alegre y espontánea que me recuerda a ti cuando algo te emociona y me lo compartes con tantas ganas.",
    },
    {
      title: "Chiquitita",
      artist: "ABBA",
      image: "./img/canción2.jpg",
      note: "Cuando te pregunté por tu canción favorita, me dijiste que creías que era Chiquitita. No me contaste qué la hacía tan especial, pero me quedé con el nombre. Algún día me tendrás que contar por qué.",
    },
    {
      title: "Someone To You",
      artist: "BANNERS",
      image: "./img/canción3.jpg",

      note: "Gracias por recomendarme esta canción. Me acuerdo de que la escuché después de que me preguntaras si la conocía y terminé dándote la razón: tiene una letra muy bonita.",
    },
    {
      title: "Stop The Wedding!",
      artist: "Ashe",
      image: "./img/canción4.jpg",
      note: "Me quedé pensando en cuando me dijiste que esta canción era muy personal. No sé toda la historia que hay detrás, pero quería incluirla porque recuerdo que me lo dijiste.",
    },
    {
      title: "El privilegio de amar",
      artist: "Lucero",
      image: "./img/canción5.jpg",
      note: "Esta no podía faltar. Me contaste que quieres bailarla con tu papá el día de tu boda. Espero que cuando llegue ese momento la disfrutes muchísimo y que nunca pierdas esa ilusión.",
    },
  ],
};

/* =====================================================
   DÍA 5 · CHISMECITO TIME
   ===================================================== */

gifts[4] = {
  day: 5,
  type: "coupon",

  title: "Chismecito Time",

  label: "VALE POR UNA SESIÓN DE CHISMECITO",

  message:
    "Este cupón incluye:\n\n" +
    "Tu turno para contarme lo que quieras.\n" +
    "Mi turno para ponerme al día contigo.\n" +
    "Y una investigación conjunta si aparece algún chisme que lo amerite.\n\n" +
    "No necesitas traer nada preparado. Puede ser algo que te pasó, " +
    "algo que viste, alguna historia pendiente o simplemente cualquier " +
    "cosa que quieras contarme.\n\n" +
    "Eso sí, queda permitido preguntar, sacar conclusiones y analizar " +
    "hasta el último detalle. La investigación debe ser exhaustiva.\n\n" +
    "Canjeable cuando quieras. Sin fecha de vencimiento.",

  image: "./img/dia5-chismecito.png",

  imageAlt: "Un pequeño encuentro para conversar y compartir chismes",
};
/* =====================================================
   DÍA 6 · RECUERDO DE HALLOWEEN
   ===================================================== */

gifts[5] = {
  day: 6,
  type: "gift",

  title: "Una noche de Halloween",

  message:
    "Hay recuerdos que merecen quedarse guardados. " +
    "Este es uno de ellos.\n\n" +
    "P. D. Gracias por adoptarme ese día.",

  image: "./img/dia6-halloween.jpg",

  imageAlt: "Fotografía de Halloween en blanco y negro",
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
const halloweenGift = document.getElementById("halloween-gift");
const halloweenImage = document.getElementById("halloween-image");
const giftImage = document.getElementById("gift-image");
const giftLabel = document.getElementById("gift-label");
const giftMessage = document.getElementById("gift-message");

const letterGift = document.getElementById("letter-gift");
const letterGreeting = document.getElementById("letter-greeting");
const letterBody = document.getElementById("letter-body");

const letterSignature = document.getElementById("letter-signature");

const musicGift = document.getElementById("music-gift");

const toast = document.getElementById("toast");

const examGift = document.getElementById("exam-gift");
const examRevealButton = document.getElementById("exam-reveal-button");
const examReveal = document.getElementById("exam-reveal");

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

  if (serverReference === null || performanceReference === null) {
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
      `${Math.round(performance.now())}-${Math.random().toString(36).slice(2)}`
    );

    const response = await fetch(url, {
      method: "HEAD",
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("No se pudo consultar el servidor.");
    }

    const dateHeader = response.headers.get("Date");

    if (!dateHeader) {
      throw new Error("El servidor no proporcionó una cabecera Date.");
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
    console.warn("No se pudo sincronizar el calendario:", error.message);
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

  return new Date(`${YEAR}-12-${paddedDay}T00:00:00${TIME_OFFSET}`).getTime();
}

function isUnlocked(day, now = currentTime()) {
  return PREVIEW_MODE || (now !== null && now >= unlockTime(day));
}

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function calendarDate(timestamp) {
  const parts = dateFormatter.formatToParts(new Date(timestamp));

  const values = {};

  for (const part of parts) {
    values[part.type] = part.value;
  }

  return `${values.year}-${values.month}-${values.day}`;
}

function isToday(day, now) {
  if (now === null) return false;

  return calendarDate(now) === `${YEAR}-12-${String(day).padStart(2, "0")}`;
}

/* =====================================================
   SOBRES ABIERTOS EN ESTE NAVEGADOR
   ===================================================== */

function loadOpenedDays() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    return new Set(
      Array.isArray(saved)
        ? saved.filter((day) => Number.isInteger(day) && day >= 1 && day <= 25)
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...openedDays]));
  } catch {
    // La sorpresa sigue funcionando sin almacenamiento.
  }
}

/* =====================================================
   CREAR LOS SOBRES
   ===================================================== */

function buildCalendar() {
  const fragment = document.createDocumentFragment();

  gifts.forEach((gift) => {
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
  calendar.querySelectorAll(".day").forEach((button) => {
    const day = Number(button.dataset.day);
    const unlocked = isUnlocked(day, now);
    const opened = unlocked && openedDays.has(day);

    button.classList.toggle("locked", !unlocked);
    button.classList.toggle("available", unlocked);
    button.classList.toggle("opened", opened);
    button.classList.toggle("today", isToday(day, now));

    button.setAttribute("aria-disabled", String(!unlocked));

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

    calendarInfo.textContent = "Desactiva el modo de prueba antes de publicar.";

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

    calendarInfo.textContent = "Cada sobre se abre a las 00:00.";

    retryClockButton.hidden = !clockAttempted;
    return;
  }

  retryClockButton.hidden = true;

  const available = gifts.filter((gift) => now >= unlockTime(gift.day)).length;

  const state = `${available}-${calendarDate(now)}`;

  if (state !== lastCalendarState) {
    updateEnvelopes(now);
    lastCalendarState = state;
  }

  calendarInfo.textContent =
    `${available} de 25 sobres disponibles · ` + "Se abren a las 00:00.";

  const nextGift = gifts.find((gift) => now < unlockTime(gift.day));

  if (!nextGift) {
    countdownLabel.textContent = "Ya están todos tus regalos";

    countdown.textContent = "25 detalles. Todos para ti.";

    return;
  }

  countdownLabel.textContent =
    available === 0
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

  const pad = (value) => String(value).padStart(2, "0");

  countdown.textContent =
    `${days} d · ${pad(hours)} h · ` +
    `${pad(minutes)} min · ${pad(seconds)} s`;
}

/* =====================================================
   CONTENIDO DEL REGALO
   ===================================================== */

/* =====================================================
   RENDERIZAR PLAYLIST · DÍA 4
   ===================================================== */

function renderMusicGift(gift) {
  const trackList = document.getElementById("music-track-list");

  const playButton = document.getElementById("music-play-button");
  const qrWrap = document.getElementById("music-qr-wrap");
  const qrLink = document.getElementById("music-qr-link");
  const qrImage = document.getElementById("music-qr-image");
  const pendingMessage = document.getElementById("music-link-pending");

  trackList.replaceChildren();

  gift.tracks.forEach((track, index) => {
    const card = document.createElement("article");
    card.className = "music-track";

    const cover = document.createElement("div");
    cover.className = `music-cover music-cover-${index + 1}`;

    const coverImage = document.createElement("img");
    coverImage.className = "music-cover-image";
    coverImage.src = track.image;
    coverImage.alt = `Carátula de ${track.title}`;

    cover.appendChild(coverImage);

    const content = document.createElement("div");
    content.className = "music-track-content";

    const title = document.createElement("h4");
    title.className = "music-track-title";
    title.textContent = track.title;

    const artist = document.createElement("p");
    artist.className = "music-track-artist";
    artist.textContent = track.artist;

    const note = document.createElement("p");
    note.className = "music-track-note";
    note.textContent = track.note;

    content.append(title, artist, note);
    card.append(cover, content);

    trackList.appendChild(card);
  });

  const playlistUrl = gift.playlistUrl?.trim() || "";

  if (playlistUrl) {
    playButton.href = playlistUrl;
    playButton.hidden = false;

    qrLink.href = playlistUrl;

    qrImage.src =
      "https://api.qrserver.com/v1/create-qr-code/" +
      "?size=220x220&margin=10&data=" +
      encodeURIComponent(playlistUrl);

    qrWrap.hidden = false;
    pendingMessage.hidden = true;
  } else {
    playButton.hidden = true;
    qrWrap.hidden = true;
    pendingMessage.hidden = false;
  }
}

function renderGift(gift) {
  // Invalidar cualquier rompecabezas anterior.
  puzzleState = null;

  const isLetter = gift.type === "letter";
  const isPuzzle = gift.type === "puzzle";
  const isExam = gift.type === "exam";
  const isMusic = gift.type === "music";
  const isHalloween = gift.day === 6;

  modal.classList.toggle("is-coupon", gift.type === "coupon");

  modal.classList.toggle("is-puzzle", isPuzzle);

  modal.classList.toggle("is-exam", isExam);

  modal.classList.toggle("is-music", isMusic);

  standardGift.hidden =
    isLetter || isPuzzle || isExam || isMusic || isHalloween;
  letterGift.hidden = !isLetter;
  musicGift.hidden = !isMusic;
  halloweenGift.hidden = !isHalloween;

  const puzzleGift = document.getElementById("puzzle-gift");
  puzzleGift.hidden = !isPuzzle;
  examGift.hidden = !isExam;
// Día 7 · Regalo independiente
const hydroflaskGift = document.getElementById("hydroflask-gift");
const isHydroflask = gift.type === "hydroflask";

if (hydroflaskGift) {
  hydroflaskGift.hidden = !isHydroflask;
}

if (isHydroflask) {
  standardGift.hidden = true;
  letterGift.hidden = true;
  musicGift.hidden = true;
  puzzleGift.hidden = true;
  examGift.hidden = true;

  renderHydroflaskGift(gift);
  return;
}


  if (isPuzzle) {
    setupPuzzle(gift);
    return;
  }

  if (isExam) {
    examReveal.hidden = true;
    examRevealButton.hidden = false;
    return;
  }

  if (isLetter) {
    letterGreeting.textContent = gift.greeting;
    letterSignature.textContent = gift.signature;

    letterBody.replaceChildren();

    gift.paragraphs.forEach((text) => {
      const paragraph = document.createElement("p");

      paragraph.textContent = text;
      letterBody.appendChild(paragraph);
    });

    return;
  }

  if (isMusic) {
    renderMusicGift(gift);
    return;
  }

  // REGALO NORMAL
  giftImage.classList.toggle("show-full-image", gift.imageFit === "contain");

  giftImage.alt = gift.imageAlt;
  giftImage.src = gift.image || DEFAULT_IMAGE;

  giftLabel.textContent = gift.label;
  giftMessage.textContent = gift.message;

  // REGALO ESPECIAL DE HALLOWEEN
  if (isHalloween) {
    setupHalloweenReveal();
  }
}

/* =====================================================
   DÍA 7 · RENDERIZADO DEL HYDRO FLASK
   ===================================================== */

   function renderHydroflaskGift(gift) {

    const intro = document.getElementById("hydroflask-intro");
    const openButton = document.getElementById("hydroflask-open");
    const reveal = document.getElementById("hydroflask-reveal");
  
    const image = document.getElementById("hydroflask-image");
    const heading = document.getElementById("hydroflask-heading");
    const message = document.getElementById("hydroflask-message");
  
    // Preparar el regalo cada vez que se abre.
    intro.hidden = false;
    reveal.hidden = true;
  
    reveal.classList.remove("is-revealed");
  
    // Cargar el contenido desde el objeto del día 7.
    image.src = gift.image;
    image.alt = gift.imageAlt;
  
    heading.textContent = gift.heading;
    message.textContent = gift.message;
  
    // Acción del botón para abrir el regalo.
    openButton.onclick = () => {
  
      intro.hidden = true;
      reveal.hidden = false;
  
      // Reiniciar la animación de entrada.
      void reveal.offsetWidth;
  
      requestAnimationFrame(() => {
        reveal.classList.add("is-revealed");
      });
  
    };
  }

/* =====================================================
   DÍA 6 · DESCUBRE EL RECUERDO CON EL LÁPIZ
   ===================================================== */

function setupHalloweenReveal() {
  const canvas = document.getElementById("halloween-canvas");
  const pencil = document.getElementById("halloween-pencil");
  const instruction = document.getElementById("halloween-instruction");

  if (!canvas || !pencil || !instruction) return;

  // Esperar a que la fotografía esté cargada.
  if (
    !halloweenImage.complete ||
    !halloweenImage.naturalWidth
  ) {
    halloweenImage.addEventListener(
      "load",
      setupHalloweenReveal,
      { once: true }
    );
  
    return;
  }

  // Esperar a que el modal esté visible.
  requestAnimationFrame(() => {
    if (halloweenGift.hidden) return;

    const imageRect = halloweenImage.getBoundingClientRect();
    const parentRect = halloweenGift.getBoundingClientRect();


    const width = imageRect.width;
    const height = imageRect.height;

    if (!width || !height) return;

    const dpr = window.devicePixelRatio || 1;

    // Posicionar el lienzo exactamente sobre la fotografía.
    const canvasLeft = imageRect.left - parentRect.left;
    const canvasTop = imageRect.top - parentRect.top;

    canvas.style.left = `${canvasLeft}px`;
    canvas.style.top = `${canvasTop}px`;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Crear una versión pixelada de la fotografía.
    const pixelCanvas = document.createElement("canvas");

    pixelCanvas.width = Math.max(1, Math.ceil(width / 12));
    pixelCanvas.height = Math.max(1, Math.ceil(height / 12));

    const pixelCtx = pixelCanvas.getContext("2d");

    // Mantener las proporciones originales de la fotografía.
    const scale = Math.min(
      pixelCanvas.width / halloweenImage.naturalWidth,
      pixelCanvas.height / halloweenImage.naturalHeight
    );

    const drawWidth = halloweenImage.naturalWidth * scale;
    const drawHeight = halloweenImage.naturalHeight * scale;

    const offsetX = (pixelCanvas.width - drawWidth) / 2;
    const offsetY = (pixelCanvas.height - drawHeight) / 2;

    pixelCtx.drawImage(halloweenImage, offsetX, offsetY, drawWidth, drawHeight);

    // Dibujar la versión pixelada sobre la fotografía original.
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(pixelCanvas, 0, 0, width, height);

    // Contar los píxeles que inicialmente cubren la imagen.
    function countCoveredPixels() {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      let count = 0;

      for (let i = 3; i < data.length; i += 4 * 16) {
        if (data[i] > 20) count++;
      }

      return count;
    }

    const initialPixels = countCoveredPixels();

    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    // Obtener las coordenadas del puntero.
    function getPosition(event) {
      const rect = canvas.getBoundingClientRect();

      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    }

    // Mover el lápiz visual siguiendo el puntero.
    function movePencil(x, y) {
      pencil.style.left = `${canvasLeft + x - 8}px`;
      pencil.style.top = `${canvasTop + y - 39}px`;
      pencil.style.opacity = "1";
    }

    // Borrar los píxeles siguiendo el recorrido.
    function erase(x, y, previousX = x, previousY = y) {
      ctx.save();

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 48;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();
      ctx.moveTo(previousX, previousY);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.restore();
    }

    // Comprobar cuánto de la fotografía ha sido descubierto.
    function checkCompletion() {
      const remainingPixels = countCoveredPixels();

      const revealedPercentage = 1 - remainingPixels / initialPixels;

      // Completar cuando se haya descubierto el 90%.
      if (revealedPercentage >= 0.9) {
        halloweenGift.classList.add("is-complete");


        canvas.style.pointerEvents = "none";
        pencil.style.opacity = "0";

        instruction.hidden = true;
      }
    }

    canvas.onpointerdown = (event) => {
      if (halloweenGift.classList.contains("is-complete")) return;

      drawing = true;

      canvas.setPointerCapture(event.pointerId);

      const position = getPosition(event);

      lastX = position.x;
      lastY = position.y;

      movePencil(position.x, position.y);
      erase(position.x, position.y);
    };

    canvas.onpointermove = (event) => {
      const position = getPosition(event);

      movePencil(position.x, position.y);

      if (!drawing) return;

      erase(position.x, position.y, lastX, lastY);

      lastX = position.x;
      lastY = position.y;
    };

    canvas.onpointerup = () => {
      if (!drawing) return;

      drawing = false;
      pencil.style.opacity = "0";

      checkCompletion();
    };

    canvas.onpointercancel = () => {
      drawing = false;
      pencil.style.opacity = "0";
    };

    canvas.onpointerleave = () => {
      if (!drawing) {
        pencil.style.opacity = "0";
      }
    };
  });
}



/* =====================================================
   DÍA 7 · UN DESEO PENDIENTE
   ===================================================== */

   gifts[6] = {
    day: 7,
    type: "hydroflask",
  
    title: "Un deseo pendiente",
  
    heading: "Ahora sí, es tuyo.",
  
    message:
      "Me acordé de que me contaste que habías querido " +
      "este Hydro Flask. Así que quise que ese deseo dejara de " +
      "quedarse pendiente. Espero que te guste muchísimo y que " +
      "lo uses muchogww, Milu.",
  
    image: "./img/dia7-hydro-flask.png",
  
    imageAlt: "Hydro Flask elegido para Milu"
  };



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

  const gift = gifts.find((item) => item.day === day);

  if (!gift) return;

  clearTimeout(toastTimer);
  toast.hidden = true;

  modalDate.textContent =
    gift.type === "exam" ? "December 3" : `${day} de diciembre`;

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

examRevealButton.addEventListener("click", () => {
  examReveal.hidden = false;
  examRevealButton.hidden = true;
});

giftImage.addEventListener("error", () => {
  if (giftImage.src !== DEFAULT_IMAGE) {
    giftImage.src = DEFAULT_IMAGE;
  }
});

closeModalButton.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (event) => {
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

    flake.style.setProperty("--left", `${Math.random() * 100}%`);

    flake.style.setProperty("--size", `${2 + Math.random() * 4}px`);

    flake.style.setProperty("--duration", `${12 + Math.random() * 15}s`);

    flake.style.setProperty("--delay", `${-Math.random() * 25}s`);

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
    solved: false,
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

    board.style.setProperty("--puzzle-size", String(state.size));

    // Usar la proporción auténtica, sin recortar.
    board.style.setProperty(
      "--photo-ratio",
      `${image.naturalWidth} / ${image.naturalHeight}`
    );

    const total = state.size * state.size;

    state.pieces = Array.from({ length: total }, (_, index) => index);

    // Mezclar todas las piezas.
    do {
      for (let i = total - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [state.pieces[i], state.pieces[randomIndex]] = [
          state.pieces[randomIndex],
          state.pieces[i],
        ];
      }
    } while (state.pieces.every((piece, index) => piece === index));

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

    button.classList.toggle("correct", piece === position);

    button.classList.toggle("selected", state.selected === position);

    button.setAttribute("aria-pressed", String(state.selected === position));

    button.setAttribute(
      "aria-label",
      `Pieza en fila ${Math.floor(position / state.size) + 1}, columna ${
        (position % state.size) + 1
      }${piece === position ? ". Bien colocada" : ""}`
    );

    button.setAttribute("aria-disabled", String(state.solved));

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

    image.style.left = `${-(piece % state.size) * 100}%`;

    image.style.top = `${-Math.floor(piece / state.size) * 100}%`;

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
      preventScroll: true,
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

  [state.pieces[firstPosition], state.pieces[position]] = [
    state.pieces[position],
    state.pieces[firstPosition],
  ];

  state.selected = null;
  state.moves++;

  state.solved = state.pieces.every((piece, index) => piece === index);

  paintPuzzle(state, position);

  if (state.solved) {
    revealPuzzleReward(state);
  }
}

function revealPuzzleReward(state) {
  if (puzzleState !== state) return;

  const reward = document.getElementById("puzzle-reward");

  document.getElementById("puzzle-reward-title").textContent =
    state.gift.finalTitle;

  document.getElementById("puzzle-reward-message").textContent =
    state.gift.finalMessage;

  reward.hidden = false;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  reward.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "nearest",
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
