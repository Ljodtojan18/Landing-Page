// CAROUSEL DATA //
const slides = [
    {
        image: "2.jpg",
        greeting: "HELLO, WELCOME TO MY PORTFOLIO",
        title: "Hi, I'm LJ C. Odtojan",
        profession: "Software Engineer"
    },

    {
        image: "3.jpg",
        greeting: "CREATIVITY MEETS TECHNOLOGY",
        title: "Hi, I'm LJ C. Odtojan",
        profession: "Web Developer"
    },

    {
        image: "4.jpg",
        greeting: "LEARN. CREATE. INNOVATE.",
        title: "Hi, I'm LJ C. Odtojan",
        profession: "Data Analyst"
    }
];

// SELECT ELEMENTS
const hero = document.querySelector(".hero");
const greeting = document.querySelector(".greeting");
const title = document.querySelector(".hero-content h1");
const profession = document.querySelector(".hero-content h2");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dots = document.querySelectorAll(".dot");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

let currentSlide = 0;

// DISPLAY SLIDE
function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    const slide = slides[currentSlide];

    hero.style.backgroundImage = `
        linear-gradient(
            90deg,
            rgba(22, 74, 65, 0.96),
            rgba(22, 74, 65, 0.78)
        ),
        url("${slide.image}")
    `;

    greeting.textContent = slide.greeting;

    title.textContent = slide.title;

    profession.textContent = slide.profession;

    // UPDATE DOTS
    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

// NEXT SLIDE
nextBtn.addEventListener("click", function() {
    showSlide(currentSlide + 1);
});

// PREVIOUS SLIDE
prevBtn.addEventListener("click", function() {
    showSlide(currentSlide - 1);
});

// DOT NAVIGATION
dots.forEach((dot, index) => {
    dot.addEventListener("click", function() {
        showSlide(index);
    });
});

// AUTOMATIC CAROUSEL
setInterval(function() {
    showSlide(currentSlide + 1);
}, 5000);

// MOBILE MENU
menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});

// INITIAL SLIDE
showSlide(0);
