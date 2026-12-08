
/* =================================
   CONFIGURACIÓN GENERAL
================================= */

let currentChapter = 1;
let isTransitioning = false;

const totalChapters = 4;
const transitionDuration = 750;


/* =================================
   INDICADOR DE PROGRESO
================================= */

function updateProgress() {
    const counter = document.getElementById("chapterCounter");
    const progress = document.getElementById("progressFill");

    if (!counter || !progress) return;

    counter.textContent =
        `${String(currentChapter).padStart(2, "0")} / ${String(totalChapters).padStart(2, "0")}`;

    const percentage = (currentChapter / totalChapters) * 100;

    progress.style.width = `${percentage}%`;
}


/* =================================
   CAMBIO DE CAPÍTULOS
================================= */

function showChapter(chapterNumber) {

    if (isTransitioning) return;

    if (
        chapterNumber < 1 ||
        chapterNumber > totalChapters ||
        chapterNumber === currentChapter
    ) {
        return;
    }

    const current = document.querySelector(".chapter.active");
    const next = document.getElementById(`chapter-${chapterNumber}`);

    if (!current || !next) return;

    isTransitioning = true;

    // Animación de salida
    current.classList.remove("active");
    current.classList.add("is-exiting");

    // Mostrar el siguiente capítulo
    next.classList.add("active");

    // Actualizar capítulo actual
    currentChapter = chapterNumber;

    // Actualizar contador y barra
    updateProgress();

    // Finalizar transición
    setTimeout(() => {

        current.classList.remove("is-exiting");

        isTransitioning = false;

    }, transitionDuration);
}


/* =================================
   BOTONES DE NAVEGACIÓN
================================= */

function nextChapter() {
    if (currentChapter < totalChapters) {
        showChapter(currentChapter + 1);
    }
}

function previousChapter() {
    if (currentChapter > 1) {
        showChapter(currentChapter - 1);
    }
}


/* =================================
   APERTURA DE LA CARTA
================================= */

function openLetter() {

    const scene = document.getElementById("letterScene");
    const instruction = document.getElementById("letterInstruction");

    if (!scene || scene.classList.contains("opened")) {
        return;
    }

    // Abrir el sobre
    scene.classList.add("opened");

    // Cambiar indicación
    if (instruction) {
        instruction.textContent = "TU CARTA";
    }
}


/* =================================
   INICIALIZACIÓN
================================= */

document.addEventListener("DOMContentLoaded", () => {

    currentChapter = 1;

    updateProgress();

});
