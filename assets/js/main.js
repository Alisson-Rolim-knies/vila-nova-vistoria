/* ============================================
   VILA NOVA VISTORIA VEICULAR
   JavaScript - Efeitos, Interatividade e Funcionalidades
   ============================================ */

// ========================================
// 1. EFEITO DE SCROLL NO HEADER
// ========================================
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// ========================================
// 2. SMOOTH SCROLL PARA LINKS INTERNOS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// 3. ANIMAÇÃO DE FADE-IN AO SCROLL
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar observador em elementos com classe animate
document.querySelectorAll('.hero-text, .service-box, .location-address, .differential-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// 4. FUNCIONALIDADE DO FAQ (ACCORDION)
// ========================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        // Fechar todos os outros itens
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Abrir/fechar o item clicado
        item.classList.toggle('active');
    });
});

// ========================================
// 5. FORMULÁRIO DE CONTATO
// ========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Coletar dados do formulário
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Validação básica
        if (!name || !phone || !message) {
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }

        // Construir mensagem para WhatsApp
        const whatsappMessage = `Olá! Meu nome é ${name}. Telefone: ${phone}. Email: ${email}. Mensagem: ${message}`;
        const whatsappLink = `https://wa.me/5547992643247?text=${encodeURIComponent(whatsappMessage)}`;

        // Abrir WhatsApp
        window.open(whatsappLink, '_blank');

        // Limpar formulário
        contactForm.reset();

        // Mensagem de sucesso
        alert('Mensagem enviada com sucesso! Você será redirecionado para o WhatsApp.');
    });
}

// ========================================
// 6. EFEITO DE RIPPLE EM BOTÕES
// ========================================
document.querySelectorAll('.btn-header, .btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function (e) {
        // Não aplicar ripple em botões que abrem links
        if (this.href && (this.href.includes('wa.me') || this.href.includes('maps'))) {
            return;
        }

        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        // Remover ripple anterior se existir
        const existingRipple = this.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }

        this.appendChild(ripple);
    });
});

// ========================================
// 7. DETECÇÃO DE DISPOSITIVO MÓVEL
// ========================================
const isMobile = () => {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// ========================================
// 8. FORMATAÇÃO DE TELEFONE NO FORMULÁRIO
// ========================================
const phoneInput = document.getElementById('phone');

if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 0) {
            if (value.length <= 2) {
                value = `(${value}`;
            } else if (value.length <= 7) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            } else {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
            }
        }

        e.target.value = value;
    });
}

// ========================================
// 9. VALIDAÇÃO DE EMAIL NO FORMULÁRIO
// ========================================
const emailInput = document.getElementById('email');

if (emailInput) {
    emailInput.addEventListener('blur', function (e) {
        const email = e.target.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email && !emailRegex.test(email)) {
            e.target.style.borderColor = '#ff6b6b';
            console.warn('Email inválido');
        } else {
            e.target.style.borderColor = '';
        }
    });
}

// ========================================
// 10. LOGS E INFORMAÇÕES
// ========================================
console.log('🚗 Vila Nova Vistoria Veicular - Site carregado com sucesso!');
console.log('📱 Dispositivo móvel:', isMobile());
console.log('🌍 URL:', window.location.href);
console.log('⏰ Horário de carregamento:', new Date().toLocaleTimeString('pt-BR'));

// ========================================
// 11. TRATAMENTO DE ERROS GLOBAL
// ========================================
window.addEventListener('error', function (e) {
    console.error('❌ Erro detectado:', e.message);
});

// ========================================
// 12. PERFORMANCE - LAZY LOADING DE IMAGENS
// ========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}