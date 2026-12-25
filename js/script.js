/* ============================================
   EDSON SERVIÇOS - SCRIPT PRINCIPAL
   ============================================ */

// Dados da galeria
const galleryData = [
    { id: 1, src: 'https://via.placeholder.com/400x300?text=Trabalho+1', alt: 'Trabalho 1' },
    { id: 2, src: 'https://via.placeholder.com/400x300?text=Trabalho+2', alt: 'Trabalho 2' },
    { id: 3, src: 'https://via.placeholder.com/400x300?text=Trabalho+3', alt: 'Trabalho 3' },
    { id: 4, src: 'https://via.placeholder.com/400x300?text=Trabalho+4', alt: 'Trabalho 4' },
    { id: 5, src: 'https://via.placeholder.com/400x300?text=Trabalho+5', alt: 'Trabalho 5' },
    { id: 6, src: 'https://via.placeholder.com/400x300?text=Trabalho+6', alt: 'Trabalho 6' },
    { id: 7, src: 'https://via.placeholder.com/400x300?text=Trabalho+7', alt: 'Trabalho 7' },
    { id: 8, src: 'https://via.placeholder.com/400x300?text=Trabalho+8', alt: 'Trabalho 8' },
    { id: 9, src: 'https://via.placeholder.com/400x300?text=Trabalho+9', alt: 'Trabalho 9' },
    { id: 10, src: 'https://via.placeholder.com/400x300?text=Trabalho+10', alt: 'Trabalho 10' },
    { id: 11, src: 'https://via.placeholder.com/400x300?text=Trabalho+11', alt: 'Trabalho 11' },
    { id: 12, src: 'https://via.placeholder.com/400x300?text=Trabalho+12', alt: 'Trabalho 12' },
];

let galleryDisplayed = 6;
const galleryPerLoad = 6;

// Inicializar galeria
function initGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;

    galleryGrid.innerHTML = '';
    renderGalleryItems(0, galleryDisplayed);
}

// Renderizar items da galeria
function renderGalleryItems(start, end) {
    const galleryGrid = document.getElementById('gallery-grid');
    const items = galleryData.slice(start, end);

    items.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.src}" alt="${item.alt}" loading="lazy">
            <div class="number">${item.id}</div>
        `;
        galleryGrid.appendChild(galleryItem);
    });
}

// Carregar mais fotos
function loadMoreGallery() {
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (!loadMoreBtn) return;

    if (galleryDisplayed >= galleryData.length) {
        loadMoreBtn.textContent = 'Mostrar menos';
        loadMoreBtn.onclick = () => {
            galleryDisplayed = 6;
            initGallery();
            loadMoreBtn.textContent = 'Ver mais fotos';
        };
    } else {
        galleryDisplayed = Math.min(galleryDisplayed + galleryPerLoad, galleryData.length);
        renderGalleryItems(galleryDisplayed - galleryPerLoad, galleryDisplayed);
    }
}

// Menu mobile
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const spans = hamburger.querySelectorAll('span');
        spans.forEach(span => span.classList.toggle('active'));
    });

    // Fechar menu ao clicar em um link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.querySelectorAll('span').forEach(span => span.classList.remove('active'));
        });
    });
}

// Smooth scrolling
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Animação de entrada ao scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .testimonial-card, .contact-card, .before-after-card').forEach(el => {
        observer.observe(el);
    });
}

// Inicializar página
document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    setupMobileMenu();
    setupSmoothScroll();
    setupScrollAnimations();

    // Event listeners
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreGallery);
    }
});

// Scroll suave para navegação
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});
