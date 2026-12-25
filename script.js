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



  // Ocultar módulos independientes antes de abrir otro regalo.

  [

    "hydroflask-gift",

    "parentesis-gift",

    "milu-dictionary-gift",

    "exlibris-gift",

    "bookstore-gift",

    "reading-gift",

    "switch-pvz-gift",

    "awards-gift",

    "sunflower-box-gift",

    "star-map-gift",

    "snoopy-notebook-gift",

    "yui-memory-gift",

    "conversation-cards-gift",
    
    "minion-hangman-gift",


    "cinema-voucher-gift",

    "thought-lab-gift",


    "future-plans-gift",

    "incense-gift",


    "christmas-finale-gift"


  ].forEach(id => {



    const section = document.getElementById(id);



    if (section) {

      section.hidden = true;

    }



  });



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





  /* =====================================================

     ENRUTAMIENTO · DÍA 7 · HYDRO FLASK

     ===================================================== */



  const hydroflaskGift = document.getElementById("hydroflask-gift");

  const isHydroflask = gift.type === "hydroflask";



  if (isHydroflask) {



    standardGift.hidden = true;

    letterGift.hidden = true;

    musicGift.hidden = true;

    halloweenGift.hidden = true;

    puzzleGift.hidden = true;

    examGift.hidden = true;



    hydroflaskGift.hidden = false;



    renderHydroflaskGift(gift);



    return;

  }





  /* =====================================================

     ENRUTAMIENTO · DÍA 8 · PARÉNTESIS

     ===================================================== */



  const parentesisSection = document.getElementById("parentesis-gift");

  const isParentesis = gift.type === "parentesis";



  if (isParentesis) {



    standardGift.hidden = true;

    letterGift.hidden = true;

    musicGift.hidden = true;

    halloweenGift.hidden = true;

    puzzleGift.hidden = true;

    examGift.hidden = true;



    parentesisSection.hidden = false;



    renderParentesisGift(gift);



    return;

  }





  /* =====================================================

     ENRUTAMIENTO · DÍA 9 · DICCIONARIO DE MILU

     ===================================================== */



  const miluDictionarySection = document.getElementById(

    "milu-dictionary-gift"

  );



  const isMiluDictionary = gift.type === "miluDictionary";



  if (miluDictionarySection) {

    miluDictionarySection.hidden = !isMiluDictionary;

  }



  if (isMiluDictionary) {



    standardGift.hidden = true;

    letterGift.hidden = true;

    musicGift.hidden = true;

    halloweenGift.hidden = true;

    puzzleGift.hidden = true;

    examGift.hidden = true;



    renderMiluDictionaryGift(gift);



    return;

  }





  /* =====================================================

   ENRUTAMIENTO · DÍA 10

   ===================================================== */



  const exlibrisSection = document.getElementById("exlibris-gift");



  const isExLibris = gift.type === "exlibris";



  if (exlibrisSection) {

    exlibrisSection.hidden = !isExLibris;

  }



  if (isExLibris) {



    standardGift.hidden = true;

    letterGift.hidden = true;

    musicGift.hidden = true;

    puzzleGift.hidden = true;

    examGift.hidden = true;



    renderExLibrisGift(gift);



    return;

  }









  // DÍA 11 · LIBRERÍA

  const bookstoreSection = document.getElementById("bookstore-gift");

  const isBookstore = gift.type === "bookstore";



  if (bookstoreSection) {

    bookstoreSection.hidden = !isBookstore;

  }



  if (isBookstore) {

    standardGift.hidden = true;

    letterGift.hidden = true;



    [

      "music-gift",

      "puzzle-gift",

      "exam-gift",

      "hydroflask-gift",

      "parentesis-gift",

      "milu-dictionary-gift",

      "exlibris-gift"

    ].forEach(id => {

      const element = document.getElementById(id);

      if (element) element.hidden = true;

    });



    renderBookstoreGift(gift);

    return;

  }















  // DÍA 12 · TARDE DE LECTURA

  const readingSection = document.getElementById("reading-gift");

  const isReading = gift.type === "reading";



  if (readingSection) {

    readingSection.hidden = !isReading;

  }



  if (isReading) {

    standardGift.hidden = true;

    letterGift.hidden = true;



    [

      "music-gift",

      "puzzle-gift",

      "exam-gift",

      "hydroflask-gift",

      "parentesis-gift",

      "milu-dictionary-gift",

      "exlibris-gift",

      "bookstore-gift"

    ].forEach(id => {

      const element = document.getElementById(id);

      if (element) element.hidden = true;

    });



    renderReadingGift(gift);

    return;

  }











  // DÍA 14 · PLANTS VS. ZOMBIES

  const switchPvzSection = document.getElementById("switch-pvz-gift");

  const isSwitchPvZ = gift.type === "switchPvZ";



  if (switchPvzSection) {

    switchPvzSection.hidden = !isSwitchPvZ;

  }



  if (isSwitchPvZ) {

    standardGift.hidden = true;

    letterGift.hidden = true;



    [

      "music-gift",

      "puzzle-gift",

      "exam-gift",

      "hydroflask-gift",

      "parentesis-gift",

      "milu-dictionary-gift",

      "exlibris-gift",

      "bookstore-gift",

      "reading-gift"

    ].forEach(id => {

      const element = document.getElementById(id);

      if (element) element.hidden = true;

    });



    renderSwitchPvZGift(gift);

    return;

  }







  // DÍA 14 · MILU AWARDS

  const awardsSection = document.getElementById("awards-gift");

  const isMiluAwards = gift.type === "miluAwards";



  if (awardsSection) {

    awardsSection.hidden = !isMiluAwards;

  }



  if (isMiluAwards) {



    standardGift.hidden = true;

    letterGift.hidden = true;



    [

      "music-gift",

      "puzzle-gift",

      "exam-gift",

      "hydroflask-gift",

      "parentesis-gift",

      "milu-dictionary-gift",

      "exlibris-gift",

      "bookstore-gift",

      "reading-gift",

      "switch-pvz-gift"

    ].forEach(id => {

      const element = document.getElementById(id);

      if (element) element.hidden = true;

    });



    renderMiluAwardsGift(gift);

    return;

  }









  // DÍA 15 · CAJITA DE GIRASOLES

  const sunflowerBoxSection = document.getElementById("sunflower-box-gift");

  const isSunflowerBox = gift.type === "sunflowerBox";



  if (sunflowerBoxSection) {

    sunflowerBoxSection.hidden = !isSunflowerBox;

  }



  if (isSunflowerBox) {



    standardGift.hidden = true;

    letterGift.hidden = true;



    [

      "music-gift",

      "puzzle-gift",

      "exam-gift",

      "hydroflask-gift",

      "parentesis-gift",

      "milu-dictionary-gift",

      "exlibris-gift",

      "bookstore-gift",

      "reading-gift",

      "switch-pvz-gift",

      "awards-gift"

    ].forEach(id => {

      const element = document.getElementById(id);

      if (element) element.hidden = true;

    });



    renderSunflowerBoxGift(gift);

    return;

  }





  // DÍA 16 · MAPA DE ESTRELLAS



  const starMapSection = document.getElementById("star-map-gift");

  const isStarMap = gift.type === "starMap";



  if (starMapSection) {

    starMapSection.hidden = !isStarMap;

  }



  if (isStarMap) {



    standardGift.hidden = true;

    letterGift.hidden = true;



    [

      "music-gift",

      "puzzle-gift",

      "exam-gift",

      "hydroflask-gift",

      "parentesis-gift",

      "milu-dictionary-gift",

      "exlibris-gift",

      "bookstore-gift",

      "reading-gift",

      "switch-pvz-gift",

      "awards-gift",

      "sunflower-box-gift"

    ].forEach(id => {

      const element = document.getElementById(id);

      if (element) element.hidden = true;

    });



    renderStarMapGift(gift);

    return;

  }







  // DÍA 17 · LIBRETA DE SNOOPY



  const snoopyNotebookSection = document.getElementById("snoopy-notebook-gift");

  const isSnoopyNotebook = gift.type === "snoopyNotebook";



  if (snoopyNotebookSection) {

    snoopyNotebookSection.hidden = !isSnoopyNotebook;

  }



  if (isSnoopyNotebook) {



    standardGift.hidden = true;

    letterGift.hidden = true;



    [

      "music-gift",

      "puzzle-gift",

      "exam-gift",

      "hydroflask-gift",

      "parentesis-gift",

      "milu-dictionary-gift",

      "exlibris-gift",

      "bookstore-gift",

      "reading-gift",

      "switch-pvz-gift",

      "awards-gift",

      "sunflower-box-gift",

      "star-map-gift"

    ].forEach(id => {

      const element = document.getElementById(id);

      if (element) element.hidden = true;

    });



    renderSnoopyNotebookGift(gift);

    return;

  }





  // DÍA 18 · RECUERDO DE YUI



  if (gift.type === "yuiMemory") {

    standardGift.hidden = true;

    letterGift.hidden = true;



    renderYuiMemoryGift(gift);

    return;

  }







  // DÍA 19 · PEQUEÑOS PARÉNTESIS



  if (gift.type === "conversationCards") {

    standardGift.hidden = true;

    letterGift.hidden = true;



    renderConversationCardsGift(gift);

    return;

  }



if (gift.type === "cinemaVoucher") {
  standardGift.hidden = true;
  renderCinemaVoucherGift(gift);
  return;
}

  /* =====================================================

     ENRUTAMIENTO · DÍA 20 · EL AHORCADO

     ===================================================== */

     const minionHangmanSection = document.getElementById(
      "minion-hangman-gift"
    );
  
    const isMinionHangman = gift.type === "minionHangman";
  
    if (minionHangmanSection) {
      minionHangmanSection.hidden = !isMinionHangman;
    }
  
    if (isMinionHangman) {
  
      standardGift.hidden = true;
      letterGift.hidden = true;
      musicGift.hidden = true;
      halloweenGift.hidden = true;
      puzzleGift.hidden = true;
      examGift.hidden = true;
  
      renderMinionHangmanGift(gift);
  
      return;
    }
  


    /* =====================================================
   ENRUTAMIENTO · DÍA 22 · LABORATORIO DE PENSAMIENTO
   ===================================================== */

if (gift.type === "thoughtLab") {

  standardGift.hidden = true;
  letterGift.hidden = true;
  musicGift.hidden = true;
  halloweenGift.hidden = true;
  puzzleGift.hidden = true;
  examGift.hidden = true;

  renderThoughtLabGift(gift);

  return;
}




/* =====================================================
   ENRUTAMIENTO · DÍA 23 · PLANES PENDIENTES
   ===================================================== */

   if (gift.type === "futurePlans") {

    standardGift.hidden = true;
    letterGift.hidden = true;
    musicGift.hidden = true;
    halloweenGift.hidden = true;
    puzzleGift.hidden = true;
    examGift.hidden = true;
  
    const futurePlansSection = document.getElementById("future-plans-gift");
  
    if (futurePlansSection) {
      futurePlansSection.hidden = false;
    }
  
    renderFuturePlansGift(gift);
  
    return;
  }


  
/* =====================================================
   ENRUTAMIENTO · DÍA 24 · INCIENSOS
   ===================================================== */

   if (gift.type === "incenseGift") {

    standardGift.hidden = true;
    letterGift.hidden = true;
    musicGift.hidden = true;
    halloweenGift.hidden = true;
    puzzleGift.hidden = true;
    examGift.hidden = true;
  
    const incenseSection = document.getElementById("incense-gift");
  
    if (incenseSection) {
      incenseSection.hidden = false;
    }
  
    renderIncenseGift(gift);
  
    return;
  }


/* =====================================================
   ENRUTAMIENTO · DÍA 25 · CIERRE NAVIDEÑO
   ===================================================== */

   if (gift.type === "christmasFinale") {

    standardGift.hidden = true;
    letterGift.hidden = true;
    musicGift.hidden = true;
    halloweenGift.hidden = true;
    puzzleGift.hidden = true;
    examGift.hidden = true;
  
    const christmasFinaleSection = document.getElementById(
      "christmas-finale-gift"
    );
  
    if (christmasFinaleSection) {
      christmasFinaleSection.hidden = false;
    }
  
    renderChristmasFinaleGift(gift);
  
    return;
  }

  /* =====================================================

     ROMPECABEZAS

     ===================================================== */



  if (isPuzzle) {

    setupPuzzle(gift);

    return;

  }





  /* =====================================================

     EXAMEN

     ===================================================== */



  if (isExam) {



    examReveal.hidden = true;

    examRevealButton.hidden = false;



    return;

  }





  /* =====================================================

     CARTA

     ===================================================== */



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





  /* =====================================================

     PLAYLIST

     ===================================================== */



  if (isMusic) {

    renderMusicGift(gift);

    return;

  }





  /* =====================================================

     REGALO NORMAL

     ===================================================== */



  giftImage.classList.toggle(

    "show-full-image",

    gift.imageFit === "contain"

  );



  giftImage.alt = gift.imageAlt;

  giftImage.src = gift.image || DEFAULT_IMAGE;



  giftLabel.textContent = gift.label;

  giftMessage.textContent = gift.message;





  /* =====================================================

     DÍA 6 · HALLOWEEN

     ===================================================== */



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
   DÍA 8 · RENDERIZADO DEL CUADERNO DE PARÉNTESIS
   ===================================================== */

function renderParentesisGift(gift) {

  const cover = document.getElementById("parentesis-cover");
  const coverText = document.getElementById("parentesis-cover-text");
  const startButton = document.getElementById("parentesis-start");

  const reader = document.getElementById("parentesis-reader");

  const pageTag = document.getElementById("parentesis-page-tag");
  const pageDate = document.getElementById("parentesis-page-date");
  const pageNumber = document.getElementById("parentesis-page-number");

  const pageTitle = document.getElementById("parentesis-page-title");
  const pageText = document.getElementById("parentesis-page-text");
  const pageQuote = document.getElementById("parentesis-page-quote");

  const previousButton = document.getElementById("parentesis-prev");
  const nextButton = document.getElementById("parentesis-next");

  const dotsContainer = document.getElementById("parentesis-dots");

  if (!cover || !reader || !gift.pages?.length) return;

  let currentPage = 0;

  // Preparar la portada cada vez que se abre el regalo.
  cover.hidden = false;
  reader.hidden = true;

  coverText.textContent = gift.coverText;

  function updatePage() {

    const page = gift.pages[currentPage];

    pageTag.textContent = page.tag;
    pageDate.textContent = page.date;

    pageNumber.textContent =
      `${String(currentPage + 1).padStart(2, "0")} / ` +
      `${String(gift.pages.length).padStart(2, "0")}`;

    pageTitle.textContent = page.title;
    pageText.innerHTML = page.text;

    pageQuote.textContent = page.quote || "";
    pageQuote.hidden = !page.quote;

    previousButton.disabled = currentPage === 0;

    nextButton.textContent =
      currentPage === gift.pages.length - 1
        ? "Volver a la portada"
        : "Siguiente";

    // Actualizar los indicadores de página.
    dotsContainer.replaceChildren();

    gift.pages.forEach((item, index) => {

      const dot = document.createElement("span");

      dot.className = "parentesis-dot";

      if (index === currentPage) {
        dot.classList.add("is-active");
      }

      dotsContainer.appendChild(dot);

    });

    // Reiniciar la animación de entrada de cada página.
    reader.classList.remove("is-changing");

    void reader.offsetWidth;

    reader.classList.add("is-changing");
  }

  // Abrir el cuaderno.
  startButton.onclick = () => {

    currentPage = 0;

    cover.hidden = true;
    reader.hidden = false;

    updatePage();
  };

  // Página anterior.
  previousButton.onclick = () => {

    if (currentPage <= 0) return;

    currentPage--;

    updatePage();
  };

  // Página siguiente o regreso a la portada.
  nextButton.onclick = () => {

    if (currentPage < gift.pages.length - 1) {

      currentPage++;

      updatePage();

    } else {

      reader.hidden = true;
      cover.hidden = false;

    }
  };

}

/* =====================================================
   DÍA 9 · RENDERIZADO DEL DICCIONARIO DE MILU
   ===================================================== */

   function renderMiluDictionaryGift(gift) {

    const title = document.getElementById(
      "milu-dictionary-title"
    );
  
    const subtitle = document.getElementById(
      "milu-dictionary-subtitle"
    );
  
    const intro = document.getElementById(
      "milu-dictionary-intro-text"
    );
  
    const instruction = document.getElementById(
      "milu-dictionary-instruction"
    );
  
    const entriesContainer = document.getElementById(
      "milu-dictionary-entries"
    );
  
    const progressFill = document.getElementById(
      "milu-dictionary-progress-fill"
    );
  
    const progressLabel = document.getElementById(
      "milu-dictionary-progress-label"
    );
  
    const footerText = document.getElementById(
      "milu-dictionary-footer-text"
    );
  
    if (
      !title ||
      !entriesContainer ||
      !progressFill ||
      !progressLabel
    ) {
      return;
    }
  
    if (!Array.isArray(gift.entries)) return;
  
    // Preparar encabezado.
    title.textContent = gift.title;
    subtitle.textContent = gift.subtitle;
    intro.textContent = gift.intro;
    instruction.textContent = gift.instruction;
    footerText.textContent = gift.footerText;
  
    // Reiniciar las entradas consultadas.
    const consultedEntries = new Set();
  
    // Limpiar únicamente el contenedor propio del día 9.
    entriesContainer.replaceChildren();
  
    function updateProgress() {
  
      const total = gift.entries.length;
      const consulted = consultedEntries.size;
  
      const percentage = total
        ? (consulted / total) * 100
        : 0;
  
      progressFill.style.width = `${percentage}%`;
  
      if (consulted === total) {
  
        progressLabel.textContent =
          `${total}/${total} · Diccionario revisado.`;
  
      } else {
  
        progressLabel.textContent =
          `${consulted} de ${total} expresiones consultadas`;
  
      }
    }
  
    // Crear las tarjetas del diccionario.
    gift.entries.forEach((entry, index) => {
  
      const card = document.createElement("article");
  
      card.className = "milu-dictionary-entry";
  
      const button = document.createElement("button");
  
      button.type = "button";
      button.className = "milu-dictionary-trigger";
  
      button.setAttribute("aria-expanded", "false");
  
      const number = document.createElement("span");
  
      number.className = "milu-dictionary-number";
  
      number.textContent = String(index + 1).padStart(2, "0");
  
      const content = document.createElement("span");
  
      content.className = "milu-dictionary-entry-content";
  
      const term = document.createElement("span");
  
      term.className = "milu-dictionary-term";
      term.textContent = entry.term;
  
      const category = document.createElement("span");
  
      category.className = "milu-dictionary-category";
      category.textContent = entry.category;
  
      content.appendChild(term);
      content.appendChild(category);
  
      const toggle = document.createElement("span");
  
      toggle.className = "milu-dictionary-toggle";
      toggle.textContent = "+";
  
      button.appendChild(number);
      button.appendChild(content);
      button.appendChild(toggle);
  
      const definition = document.createElement("div");
  
      definition.className = "milu-dictionary-definition";
      definition.id = `milu-dictionary-definition-${index}`;
      definition.hidden = true;
  
      const meaning = document.createElement("p");
  
      meaning.className = "milu-dictionary-meaning";
      meaning.textContent = entry.definition;
  
      const date = document.createElement("span");
  
      date.className = "milu-dictionary-date";
      date.textContent = `------------------------------------------${entry.date}`;
  
      definition.appendChild(meaning);
      definition.appendChild(date);
  
      // Mostrar imagen si la entrada tiene una.
if (entry.image) {

  const image = document.createElement("img");

  image.src = entry.image;
  image.alt = entry.term;

  image.className = "milu-dictionary-image";

  image.loading = "lazy";

  image.onerror = () => {
    console.error("No se pudo cargar:", entry.image);
  };

  definition.appendChild(image);

}


      button.setAttribute(
        "aria-controls",
        definition.id
      );
  
      // Abrir o cerrar la definición.
      button.addEventListener("click", () => {
  
        const shouldOpen = definition.hidden;
  
        definition.hidden = !shouldOpen;
  
        button.setAttribute(
          "aria-expanded",
          String(shouldOpen)
        );
  
        card.classList.toggle(
          "is-open",
          shouldOpen
        );
  
        toggle.textContent = shouldOpen ? "−" : "+";
  
        // Contar solo la primera consulta de cada expresión.
        if (shouldOpen && !consultedEntries.has(index)) {
  
          consultedEntries.add(index);
  
          updateProgress();
  
        }
  
      });
  
      card.appendChild(button);
      card.appendChild(definition);
  
      entriesContainer.appendChild(card);
  
    });
  
    updateProgress();
  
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
      "quedarse pendiente. Espero que te guste muchísimo. ",
  
    image: "./img/dia7-hydro-flask.png",
  
    imageAlt: "Hydro Flask elegido para Milu"
  };


/* =====================================================
   DÍA 8 · UN PARÉNTESIS
   ===================================================== */

   gifts[7] = {
    day: 8,
    type: "parentesis",
  
    title: "Un paréntesis",
  
    coverText:
      "Entre día y día también tocaba hacer una pausa, ¿no? " +
      "Así que este sobre es un paréntesis, de esos que empiezan " +
      "con una cosa y terminan hablando de otras cinco. " +
      "Ya sabes cómo soy.",
  
    pages: [
  
      {
        tag: "",
        date: "--",
  
        title: "De una cosa a otra",
  
        text:
          "Un día te estaba contando varias cosas por audio y, " +
          "entre una cosa y otra, terminamos saltando de tema en tema. " +
          "En medio de todo eso me dijiste que te gustaban mis mini " +
          "historias y les pusiste nombre: paréntesis.<br><br>" +
          "Me dio risa, pero después pensé que sí tenía sentido. " +
          "Son esas pequeñas pausas donde te cuento algo que me pasó, " +
          "alguna ocurrencia o cualquier cosa que se me cruzó por la cabeza."
      },
  
      {
        tag: "uno de tus tantos ()",
        date: "-------",
  
        title: "En algunos de tus vuelos",
  
        text:
          "Esta historia me dio demasiada risa jajajaja. " +
          "Ibas regresando a Piura y resulta que el ministro de " +
          "Vivienda terminó sentado al lado de tu mamá. " +
          "¿Y qué hizo ella? Aprovechó para mostrarle videos de " +
          "la casa y pedir que mandaran una motobomba.<br><br>" 
      },
  
      {
        tag: "ahora uno de los mios",
        date: "-------",
  
        title: "En algunos de mis viajes",
  
        text:
          "Y bueno, yo también tengo mis historias. Una vez me quedé " +
          "dormido y casi pierdo el vuelo. Menos mal me desperté " +
          "justo en la última llamada, obra y gracia de Dios jajajaja.<br><br>" +
          "Así que cuando te diga que descanses un ratito, recuerda " +
          "que tampoco soy el mejor ejemplo. A mí casi me cuesta el vuelo xd."
      },
  
      {
        tag: "POR AHORA",
        date: "Un pequeño detalle para ti",
  
        title: "El cuaderno queda abierto",
  
        text:
          "Y bueno, entre los 25 días de este calendario tenía " +
          "que aparecer uno para mis paréntesis. Porque me gusta " +
          "contarte esas cosas que me pasan, aunque a veces " +
          "empiece hablando de una cosa y termine en cinco temas distintos.<br><br>" +
          "Así que aquí va uno más. Y tranqui, que todavía quedan " +
          "historias por contar; solo necesito que la vida me dé " +
          "material jajajaja."
      }
  
    ]
  };

/* =====================================================
   DÍA 9 · DICCIONARIO OFICIAL DE MILU
   ===================================================== */

   gifts[8] = {
    day: 9,
    type: "miluDictionary",
  
    title: "Diccionario oficial de Milu",
  
    subtitle:
      "----------------------------------",
  
    intro:
      "No sé si te has dado cuenta, pero tienes un repertorio " +
      "bastante particular. Así que tocaba documentarlo antes " +
      "de que se nos pierda. Hay expresiones que ya reconozco " +
      "apenas empiezas a escribirlas jajajaja.",
  
    instruction:
      "Toca cada expresión para consultar su significado.",
  
    footerText:
      "Las vocales repetidas se conservan. No se aceptan reclamos xd.",
  
    entries: [
  
      {
        term: "CRIIIIIIIIIIIIS!!!!!",
        category: "TOP 1",
        date: "-------",
  
        definition:
          "De mis favoritas, cada vez que veo la notificación sé que " +
          "necesitas contarme algo, enseñarme una cosa " +
          "o simplemente comprobar que sigo vivo. " +
          "Entre más íes, más sonrío al ver el mensaje."
      },
  
      {
        term: "MIRAAAAAAAAA",
        category: "ATENCIÓN INMEDIATA",
        date: "-------",
  
        definition:
          "Al igual que mi nombre, me gusta leer el MIRAAAAA, normalmente " +
          "viene acompañado de una imagen o algo que encontraste " +
          "y que tengo que ver sí o sí. " +
          "Siempre me gusta ver qué haces o qué te encuentras en el día."
      },
  
      {
        term: "DONDE ESTASSSS",
        category: "TE ESTOY BUSCANDO",
        date: "-------",
  
        definition:
          "Esta frase ya me da intriga, porque sé que algo quieres " +
          "contarme y aparentemente no puede esperar jajajaja. " +
          "Y si no respondo, ya sé que se viene otro mensaje."

      },
  
      {
        term: "DIOOOS! ME ABURRO EN MI CASA",
        category: "NECESITO UN PLAN",
        date: "-------",
  
        definition:
        "Al parecer, aburrirse de estar encerrado es algo " +
        "que los dos entendemos bastante bien jajajajaja. " 
      },
  
      {
        term: "TMR mi vida aveces se va a la michi",
        category: "NECESITO DESAHOGARME",
        date: "-------",
  
        definition:
          "Para esos días en los que todo se junta, nada sale como " +
          "uno esperaba y hasta respirar parece una tarea pendiente. " +
          "A veces toca decir TMR, aceptar que hoy estuvo horrible, " +
          "descansar un rato y volver a intentarlo mañana. No siempre " +
          "vamos a estar al cien por ciento, y tampoco pasa nada. " +
          "Un mal día no significa una mala vida. "+
          "Cuando tu vida se vaya a la michi, no dudes en contar conmigo."
      },
  
      {
        term: "LA CLAVE DE TODO ES LA CONSTANCIAAAAAA",
        category: "UNA FRASE QUE ME MARCÓ",
        date: "-------",
  
        definition:
          "Una de mis frases favoritas cuando siento que ya no puedo " +
          "más con la vida y necesito recordar por qué sigo intentando " +
          "las cosas. Parece una frase sencilla, pero a mí me ha ayudado " +
          "más de lo que imaginas, Milu. A veces uno necesita que le " +
          "recuerden que no tiene que poder con todo hoy, que avanzar " +
          "poquito a poquito también cuenta y que rendirse no es la única " +
          "opción. Gracias por recordármelo, porque hay palabras que " +
          "llegan justo cuando uno más las necesita. Y las tuyas se " +
          "quedan conmigo más de lo que crees."
      },

         {
      term: "Finalmente:",
      category: "UNA ÚLTIMA COSITA",
      date: "-------",

      definition:
        "Nunca lo olvides",

      image: "./img/dia9.jpg",
    }
  
    ]
  };
  

  /* =====================================================
   DÍA 10 · EX LIBRIS DE MILU
   ===================================================== */

gifts[9] = {
  day: 10,
  type: "exlibris",

  title: "Ex Libris de Milu",

  introTitle: "Tu propio Ex Libris",

  introMessage:
    "Se que eres fan de los libros físicos, " +
    "aunque cuando traen muchas páginas la Kindle te salva " +
    "para llevarlos a todos lados. Así que se me ocurrió " +
    "hacerte algo para tus lecturas: tu propio Ex Libris. " +
    "Ahora tu biblioteca tiene sello oficial xd.",

  sealTitle: "EX LIBRIS",

  ownerName: "MILU",

  sealText:
    "Este libro pertenece a la biblioteca de Milu.",

  sealFooter:
    "UNA HISTORIA A LA VEZ",

  downloadName: "Ex-Libris-Milu.png"
};



/* =====================================================
   DÍA 11 · UNA VISITA A LA LIBRERÍA
   ===================================================== */

   gifts[10] = {
    day: 11,
    type: "bookstore",
  
    title: "La próxima historia la eliges tú",
  
    introTitle: "Tengo un plan pendiente contigo",
  
    introMessage:
      "Se que eres fan de los libros físicos, así que se me ocurrió " +
      "dejarte una invitación para una próxima visita a una librería. " +
      "Hay algo bonito en recorrer los estantes sin saber " +
      "con qué libro vas a terminar.",
  
    voucherLabel: "VALE POR UNA VISITA A LA LIBRERÍA",
  
    voucherTitle: "Una historia nueva",
  
    voucherMessage:
      "La próxima vez que vayamos a una librería, " +
      "tú eliges el libro que se viene contigo. " +
      "Podemos recorrer los estantes con calma, " +
      "mirar títulos, leer contraportadas y debatir " +
      "cuál merece un espacio en tu colección." ,
  
    voucherFooter: "CANJEABLE CUANDO QUIERAS"
  };
  



/* =====================================================
   DÍA 12 · UNA TARDE ENTRE LIBROS
   ===================================================== */

gifts[11] = {
  day: 12,
  type: "reading",

  title: "Una tarde entre libros",

  introTitle: "Tengo otra idea para nosotros",

  introMessage:
    "El día 11 te dejé elegir una historia para tu colección. " +
    "Pero se me ocurrió que también podríamos compartir " +
    "una tarde de lectura. Cada uno con su libro, " +
    "sin apuros y disfrutando de ese pequeño paréntesis.",

  invitationLabel: "INVITACIÓN A UNA TARDE DE LECTURA",

  invitationTitle: "Leemos un rato",

  invitationMessage:
    "Tú llevas el libro que estés leyendo y yo el mío. " +
    "Buscamos un lugar tranquilo, nos acomodamos " +
    "y cada uno se pierde un ratito entre sus páginas. " +
    "La idea es simplemente compartir la tarde.",

  invitationFooter: "SIN PRISA"
};

/* =====================================================
   DÍA 13 · PLANTS VS. ZOMBIES · EDICIÓN SWITCH
   ===================================================== */

   gifts[12] = {
    day: 13,
    type: "switchPvZ",
  
    title: "Una partida a la antigua",
  
    introTitle: "¿Una partidita, Milu?",
  
    introMessage:
      "Me acorde del plantas vs zombies, así que preparé " +
      "una pequeña versión inspirada en ese clásico, " +
      "con controles al estilo de tu Nintendo Switch. " ,
  
    gameTitle: "PLANTS VS. ZOMBIES",
    gameSubtitle: "CONTROLES ESTILO SWITCH"
  };



  /* =====================================================
   DÍA 14 · MILU AWARDS
   ===================================================== */

   gifts[13] = {
    day: 14,
    type: "miluAwards",
  
    title: "Milu Awards",
  
    introTitle: "La ceremonia está por comenzar",
  
    introMessage:
      "Bueno Milu, después de tantas conversaciones, hay " +
      "varias cosas tuyas que ya merecen su propio reconocimiento " +
      "Entre tus chismes, tus frases y tus gustos, " +
      "era cuestión de tiempo que terminaras teniendo tus propios " +
      "premios. Así que hoy toca reconocer tus talentos.",
  
    introNote: "PRIMERA EDICIÓN",
  
    awards: [
      {
        category: "CATEGORÍA 01",
        title: "La cronista del chismecito",
        subtitle: "Premio a la investigación exhaustiva",
        description:
          "Por esas veces que empiezas a contarme algo y yo " +
          "termino pidiéndote más contexto jajajajaja.",
        detail: "Pd: Me falta aprender a sacar el chisme xd "
      },
      {
        category: "CATEGORÍA 02",
        title: "TEAM FRÍO",
        subtitle: "Embajadora oficial de las bajas temperaturas",
        description:
          "Por más que te congeles, seguirás siendo team frío. " +
          "Este premio es para ti, aunque ya sabes que yo soy más de team calor. " +
          "Aunque luego me quejo de los 40° grados :'v" ,
        detail: "TEAM FRÍO"
      },
      {
        category: "CATEGORÍA 03",
        title: "La lectora de dos mundos",
        subtitle: "Premio a la mejor",
        description:
          "Porque eres fan de los libros físicos, pero cuando " +
          "el libro viene con demasiadas páginas ahí está la " +
          "Kindle para salvarte." ,
        detail: "Gracias por hacerme recuperar el hábito de la lectura"
      },
      {
        category: "CATEGORÍA 04",
        title: "Mayúsculas de alto impacto",
        subtitle: "Premio a la expresividad escrita",
        description:
          "Por esos CRISTHIAAAAN, MIRAAAAAAAA, CHISMEEEEEE " +
          "que mandas y que prácticamente no necesitan audio",
        detail: "Que nunca falten las mayúsculas"
      },
      {
        category: "CATEGORÍA 05",
        title: "La constancia es la clave",
        subtitle: "Premio a la frase del año",
        description:
          "Por esa frase que vale la pena tener presente, " +
          "incluso en esos días en los que uno ya no puede más. " +
          "«LA CLAVE DE TODO ES LA " +
          "CONSTANCIAAAAAA». Y sí, Milu, toca seguir nomás, " +
          "aunque a veces cueste y las cosas no salgan como " +
          "uno espera.",
        detail: "-------------------"
      },
      {
        category: "CATEGORÍA 06",
        title: "Los mejores paréntesis",
        subtitle: "Premio a las historias inesperadas",
        description:
          "Por esas conversaciones que empiezan hablando " +
          "de cualquier cosa y de pronto ya estamos hablando " +
          "de otra totalmente distinta jajajajaja. A veces " +
          "aparece un chisme, otras veces una historia que " +
          "no me esperaba y terminamos sacando conclusiones " +
          "de todo xd.",
          detail: "-------------------"
      },
      {
        category: "RECONOCIMIENTO ESPECIAL",
        title: "Conciliadora Extrajudicial",
        subtitle: "Un logro que merece su propia ceremonia",
        description:
          "Y este sí es en serio, Milu. Me acuerdo cuando me " +
          "contaste que ya te habían dado tu resolución y pude " +
          "ver tu nombre ahí. De verdad me alegré muchísimo " +
          "por ti, porque sé que era una meta que querías " +
          "conseguir y qué bonito que al final se te haya dado. " +
          "Te lo dije ese día y te lo repito: me llena de " +
          "orgullo verte cumplir tus metas. ¡Felicidadessssss! 🥹",
        detail: "OFICIALMENTE CONCILIADORA EXTRAJUDICIAL",
        grand: true
      }
    ]
  };



  /* =====================================================
   DÍA 15 · UNA CAJITA DE GIRASOLES
   ===================================================== */

gifts[14] = {
  day: 15,
  type: "sunflowerBox",

  title: "Un detalle para ti",

  introTitle: "Tengo algo para ti",

  introMessage:
    "No hace falta que sea una fecha especial " +
    "para tener un detalle contigo. Hoy quería " +
    "regalarte algo, simplemente porque sí.",

  dedication:
    "Espero que te gusten mucho los que te llegarán " +
    "más tarde. Te quiero, Milu.",

  buttonLabel: "Abrir mi regalo"
};


/* =====================================================
   DÍA 16 · EL CIELO DE TU NACIMIENTO
   ===================================================== */

   gifts[15] = {
    day: 16,
    type: "starMap",
  
    title: "El cielo de un día especial",
  
    introTitle: "Hay una fecha que quería guardar",
  
    introMessage:
      "El 22 de junio de 1998 nació una persona que, " +
      "muchos años después, se volvería muy especial para mí. " +
      "En ese momento todavía no sabía que algún día tendría " +
      "la suerte de coincidir contigo, Milu. " +
      "Por eso quise guardar algo de aquel día: " +
      "el cielo que acompañó tu llegada al mundo.",
  
    dedication:
      "Quizás no recuerdes cómo era el cielo aquella noche, " +
      "pero aquí tienes una pequeña representación de él. " +
      "Porque ese día comenzó una historia que, " +
      "muchos años después, terminaría cruzándose con la mía. " +
      "Y qué bonito que así haya sido.",
  
    buttonLabel: "Descubrir tu cielo"
  };



  /* =====================================================
   DÍA 17 · UN LUGAR PARA TUS IDEAS
   ===================================================== */

gifts[16] = {
  day: 17,
  type: "snoopyNotebook",

  title: "Un lugar para tus ideas",

  introTitle: "Tengo algo para tus ideas",

  introMessage:
    "Sé que a veces se te ocurren muchas cosas, " +
    "y hay ideas que merecen quedarse guardadas " +
    "en algún lugar. Así que pensé en un pequeño " +
    "compañero para acompañarte cuando quieras anotarlas.",

  image: "./img/dia17-libretas-snoopy.png",

  imageAlt: "Libreta de Snoopy",

  dedication:
    "Porque tus ideas merecen un lugar donde quedarse. " +
    "Para tus apuntes, tus ocurrencias, tus planes " +
    "y hasta esas cosas que se te ocurren de repente. " +
    "No dejes que se te escapen. Te quiero, Milu.",

  buttonLabel: "Ver quién vino a acompañarte"
};




/* =====================================================
   DÍA 18 · UN RECUERDO PARA YUI
   ===================================================== */

   gifts[17] = {
    day: 18,
    type: "yuiMemory",
  
    title: "Un recuerdo de Yui",
  
    nickname: "--------------------",
  
    image: "./img/dia18-yui-madera.jpg",
  
    imageAlt:
      "Retrato de Milu junto a Yui con un efecto de grabado sobre madera.",
  
    message:
    "Me acuerdo de que me contaste lo mucho que querías a Yui. " +
    "Por eso quise hacerte esta imagen de ustedes dos, como una forma " +
    "bonita de guardar un recuerdo de tu princhi princhi. " +
    "La preparé pensando en ti, tuve que desempolvar mis conocimientos " +
    "de Photoshop para hacerla. " +
    "Con mucho cariño.",
  
    credit: "Generado por Cris"
  };




  /* =====================================================
   DÍA 19 · PEQUEÑOS PARÉNTESIS
   ===================================================== */

gifts[18] = {
  day: 19,
  type: "conversationCards",

  title: "Preguntitas",

  intro:
    "A veces una buena conversación empieza con una pregunta cualquiera. " +
    "Preparé unas cuantas para que tengamos una excusa más para conversar.",

  questions: [
    {
      category: "MENTE CURIOSA",
      question:
        "¿Qué aspecto del comportamiento humano te gustaría entender mejor?",

      followUp:
        "¿Por qué crees que las personas pueden reaccionar de formas tan distintas ante una misma situación?"
    },

    {
      category: "ENTRE LIBROS",
      question:
        "¿Qué libro te gustaría olvidar para tener la oportunidad de leerlo otra vez por primera vez?",

      followUp:
        "¿Qué personaje o parte de esa historia te gustaría volver a descubrir?"
    },

    {
      category: "DÍAS LIBRES",
      question:
        "¿Cómo sería para ti un día libre perfecto, sin pendientes ni horarios?",

      followUp:
        "¿Sería un día de salir a explorar o uno de quedarse tranquilamente disfrutando?"
    },

    {
      category: "MÚSICA",
      question:
        "¿Qué artista o canción te gustaría escuchar en vivo alguna vez?",

      followUp:
        "¿Qué tendría que pasar para que ese concierto se convirtiera en un recuerdo inolvidable?"
    },

    {
      category: "PEQUEÑOS RECUERDOS",
      question:
        "¿Qué recuerdo pequeño te sigue sacando una sonrisa aunque parezca una tontería?",

      followUp:
        "¿Qué es lo primero que se te viene a la cabeza cuando vuelves a recordarlo?"
    },

    {
      category: "UNA BUENA CONVERSACIÓN",
      question:
        "Si pudieras sentarte a conversar una hora con cualquier persona, de cualquier época, ¿a quién elegirías?",

      followUp:
        "¿Qué sería lo primero que le preguntarías?"
    },

    {
      category: "POR PURA CURIOSIDAD",
      question:
        "Si mañana pudieras despertar sabiendo hacer algo nuevo, solo por diversión, ¿qué elegirías?",

      followUp:
        "¿Lo aprenderías porque realmente te gustaría hacerlo o simplemente por curiosidad?"
    }
  ]
};




/* =====================================================
   DÍA 20 · EL AHORCADO
   ===================================================== */

gifts[19] = {
  day: 20,
  type: "minionHangman",

  title: "¡A jugar, Milu!",

  intro:
    "Hoy toca poner a prueba esa capacidad de adivinar. " +
    "Preparé unas cuantas palabras y un pequeño ayudante. " +
    "A ver si consigues salvarlo...",

  audio: "./audio/dia20-papoi.mp3",

  questions: [
    {
      category: "RONDA 1 · ADIVINANZA",
      clue: "¿Qué hace un tamal en el hospital?",
      answer: "TAMALITO",
      reveal: "¡Tamalito!",
      reaction: "XD"
    },
    {
      category: "RONDA 2 · MINIONS",
      clue: "¿Dónde viven los Minions?",
      answer: "CONDOMINIONS",
      reveal: "En los condo-MINIONS.",
      reaction: "PAPOI",
      minion: true
    },
    {
      category: "RONDA 3 · MARVEL",
      clue: "Si los Vengadores se graduaran de Derecho, ¿cómo se llamarían?",
      answer: "ABOGADENGERS",
      reveal: "¡Los Abogadengers!",
      reaction: "JAJAJA"
    },
    {
      category: "RONDA 4 · IDIOMAS",
      clue: "¿Qué idioma tendría que aprender Milu para conversar con los peces?",
      answer: "PEZPAÑOL",
      reveal: "¡Pezpañol!",
      reaction: "XD"
    },
    {
      category: "RONDA 5 · DERECHO",
      clue: "¿A qué derecho se acoge una abogada cuando no quiere salir de la piscina?",
      answer: "DERECHO DE INMERSIÓN",
      reveal: "¡Al derecho de inmersión!",
      reaction: "JAJAJA"
    } 
  ]
};


gifts[20] = {
  day: 21,
  type: "cinemaVoucher",
  title: "Una salida al cine",
  intro: "Creo que ya va siendo hora de repetir este plan.",
  message: "Hace tiempo que no vamos al cine, Milu. Ya toca, ¿no crees? Así que te dejo este vale para que nos demos una escapadita, elijamos una película y disfrutemos de una buena función.",
  postscript: "P. D. Obviamente, esto incluye canchita para ser comida antes de empezar la función.",
  button: "Abrir mi entrada"
}


gifts[21] =
{
  day: 22,
  type: "thoughtLab",
  title: "Laboratorio de pensamiento humano",
  intro: "Hace un tiempo me contaste que te llamaban la atención la neuroplasticidad y el comportamiento y pensamiento humano. Así que preparé algo para explorar un poquito ese mundo.",
  finalTitle: "¡Laboratorio completado!",
  finalMessage: "Nuestra mente hace cosas bastante curiosas. A veces interpreta, selecciona y recuerda información de maneras que ni siquiera notamos. Y lo más interesante es que el cerebro también tiene la capacidad de cambiar y adaptarse con la experiencia y el aprendizaje."
}


gifts[22] =
{
  day: 23,
  type: "futurePlans",
  title: "Una cajita de planes pendientes",

  introTitle: "Cuatro planes por cumplir",

  intro: "Hay planes que ya salieron en nuestras conversaciones y otros que todavía tenemos que ponerles fecha. Los guardé aquí para que no se queden solamente en un «algún día».",

  plans: [
    {
      title: "Recibir el año juntos",
      subtitle: "Una noche para recordar",
      description: "Me gustaría que podamos despedir este año y recibir el siguiente juntos. Quizás podamos ir a bailar, buscar algún plan bonito o simplemente elegir un lugar donde pasar la noche. Lo importante es que podamos compartir ese momento y empezar el año de la mejor manera."
    },
    {
      title: "Una escapadita a la playa",
      subtitle: "Un fin de semana frente al mar",
      description: "Nos queda pendiente una salida a la playa y ya se acerca el verano. Podríamos buscar un fin de semana, preparar nuestras cosas y escaparnos un rato."
    },
    {
      title: "Modo pececito: resort",
      subtitle: "Unas vacaciones como las imaginaste",
      description: "Este plan ya tiene hasta itinerario: desayunar, ir a la piscina, después al mar, ver el sunset, tomar unos drinks y finalmente descansar. Tú dime el lugar, la fecha y la hora, y yo lo hago realidad."
    },
    {
      title: "Una noche de karaoke",
      subtitle: "Nos falta ir a cantar",
      description: "Tenemos pendiente esa salida para elegir canciones, agarrar el micrófono y cantar lo que se nos ocurra."
    }
  ],

  closingTitle: "Los planes se hacen realidad",

  closingMessage: "Algunos están más cerca y otros necesitarán un poquito más de organización, pero me gustaría que vayamos sacándolos de esta cajita, uno por uno. "
};




gifts[23] =
{
  day: 24,
  type: "incenseGift",
  title: "Un pequeño aroma para ti",

  intro: "Dos pequeños detalles para acompañar tus momentos tranquilos.",

  message: "Milu, me acordé de ti y quise regalarte estos inciensos. Espero que te gusten y que los uses cuando quieras darle un aroma bonito a tu espacio o simplemente tomarte un ratito para desconectarte.",

  imageOne: "./img/dia24-incienso-1.jpg",
  imageTwo: "./img/dia24-incienso-2.jpg",

  imageOneAlt: "Primer incienso para Milu",
  imageTwoAlt: "Segundo incienso para Milu",

  signature: "Con cariño, Cris"
};



gifts[24] =
{
  day: 25,
  type: "christmasFinale",
  title: "Una última carta",

  greeting: "Milu, feliz Navidad:",

  paragraphs: [
    "Bueno, llegamos al último día. Y me pareció bonito que este calendario empezara con una carta y que también terminara de la misma manera.",

    "Durante estos 25 días intenté encontrar pequeñas formas de hacerte sonreír. Algunos detalles nacieron de cosas que me contaste, otros de momentos que compartimos y otros simplemente de ideas que se me ocurrieron pensando en ti. Quería que cada sobre tuviera algo especial, que no fueran regalos puestos porque sí, sino pequeños detalles que tuvieran una razón. Cada uno fue pensado con mucho cariño para ti.",

    "Espero que hayas disfrutado descubriendo cada sorpresa tanto como yo disfruté preparándolas. Me hizo mucha ilusión preparar todo esto, imaginar qué te parecería cada detalle y pensar en la sorpresa que encontrarías al abrir cada sobre. Al final, más allá de los regalos, quería dedicarte un poquito de mi tiempo y hacerte sentir lo especial que eres para mí.",

    "Y aunque hoy termina el calendario, hay algo que no quiero que se quede guardado entre estos sobres. Me gusta mucho lo que hemos ido construyendo, la confianza que tenemos y la forma en que poco a poco nos hemos acercado. Me gusta seguir conociéndote, compartir nuestros planes, escucharte y descubrir todo lo que todavía nos falta vivir. No quiero apresurar nada, pero tampoco quiero quedarme con las ganas de dar un pasito más contigo.",

    "Gracias por abrir cada sobre, por tu curiosidad y por recibir cada detalle con tanto cariño. Espero que esta Navidad esté llena de cosas bonitas para ti, que disfrutes mucho con las personas que quieres y que el año que viene te traiga nuevas alegrías, oportunidades y sueños cumplidos. De corazón, deseo que tengas muchísimos motivos para sonreír.",

    "Feliz Navidad, Milu. Me alegra mucho que nuestros caminos se hayan vuelto a cruzar y que hoy pueda compartir contigo algo tan bonito."
  ],

  signature: "Te quiero mucho ♡, Milu.",

  image: "./img/dia25-snoopy.jpg",
  imageAlt: "El Snoopy que preparé para ti",
  imageCaption: "Uno para ti y otro para mí.",

  postscript: "P. D. Este Snoopy viene con una preguntita para ti. No quiero adelantártela por aquí; prefiero hacértela en persona. Es un pasito que me gustaría dar contigo, si tú también quieres. Así que tenemos una cita pendiente este sábado. ",

  buttonLabel: "And one more thing…"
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


/* =====================================================
   DÍA 10 · RENDERIZADO DEL EX LIBRIS
   ===================================================== */

   function renderExLibrisGift(gift) {

    const intro = document.getElementById("exlibris-intro");
    const introTitle = document.getElementById("exlibris-intro-title");
    const introMessage = document.getElementById("exlibris-intro-message");
  
    const openButton = document.getElementById("exlibris-open");
    const reveal = document.getElementById("exlibris-reveal");
  
    const sealTitle = document.getElementById("exlibris-seal-title");
    const owner = document.getElementById("exlibris-owner");
    const sealText = document.getElementById("exlibris-seal-text");
    const sealFooter = document.getElementById("exlibris-seal-footer");
  
    const downloadButton = document.getElementById("exlibris-download");
  
    if (
      !intro ||
      !reveal ||
      !openButton ||
      !downloadButton
    ) {
      return;
    }
  
    // Reiniciar la experiencia al abrir el regalo.
    intro.hidden = false;
    reveal.hidden = true;
  
    reveal.classList.remove("is-revealed");
  
    // Cargar los datos del Ex Libris.
    introTitle.textContent = gift.introTitle;
    introMessage.textContent = gift.introMessage;
  
    sealTitle.textContent = gift.sealTitle;
    owner.textContent = gift.ownerName;
    sealText.textContent = gift.sealText;
    sealFooter.textContent = gift.sealFooter;
  
    // Revelar el sello.
    openButton.onclick = () => {
  
      intro.hidden = true;
      reveal.hidden = false;
  
      void reveal.offsetWidth;
  
      requestAnimationFrame(() => {
        reveal.classList.add("is-revealed");
      });
  
    };
  
    // Generar y descargar el Ex Libris como PNG.
    downloadButton.onclick = () => {
  
      const canvas = document.createElement("canvas");
  
      canvas.width = 1200;
      canvas.height = 1600;
  
      const ctx = canvas.getContext("2d");
  
      if (!ctx) return;
  
      const width = canvas.width;
      const height = canvas.height;
  
      // Fondo de papel.
      ctx.fillStyle = "#f5efdf";
      ctx.fillRect(0, 0, width, height);
  
      // Textura decorativa suave.
      ctx.fillStyle = "#eee5d1";
      ctx.fillRect(0, 0, width, 18);
      ctx.fillRect(0, height - 18, width, 18);
  
      // Marco exterior.
      ctx.strokeStyle = "#395641";
      ctx.lineWidth = 5;
      ctx.strokeRect(65, 65, width - 130, height - 130);
  
      // Marco interior dorado.
      ctx.strokeStyle = "#b19a61";
      ctx.lineWidth = 2;
      ctx.strokeRect(88, 88, width - 176, height - 176);
  
      // Pequeños adornos de las esquinas.
      const corners = [
        [110, 110],
        [width - 110, 110],
        [110, height - 110],
        [width - 110, height - 110]
      ];
  
      corners.forEach(([x, y]) => {
  
        ctx.save();
  
        ctx.translate(x, y);
  
        ctx.fillStyle = "#b19a61";
  
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(12, 0);
        ctx.lineTo(0, 12);
        ctx.lineTo(-12, 0);
        ctx.closePath();
  
        ctx.fill();
  
        ctx.restore();
  
      });
  
      // Título superior.
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
  
      ctx.fillStyle = "#486149";
      ctx.font = "28px Georgia, serif";
  
      ctx.fillText(
        gift.sealTitle,
        width / 2,
        310
      );
  
      // Separador decorativo.
      ctx.strokeStyle = "#b19a61";
      ctx.lineWidth = 2;
  
      ctx.beginPath();
      ctx.moveTo(350, 390);
      ctx.lineTo(850, 390);
      ctx.stroke();
  
      ctx.fillStyle = "#b19a61";
  
      ctx.beginPath();
      ctx.moveTo(600, 377);
      ctx.lineTo(613, 390);
      ctx.lineTo(600, 403);
      ctx.lineTo(587, 390);
      ctx.closePath();
  
      ctx.fill();
  
      // Ilustración central de un libro abierto.
      ctx.save();
  
      ctx.translate(width / 2, 650);
  
      ctx.strokeStyle = "#456149";
      ctx.lineWidth = 6;
      ctx.lineJoin = "round";
  
      // Página izquierda.
      ctx.fillStyle = "#e6dac0";
  
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.bezierCurveTo(-90, -105, -205, -95, -260, -65);
      ctx.lineTo(-260, 155);
      ctx.bezierCurveTo(-170, 125, -75, 135, 0, 205);
      ctx.closePath();
  
      ctx.fill();
      ctx.stroke();
  
      // Página derecha.
      ctx.fillStyle = "#fbf7eb";
  
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.bezierCurveTo(90, -105, 205, -95, 260, -65);
      ctx.lineTo(260, 155);
      ctx.bezierCurveTo(170, 125, 75, 135, 0, 205);
      ctx.closePath();
  
      ctx.fill();
      ctx.stroke();
  
      // Centro del libro.
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(0, 205);
      ctx.strokeStyle = "#aa9059";
      ctx.lineWidth = 3;
      ctx.stroke();
  
      // Líneas de las páginas.
      ctx.strokeStyle = "#b19a61";
      ctx.lineWidth = 3;
  
      [-55, 0, 55].forEach(offset => {
  
        ctx.beginPath();
        ctx.moveTo(-215, offset);
        ctx.quadraticCurveTo(-120, offset - 24, -42, offset + 5);
        ctx.stroke();
  
        ctx.beginPath();
        ctx.moveTo(42, offset + 5);
        ctx.quadraticCurveTo(120, offset - 24, 215, offset);
        ctx.stroke();
  
      });
  
      ctx.restore();
  
      // Nombre principal.
      ctx.fillStyle = "#344b3a";
      ctx.font = "normal 112px Georgia, serif";
  
      ctx.fillText(
        gift.ownerName,
        width / 2,
        1030
      );
  
      // Línea divisoria.
      ctx.strokeStyle = "#b19a61";
      ctx.lineWidth = 2;
  
      ctx.beginPath();
      ctx.moveTo(300, 1110);
      ctx.lineTo(900, 1110);
      ctx.stroke();
  
      // Texto central con ajuste automático.
      ctx.fillStyle = "#586b54";
      ctx.font = "36px Georgia, serif";
  
      const words = gift.sealText.split(/\s+/);
  
      const lines = [];
      let currentLine = "";
  
      words.forEach(word => {
  
        const candidate = currentLine
          ? `${currentLine} ${word}`
          : word;
  
        if (ctx.measureText(candidate).width > 740 && currentLine) {
  
          lines.push(currentLine);
          currentLine = word;
  
        } else {
  
          currentLine = candidate;
  
        }
  
      });
  
      if (currentLine) {
        lines.push(currentLine);
      }
  
      const lineHeight = 54;
  
      lines.forEach((line, index) => {
  
        ctx.fillText(
          line,
          width / 2,
          1200 + index * lineHeight
        );
  
      });
  
      // Pie del sello.
      ctx.fillStyle = "#9a8254";
      ctx.font = "bold 23px Georgia, serif";
  
      ctx.fillText(
        gift.sealFooter,
        width / 2,
        1400
      );
  
      // Exportar PNG.
      canvas.toBlob(blob => {
  
        if (!blob) return;
  
        const url = URL.createObjectURL(blob);
  
        const link = document.createElement("a");
  
        link.href = url;
        link.download = gift.downloadName;
  
        document.body.appendChild(link);
  
        link.click();
        link.remove();
  
        setTimeout(() => {
          URL.revokeObjectURL(url);
        }, 1000);
  
      }, "image/png");
  
    };
  
  }

  
/* =====================================================
   DÍA 10 · EX LIBRIS V2
   ===================================================== */

function renderExLibrisGift(gift) {

  const section = document.getElementById("exlibris-gift");
  const newView = document.getElementById("exlibris-v2");

  const oldIntro = document.getElementById("exlibris-intro");
  const oldReveal = document.getElementById("exlibris-reveal");

  const preview = document.getElementById("exlibris-v2-preview");
  const downloadButton = document.getElementById("exlibris-v2-download");
  const sendButton = document.getElementById("exlibris-v2-send");
  const status = document.getElementById("exlibris-v2-status");

  if (!section || !newView || !preview) return;

  // Ocultar la versión anterior sin eliminarla.
  if (oldIntro) oldIntro.hidden = true;
  if (oldReveal) oldReveal.hidden = true;

  newView.hidden = false;

  const imagePath =
    "./img/Vintage Engraved Bookplate with Snoopy.png";

  preview.src = imagePath;

  // Evitar registrar eventos duplicados.
  downloadButton.onclick = async () => {

    status.textContent = "Preparando tu Ex Libris...";

    try {

      const image = new Image();
      image.src = imagePath;

      await image.decode();

      const canvas = document.createElement("canvas");

      // Conservamos la resolución y proporción originales.
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(
        image,
        0,
        0,
        canvas.width,
        canvas.height
      );

      const w = canvas.width;
      const h = canvas.height;

      // Área central vacía de la ilustración.
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Título.
      ctx.fillStyle = "#92723c";
      ctx.font = `bold ${w * 0.026}px Georgia`;

      ctx.fillText(
        "EX LIBRIS",
        w * 0.5,
        h * 0.538
      );

      // Línea ornamental.
      ctx.strokeStyle = "#aa884b";
      ctx.lineWidth = Math.max(1, w * 0.0015);

      ctx.beginPath();
      ctx.moveTo(w * 0.34, h * 0.557);
      ctx.lineTo(w * 0.66, h * 0.557);
      ctx.stroke();

      // Nombre principal.
      ctx.fillStyle = "#294a38";
      ctx.font = `bold ${w * 0.061}px Georgia`;

      ctx.fillText(
        "MILU",
        w * 0.5,
        h * 0.59
      );

      // Profesión y afición.
      ctx.fillStyle = "#80653c";
      ctx.font = `bold ${w * 0.017}px Georgia`;

      ctx.fillText(
        "LECTORA",
        w * 0.5,
        h * 0.622
      );

      // Dedicatoria.
      ctx.fillStyle = "#465442";
      ctx.font = `italic ${w * 0.020}px Georgia`;

      ctx.fillText(
        "Este libro pertenece a la biblioteca de Milu.",
        w * 0.5,
        h * 0.651
      );

      // Exportar como JPG.
      const blob = await new Promise(resolve => {
        canvas.toBlob(resolve, "image/jpeg", 0.96);
      });

      if (!blob) {
        throw new Error("No se pudo crear la imagen.");
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = gift.downloadName || "Ex-Libris-Milu.jpg";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 3000);

      status.textContent =
        "Tu Ex Libris está listo. Ahora puedes enviarlo a tu Kindle.";

    } catch (error) {

      console.error("Error al generar Ex Libris:", error);

      status.textContent =
        "No se pudo generar la imagen. Comprueba que el archivo esté en la carpeta img.";

    }
  };

  // Abrir Send to Kindle.
  sendButton.onclick = () => {

    window.open(
      "https://www.amazon.com/sendtokindle",
      "_blank",
      "noopener,noreferrer"
    );

    status.textContent =
      "En Amazon, selecciona el JPG descargado y activa «Añadir a tu biblioteca» antes de enviarlo.";

  };

}




/* =====================================================
   DÍA 11 · RENDERIZAR INVITACIÓN A LIBRERÍA
   ===================================================== */

   function renderBookstoreGift(gift) {

    const intro = document.getElementById("bookstore-intro");
    const introTitle = document.getElementById("bookstore-intro-title");
    const introMessage = document.getElementById("bookstore-intro-message");
    const openButton = document.getElementById("bookstore-open");
  
    const voucher = document.getElementById("bookstore-voucher");
    const voucherLabel = document.getElementById("bookstore-voucher-label");
    const voucherTitle = document.getElementById("bookstore-voucher-title");
    const voucherMessage = document.getElementById("bookstore-voucher-message");
    const voucherFooter = document.getElementById("bookstore-voucher-footer");
    const backButton = document.getElementById("bookstore-back");
  
    if (
      !intro ||
      !introTitle ||
      !introMessage ||
      !openButton ||
      !voucher ||
      !voucherLabel ||
      !voucherTitle ||
      !voucherMessage ||
      !voucherFooter ||
      !backButton
    ) {
      return;
    }
  
    // Volver siempre al inicio cuando se abre el día.
    intro.hidden = false;
    voucher.hidden = true;
  
    introTitle.textContent = gift.introTitle;
    introMessage.textContent = gift.introMessage;
  
    voucherLabel.textContent = gift.voucherLabel;
    voucherTitle.textContent = gift.voucherTitle;
    voucherMessage.textContent = gift.voucherMessage;
    voucherFooter.textContent = gift.voucherFooter;
  
    openButton.onclick = () => {
      intro.hidden = true;
      voucher.hidden = false;
    };
  
    backButton.onclick = () => {
      voucher.hidden = true;
      intro.hidden = false;
    };
  
  }

  


/* =====================================================
   DÍA 12 · RENDERIZAR TARDE DE LECTURA
   ===================================================== */

function renderReadingGift(gift) {

  const intro = document.getElementById("reading-intro");
  const introTitle = document.getElementById("reading-intro-title");
  const introMessage = document.getElementById("reading-intro-message");
  const openButton = document.getElementById("reading-open");

  const invitation = document.getElementById("reading-invitation");
  const invitationLabel = document.getElementById("reading-invitation-label");
  const invitationTitle = document.getElementById("reading-invitation-title");
  const invitationMessage = document.getElementById("reading-invitation-message");
  const invitationFooter = document.getElementById("reading-invitation-footer");
  const backButton = document.getElementById("reading-back");

  if (
    !intro ||
    !introTitle ||
    !introMessage ||
    !openButton ||
    !invitation ||
    !invitationLabel ||
    !invitationTitle ||
    !invitationMessage ||
    !invitationFooter ||
    !backButton
  ) {
    return;
  }

  // Reiniciar la vista cada vez que se abre el regalo.
  intro.hidden = false;
  invitation.hidden = true;

  introTitle.textContent = gift.introTitle;
  introMessage.textContent = gift.introMessage;

  invitationLabel.textContent = gift.invitationLabel;
  invitationTitle.textContent = gift.invitationTitle;
  invitationMessage.textContent = gift.invitationMessage;
  invitationFooter.textContent = gift.invitationFooter;

  openButton.onclick = () => {
    intro.hidden = true;
    invitation.hidden = false;
  };

  backButton.onclick = () => {
    invitation.hidden = true;
    intro.hidden = false;
  };

}


/* =====================================================
   DÍA 14 · PLANTS VS. ZOMBIES · RENDERIZADO
   ===================================================== */

   function renderSwitchPvZGift(gift) {

    const section = document.getElementById("switch-pvz-gift");
    const intro = document.getElementById("switch-pvz-intro");
    const introTitle = document.getElementById("switch-pvz-intro-title");
    const introMessage = document.getElementById("switch-pvz-intro-message");
    const startButton = document.getElementById("switch-pvz-start");
  
    const game = document.getElementById("switch-pvz-game");
    const gameTitle = document.getElementById("switch-pvz-game-title");
    const gameSubtitle = document.getElementById("switch-pvz-game-subtitle");
  
    const canvas = document.getElementById("switch-pvz-canvas");
    const message = document.getElementById("switch-pvz-message");
  
    const sunCount = document.getElementById("switch-pvz-sun-count");
    const zombieCount = document.getElementById("switch-pvz-zombie-count");
  
    const pauseButton = document.getElementById("switch-pvz-pause");
    const result = document.getElementById("switch-pvz-result");
    const resultTitle = document.getElementById("switch-pvz-result-title");
    const resultMessage = document.getElementById("switch-pvz-result-message");
    const restartButton = document.getElementById("switch-pvz-restart");
  
    const seedButtons = document.querySelectorAll(
      "#switch-pvz-gift [data-plant]"
    );
  
    const controlButtons = document.querySelectorAll(
      "#switch-pvz-gift [data-action]"
    );
  
    if (
      !section ||
      !intro ||
      !introTitle ||
      !introMessage ||
      !startButton ||
      !game ||
      !canvas ||
      !message ||
      !sunCount ||
      !zombieCount ||
      !pauseButton ||
      !result ||
      !resultTitle ||
      !resultMessage ||
      !restartButton
    ) {
      return;
    }
  
    const ctx = canvas.getContext("2d");
  
    if (!ctx) {
      return;
    }
  
    const ROWS = 5;
    const COLS = 8;
    const TOTAL_ZOMBIES = 7;
  
    const BOARD_X = 90;
    const BOARD_Y = 86;
    const CELL_W = 82;
    const CELL_H = 70;
  
    const PLANTS = ["peashooter", "sunflower", "wallnut"];
  
    const PLANT_INFO = {
      peashooter: {
        name: "Lanzaguisantes",
        cost: 100
      },
      sunflower: {
        name: "Girasol",
        cost: 50
      },
      wallnut: {
        name: "Nuez",
        cost: 75
      }
    };
  
    let timer = null;
    let state = null;
  
    introTitle.textContent = gift.introTitle;
    introMessage.textContent = gift.introMessage;
  
    gameTitle.textContent = gift.gameTitle;
    gameSubtitle.textContent = gift.gameSubtitle;
  
    intro.hidden = false;
    game.hidden = true;
    result.hidden = true;
  
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  
  
    /* =================================================
       ESTADO INICIAL
       ================================================= */
  
    function createGameState() {
  
      return {
        plants: Array.from(
          { length: ROWS },
          () => Array(COLS).fill(null)
        ),
  
        zombies: [],
        bullets: [],
        suns: [],
  
        selectedPlant: "peashooter",
  
        cursor: {
          row: 2,
          col: 3
        },
  
        sunsAvailable: 200,
        spawned: 0,
        kills: 0,
  
        elapsed: 0,
        nextSpawn: 1800,
        nextSkySun: 4200,
  
        paused: false,
        ended: false
      };
    }
  
  
    /* =================================================
       MENSAJES Y HUD
       ================================================= */
  
    function setMessage(text) {
      message.textContent = text;
    }
  
  
    function updateHud() {
  
      if (!state) return;
  
      sunCount.textContent = state.sunsAvailable;
      zombieCount.textContent =
        `${state.kills} / ${TOTAL_ZOMBIES}`;
  
      pauseButton.textContent = state.paused
        ? "CONTINUAR"
        : "PAUSA";
    }
  
  
    function updateSeedButtons() {
  
      seedButtons.forEach(button => {
  
        const selected =
          state &&
          button.dataset.plant === state.selectedPlant;
  
        button.classList.toggle("is-selected", Boolean(selected));
  
        button.setAttribute(
          "aria-pressed",
          selected ? "true" : "false"
        );
  
      });
    }
  
  
    function selectPlant(type) {
  
      if (!state || !PLANT_INFO[type]) return;
  
      state.selectedPlant = type;
  
      updateSeedButtons();
  
      setMessage(
        `${PLANT_INFO[type].name} seleccionado. ` +
        `Necesitas ${PLANT_INFO[type].cost} soles.`
      );
    }
  
  
    /* =================================================
       PLANTAR Y RETIRAR
       ================================================= */
  
    function placePlant() {
  
      if (!state || state.paused || state.ended) return;
  
      const { row, col } = state.cursor;
  
      if (state.plants[row][col]) {
        setMessage("Ya hay una planta en esa casilla.");
        return;
      }
  
      const info = PLANT_INFO[state.selectedPlant];
  
      if (state.sunsAvailable < info.cost) {
        setMessage("Todavía no tienes suficientes soles.");
        return;
      }
  
      state.sunsAvailable -= info.cost;
  
      state.plants[row][col] = {
        type: state.selectedPlant,
        hp: state.selectedPlant === "wallnut" ? 18 : 5,
        cooldown: 500,
        nextSun: state.elapsed + 5500,
        attackClock: 0
      };
  
      setMessage(`${info.name} colocado.`);
  
      updateHud();
      draw();
    }
  
  
    function removePlant() {
  
      if (!state || state.paused || state.ended) return;
  
      const { row, col } = state.cursor;
  
      if (!state.plants[row][col]) {
        setMessage("No hay ninguna planta en esa casilla.");
        return;
      }
  
      state.plants[row][col] = null;
  
      setMessage("Planta retirada.");
  
      draw();
    }
  
  
    /* =================================================
       RECOGER SOLES
       ================================================= */
  
    function collectSuns() {
  
      if (!state || state.paused || state.ended) return;
  
      if (state.suns.length === 0) {
        setMessage("Todavía no hay soles para recoger.");
        return;
      }
  
      const collected = state.suns.length;
  
      state.sunsAvailable += collected * 25;
      state.suns = [];
  
      setMessage(`Recogiste ${collected * 25} soles.`);
  
      updateHud();
      draw();
    }
  
  
    function collectOneSun(index) {
  
      if (!state || state.paused || state.ended) return;
  
      state.sunsAvailable += 25;
      state.suns.splice(index, 1);
  
      setMessage("¡Un sol más para tu jardín!");
  
      updateHud();
      draw();
    }
  
  
    /* =================================================
       MOVIMIENTO DEL CURSOR
       ================================================= */
  
    function moveCursor(direction) {
  
      if (!state || state.paused || state.ended) return;
  
      if (direction === "up") {
        state.cursor.row = Math.max(0, state.cursor.row - 1);
      }
  
      if (direction === "down") {
        state.cursor.row = Math.min(ROWS - 1, state.cursor.row + 1);
      }
  
      if (direction === "left") {
        state.cursor.col = Math.max(0, state.cursor.col - 1);
      }
  
      if (direction === "right") {
        state.cursor.col = Math.min(COLS - 1, state.cursor.col + 1);
      }
  
      draw();
    }
  
  
    function cyclePlant(direction) {
  
      if (!state || state.paused || state.ended) return;
  
      let index = PLANTS.indexOf(state.selectedPlant);
  
      index = (
        index + direction + PLANTS.length
      ) % PLANTS.length;
  
      selectPlant(PLANTS[index]);
    }
  
  
    /* =================================================
       ACCIONES DEL CONTROL
       ================================================= */
  
    function performAction(action) {
  
      if (action === "up" ||
          action === "down" ||
          action === "left" ||
          action === "right") {
  
        moveCursor(action);
        return;
      }
  
      if (action === "place") {
        placePlant();
        return;
      }
  
      if (action === "shovel") {
        removePlant();
        return;
      }
  
      if (action === "collect") {
        collectSuns();
        return;
      }
  
      if (action === "select-prev") {
        cyclePlant(-1);
        return;
      }
  
      if (action === "select-next") {
        cyclePlant(1);
        return;
      }
  
      if (action === "pause") {
        togglePause();
      }
    }
  
  
    /* =================================================
       PAUSA
       ================================================= */
  
    function togglePause() {
  
      if (!state || state.ended) return;
  
      state.paused = !state.paused;
  
      if (state.paused) {
        setMessage("Partida en pausa.");
      } else {
        setMessage("¡El jardín te necesita!");
      }
  
      updateHud();
      draw();
    }
  
  
    /* =================================================
       CREAR ZOMBIS Y SOLES
       ================================================= */
  
    function spawnZombie() {
  
      const row = Math.floor(Math.random() * ROWS);
  
      state.zombies.push({
        row,
        x: 8.15,
        hp: 3,
        speed: 0.00022,
        attackClock: 0
      });
  
      state.spawned++;
      updateHud();
    }
  
  
    function spawnSkySun() {
  
      const col = Math.floor(Math.random() * COLS);
  
      state.suns.push({
        x: BOARD_X + col * CELL_W + CELL_W / 2,
        y: 15,
        targetY: BOARD_Y + 45 + Math.random() * 180,
        ttl: 12000
      });
    }
  
  
    function spawnPlantSun(row, col) {
  
      state.suns.push({
        x: BOARD_X + col * CELL_W + CELL_W / 2,
        y: BOARD_Y + row * CELL_H + CELL_H / 2,
        targetY: BOARD_Y + row * CELL_H + CELL_H / 2,
        ttl: 12000
      });
    }
  
  
    /* =================================================
       DISPAROS
       ================================================= */
  
    function updatePlants(delta) {
  
      for (let row = 0; row < ROWS; row++) {
  
        for (let col = 0; col < COLS; col++) {
  
          const plant = state.plants[row][col];
  
          if (!plant) continue;
  
          plant.cooldown -= delta;
  
          if (
            plant.type === "sunflower" &&
            state.elapsed >= plant.nextSun
          ) {
            spawnPlantSun(row, col);
            plant.nextSun = state.elapsed + 7000;
          }
  
          if (plant.type !== "peashooter") continue;
  
          const enemyAhead = state.zombies.some(zombie =>
            zombie.row === row &&
            zombie.x > col + 0.35
          );
  
          if (enemyAhead && plant.cooldown <= 0) {
  
            state.bullets.push({
              row,
              x: col + 0.65
            });
  
            plant.cooldown = 1450;
          }
        }
      }
    }
  
  
    function updateBullets(delta) {
  
      for (let i = state.bullets.length - 1; i >= 0; i--) {
  
        const bullet = state.bullets[i];
  
        bullet.x += 0.0016 * delta;
  
        const zombieIndex = state.zombies.findIndex(zombie =>
          zombie.row === bullet.row &&
          bullet.x >= zombie.x - 0.25 &&
          bullet.x <= zombie.x + 0.35
        );
  
        if (zombieIndex !== -1) {
  
          const zombie = state.zombies[zombieIndex];
  
          zombie.hp--;
  
          state.bullets.splice(i, 1);
  
          if (zombie.hp <= 0) {
            state.zombies.splice(zombieIndex, 1);
            state.kills++;
            updateHud();
          }
  
          continue;
        }
  
        if (bullet.x > COLS + 0.5) {
          state.bullets.splice(i, 1);
        }
      }
    }
  
  
    /* =================================================
       MOVIMIENTO Y ATAQUE DE ZOMBIS
       ================================================= */
  
    function updateZombies(delta) {
  
      for (let i = state.zombies.length - 1; i >= 0; i--) {
  
        const zombie = state.zombies[i];
  
        let blockingPlant = null;
  
        for (let col = 0; col < COLS; col++) {
  
          const plant = state.plants[zombie.row][col];
  
          if (
            plant &&
            zombie.x <= col + 0.68 &&
            zombie.x >= col - 0.25
          ) {
            blockingPlant = plant;
            break;
          }
        }
  
        if (blockingPlant) {
  
          zombie.attackClock += delta;
  
          if (zombie.attackClock >= 1000) {
  
            blockingPlant.hp--;
            zombie.attackClock = 0;
  
            if (blockingPlant.hp <= 0) {
  
              const col = state.plants[zombie.row].indexOf(
                blockingPlant
              );
  
              if (col !== -1) {
                state.plants[zombie.row][col] = null;
              }
            }
          }
  
        } else {
  
          zombie.x -= zombie.speed * delta;
        }
  
        if (zombie.x < -0.3) {
          finishGame(false);
          return;
        }
      }
    }
  
  
    /* =================================================
       ACTUALIZACIÓN DE SOLES
       ================================================= */
  
    function updateSuns(delta) {
  
      for (let i = state.suns.length - 1; i >= 0; i--) {
  
        const sun = state.suns[i];
  
        if (sun.y < sun.targetY) {
          sun.y = Math.min(
            sun.targetY,
            sun.y + delta * 0.035
          );
        }
  
        sun.ttl -= delta;
  
        if (sun.ttl <= 0) {
          state.suns.splice(i, 1);
        }
      }
    }
  
  
    /* =================================================
       CICLO PRINCIPAL
       ================================================= */
  
    function tick() {
  
      if (section.hidden) {
  
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
  
        return;
      }
  
      if (!state || state.paused || state.ended) return;
  
      const delta = 50;
  
      state.elapsed += delta;
  
      if (
        state.spawned < TOTAL_ZOMBIES &&
        state.elapsed >= state.nextSpawn
      ) {
        spawnZombie();
        state.nextSpawn += 6200;
      }
  
      if (state.elapsed >= state.nextSkySun) {
        spawnSkySun();
        state.nextSkySun += 5200;
      }
  
      updatePlants(delta);
      updateBullets(delta);
      updateZombies(delta);
      updateSuns(delta);
  
      if (
        state.spawned === TOTAL_ZOMBIES &&
        state.zombies.length === 0
      ) {
        finishGame(true);
        return;
      }
  
      draw();
      updateHud();
    }
  
  
    /* =================================================
       FINAL DE PARTIDA
       ================================================= */
  
    function finishGame(won) {
  
      if (!state || state.ended) return;
  
      state.ended = true;
  
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
  
      result.hidden = false;
  
      if (won) {
  
        resultTitle.textContent = "¡JARDÍN A SALVO!";
  
        resultMessage.textContent =
          "¡Lo lograste, Milu!, #NuncaDude ";
  
      } else {
  
        resultTitle.textContent = "¡LOS ZOMBIS LLEGARON!";
  
        resultMessage.textContent =
          "Esta vez llegaron hasta el jardín. " +
          "Pero siempre se puede intentar una revancha.";
      }
  
      updateHud();
    }
  
  
    /* =================================================
       DIBUJO DEL TABLERO
       ================================================= */
  
    function drawCircle(x, y, radius, color) {
  
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
  
  
    function drawSun(sun) {
  
      const rays = 10;
  
      ctx.save();
  
      ctx.strokeStyle = "#ffe48a";
      ctx.lineWidth = 4;
  
      for (let i = 0; i < rays; i++) {
  
        const angle = (
          Math.PI * 2 * i
        ) / rays;
  
        const x1 = sun.x + Math.cos(angle) * 12;
        const y1 = sun.y + Math.sin(angle) * 12;
  
        const x2 = sun.x + Math.cos(angle) * 19;
        const y2 = sun.y + Math.sin(angle) * 19;
  
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
  
      drawCircle(sun.x, sun.y, 12, "#ffd84e");
      drawCircle(sun.x, sun.y, 7, "#fff4aa");
  
      ctx.restore();
    }
  
  
    function drawSunflower(x, y) {
  
      ctx.save();
  
      for (let i = 0; i < 10; i++) {
  
        const angle = (Math.PI * 2 * i) / 10;
  
        drawCircle(
          x + Math.cos(angle) * 17,
          y - 8 + Math.sin(angle) * 17,
          9,
          "#f8c747"
        );
      }
  
      drawCircle(x, y - 8, 14, "#75411f");
      drawCircle(x - 5, y - 10, 2.5, "#fff4dd");
      drawCircle(x + 5, y - 10, 2.5, "#fff4dd");
  
      ctx.strokeStyle = "#326b3d";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(x, y + 5);
      ctx.lineTo(x, y + 30);
      ctx.stroke();
  
      ctx.fillStyle = "#43874c";
      ctx.beginPath();
      ctx.ellipse(x - 12, y + 20, 13, 6, -0.5, 0, Math.PI * 2);
      ctx.fill();
  
      ctx.beginPath();
      ctx.ellipse(x + 12, y + 20, 13, 6, 0.5, 0, Math.PI * 2);
      ctx.fill();
  
      ctx.restore();
    }
  
  
    function drawPeashooter(x, y) {
  
      ctx.save();
  
      ctx.strokeStyle = "#347747";
      ctx.lineWidth = 8;
  
      ctx.beginPath();
      ctx.moveTo(x, y + 6);
      ctx.lineTo(x - 2, y + 30);
      ctx.stroke();
  
      ctx.fillStyle = "#4d9a50";
  
      ctx.beginPath();
      ctx.ellipse(x - 12, y + 20, 15, 7, -0.4, 0, Math.PI * 2);
      ctx.fill();
  
      ctx.beginPath();
      ctx.ellipse(x + 9, y + 22, 14, 7, 0.4, 0, Math.PI * 2);
      ctx.fill();
  
      drawCircle(x - 3, y - 3, 20, "#64ad58");
      drawCircle(x + 15, y - 7, 10, "#4d934d");
  
      ctx.fillStyle = "#397c43";
      ctx.beginPath();
      ctx.ellipse(x + 21, y - 7, 12, 8, 0, 0, Math.PI * 2);
      ctx.fill();
  
      drawCircle(x - 9, y - 9, 3, "#ffffff");
      drawCircle(x - 8, y - 9, 1.5, "#263d2a");
  
      ctx.restore();
    }
  
  
    function drawWallnut(x, y) {
  
      ctx.save();
  
      ctx.fillStyle = "#9a6436";
      ctx.beginPath();
      ctx.ellipse(x, y + 4, 23, 30, 0, 0, Math.PI * 2);
      ctx.fill();
  
      ctx.strokeStyle = "#704323";
      ctx.lineWidth = 2;
  
      ctx.beginPath();
      ctx.moveTo(x - 9, y - 13);
      ctx.lineTo(x - 3, y - 4);
      ctx.lineTo(x - 8, y + 5);
      ctx.stroke();
  
      ctx.beginPath();
      ctx.moveTo(x + 9, y + 10);
      ctx.lineTo(x + 2, y + 19);
      ctx.stroke();
  
      drawCircle(x - 8, y - 5, 3, "#fff4dd");
      drawCircle(x + 7, y - 5, 3, "#fff4dd");
  
      drawCircle(x - 8, y - 5, 1.5, "#263d2a");
      drawCircle(x + 7, y - 5, 1.5, "#263d2a");
  
      ctx.restore();
    }
  
  
    function drawZombie(zombie) {
  
      const x = BOARD_X + zombie.x * CELL_W;
      const y = BOARD_Y + zombie.row * CELL_H + CELL_H / 2;
  
      ctx.save();
  
      ctx.fillStyle = "#394c3f";
      ctx.fillRect(x - 14, y + 7, 28, 29);
  
      ctx.fillStyle = "#7d9c63";
      ctx.beginPath();
      ctx.ellipse(x, y - 10, 18, 22, 0, 0, Math.PI * 2);
      ctx.fill();
  
      ctx.fillStyle = "#6f8254";
      ctx.fillRect(x - 16, y - 29, 29, 7);
  
      drawCircle(x - 6, y - 12, 3.5, "#fff4dd");
      drawCircle(x + 7, y - 12, 3.5, "#fff4dd");
  
      drawCircle(x - 5, y - 12, 1.8, "#222222");
      drawCircle(x + 8, y - 12, 1.8, "#222222");
  
      ctx.strokeStyle = "#394c3f";
      ctx.lineWidth = 5;
  
      ctx.beginPath();
      ctx.moveTo(x - 12, y + 12);
      ctx.lineTo(x - 23, y + 20);
      ctx.stroke();
  
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 12);
      ctx.lineTo(x + 23, y + 20);
      ctx.stroke();
  
      ctx.restore();
    }
  
  
    function draw() {
  
      if (!state) return;
  
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      ctx.fillStyle = "#173d2c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
  
      // Tablero de césped.
  
      for (let row = 0; row < ROWS; row++) {
  
        for (let col = 0; col < COLS; col++) {
  
          const x = BOARD_X + col * CELL_W;
          const y = BOARD_Y + row * CELL_H;
  
          ctx.fillStyle = (
            (row + col) % 2 === 0
              ? "#77ad55"
              : "#6b9f4b"
          );
  
          ctx.fillRect(x, y, CELL_W, CELL_H);
  
          ctx.strokeStyle = "rgba(24, 65, 38, 0.22)";
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, CELL_W, CELL_H);
  
          const plant = state.plants[row][col];
  
          if (plant) {
  
            const centerX = x + CELL_W / 2;
            const centerY = y + CELL_H / 2;
  
            if (plant.type === "sunflower") {
              drawSunflower(centerX, centerY);
            }
  
            if (plant.type === "peashooter") {
              drawPeashooter(centerX, centerY);
            }
  
            if (plant.type === "wallnut") {
              drawWallnut(centerX, centerY);
            }
          }
        }
      }
  
  
      // Soles disponibles en el tablero.
  
      state.suns.forEach(drawSun);
  
  
      // Proyectiles.
  
      state.bullets.forEach(bullet => {
  
        const x = BOARD_X + bullet.x * CELL_W;
        const y =
          BOARD_Y +
          bullet.row * CELL_H +
          CELL_H / 2 - 7;
  
        drawCircle(x, y, 7, "#4eac43");
        drawCircle(x - 2, y - 2, 2, "#c7f39e");
      });
  
  
      // Zombis.
  
      state.zombies.forEach(drawZombie);
  
  
      // Cursor de selección.
  
      const cursorX = BOARD_X + state.cursor.col * CELL_W;
      const cursorY = BOARD_Y + state.cursor.row * CELL_H;
  
      ctx.strokeStyle = "#ffe18a";
      ctx.lineWidth = 4;
      ctx.setLineDash([7, 5]);
  
      ctx.strokeRect(
        cursorX + 3,
        cursorY + 3,
        CELL_W - 6,
        CELL_H - 6
      );
  
      ctx.setLineDash([]);
  
      // Borde del jardín.
  
      ctx.strokeStyle = "#d4bd77";
      ctx.lineWidth = 5;
  
      ctx.strokeRect(
        BOARD_X - 3,
        BOARD_Y - 3,
        COLS * CELL_W + 6,
        ROWS * CELL_H + 6
      );
    }
  
  
    /* =================================================
       CLIC O TOQUE SOBRE EL TABLERO
       ================================================= */
  
    canvas.onclick = event => {
  
      if (!state || state.paused || state.ended) return;
  
      const rect = canvas.getBoundingClientRect();
  
      const x =
        (event.clientX - rect.left) *
        (canvas.width / rect.width);
  
      const y =
        (event.clientY - rect.top) *
        (canvas.height / rect.height);
  
  
      // Primero comprobar si se pulsó un sol.
  
      for (let i = state.suns.length - 1; i >= 0; i--) {
  
        const sun = state.suns[i];
  
        const distance = Math.hypot(
          x - sun.x,
          y - sun.y
        );
  
        if (distance < 26) {
          collectOneSun(i);
          return;
        }
      }
  
  
      // Si no fue un sol, comprobar la casilla.
  
      const col = Math.floor((x - BOARD_X) / CELL_W);
      const row = Math.floor((y - BOARD_Y) / CELL_H);
  
      if (
        row >= 0 &&
        row < ROWS &&
        col >= 0 &&
        col < COLS
      ) {
        state.cursor.row = row;
        state.cursor.col = col;
  
        placePlant();
      }
    };
  
  
    /* =================================================
       INICIALIZAR PARTIDA
       ================================================= */
  
    function initGame() {
  
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
  
      state = createGameState();
  
      result.hidden = true;
      pauseButton.textContent = "PAUSA";
  
      selectPlant("peashooter");
  
      setMessage(
        "Planta tus defensas. Recoge los soles y no dejes " +
        "que los zombis lleguen al otro lado."
      );
  
      updateHud();
      updateSeedButtons();
      draw();
  
      timer = setInterval(tick, 50);
  
      game.focus();
    }
  
  
    /* =================================================
       EVENTOS DE BOTONES
       ================================================= */
  
    startButton.onclick = () => {
  
      intro.hidden = true;
      game.hidden = false;
  
      initGame();
    };
  
  
    restartButton.onclick = () => {
      initGame();
    };
  
  
    pauseButton.onclick = () => {
      performAction("pause");
    };
  
  
    seedButtons.forEach(button => {
  
      button.onclick = () => {
        selectPlant(button.dataset.plant);
      };
  
    });
  
  
    controlButtons.forEach(button => {
  
      button.onclick = () => {
        performAction(button.dataset.action);
      };
  
    });
  
  
    /* =================================================
       TECLADO
       ================================================= */
  
    game.onkeydown = event => {
  
      const key = event.key.toLowerCase();
  
      const keyActions = {
        arrowup: "up",
        arrowdown: "down",
        arrowleft: "left",
        arrowright: "right",
  
        enter: "place",
        " ": "place",
        a: "place",
  
        backspace: "shovel",
        b: "shovel",
  
        x: "collect",
  
        q: "select-prev",
        e: "select-next",
  
        p: "pause",
        escape: "pause"
      };
  
      const action = keyActions[key];
  
      if (action) {
        event.preventDefault();
        performAction(action);
      }
    };
  
  }




  /* =====================================================
   DÍA 14 · RENDERIZAR MILU AWARDS
   ===================================================== */

function renderMiluAwardsGift(gift) {

  const section = document.getElementById("awards-gift");

  const intro = document.getElementById("awards-intro");
  const introTitle = document.getElementById("awards-intro-title");
  const introMessage = document.getElementById("awards-intro-message");
  const introNote = document.getElementById("awards-intro-note");
  const beginButton = document.getElementById("awards-begin");

  const ceremony = document.getElementById("awards-ceremony");
  const card = document.getElementById("awards-card");

  const category = document.getElementById("awards-category");
  const title = document.getElementById("awards-title");
  const subtitle = document.getElementById("awards-subtitle");
  const description = document.getElementById("awards-description");
  const detail = document.getElementById("awards-detail");
  const emblemText = document.getElementById("awards-emblem-text");

  const counter = document.getElementById("awards-counter");
  const progress = document.getElementById("awards-progress");
  const progressFill = document.getElementById("awards-progress-fill");

  const previousButton = document.getElementById("awards-previous");
  const nextButton = document.getElementById("awards-next");

  if (
    !section ||
    !intro ||
    !introTitle ||
    !introMessage ||
    !introNote ||
    !beginButton ||
    !ceremony ||
    !card ||
    !category ||
    !title ||
    !subtitle ||
    !description ||
    !detail ||
    !emblemText ||
    !counter ||
    !progress ||
    !progressFill ||
    !previousButton ||
    !nextButton ||
    !Array.isArray(gift.awards) ||
    gift.awards.length === 0
  ) {
    return;
  }

  let currentAward = 0;

  const totalAwards = gift.awards.length;

  // Reiniciar el módulo cada vez que se abre el regalo.

  intro.hidden = false;
  ceremony.hidden = true;

  card.classList.remove("is-grand");

  introTitle.textContent = gift.introTitle;
  introMessage.textContent = gift.introMessage;
  introNote.textContent = gift.introNote;


  /* =================================================
     MOSTRAR PREMIO
     ================================================= */

  function showAward(index) {

    const award = gift.awards[index];

    if (!award) return;

    currentAward = index;

    category.textContent = award.category;
    title.textContent = award.title;
    subtitle.textContent = award.subtitle;
    description.textContent = award.description;
    detail.textContent = award.detail;

    emblemText.textContent = award.grand ? "★" : "MA";

    card.classList.toggle("is-grand", Boolean(award.grand));

    counter.textContent =
      `${String(index + 1).padStart(2, "0")} / ${String(totalAwards).padStart(2, "0")}`;

    const percentage = ((index + 1) / totalAwards) * 100;

    progressFill.style.width = `${percentage}%`;

    progress.setAttribute("aria-valuenow", String(index + 1));

    previousButton.hidden = index === 0;

    nextButton.textContent =
      index === totalAwards - 1
        ? "Volver a ver los premios"
        : index === totalAwards - 2
          ? "Revelar reconocimiento especial"
          : "Siguiente premio";
  }


  /* =================================================
     COMENZAR CEREMONIA
     ================================================= */

  beginButton.onclick = () => {

    intro.hidden = true;
    ceremony.hidden = false;

    showAward(0);
  };


  /* =================================================
     PREMIO ANTERIOR
     ================================================= */

  previousButton.onclick = () => {

    if (currentAward > 0) {
      showAward(currentAward - 1);
    }
  };


  /* =================================================
     SIGUIENTE PREMIO
     ================================================= */

  nextButton.onclick = () => {

    if (currentAward < totalAwards - 1) {

      showAward(currentAward + 1);

    } else {

      // Al terminar, volver al primer reconocimiento.

      showAward(0);
    }
  };

}


/* =====================================================
   DÍA 15 · RENDERIZAR CAJITA DE GIRASOLES
   ===================================================== */

   function renderSunflowerBoxGift(gift) {

    const section = document.getElementById("sunflower-box-gift");
  
    const introTitle = document.getElementById("sunflower-box-intro-title");
    const introMessage = document.getElementById("sunflower-box-intro-message");
  
    const box = document.getElementById("sunflower-box");
    const openButton = document.getElementById("sunflower-box-open");
  
    const dedication = document.getElementById("sunflower-box-dedication");
    const dedicationText = document.getElementById("sunflower-box-dedication-text");
  
    if (
      !section ||
      !introTitle ||
      !introMessage ||
      !box ||
      !openButton ||
      !dedication ||
      !dedicationText
    ) {
      return;
    }
  
    // Reiniciar la animación al abrir nuevamente el regalo.
  
    box.classList.remove("is-opening");
    section.classList.remove("is-opened");
  
    dedication.hidden = true;
  
    introTitle.textContent = gift.introTitle;
    introMessage.textContent = gift.introMessage;
  
    dedicationText.textContent = gift.dedication;
    openButton.textContent = gift.buttonLabel;
  
    openButton.disabled = false;
  
    openButton.onclick = () => {
  
      if (box.classList.contains("is-opening")) return;
  
      openButton.disabled = true;
  
      box.classList.add("is-opening");
  
      section.classList.add("is-opened");
  
      box.setAttribute(
        "aria-label",
        "Caja de regalo abierta con tres girasoles"
      );
  
      // La dedicatoria aparece cuando el ramo termina de salir.
  
      window.setTimeout(() => {
  
        dedication.hidden = false;
        dedication.classList.remove("is-visible");
  
        // Reiniciar la transición de entrada.
        void dedication.offsetWidth;
  
        dedication.classList.add("is-visible");
  
      }, 1750);
  
    };
  
  }

/* =====================================================
   DÍA 16 · RENDERIZAR MAPA DE ESTRELLAS
   ===================================================== */

   function renderStarMapGift(gift) {

    const section = document.getElementById("star-map-gift");
  
    const introTitle = document.getElementById("star-map-intro-title");
    const introMessage = document.getElementById("star-map-intro-message");
  
    const reveal = document.getElementById("star-map-reveal");
    const button = document.getElementById("star-map-button");
  
    const dedicationText = document.getElementById("star-map-dedication-text");
  
    if (
      !section ||
      !introTitle ||
      !introMessage ||
      !reveal ||
      !button ||
      !dedicationText
    ) {
      return;
    }
  
    introTitle.textContent = gift.introTitle;
    introMessage.textContent = gift.introMessage;
  
    dedicationText.textContent = gift.dedication;
    button.textContent = gift.buttonLabel;
  
    reveal.hidden = true;
    reveal.classList.remove("is-visible");
  
    button.disabled = false;
  
    button.onclick = () => {
  
      if (!reveal.hidden) return;
  
      button.disabled = true;
  
      reveal.hidden = false;
  
      requestAnimationFrame(() => {
        reveal.classList.add("is-visible");
      });
  
      button.textContent = "Tu cielo, Milu";
  
    };
  
  }



  /* =====================================================
   DÍA 17 · RENDERIZAR LIBRETA DE SNOOPY
   ===================================================== */

function renderSnoopyNotebookGift(gift) {

  const section = document.getElementById("snoopy-notebook-gift");

  const introTitle = document.getElementById("snoopy-intro-title");
  const introMessage = document.getElementById("snoopy-intro-message");

  const scene = document.getElementById("snoopy-scene");

  const reveal = document.getElementById("snoopy-notebook-reveal");
  const notebookImage = document.getElementById("snoopy-notebook-image");

  const dedicationText = document.getElementById("snoopy-dedication-text");
  const button = document.getElementById("snoopy-notebook-button");

  if (
    !section ||
    !introTitle ||
    !introMessage ||
    !scene ||
    !reveal ||
    !notebookImage ||
    !dedicationText ||
    !button
  ) {
    return;
  }

  introTitle.textContent = gift.introTitle;
  introMessage.textContent = gift.introMessage;

  notebookImage.src = gift.image;
  notebookImage.alt = gift.imageAlt;

  dedicationText.textContent = gift.dedication;
  button.textContent = gift.buttonLabel;

  scene.classList.remove("is-active");

  reveal.hidden = true;
  reveal.classList.remove("is-visible");

  button.disabled = false;

  button.onclick = () => {

    if (scene.classList.contains("is-active")) return;

    button.disabled = true;

    scene.classList.add("is-active");

    button.textContent = "Snoopy está preparando algo...";

    // Después de la animación aparece la libreta.

    window.setTimeout(() => {

      reveal.hidden = false;

      requestAnimationFrame(() => {
        reveal.classList.add("is-visible");
      });

      button.textContent = "Un lugar para tus ideas";

    }, 2300);

  };

}

/* =====================================================
   RENDER · DÍA 18 · RECUERDO DE YUI
   ===================================================== */

function renderYuiMemoryGift(gift) {
  const section = document.getElementById("yui-memory-gift");
  const title = document.getElementById("yui-memory-title");
  const nickname = document.getElementById("yui-memory-nickname");
  const image = document.getElementById("yui-memory-image");
  const placeholder = document.getElementById("yui-memory-placeholder");
  const message = document.getElementById("yui-memory-message");
  const credit = document.getElementById("yui-memory-credit");

  if (
    !section ||
    !title ||
    !nickname ||
    !image ||
    !placeholder ||
    !message ||
    !credit
  ) {
    return;
  }

  title.textContent = gift.title;
  nickname.textContent = gift.nickname;
  message.textContent = gift.message;
  credit.textContent = gift.credit;

  // Mostrar el espacio reservado mientras carga la fotografía.
  image.hidden = true;
  placeholder.hidden = false;

  image.alt = gift.imageAlt || "Recuerdo de Milu y Yui";

  image.onload = () => {
    image.hidden = false;
    placeholder.hidden = true;
  };

  image.onerror = () => {
    image.hidden = true;
    placeholder.hidden = false;
  };

  // La ruta se encuentra configurada en gifts[17].
  if (gift.image) {
    image.src = gift.image;
  }

  section.hidden = false;
}


/* =====================================================
   RENDER · DÍA 19 · PEQUEÑOS PARÉNTESIS
   ===================================================== */

   function renderConversationCardsGift(gift) {
    const section = document.getElementById(
      "conversation-cards-gift"
    );
  
    const title = document.getElementById(
      "conversation-cards-title"
    );
  
    const intro = document.getElementById(
      "conversation-cards-intro"
    );
  
    const card = document.getElementById(
      "conversation-question-card"
    );
  
    const counter = document.getElementById(
      "conversation-question-counter"
    );
  
    const category = document.getElementById(
      "conversation-question-category"
    );
  
    const question = document.getElementById(
      "conversation-question-text"
    );
  
    const followUp = document.getElementById(
      "conversation-question-followup"
    );
  
    const followUpText = document.getElementById(
      "conversation-followup-text"
    );
  
    const button = document.getElementById(
      "conversation-next-question"
    );
  
    if (
      !section ||
      !title ||
      !intro ||
      !card ||
      !counter ||
      !category ||
      !question ||
      !followUp ||
      !followUpText ||
      !button
    ) {
      return;
    }
  
    title.textContent = gift.title;
    intro.textContent = gift.intro;
  
    let remainingQuestions = [...gift.questions];
    let drawnCount = 0;
  
    function drawQuestion() {
      if (remainingQuestions.length === 0) {
        remainingQuestions = [...gift.questions];
        drawnCount = 0;
      }
  
      const randomIndex = Math.floor(
        Math.random() * remainingQuestions.length
      );
  
      const selectedQuestion = remainingQuestions.splice(
        randomIndex,
        1
      )[0];
  
      drawnCount++;
  
      // Reiniciar animación de la tarjeta.
      card.classList.remove("is-changing");
      void card.offsetWidth;
      card.classList.add("is-changing");
  
      category.textContent = selectedQuestion.category;
  
      question.textContent = selectedQuestion.question;
  
      followUpText.textContent = selectedQuestion.followUp;
  
      followUp.hidden = false;
  
      counter.textContent =
        `${drawnCount} / ${gift.questions.length}`;
  
      button.textContent =
        remainingQuestions.length === 0
          ? "Volver a mezclar las preguntas"
          : "Sacar otra pregunta";
    }
  
    // Estado inicial.
    category.textContent = "A TU ELECCIÓN";
  
    question.textContent =
      "Saca una pregunta para comenzar.";
  
    followUp.hidden = true;
  
    counter.textContent =
      `0 / ${gift.questions.length}`;
  
    button.textContent = "Sacar la primera pregunta";
  
    button.onclick = drawQuestion;
  
    section.hidden = false;
  }



/* =====================================================
   RENDER · DÍA 20 · EL AHORCADO
   ===================================================== */

 
/* =====================================================
   RENDER · DÍA 20 · EL AHORCADO
   ===================================================== */

function renderMinionHangmanGift(gift) {

  const section = document.getElementById("minion-hangman-gift");
  const intro = document.getElementById("hangman-intro");
  const category = document.getElementById("hangman-category");
  const roundCounter = document.getElementById("hangman-round-counter");
  const clue = document.getElementById("hangman-clue");
  const word = document.getElementById("hangman-word");
  const keyboard = document.getElementById("hangman-keyboard");
  const errorsLabel = document.getElementById("hangman-errors");
  const figure = document.getElementById("hangman-figure");
  const result = document.getElementById("hangman-result");
  const resultTitle = document.getElementById("hangman-result-title");
  const resultMessage = document.getElementById("hangman-result-message");
  const nextButton = document.getElementById("hangman-next-button");
  const minion = document.getElementById("hangman-minion");
  const minionSpeech = document.getElementById("hangman-minion-speech");
  const audio = document.getElementById("hangman-papoi-audio");

  if (
    !section || !intro || !category || !roundCounter ||
    !clue || !word || !keyboard || !errorsLabel ||
    !figure || !result || !resultTitle || !resultMessage ||
    !nextButton || !minion || !minionSpeech || !audio
  ) {
    return;
  }

  intro.textContent = gift.intro;

  audio.pause();
  audio.currentTime = 0;
  audio.src = gift.audio || "";

  let currentRound = 0;
  let mistakes = 0;
  let guessedLetters = [];
  let gameFinished = false;
  let roundWon = false;
  let allCompleted = false;

  const alphabet = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  const maxMistakes = 6;

  function normalizeLetter(letter) {
    return letter.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function renderWord() {

    const answer = gift.questions[currentRound].answer;

    word.replaceChildren();

    [...answer].forEach(letter => {

      const slot = document.createElement("span");

      slot.className = "hangman-letter";

      if (letter === " ") {

        slot.classList.add("hangman-space");
        slot.textContent = "\u00A0";

      } else if (
        guessedLetters.includes(normalizeLetter(letter)) ||
        gameFinished
      ) {

        slot.textContent = letter;
        slot.classList.add("is-revealed");

      } else {

        slot.textContent = "";

      }

      word.appendChild(slot);

    });

  }

  function renderKeyboard() {

    keyboard.replaceChildren();

    [...alphabet].forEach(letter => {

      const button = document.createElement("button");

      button.type = "button";
      button.className = "hangman-key";
      button.textContent = letter;

      if (guessedLetters.includes(letter)) {
        button.disabled = true;
        button.classList.add("is-used");
      }

      button.addEventListener("click", () => {
        guessLetter(letter);
      });

      keyboard.appendChild(button);

    });

  }

  function updateFigure() {

    errorsLabel.textContent = `${mistakes} / ${maxMistakes}`;

    figure.className = "hangman-figure";

    for (let i = 1; i <= mistakes; i++) {
      figure.classList.add(`mistake-${i}`);
    }

  }

  function updateMinion(state) {

    minion.classList.remove(
      "is-happy",
      "is-sad",
      "is-celebrating"
    );

    if (state) {
      minion.classList.add(state);
    }

    if (state === "is-happy") {
      minionSpeech.textContent = "¡Bello!";
    } else if (state === "is-sad") {
      minionSpeech.textContent = "¡Banana!";
    } else if (state === "is-celebrating") {
      minionSpeech.textContent = "¡PAPOI!";
    } else {
      minionSpeech.textContent = "¡Vamos!";
    }

  }

  function showResult(won) {

    gameFinished = true;
    roundWon = won;

    const question = gift.questions[currentRound];

    result.hidden = false;

    keyboard.querySelectorAll("button").forEach(button => {
      button.disabled = true;
    });

    renderWord();

    if (won) {

      resultTitle.textContent = "¡Lo lograste!";

      resultMessage.textContent =
        question.reveal + " " + question.reaction;

      if (question.minion) {

        updateMinion("is-celebrating");

        if (audio.src) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
        }

      } else {

        updateMinion("is-happy");

      }

      nextButton.textContent =
        currentRound === gift.questions.length - 1
          ? "Ver resultado final"
          : "Siguiente ronda";

    } else {

      resultTitle.textContent = "¡Ups! Esta vez no se pudo";

      resultMessage.textContent =
        `La respuesta era ${question.answer}. ` +
        question.reveal;

      updateMinion("is-sad");

      nextButton.textContent = "Intentar otra vez";

    }

  }

  function guessLetter(letter) {

    if (gameFinished || guessedLetters.includes(letter)) {
      return;
    }

    guessedLetters.push(letter);

    const answer = gift.questions[currentRound].answer;

    const matches = [...answer].some(character => {
      return character !== " " &&
        normalizeLetter(character) === letter;
    });

    if (matches) {

      updateMinion("is-happy");

    } else {

      mistakes++;

      updateFigure();

      if (mistakes >= maxMistakes) {
        showResult(false);
        return;
      }

    }

    renderWord();
    renderKeyboard();

    const completed = [...answer]
      .filter(character => character !== " ")
      .every(character => {
        return guessedLetters.includes(normalizeLetter(character));
      });

    if (completed) {
      showResult(true);
    }

  }

  function startRound() {

    mistakes = 0;
    guessedLetters = [];
    gameFinished = false;
    roundWon = false;
    allCompleted = false;

    const question = gift.questions[currentRound];

    category.textContent = question.category;

    roundCounter.textContent =
      `${currentRound + 1} / ${gift.questions.length}`;

    clue.textContent = question.clue;

    result.hidden = true;

    updateFigure();
    updateMinion("");

    renderWord();
    renderKeyboard();

    nextButton.textContent = "Continuar";

  }

  function showFinalResult() {

    gameFinished = true;
    allCompleted = true;

    category.textContent = "¡MISIÓN COMPLETADA!";

    roundCounter.textContent =
      `${gift.questions.length} / ${gift.questions.length}`;

    clue.textContent =
      "Has superado todas las rondas.";

    result.hidden = false;

    resultTitle.textContent = "¡PAPOI!";

    resultMessage.textContent =
      "¡Cinco rondas superadas! " +
      "Eres bastante buena adivinando.";

    nextButton.textContent = "Volver a jugar";

    keyboard.querySelectorAll("button").forEach(button => {
      button.disabled = true;
    });

    updateMinion("is-celebrating");

  }

  nextButton.onclick = () => {

    if (!gameFinished) {
      return;
    }

    if (allCompleted) {

      currentRound = 0;

      startRound();

      return;

    }

    if (!roundWon) {

      startRound();

      return;

    }

    if (currentRound < gift.questions.length - 1) {

      currentRound++;

      startRound();

      return;

    }

    showFinalResult();

  };

  section.hidden = false;

  currentRound = 0;

  startRound();

}

  
  




/* =====================================================
   RENDER · DÍA 21 · VALE PARA EL CINE
   ===================================================== */

   function renderCinemaVoucherGift(gift) {

    const section = document.getElementById("cinema-voucher-gift");
    const intro = document.getElementById("cinema-voucher-intro");
    const ticket = document.getElementById("cinema-voucher-ticket");
    const button = document.getElementById("cinema-voucher-button");
    const message = document.getElementById("cinema-voucher-message");
    const messageText = document.getElementById("cinema-voucher-text");
    const postscript = document.getElementById("cinema-voucher-postscript");
  
    if (
      !section || !intro || !ticket || !button ||
      !message || !messageText || !postscript
    ) {
      return;
    }
  
    intro.textContent = gift.intro;
    messageText.textContent = gift.message;
    postscript.textContent = gift.postscript;
    button.textContent = gift.button;
  
    ticket.classList.remove("is-open");
    message.hidden = true;
    button.disabled = false;
  
    button.onclick = () => {
  
      ticket.classList.add("is-open");
      message.hidden = false;
      button.textContent = "¡Entrada desbloqueada!";
      button.disabled = true;
  
    };
  
    section.hidden = false;
  
  }









  /* =====================================================
   RENDER · DÍA 22 · LABORATORIO DE PENSAMIENTO HUMANO
   ===================================================== */

function renderThoughtLabGift(gift) {

  const section = document.getElementById("thought-lab-gift");
  const title = document.getElementById("thought-lab-title");
  const intro = document.getElementById("thought-lab-intro");
  const stage = document.getElementById("thought-lab-stage");
  const stepLabel = document.getElementById("thought-lab-step-label");
  const stepPercent = document.getElementById("thought-lab-step-percent");
  const progressFill = document.getElementById("thought-lab-progress-fill");

  if (
    !section || !title || !intro || !stage ||
    !stepLabel || !stepPercent || !progressFill
  ) {
    return;
  }

  if (section._thoughtLabTimer) {
    clearTimeout(section._thoughtLabTimer);
  }

  section.dataset.session =
    String((Number(section.dataset.session) || 0) + 1);

  const sessionId = section.dataset.session;

  title.textContent = gift.title;
  intro.textContent = gift.intro;

  let currentStage = 0;

  function createElement(tag, className, content) {

    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (content !== undefined) {
      element.textContent = content;
    }

    return element;

  }

  function createButton(label, callback) {

    const button = createElement(
      "button",
      "thought-lab-button",
      label
    );

    button.type = "button";
    button.addEventListener("click", callback);

    return button;

  }

  function updateProgress() {

    const percentage = currentStage >= 3
      ? 100
      : Math.round(((currentStage + 1) / 3) * 100);

    stepLabel.textContent = currentStage >= 3
      ? "EXPERIMENTO COMPLETADO"
      : `EXPERIMENTO ${currentStage + 1} DE 3`;

    stepPercent.textContent = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;

  }

  function showFeedback(message, detail, buttonLabel, callback) {

    const feedback = createElement(
      "div",
      "thought-lab-feedback"
    );

    feedback.appendChild(
      createElement("h4", "", message)
    );

    feedback.appendChild(
      createElement("p", "", detail)
    );

    if (buttonLabel && callback) {
      feedback.appendChild(
        createButton(buttonLabel, callback)
      );
    }

    stage.appendChild(feedback);

  }

  function continueStage() {

    currentStage++;
    renderStage();

  }

  /* =====================================================
     EXPERIMENTO 1 · PERCEPCIÓN VISUAL
     ===================================================== */

  function renderPerception() {

    const card = createElement(
      "div",
      "thought-lab-card"
    );

    card.appendChild(
      createElement("span", "thought-lab-number", "01 / PERCEPCIÓN")
    );

    card.appendChild(
      createElement("h3", "", "¿Cuál de los dos círculos centrales es más grande?")
    );

    card.appendChild(
      createElement(
        "p",
        "thought-lab-description",
        "Observa ambas figuras antes de responder. No te apresures."
      )
    );

    const illusion = createElement(
      "div",
      "thought-illusion"
    );

    function createIllusionSide(label, contextClass) {

      const side = createElement(
        "div",
        `thought-illusion-side ${contextClass}`
      );

      const center = createElement(
        "div",
        "thought-illusion-center"
      );

      for (let i = 0; i < 6; i++) {

        side.appendChild(
          createElement("span", "thought-orbit-dot")
        );

      }

      side.appendChild(center);

      side.appendChild(
        createElement("span", "thought-illusion-label", label)
      );

      return side;

    }

    illusion.appendChild(
      createIllusionSide("IZQUIERDA", "is-small-context")
    );

    illusion.appendChild(
      createIllusionSide("DERECHA", "is-large-context")
    );

    card.appendChild(illusion);

    const choices = createElement(
      "div",
      "thought-lab-choices"
    );

    const leftButton = createButton("El de la izquierda", () => {
      answerPerception("left");
    });

    const rightButton = createButton("El de la derecha", () => {
      answerPerception("right");
    });

    choices.appendChild(leftButton);
    choices.appendChild(rightButton);

    card.appendChild(choices);

    function answerPerception(answer) {

      leftButton.disabled = true;
      rightButton.disabled = true;

      const detail = answer === "left"
        ? "¡Esa era tu impresión! Pero aquí viene lo curioso: ambos círculos centrales tienen exactamente el mismo tamaño."
        : "¡Buena observación! En realidad, ambos círculos centrales tienen exactamente el mismo tamaño.";

      showFeedback(
        "¡La percepción nos puede engañar!",
        detail + " Los círculos que los rodean modifican cómo interpretamos su tamaño. Es una ilusión conocida como efecto Ebbinghaus.",
        "Siguiente experimento",
        continueStage
      );

    }

    stage.appendChild(card);

  }

  /* =====================================================
     EXPERIMENTO 2 · ATENCIÓN SELECTIVA
     ===================================================== */

  function renderAttention() {

    const card = createElement(
      "div",
      "thought-lab-card"
    );

    card.appendChild(
      createElement("span", "thought-lab-number", "02 / ATENCIÓN")
    );

    card.appendChild(
      createElement("h3", "", "¿De qué color está escrita esta palabra?")
    );

    card.appendChild(
      createElement(
        "p",
        "thought-lab-description",
        "No leas lo que dice. Concéntrate en el color de las letras."
      )
    );

    card.appendChild(
      createElement(
        "div",
        "thought-stroop-word",
        "AZUL"
      )
    );

    const choices = createElement(
      "div",
      "thought-lab-choices thought-color-choices"
    );

    const options = [
      { label: "Azul", value: "AZUL" },
      { label: "Rojo", value: "ROJO" },
      { label: "Verde", value: "VERDE" },
      { label: "Naranja", value: "NARANJA" }
    ];

    options.forEach(option => {

      const button = createButton(option.label, () => {

        choices.querySelectorAll("button").forEach(item => {
          item.disabled = true;
        });

        const correct = option.value === "NARANJA";

        if (correct) {

          showFeedback(
            "¡Bien observado!",
            "La palabra decía AZUL, pero estaba escrita en color naranja. Este conflicto entre lo que leemos y lo que vemos se conoce como efecto Stroop.",
            "Siguiente experimento",
            continueStage
          );

        } else {

          showFeedback(
            "¡Te ganó la palabra!",
            "Es normal. Nuestro cerebro tiende a leer automáticamente, incluso cuando la tarea consiste en prestar atención al color. Ese conflicto es precisamente lo que estudia el efecto Stroop.",
            "Siguiente experimento",
            continueStage
          );

        }

      });

      choices.appendChild(button);

    });

    card.appendChild(choices);

    stage.appendChild(card);

  }

  /* =====================================================
     EXPERIMENTO 3 · MEMORIA VISUAL
     ===================================================== */

  function renderMemory() {

    const card = createElement(
      "div",
      "thought-lab-card"
    );

    card.appendChild(
      createElement("span", "thought-lab-number", "03 / MEMORIA VISUAL")
    );

    card.appendChild(
      createElement("h3", "", "¿Puedes recordar el patrón?")
    );

    card.appendChild(
      createElement(
        "p",
        "thought-lab-description",
        "Observa las cuatro casillas iluminadas. Tendrás unos segundos para memorizarlas."
      )
    );

    const memoryGrid = createElement(
      "div",
      "thought-memory-grid"
    );

    const pattern = [0, 2, 4, 6];
    const selected = [];

    const cells = [];

    let memoryActive = false;
    let memoryFinished = false;

    for (let i = 0; i < 9; i++) {

      const cell = createButton("", () => {

        if (!memoryActive || memoryFinished) {
          return;
        }

        if (selected.includes(i)) {

          selected.splice(selected.indexOf(i), 1);
          cell.classList.remove("is-selected");

        } else if (selected.length < pattern.length) {

          selected.push(i);
          cell.classList.add("is-selected");

        }

        if (selected.length === pattern.length) {

          memoryActive = false;
          memoryFinished = true;

          const correct = pattern.every(position => {
            return selected.includes(position);
          });

          if (correct) {

            showFeedback(
              "¡Muy bien, Milu!",
              "Recordaste las cuatro posiciones. La memoria visual nos permite retener y recuperar información que hemos observado.",
              "Terminar laboratorio",
              showFinalResult
            );

          } else {

            showFeedback(
              "¡Casi lo tienes!",
              "No pasa nada, la memoria también se entrena. Puedes volver a observar el patrón e intentarlo otra vez.",
              "Volver a intentarlo",
              renderMemory
            );

          }

        }

      });

      cell.classList.add("thought-memory-cell");

      cells.push(cell);
      memoryGrid.appendChild(cell);

    }

    card.appendChild(memoryGrid);

    const memoryStatus = createElement(
      "p",
      "thought-memory-status",
      "Memoriza las posiciones..."
    );

    card.appendChild(memoryStatus);

    stage.appendChild(card);

    pattern.forEach(position => {
      cells[position].classList.add("is-preview");
    });

    section._thoughtLabTimer = setTimeout(() => {

      if (
        section.hidden ||
        section.dataset.session !== sessionId
      ) {
        return;
      }

      pattern.forEach(position => {
        cells[position].classList.remove("is-preview");
      });

      memoryActive = true;

      memoryStatus.textContent =
        "Ahora selecciona las cuatro posiciones que recuerdes.";

    }, 2500);

  }

  /* =====================================================
     RESULTADO FINAL
     ===================================================== */

  function showFinalResult() {

    if (section._thoughtLabTimer) {
      clearTimeout(section._thoughtLabTimer);
      section._thoughtLabTimer = null;
    }

    currentStage = 3;
    updateProgress();

    stage.replaceChildren();

    const card = createElement(
      "div",
      "thought-lab-card thought-lab-final"
    );

    card.appendChild(
      createElement("span", "thought-lab-number", "FIN DEL EXPERIMENTO")
    );

    card.appendChild(
      createElement("h3", "", gift.finalTitle)
    );

    card.appendChild(
      createElement("p", "", gift.finalMessage)
    );

    card.appendChild(
      createElement(
        "div",
        "thought-lab-neuroplasticity"
      )
    );

    const neuroTitle = createElement(
      "h4",
      "",
      "Un último dato: neuroplasticidad"
    );

    const neuroText = createElement(
      "p",
      "",
      "Es la capacidad que tiene nuestro sistema nervioso para cambiar y adaptarse a partir de la experiencia y el aprendizaje."
    );

    card.lastElementChild.appendChild(neuroTitle);
    card.lastElementChild.appendChild(neuroText);

    card.appendChild(
      createButton("Volver a jugar", () => {
        currentStage = 0;
        renderStage();
      })
    );

    stage.appendChild(card);

  }

  /* =====================================================
     CONTROL DE EXPERIMENTOS
     ===================================================== */

  function renderStage() {

    if (section._thoughtLabTimer) {
      clearTimeout(section._thoughtLabTimer);
      section._thoughtLabTimer = null;
    }

    updateProgress();

    stage.replaceChildren();

    if (currentStage === 0) {
      renderPerception();
    } else if (currentStage === 1) {
      renderAttention();
    } else if (currentStage === 2) {
      renderMemory();
    } else {
      showFinalResult();
    }

  }

  section.hidden = false;

  currentStage = 0;

  renderStage();

}



/* =====================================================
   DÍA 23 · CAJITA DE PLANES PENDIENTES
   ===================================================== */

   function renderFuturePlansGift(gift) {

    const section = document.getElementById("future-plans-gift");
  
    if (!section) {
      console.error("No se encontró el módulo future-plans-gift.");
      return;
    }
  
    // IMPORTANTE: mostrar el módulo al abrir el regalo.
    section.hidden = false;
  
    const heading = section.querySelector("#future-plans-heading");
    const intro = section.querySelector("#future-plans-intro");
  
    const list = section.querySelector("#future-plans-list");
  
    const progress = section.querySelector("#future-plans-progress");
  
    const detail = section.querySelector("#future-plan-detail");
    const detailNumber = section.querySelector("#future-plan-number");
    const detailTitle = section.querySelector("#future-plan-title");
    const detailDescription = section.querySelector("#future-plan-description");
  
    const closing = section.querySelector("#future-plans-closing");
    const closingTitle = section.querySelector("#future-plans-closing-title");
    const closingMessage = section.querySelector("#future-plans-closing-message");
  
    const plans = Array.isArray(gift.plans) ? gift.plans : [];
  
    const openedPlans = new Set();
    const planButtons = [];
  
    heading.textContent = gift.introTitle || "";
    intro.textContent = gift.intro || "";
  
    closingTitle.textContent = gift.closingTitle || "";
    closingMessage.textContent = gift.closingMessage || "";
  
    list.replaceChildren();
  
    detail.hidden = true;
    closing.hidden = true;
  
    detailNumber.textContent = "";
    detailTitle.textContent = "";
    detailDescription.textContent = "";
  
    progress.textContent =
      `0 de ${plans.length} planes descubiertos. Elige un papelito.`;
  
    plans.forEach((plan, index) => {
  
      const button = document.createElement("button");
  
      button.type = "button";
      button.className = "future-plan-note";
  
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-controls", "future-plan-detail");
  
      button.setAttribute(
        "aria-label",
        `Abrir plan ${index + 1}: ${plan.title}`
      );
  
      const number = document.createElement("span");
  
      number.className = "future-plan-number";
      number.textContent = String(index + 1).padStart(2, "0");
  
      const copy = document.createElement("span");
  
      copy.className = "future-plan-copy";
  
      const title = document.createElement("span");
  
      title.className = "future-plan-note-title";
      title.textContent = plan.title;
  
      const subtitle = document.createElement("span");
  
      subtitle.className = "future-plan-note-subtitle";
      subtitle.textContent = plan.subtitle || "";
  
      copy.appendChild(title);
      copy.appendChild(subtitle);
  
      const marker = document.createElement("span");
  
      marker.className = "future-plan-marker";
      marker.textContent = "+";
  
      button.appendChild(number);
      button.appendChild(copy);
      button.appendChild(marker);
  
      button.addEventListener("click", () => {
  
        planButtons.forEach(planButton => {
  
          planButton.classList.remove("is-active");
          planButton.setAttribute("aria-expanded", "false");
  
        });
  
        button.classList.add("is-active");
        button.setAttribute("aria-expanded", "true");
  
        marker.textContent = "✓";
  
        openedPlans.add(index);
  
        detailNumber.textContent =
          `PLAN ${String(index + 1).padStart(2, "0")}`;
  
        detailTitle.textContent = plan.title;
        detailDescription.textContent = plan.description;
  
        detail.hidden = false;
  
        progress.textContent =
          `${openedPlans.size} de ${plans.length} planes descubiertos.`;
  
        if (openedPlans.size === plans.length) {
  
          closing.hidden = false;
  
          progress.textContent =
            "Los cuatro planes ya salieron de la cajita.";
  
        }
  
      });
  
      planButtons.push(button);
  
      list.appendChild(button);
  
    });
  
  }
/* =====================================================
   DÍA 24 · DETALLE DE INCIENSOS
   ===================================================== */

   function renderIncenseGift(gift) {

    const section = document.getElementById("incense-gift");
  
    if (!section) {
      console.error("No se encontró la sección incense-gift.");
      return;
    }
  
    const heading = document.getElementById("incense-heading");
    const intro = document.getElementById("incense-intro");
  
    const imageOne = document.getElementById("incense-image-one");
    const imageTwo = document.getElementById("incense-image-two");
  
    const message = document.getElementById("incense-message");
    const signature = document.getElementById("incense-signature");
  
    if (
      !heading ||
      !intro ||
      !imageOne ||
      !imageTwo ||
      !message ||
      !signature
    ) {
      console.error("Faltan elementos HTML del regalo de incienso.");
      return;
    }
  
    // Mostrar el módulo.
    section.hidden = false;
  
    // Cargar el contenido.
    heading.textContent = gift.title || "";
    intro.textContent = gift.intro || "";
  
    imageOne.src = gift.imageOne || "";
    imageOne.alt = gift.imageOneAlt || "Primer incienso";
  
    imageTwo.src = gift.imageTwo || "";
    imageTwo.alt = gift.imageTwoAlt || "Segundo incienso";
  
    message.textContent = gift.message || "";
    signature.textContent = gift.signature || "";
  
  }


/* =====================================================
   DÍA 25 · CIERRE NAVIDEÑO PARA MILU
   ===================================================== */

   function renderChristmasFinaleGift(gift) {

    const section = document.getElementById("christmas-finale-gift");
  
    if (!section) {
      console.error("No se encontró christmas-finale-gift.");
      return;
    }
  
    const greeting = document.getElementById("christmas-final-greeting");
    const paragraphs = document.getElementById("christmas-final-paragraphs");
    const signature = document.getElementById("christmas-final-signature");
  
    const image = document.getElementById("christmas-final-image");
    const caption = document.getElementById("christmas-final-caption");
  
    const postscript = document.getElementById("christmas-final-postscript");
  
    const moreButton = document.getElementById("christmas-one-more");
  
    const clueDialog = document.getElementById("christmas-final-clue");
  
    const closeButton = document.getElementById(
      "christmas-final-clue-close"
    );
  
    const returnButton = document.getElementById(
      "christmas-final-clue-return"
    );
  
  
    // Validar todos los elementos necesarios.
  
    if (
      !greeting ||
      !paragraphs ||
      !signature ||
      !image ||
      !caption ||
      !postscript ||
      !moreButton ||
      !clueDialog ||
      !closeButton ||
      !returnButton
    ) {
      console.error("Faltan elementos HTML del cierre navideño.");
      return;
    }
  
  
    // Mostrar el módulo.
  
    section.hidden = false;
  
  
    // Evitar que el modal de la pista quede abierto
    // al volver a abrir el regalo.
  
    if (clueDialog.open) {
      clueDialog.close();
    }
  
  
    // Cargar el saludo.
  
    greeting.textContent =
      gift.greeting || "Milu, feliz Navidad:";
  
  
    // Construir los párrafos de la carta.
  
    paragraphs.replaceChildren();
  
    const letterParagraphs = Array.isArray(gift.paragraphs)
      ? gift.paragraphs
      : [];
  
    letterParagraphs.forEach(text => {
  
      const paragraph = document.createElement("p");
  
      paragraph.textContent = text;
  
      paragraphs.appendChild(paragraph);
  
    });
  
  
    // Cargar la firma.
  
    signature.textContent =
      gift.signature || "Te quiero, Milu.";
  
  
    // Cargar fotografía.
  
    image.src = gift.image || "./img/dia25-snoopy.jpg";
  
    image.alt =
      gift.imageAlt || "El Snoopy que preparé para ti";
  
    caption.textContent =
      gift.imageCaption || "Uno para ti y otro para mí.";
  
  
    // Cargar posdata.
  
    postscript.textContent = gift.postscript || "";
  
  
    // Texto del botón.
  
    moreButton.textContent =
      gift.buttonLabel || "And one more thing…";
  
  
    /*
      Los eventos se registran una sola vez.
      Así evitamos duplicarlos cada vez que se
      vuelve a abrir el día 25.
    */
  
    if (moreButton.dataset.eventsBound !== "true") {
  
      // Abrir modal de la pista.
  
      moreButton.addEventListener("click", () => {
  
        if (!clueDialog.open) {
          clueDialog.showModal();
        }
  
        closeButton.focus();
  
      });
  
  
      // Cerrar desde la X.
  
      closeButton.addEventListener("click", () => {
  
        clueDialog.close();
  
      });
  
  
      // Cerrar desde el botón inferior.
  
      returnButton.addEventListener("click", () => {
  
        clueDialog.close();
  
      });
  
  
      // Cerrar al pulsar el fondo del modal.
  
      clueDialog.addEventListener("click", event => {
  
        if (event.target === clueDialog) {
          clueDialog.close();
        }
  
      });
  
  
      moreButton.dataset.eventsBound = "true";
  
    }
  
  }









/* =====================================================
   SOBRE MISTERIOSO · REGALO ADICIONAL
   ===================================================== */

   (() => {

    const trigger = document.getElementById(
      "secret-envelope-trigger"
    );
  
    const dialog = document.getElementById(
      "secret-envelope-modal"
    );
  
    const closeButton = document.getElementById(
      "secret-envelope-close"
    );
  
    const revealContent = document.getElementById(
      "secret-envelope-reveal"
    );
  
    if (
      !trigger ||
      !dialog ||
      !closeButton ||
      !revealContent
    ) {
      console.error(
        "No se encontraron los elementos del sobre misterioso."
      );
      return;
    }
  
    let revealTimer = null;
  
  
    function openSecretEnvelope() {
  
      if (dialog.open) return;
  
      window.clearTimeout(revealTimer);
      revealTimer = null;
  
      // Reiniciar el estado visual.
  
      revealContent.hidden = true;
  
      dialog.classList.remove(
        "is-opening",
        "is-revealed"
      );
  
      trigger.setAttribute("aria-expanded", "true");
  
      // Abrir el modal.
  
      dialog.showModal();
  
      document.body.classList.add("modal-open");
  
      // Reiniciar la animación en cada apertura.
  
      void dialog.offsetWidth;
  
      window.requestAnimationFrame(() => {
  
        if (!dialog.open) return;
  
        dialog.classList.add("is-opening");
  
      });
  
      // Mostrar el contenido cuando termine la apertura.
  
      const prefersReducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
      const animationDelay = prefersReducedMotion
        ? 0
        : 950;
  
      revealTimer = window.setTimeout(() => {
  
        if (!dialog.open) return;
  
        revealContent.hidden = false;
  
        dialog.classList.add("is-revealed");
  
        revealTimer = null;
  
      }, animationDelay);
  
    }
  
  
    function closeSecretEnvelope() {
  
      if (dialog.open) {
        dialog.close();
      }
  
    }
  
  
    // Abrir desde la palabra "sobre" del pie de página.
  
    trigger.addEventListener(
      "click",
      openSecretEnvelope
    );
  
  
    // Cerrar con el botón X.
  
    closeButton.addEventListener(
      "click",
      closeSecretEnvelope
    );
  
  
    // Cerrar al pulsar fuera del contenido.
  
    dialog.addEventListener("click", event => {
  
      if (event.target === dialog) {
        closeSecretEnvelope();
      }
  
    });
  
  
    // Restablecer el estado al cerrar el modal,
    // también cuando se utiliza la tecla Escape.
  
    dialog.addEventListener("close", () => {
  
      window.clearTimeout(revealTimer);
      revealTimer = null;
  
      dialog.classList.remove(
        "is-opening",
        "is-revealed"
      );
  
      revealContent.hidden = true;
  
      trigger.setAttribute("aria-expanded", "false");
  
      document.body.classList.remove("modal-open");
  
    });
  
  })();
