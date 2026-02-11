const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const video = document.getElementById("featureVideo");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const scrollProgress = document.querySelector(".scroll-progress");

let currentSectionIndex = 0;

if (menuBtn) {
    menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSidebar();
    });
}

function toggleSidebar() {
    sidebar.classList.toggle("open");
    if (sidebar.classList.contains("open")) {
        menuBtn.style.transform = "rotate(90deg)";
    } else {
        menuBtn.style.transform = "rotate(0deg)";
    }
}

navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
            sidebar.classList.remove("open");
            menuBtn.style.transform = "rotate(0deg)";
        }
    });
});

document.addEventListener("click", (e) => {
    if (sidebar && sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        e.target !== menuBtn) {
        sidebar.classList.remove("open");
        menuBtn.style.transform = "rotate(0deg)";
    }
});
document.addEventListener("keydown", (e) => {
    // ESC key - Close sidebar
    if (e.key === "Escape") {
        sidebar.classList.remove("open");
        menuBtn.style.transform = "rotate(0deg)";
    }

    if (e.key === "ArrowDown") {
        e.preventDefault();
        currentSectionIndex = Math.min(currentSectionIndex + 1, sections.length - 1);
        sections[currentSectionIndex].scrollIntoView({ behavior: "smooth" });
    }

    if (e.key === "ArrowUp") {
        e.preventDefault();
        currentSectionIndex = Math.max(currentSectionIndex - 1, 0);
        sections[currentSectionIndex].scrollIntoView({ behavior: "smooth" });
    }
});

window.addEventListener("scroll", () => {
    if (scrollProgress) {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        scrollProgress.style.width = `${scrolled}%`;
    }

    updateCurrentSection();
    const hero = document.getElementById("hero");
    if (hero) {
        const heroBackground = hero.querySelector(".hero-background");
        if (heroBackground) {
            const scrollY = window.scrollY;
            heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    }
});

function updateCurrentSection() {
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            currentSectionIndex = index;
        }
    });
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");

            const videoElement = entry.target.querySelector("video");
            if (videoElement) {
                videoElement.play().catch(err => console.log("Autoplay blocked"));
            }
        } else {
            const videoElement = entry.target.querySelector("video");
            if (videoElement) {
                videoElement.pause();
            }
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const name = formData.get("name");
        const email = formData.get("email");

        if (name && email) {
            alert(`Thank you, ${name}! Your message has been received. We'll contact you at ${email} soon.`);
            contactForm.reset();
        } else {
            alert("Please fill in all fields.");
        }
    });
}

document.querySelectorAll("button, .btn-primary").forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        btn.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        btn.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
});

if (video) {
    video.addEventListener("click", () => {
        video.paused ? video.play() : video.pause();
    });
}

console.log("%c Portfolio Loaded Succesfully! ", "background: #ff69b4; color: white; padding: 5px;");