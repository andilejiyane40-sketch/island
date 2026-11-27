const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");
const navigationItems = document.querySelectorAll(".navigation-items a");
const slides = document.querySelectorAll(".video-slide");
const contents = document.querySelectorAll(".home .content");
const navButtons = document.querySelectorAll(".nav-btn");

menuButton?.addEventListener("click", () => {
    menuButton.classList.toggle("active");
    navigation?.classList.toggle("active");
});

navigationItems.forEach((item) => {
    item.addEventListener("click", () => {
        menuButton?.classList.remove("active");
        navigation?.classList.remove("active");
    });
});

function showSlide(index) {
    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === index);
        slide.classList.remove("video-error");

        if (slideIndex === index) {
            slide.play().catch(() => {});
        } else {
            slide.pause();
            slide.currentTime = 0;
        }
    });

    contents.forEach((content, contentIndex) => {
        content.classList.toggle("active", contentIndex === index);
    });

    navButtons.forEach((button, buttonIndex) => {
        button.classList.toggle("active", buttonIndex === index);
    });
}

navButtons.forEach((button, index) => {
    button.addEventListener("click", () => showSlide(index));
});

slides.forEach((slide) => {
    slide.addEventListener("error", () => {
        slide.classList.add("video-error");
    });
});

showSlide(0);
