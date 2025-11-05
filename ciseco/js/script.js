document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".banner-section");
    const leftBtn = document.querySelector(".left-btn a");
    const rightBtn = document.querySelector(".right-btn a");
    const indicators = document.querySelectorAll(".slider-line .line");
    let currentIndex = 0;

    function updateSlider() {
        slides.forEach((slide, index) => {
            const content = slide.querySelector(".banner-content");
            slide.classList.toggle("d-none", index !== currentIndex);
            
            if (index === currentIndex) {
                content.style.opacity = "0";
                content.style.transform = "translateX(-100px)";
                setTimeout(() => {
                    content.style.transition = "opacity 0.5s ease-out, transform 0.5s ease-out";
                    content.style.opacity = "1";
                    content.style.transform = "translateX(0)";
                }, 50);
            }
        });
        
        indicators.forEach((indicator, index) => {
            indicator.classList.remove("active");
            if (index === currentIndex) {
                indicator.classList.add("active");
                indicator.style.transition = "background-color 0.5s ease-in-out";
                indicator.style.backgroundColor = "#0F172A"; 
            } else {
                indicator.style.backgroundColor = "#ccc"; 
            }
        });
    }

    rightBtn.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    });

    leftBtn.addEventListener("click", function () {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
    });

    updateSlider();
});


document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector('.discover-cards .row');
    const leftBtn = document.querySelector('.dis-left-btn a');
    const rightBtn = document.querySelector('.dis-right-btn a');
    const cardWidth = document.querySelector('.col-4').offsetWidth + 15; 
    let scrollPosition = 0;

    rightBtn.addEventListener("click", () => {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (scrollPosition < maxScroll) {
            scrollPosition += cardWidth;
            slider.style.transform = `translateX(-${scrollPosition}px)`;
        }
    });

    leftBtn.addEventListener("click", () => {   
        if (scrollPosition > 0) {
            scrollPosition -= cardWidth;
            slider.style.transform = `translateX(-${scrollPosition}px)`;
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector('.product-cards .row');
    const leftBtn = document.querySelector('.pro-left-btn a');
    const rightBtn = document.querySelector('.pro-right-btn a');
    const cardWidth = document.querySelector('.col-4').offsetWidth + 15; 
    let scrollPosition = 0;

    slider.style.display = "flex";
    slider.style.overflow = "hidden";
    slider.style.transition = "transform 0.3s ease-in-out";
    
    rightBtn.addEventListener("click", () => {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (scrollPosition < maxScroll) {
            scrollPosition += cardWidth;
            slider.style.transform = `translateX(-${scrollPosition}px)`;
        }
    });

    leftBtn.addEventListener("click", () => {
        if (scrollPosition > 0) {
            scrollPosition -= cardWidth;
            slider.style.transform = `translateX(-${scrollPosition}px)`;
        }
    });
});