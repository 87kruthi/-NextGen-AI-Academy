console.log("NextGen AI Academy Loaded");

// ==========================
// Student Gallery
// ==========================

var swiper1 = new Swiper(".mySwiper", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    pagination: {
        el: ".mySwiper .swiper-pagination",
        clickable: true
    }
});

// ==========================
// Campus Gallery
// ==========================

var swiper2 = new Swiper(".campusSwiper", {
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false
    },
    pagination: {
        el: ".campusSwiper .swiper-pagination",
        clickable: true
    }
});

// ==========================
// Scroll To Top Button
// ==========================

const scrollBtn = document.getElementById("scrollTop");

if (scrollBtn) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            scrollBtn.style.display = "flex";
        } else {
            scrollBtn.style.display = "none";
        }

    });

    scrollBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ==========================
// Counter Animation
// ==========================

const counters = document.querySelectorAll(".counter");

if (counters.length > 0) {

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = +counter.dataset.target;

                let count = 0;
                const speed = target / 150;

                function update() {

                    count += speed;

                    if (count < target) {
                        counter.innerText = Math.floor(count);
                        requestAnimationFrame(update);
                    } else {
                        counter.innerText = target;
                    }

                }

                update();
                counterObserver.unobserve(counter);

            }

        });

    });

    counters.forEach(counter => counterObserver.observe(counter));

}

// ==========================
// Reveal Animation
// ==========================

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealSections);

function revealSections() {

    reveals.forEach(reveal => {

        const top = reveal.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            reveal.classList.add("active");
        }

    });

}

// Run once when page loads
revealSections();