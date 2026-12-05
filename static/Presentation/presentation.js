'use strict';

const slides = document.querySelectorAll(".slide");
const previousSlideBtn = document.querySelector("#previous-slide");
const nextSlideBtn = document.querySelector("#next-slide");
const slideNumber = document.querySelector("#slide-number");

let currentSlide = 0;

// show one slide and update the "1 / 10" counter
function showSlide(number) {

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }

    slides[number].classList.add("active");

    currentSlide = number;

    slideNumber.innerText = (currentSlide + 1) + " / " + slides.length;

    // grey out the buttons at the first and last slide
    previousSlideBtn.disabled = currentSlide === 0;
    nextSlideBtn.disabled = currentSlide === slides.length - 1;
}

// Previous slide
previousSlideBtn.addEventListener("click", function () {
    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
});

// Next slide
nextSlideBtn.addEventListener("click", function () {
    if (currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1);
    }
});

// arrow keys also change slides
document.addEventListener("keydown", function (evt) {
    if (evt.key === "ArrowRight" && currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1);
    }
    if (evt.key === "ArrowLeft" && currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
});

// start on the first slide
showSlide(0);
