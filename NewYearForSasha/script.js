
// =====================================
// 1. ФОТОГРАФИИ
// =====================================

// Добавляй сюда названия своих файлов.
// Все фотографии должны лежать в папке photos.

const photos = [
    "photos/1.jpg",
    "photos/2.jpg",
    "photos/3.jpg",
    "photos/4.jpg",
    "photos/5.jpg",
    "photos/6.jpg",
    "photos/7.jpg",
    "photos/8.jpg",
    "photos/9.jpg",
    "photos/10.jpg",
    "photos/11.jpg",
    "photos/12.jpg",
    "photos/13.jpg",
    "photos/14.jpg",
    "photos/15.jpg",
    "photos/16.jpg",
    "photos/17.jpg",
    "photos/18.jpg",
    "photos/19.jpg",
    "photos/20.jpg",
    "photos/21.jpg",
    "photos/22.jpg",
    "photos/23.jpg",
    "photos/24.jpg",
    "photos/25.jpg",
    "photos/26.jpg",
    "photos/27.jpg",
    "photos/28.jpg",
    "photos/29.jpg",
    "photos/30.jpg",
    "photos/31.jpg",
    "photos/32.jpg",
    "photos/33.jpg",
    "photos/34.jpg",
    "photos/35.jpg"
];

// =====================================
// 2. ПЕРЕКЛЮЧЕНИЕ ГЛАВ
// =====================================

const scenes = document.querySelectorAll(".scene");

function goToScene(number) {
    scenes.forEach(scene => scene.classList.remove("active"));

    const target = document.getElementById(`scene${number}`);

    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        goToScene(Number(button.dataset.go));
    });
});

// =====================================
// 3. ГАЛЕРЕЯ
// =====================================

let currentPhoto = 0;

const galleryImage = document.getElementById("galleryImage");
const photoCounter = document.getElementById("photoCounter");
const galleryDots = document.getElementById("galleryDots");

function showPhoto(index) {
    if (!photos.length) return;

    currentPhoto = (index + photos.length) % photos.length;

    galleryImage.style.opacity = "0";

    setTimeout(() => {
        galleryImage.src = photos[currentPhoto];
        galleryImage.style.opacity = "1";
    }, 150);

    photoCounter.textContent =
        `${currentPhoto + 1} / ${photos.length}`;

    galleryDots.innerHTML = "";

    photos.forEach((photo, index) => {
        const dot = document.createElement("button");

        dot.className = "gallery-dot";
        if (index === currentPhoto) {
            dot.classList.add("active");
        }

        dot.setAttribute("aria-label", `Фото ${index + 1}`);

        dot.addEventListener("click", () => {
            showPhoto(index);
        });

        galleryDots.appendChild(dot);
    });
}

document.getElementById("prevPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
});

document.getElementById("nextPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
});

showPhoto(0);

// =====================================
// 4. УВЕЛИЧЕНИЕ ФОТО
// =====================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

galleryImage.addEventListener("click", () => {
    lightboxImage.src = photos[currentPhoto];
    lightbox.classList.remove("hidden");
});

document.getElementById("closeLightbox").addEventListener("click", () => {
    lightbox.classList.add("hidden");
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.classList.add("hidden");
    }
});

// Управление галереей с клавиатуры
document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("hidden")) {
        if (event.key === "Escape") {
            lightbox.classList.add("hidden");
        }
        return;
    }

    if (document.getElementById("scene2").classList.contains("active")) {
        if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
        if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
    }
});

// =====================================
// 5. ПИСЬМО
// =====================================

const letter = document.getElementById("letter");
const letterButton = document.getElementById("letterButton");

letter.addEventListener("animationend", event => {
    if (event.animationName === "letterRise") {
        letterButton.classList.add("ready");
    }
});

letterButton.addEventListener("click", () => {
    goToScene(4);
});

// =====================================
// 6. ПОДАРОК
// =====================================

const giftButton = document.getElementById("giftButton");
const giftHint = document.getElementById("giftHint");
const surprise = document.getElementById("surprise");

let giftOpened = false;

giftButton.addEventListener("click", () => {
    if (giftOpened) return;

    giftOpened = true;

    giftButton.classList.add("opened");
    giftHint.textContent = "Для тебя, моя любимая ❤️";

    // Небольшая пауза, чтобы крышка успела открыться
    setTimeout(() => {
        surprise.classList.remove("hidden");
        startFinalPhotoWall();
    }, 1000);
});

// =====================================
// 7. ФОТОГРАФИИ НА ФОНЕ ФИНАЛА
// =====================================

let finalPhotoIndex = 0;
let finalPhotoTimer = null;

function startFinalPhotoWall() {
    if (!photos.length) return;

    let wall = document.getElementById("finalPhotoWall");

    if (!wall) {
        wall = document.createElement("div");
        wall.id = "finalPhotoWall";
        wall.className = "final-photo-wall";

        document.getElementById("scene4").prepend(wall);
    }

    function changeBackground() {
        wall.style.backgroundImage =
            `url("${photos[finalPhotoIndex]}")`;

        wall.classList.add("visible");

        finalPhotoIndex = (finalPhotoIndex + 1) % photos.length;
    }

    changeBackground();

    if (finalPhotoTimer) clearInterval(finalPhotoTimer);

    // Меняются только фоновые фотографии финала.
    // Сами главы сайта никуда автоматически не переключаются.
    finalPhotoTimer = setInterval(changeBackground, 5000);
}

// =====================================
// 8. МУЗЫКА
// =====================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

musicButton.addEventListener("click", async () => {
    if (!musicPlaying) {
        try {
            await music.play();

            musicPlaying = true;
            musicButton.textContent = "♫";
            musicButton.classList.add("playing");
        } catch (error) {
            musicButton.textContent = "Не удалось включить музыку";
            console.warn("Музыка недоступна:", error);
        }
    } else {
        music.pause();

        musicPlaying = false;
        musicButton.textContent = "♫ Включить музыку";
        musicButton.classList.remove("playing");
    }
});

// =====================================
// 9. СНЕГ
// =====================================

const snow = document.getElementById("snow");

function createSnow() {
    for (let i = 0; i < 35; i++) {
        const flake = document.createElement("span");

        flake.className = "snowflake";
        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "%";
        flake.style.fontSize = (8 + Math.random() * 12) + "px";
        flake.style.animationDuration = (7 + Math.random() * 12) + "s";
        flake.style.animationDelay = (Math.random() * 10) + "s";

        snow.appendChild(flake);
    }
}

createSnow();
