
/* =====================================
   VEGAS ROYALE - CONFIGURACIÓN
===================================== */

const CONFIG = {
    nombre: "Cumple de Naty",

    // Completar cuando tengas los enlaces definitivos.
    mapsUrl: "https://maps.app.goo.gl/mSw7CNjaHkSzhNGD8",
    rsvpUrl: "https://wa.me/56984510744?text=Quiero%20confirmar%20mi%20asistencia%20a%20tu%20cumplea%C3%B1os%F0%9F%8E%B0",

    // 16 de diciembre de 2026 a las 22:00
    // Final provisional: 17 de diciembre a la 01:00.
    calendarStart: "20261213T010000Z",
    calendarEnd: "20261213T040000Z"
};


/* =====================================
   ELEMENTOS
===================================== */

const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");
const enterButton = document.getElementById("enterButton");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");

const spinButton = document.getElementById("spinButton");
const rouletteWheel = document.getElementById("rouletteWheel");
const rouletteResult = document.getElementById("rouletteResult");

const slotButton = document.getElementById("slotButton");
const slotResult = document.getElementById("slotResult");
const slotNumbers = document.querySelectorAll(".slot-number");

const mapsButton = document.getElementById("mapsButton");
const rsvpButton = document.getElementById("rsvpButton");
const calendarButton = document.getElementById("calendarButton");


/* =====================================
   ENTRAR AL CASINO
===================================== */

enterButton.addEventListener("click", () => {
    welcome.classList.add("hide-welcome");
    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    playMusic();
});


/* =====================================
   MÚSICA
===================================== */

async function playMusic() {
    try {
        await backgroundMusic.play();

        musicButton.classList.add("playing");
        musicIcon.textContent = "♫";
        musicButton.setAttribute("aria-label", "Pausar música");

    } catch (error) {
        console.warn("No se pudo iniciar la música:", error);
        musicIcon.textContent = "▶";
    }
}

function pauseMusic() {
    backgroundMusic.pause();

    musicButton.classList.remove("playing");
    musicIcon.textContent = "▶";
    musicButton.setAttribute("aria-label", "Reproducir música");
}

musicButton.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        await playMusic();
    } else {
        pauseMusic();
    }
});

backgroundMusic.addEventListener("ended", () => {
    musicButton.classList.remove("playing");
});


/* =====================================
   RULETA
===================================== */

let rouletteRotation = 0;
let rouletteSpinning = false;

const rouletteMessages = [
    "¡La suerte está de tu lado!",
    "¡Una noche de grandes apuestas!",
    "¡El destino te sonríe!",
    "¡La mesa te está esperando!",
    "¡Hoy puede ser tu gran noche!",
    "¡Que comience la celebración!"
];

spinButton.addEventListener("click", () => {
    if (rouletteSpinning) return;

    rouletteSpinning = true;
    spinButton.disabled = true;
    rouletteResult.textContent = "LA RULETA ESTÁ GIRANDO...";

    const extraRotation = 360 * (5 + Math.floor(Math.random() * 5));
    const randomAngle = Math.floor(Math.random() * 360);

    rouletteRotation += extraRotation + randomAngle;

    rouletteWheel.style.transform =
        `rotate(${rouletteRotation}deg)`;

    setTimeout(() => {
        const message = rouletteMessages[
            Math.floor(Math.random() * rouletteMessages.length)
        ];

        rouletteResult.textContent = message;
        rouletteSpinning = false;
        spinButton.disabled = false;

    }, 4200);
});


/* =====================================
   TRAGAMONEDAS - JACKPOT 777
===================================== */

let slotPlaying = false;

slotButton.addEventListener("click", () => {
    if (slotPlaying) return;

    slotPlaying = true;
    slotButton.disabled = true;

    slotResult.classList.remove("winner");
    slotResult.textContent = "¡GIRANDO...!";

    // Animación de números girando.
    slotNumbers.forEach((number, index) => {
        number.textContent = Math.floor(Math.random() * 10);

        number.animate(
            [
                {
                    transform: "translateY(-15px)",
                    opacity: 0.3
                },
                {
                    transform: "translateY(0)",
                    opacity: 1
                }
            ],
            {
                duration: 400 + index * 250,
                iterations: 5,
                easing: "ease-in-out"
            }
        );
    });

    // Revelar los tres sietes uno por uno.
    setTimeout(() => {
        slotNumbers.forEach((number, index) => {
            setTimeout(() => {
                number.textContent = "7";
            }, index * 450);
        });
    }, 1200);

    // Jackpot final.
    setTimeout(() => {
        slotNumbers.forEach(number => {
            number.textContent = "7";
        });

        slotResult.textContent = "✦ ¡JACKPOT! ¡GANASTE! ✦";
        slotResult.classList.add("winner");

        slotButton.disabled = false;
        slotPlaying = false;

    }, 3000);
});


/* =====================================
   GOOGLE MAPS
===================================== */

mapsButton.addEventListener("click", () => {
    if (CONFIG.mapsUrl.trim() !== "") {
        window.open(CONFIG.mapsUrl, "_blank", "noopener,noreferrer");
    } else {
        alert("La ubicación será compartida próximamente. ¡Mantente atento!");
    }
});


/* =====================================
   CONFIRMACIÓN DE ASISTENCIA
===================================== */

rsvpButton.addEventListener("click", () => {
    if (CONFIG.rsvpUrl.trim() !== "") {
        window.open(CONFIG.rsvpUrl, "_blank", "noopener,noreferrer");
    } else {
        alert("Pronto estará disponible el enlace para confirmar tu asistencia.");
    }
});


/* =====================================
   AGREGAR A GOOGLE CALENDAR
===================================== */

calendarButton.addEventListener("click", () => {
    const title = `Casino Night - ${CONFIG.nombre}`;

    const details = [
        "Celebración de cumpleaños.",
        "Dress code: Elegante / Mafioso.",
        "¡Te esperamos para una noche inolvidable!"
    ].join("\n");

    const location = "Dirección por confirmar";

    const calendarUrl = new URL(
        "https://calendar.google.com/calendar/render"
    );

    calendarUrl.searchParams.set("action", "TEMPLATE");
    calendarUrl.searchParams.set("text", title);
    calendarUrl.searchParams.set(
        "dates",
        `${CONFIG.calendarStart}/${CONFIG.calendarEnd}`
    );
    calendarUrl.searchParams.set("details", details);
    calendarUrl.searchParams.set("location", location);

    window.open(
        calendarUrl.toString(),
        "_blank",
        "noopener,noreferrer"
    );
});


/* =====================================
   INICIALIZACIÓN
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Mantener los tres sietes visibles al cargar.
    slotNumbers.forEach(number => {
        number.textContent = "7";
    });
});
