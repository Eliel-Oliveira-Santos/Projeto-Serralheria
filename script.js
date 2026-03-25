
const menuHamburguer = document.querySelector('.menu-hamburguer');
const menuNavegacao = document.querySelector('.menu-navegacao');

if (menuHamburguer && menuNavegacao) {
    menuHamburguer.addEventListener('click', () => {
        menuHamburguer.classList.toggle('ativo');
        menuNavegacao.classList.toggle('ativo');
        
        if (menuNavegacao.classList.contains('ativo')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
}

document.querySelectorAll('.link-navegacao').forEach(link => {
    link.addEventListener('click', () => {
        if (menuHamburguer) menuHamburguer.classList.remove('ativo');
        if (menuNavegacao) menuNavegacao.classList.remove('ativo');
        document.body.style.overflow = '';
    });
});

document.addEventListener('click', (e) => {
    if (menuHamburguer && menuNavegacao) {
        if (!menuHamburguer.contains(e.target) && !menuNavegacao.contains(e.target)) {
            menuHamburguer.classList.remove('ativo');
            menuNavegacao.classList.remove('ativo');
            document.body.style.overflow = '';
        }
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (menuHamburguer) menuHamburguer.classList.remove('ativo');
        if (menuNavegacao) menuNavegacao.classList.remove('ativo');
        document.body.style.overflow = '';
    }
});

window.addEventListener('scroll', () => {
    const cabecalho = document.querySelector('.cabecalho');
    if (!cabecalho) return;
    if (window.scrollY > 100) {
        cabecalho.style.background = 'rgba(0, 0, 0, 0.98)';
        cabecalho.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        cabecalho.style.background = 'rgba(0, 0, 0, 0.95)';
        cabecalho.style.boxShadow = 'none';
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const header = document.querySelector('.cabecalho');
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.offsetTop - headerHeight;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    });
});

const formularioContato = document.querySelector('.formulario-contato');
if (formularioContato) {
    formularioContato.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const service = formData.get('service');
        const message = formData.get('message');
        
        if (!name || !email || !phone || !service || !message) {
            showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }
        
        const phoneRegex = /^[\d\s\(\)\-\+]+$/;
        if (!phoneRegex.test(phone)) {
            showNotification('Por favor, insira um telefone válido.', 'error');
            return;
        }
        
        const serviceSelect = this.querySelector('#service');
        const serviceText = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : service;
        const whatsappMessage = `Novo contato via site:\n\nNome: ${name}\nE-mail: ${email}\nTelefone: ${phone}\nServiço: ${serviceText}\nMensagem: ${message}`;
        showNotification('Abrindo WhatsApp...', 'success');
        openWhatsApp(whatsappMessage);
        this.reset();
    });
}

function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notificacao');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notificacao notificacao-${type}`;
    notification.innerHTML = `
        <div class="conteudo-notificacao">
            <span class="mensagem-notificacao">${message}</span>
            <button class="fechar-notificacao">&times;</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    const closeBtn = notification.querySelector('.fechar-notificacao');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

const estiloNotificacao = document.createElement('style');
estiloNotificacao.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .conteudo-notificacao {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
    }
    
    .fechar-notificacao {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .fechar-notificacao:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(estiloNotificacao);

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animar');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.cartao-servico, .item-contato, .caracteristica, .estatistica');
    animateElements.forEach(el => {
        observador.observe(el);
    });
});

const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .cartao-servico,
    .item-contato,
    .caracteristica,
    .estatistica {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .cartao-servico.animar,
    .item-contato.animar,
    .caracteristica.animar,
    .estatistica.animar {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(animationStyle);

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + (target >= 100 ? '%' : '+');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + (target >= 100 ? '%' : '+');
        }
    }
    
    updateCounter();
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.numero-estatistica');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (number) {
                    stat.textContent = '0' + (text.includes('%') ? '%' : '+');
                    animateCounter(stat, number, 2000);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.estatisticas-sobre');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

document.addEventListener('DOMContentLoaded', lazyLoadImages);


function addLoadingState(button, text = 'Enviando...') {
    const originalText = button.textContent;
    button.textContent = text;
    button.disabled = true;
    button.style.opacity = '0.7';
    
    return () => {
        button.textContent = originalText;
        button.disabled = false;
        button.style.opacity = '1';
    };
}

document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.cartao-servico');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const phoneNumbers = document.querySelectorAll('a[href^="tel:"]');
    phoneNumbers.forEach(phone => {
        phone.addEventListener('click', (e) => {
            console.log('Phone number clicked:', phone.href);
        });
    });
});

function openWhatsApp(message = '') {
    const phoneNumber = '5575992362358';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.dataset.message || 'Olá! Gostaria de solicitar um orçamento.';
            openWhatsApp(message);
        });
    });
});

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedScrollHandler = debounce(() => {
    const cabecalho = document.querySelector('.cabecalho');
    if (!cabecalho) return;
    if (window.scrollY > 100) {
        cabecalho.style.background = 'rgba(0, 0, 0, 0.98)';
        cabecalho.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        cabecalho.style.background = 'rgba(0, 0, 0, 0.95)';
        cabecalho.style.boxShadow = 'none';
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

document.addEventListener('keydown', (e) => {

    if (e.key === 'Escape' && menuNavegacao && menuNavegacao.classList.contains('ativo')) {
        if (menuHamburguer) menuHamburguer.classList.remove('ativo');
        menuNavegacao.classList.remove('ativo');
        document.body.style.overflow = '';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const focusableElements = document.querySelectorAll('a, button, input, select, textarea');
    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.style.outline = '2px solid #ff6b35';
            element.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', () => {
            element.style.outline = 'none';
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        document.body.classList.add('touch-device');
    }
    

    const touchTargets = document.querySelectorAll('.botao, .link-navegacao, .cartao-servico, .item-contato');
    touchTargets.forEach(target => {
        target.style.minHeight = '44px';
        target.style.minWidth = '44px';
    });
    

    const hapticElements = document.querySelectorAll('.botao, .link-navegacao');
    hapticElements.forEach(element => {
        element.addEventListener('touchstart', () => {
            if (navigator.vibrate) {
                navigator.vibrate(10);
            }
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            if (window.innerWidth < 768) {
                const viewport = document.querySelector('meta[name="viewport"]');
                if (viewport) {
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
                }
            }
        });
        
        input.addEventListener('blur', () => {
            const viewport = document.querySelector('meta[name="viewport"]');
            if (viewport) {
                viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
            }
        });
    });
});
