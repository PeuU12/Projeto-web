/**
 * main.js
 * Funcionalidades do portfólio moderno: Animações, Menu, Formulário, Efeitos
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Dispara animações iniciais da Hero Section
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    /* ==========================================================================
       MENU MOBILE (HAMBÚRGUER)
       ========================================================================== */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       HEADER SCROLL & ACTIVE LINKS
       ========================================================================== */
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        // Efeito sombra no header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Marcar link ativo no menu baseado na seção visível
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       BOTÃO VOLTAR AO TOPO
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       EFEITO DE DIGITAÇÃO (TYPING EFFECT)
       ========================================================================== */
    const typingText = document.querySelector('.typing-text');
    const words = ['Desenvolvedor de Software', 'Engenheiro de Front-end', 'Criador de Soluções'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pausa no final da palavra
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pausa antes da próxima palavra
        }

        setTimeout(type, typeSpeed);
    }

    // Inicia o efeito apenas se o elemento existir
    if (typingText) {
        setTimeout(type, 1000);
    }

    /* ==========================================================================
       ANIMAÇÕES ON SCROLL (FADE-IN)
       ========================================================================== */
    const fadeElements = document.querySelectorAll('.fade-in-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    /* ==========================================================================
       VALIDAÇÃO DO FORMULÁRIO DE CONTATO
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            let isValid = true;

            // Limpa erros anteriores
            const formGroups = document.querySelectorAll('.form-group');
            formGroups.forEach(group => group.classList.remove('error'));

            // Nome
            const nameInput = document.getElementById('name');
            if (nameInput.value.trim() === '') {
                showError(nameInput);
                isValid = false;
            }

            // E-mail
            const emailInput = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value)) {
                showError(emailInput);
                isValid = false;
            }

            // Assunto
            const subjectInput = document.getElementById('subject');
            if (subjectInput.value.trim() === '') {
                showError(subjectInput);
                isValid = false;
            }

            // Mensagem
            const messageInput = document.getElementById('message');
            if (messageInput.value.trim() === '') {
                showError(messageInput);
                isValid = false;
            }

            // Simulação de Sucesso
            if (isValid) {
                contactForm.reset();
                showToast();
            }
        });
    }

    function showError(inputElement) {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.add('error');
    }

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500); // Esconde após 3.5s
    }
});
