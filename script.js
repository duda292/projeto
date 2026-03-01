// Fundo escurecendo no scroll
window.addEventListener("scroll", () => {
    const scroll = window.scrollY;
    document.querySelector(".background-shape").style.opacity = 0.15 + scroll / 2000;
});

// Animação única ao aparecer
const cards = document.querySelectorAll(".main-card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.transform = "translateY(0)";
            entry.target.style.opacity = "1";
        }
    });
},{ threshold:0.3 });

cards.forEach(card=>{
    card.style.transform = "translateY(60px)";
    card.style.opacity = "0";
    card.style.transition = "all 1s ease";
    observer.observe(card);
});