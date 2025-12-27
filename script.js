document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LÓGICA MODAL DEMO ---
    const demoModal = document.getElementById('demoModal');
    const demoContent = document.getElementById('demoContent');
    const openDemoBtns = document.querySelectorAll('.btn-demo');
    const closeDemoBtn = document.getElementById('closeDemo');

    const toggleDemo = (show) => {
        if (show) {
            demoModal.classList.remove('invisible', 'opacity-0');
            demoModal.classList.add('visible', 'opacity-100');
            demoContent.classList.replace('scale-95', 'scale-100');
            document.body.style.overflow = 'hidden';
        } else {
            demoModal.classList.add('invisible', 'opacity-0');
            demoModal.classList.remove('visible', 'opacity-100');
            demoContent.classList.replace('scale-100', 'scale-95');
            document.body.style.overflow = '';
        }
    };

    openDemoBtns.forEach(btn => btn.addEventListener('click', () => toggleDemo(true)));
    closeDemoBtn.addEventListener('click', () => toggleDemo(false));
    demoModal.addEventListener('click', (e) => e.target === demoModal && toggleDemo(false));

    // --- 2. LÓGICA LIGHTBOX (AMPLIAR) ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const triggers = document.querySelectorAll('.img-zoomable');
    const closeLightbox = document.getElementById('closeLightbox');

    triggers.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.remove('invisible', 'opacity-0');
            lightbox.classList.add('visible', 'opacity-100');
            setTimeout(() => lightboxImg.classList.replace('scale-95', 'scale-100'), 10);
        });
    });

    const hideLightbox = () => {
        lightbox.classList.add('invisible', 'opacity-0');
        lightboxImg.classList.replace('scale-100', 'scale-95');
    };

    closeLightbox.addEventListener('click', hideLightbox);
    lightbox.addEventListener('click', (e) => e.target === lightbox && hideLightbox());

    // --- 3. LÓGICA FORMULARIO CONTACTO ---
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('submitBtn');
        const loader = document.getElementById('loadingIcon');
        const success = document.getElementById('successMessage');

        btn.disabled = true;
        loader.classList.remove('hidden');
        btn.querySelector('span').innerText = "Enviando...";

        setTimeout(() => {
            loader.classList.add('hidden');
            btn.querySelector('span').innerText = "¡Enviado!";
            btn.classList.replace('bg-brand-600', 'bg-green-600');
            success.classList.remove('hidden');
            contactForm.reset();
        }, 2000);
    });
});