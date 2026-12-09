
const slides = document.querySelectorAll(".background-slide");
const dots = document.querySelectorAll(".carousel-dot");

const previousButton = document.querySelector(".carousel-button.prev");
const nextButton = document.querySelector(".carousel-button.next");

let currentSlide = 0;

// NEXT BUTTON
nextButton.addEventListener("click", () => {

    currentSlide = (currentSlide + 1) % slides.length;

    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentSlide);
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });

});

// PREVIOUS BUTTON
previousButton.addEventListener("click", () => {

    currentSlide = (currentSlide - 1 + slides.length) % slides.length;

    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentSlide);
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });

});

// DOT BUTTONS
dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentSlide = index;

        slides.forEach((slide, slideIndex) => {
            slide.classList.toggle("active", slideIndex === currentSlide);
        });

        dots.forEach((button, dotIndex) => {
            button.classList.toggle("active", dotIndex === currentSlide);
        });

    });

});

// SWIPE LEFT AND RIGHT
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });

document.addEventListener("touchend", (event) => {

    touchEndX = event.changedTouches[0].screenX;

    if (touchStartX - touchEndX > 50) {

        currentSlide = (currentSlide + 1) % slides.length;

    } else if (touchEndX - touchStartX > 50) {

        currentSlide = (currentSlide - 1 + slides.length) % slides.length;

    } else {

        return;

    }

    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentSlide);
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });

}, { passive: true });