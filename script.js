const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

function toggleMenu() {
    mobileMenu.classList.add('hidden');
}

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // biar nggak reload

    const nama = document.getElementById('nameInput').value;

    alert(`Terima Kasih ${nama}! Pesan anda telah terkirim (Simulasi)`);

    contactForm.reset();
});

window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }
});
