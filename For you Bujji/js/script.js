// =========================
// PAGE SYSTEM
// =========================

function showPage(number) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    const selectedPage =
        document.getElementById("page" + number);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }
}


// =========================
// ELEMENTS
// =========================

const openButton = document.getElementById("openButton");
const memoryButton = document.getElementById("memoryButton");
const letterButton = document.getElementById("letterButton");
const finalButton = document.getElementById("finalButton");
const songButton = document.getElementById("songButton");

const loveSong = document.getElementById("loveSong");

const memoryImage = document.getElementById("memoryImage");
const memoryNumber = document.getElementById("memoryNumber");

const finalContent =
    document.querySelector(".final-content");

const finalSurprise =
    document.getElementById("finalSurprise");


// =========================
// MEMORY PHOTOS
// =========================

const memories = [
    "images/memory.png",
    "images/memory1.png",
    "images/memory2.png",
    "images/memory3.png",
    "images/memory4.png"
];

let currentMemory = 0;
let slideshowTimer = null;


// =========================
// PAGE 1 → PAGE 2
// =========================

if (openButton) {

    openButton.addEventListener("click", function () {

        showPage(2);

        if (loveSong) {

            loveSong.currentTime = 0;

            loveSong.play().catch(function (error) {

                console.log("Song playback:", error);

            });

        }

    });

}


// =========================
// PAGE 2 → PAGE 3
// =========================

if (memoryButton) {

    memoryButton.addEventListener("click", function () {

        showPage(3);

        startSlideshow();

    });

}


// =========================
// START SLIDESHOW
// =========================

function startSlideshow() {

    currentMemory = 0;

    showMemory();

    if (slideshowTimer !== null) {

        clearInterval(slideshowTimer);

    }

    slideshowTimer = setInterval(function () {

        currentMemory++;

        if (currentMemory >= memories.length) {

            currentMemory = 0;

        }

        showMemory();

    }, 4000);

}


// =========================
// SHOW MEMORY
// =========================

function showMemory() {

    if (!memoryImage) {
        return;
    }

    memoryImage.src = memories[currentMemory];

    if (memoryNumber) {

        memoryNumber.textContent =
            String(currentMemory + 1).padStart(2, "0");

    }

}


// =========================
// PAGE 3 → PAGE 4
// =========================

if (letterButton) {

    letterButton.addEventListener("click", function () {

        if (slideshowTimer !== null) {

            clearInterval(slideshowTimer);

        }

        showPage(4);

    });

}


// =========================
// PAGE 4 → PAGE 5
// =========================

if (finalButton) {

    finalButton.addEventListener("click", function () {

        showPage(5);

    });

}


// =========================
// ONE LAST THING
// =========================

if (songButton) {

    songButton.addEventListener("click", function () {

        // Start/continue music
        if (loveSong) {

            loveSong.play().catch(function (error) {

                console.log("Song playback:", error);

            });

        }

        // Hide first final screen
        if (finalContent) {

            finalContent.classList.add("hidden");

        }

        // Show heartfelt final message
        if (finalSurprise) {

            setTimeout(function () {

                finalSurprise.classList.add("show");

            }, 600);

        }

    });

}


// =========================
// SCRIPT READY
// =========================

console.log("Love anniversary website ready ❤️");