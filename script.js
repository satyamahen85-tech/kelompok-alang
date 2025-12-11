// --- Smooth Scroll untuk Navigasi ---
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        window.scrollTo({
            top: targetElement.offsetTop - 10,
            behavior: "smooth"
        });
    });
});

// --- Efek Fade-in saat Scroll ---
const cards = document.querySelectorAll(".card");

function checkFadeIn() {
    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {
        const boxTop = card.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            card.classList.add("show");
        } else {
            card.classList.remove("show");
        }
    });
}

window.addEventListener("scroll", checkFadeIn);
checkFadeIn();


// --- Tombol Back to Top ---
const backToTop = document.createElement("button");
backToTop.textContent = "↑";
backToTop.id = "backToTop";

document.body.appendChild(backToTop);

backToTop.style.display = "none";

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

