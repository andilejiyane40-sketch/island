const menuBtn = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");
const navButtons = document.querySelectorAll(".nav-btn");
const slides = document.querySelectorAll(".video-slide");
const contents = document.querySelectorAll(".content");

if (menuBtn && navigation) {
    menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("active");
        navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuBtn.classList.remove("active");
            navigation.classList.remove("active");
        });
    });
}

slides.forEach((slide) => {
    slide.addEventListener("error", () => {
        slide.classList.add("video-error");
    });
});

function playSlide(index) {
    slides.forEach((slide, slideIndex) => {
        if (slideIndex === index) {
            slide.play();
        } else {
            slide.pause();
        }
    });
}

navButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        navButtons.forEach((item) => item.classList.remove("active"));
        slides.forEach((slide) => slide.classList.remove("active"));
        contents.forEach((content) => content.classList.remove("active"));

        button.classList.add("active");
        if (slides[index]) {
            slides[index].classList.add("active");
        }
        if (contents[index]) {
            contents[index].classList.add("active");
        }
        playSlide(index);
    });
});

playSlide(0);
