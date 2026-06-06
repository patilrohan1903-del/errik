
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

const mobileToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');

mobileToggle.addEventListener('click', () => {
    if (nav.style.display === 'block') {
        nav.style.display = 'none';
        nav.style.position = 'static';
        nav.style.background = 'transparent';
        nav.style.width = 'auto';
        nav.style.height = 'auto';
    } else {
        nav.style.display = 'block';
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.background = '#fff';
        nav.style.width = '100%';
        nav.style.height = '100vh';
        nav.style.padding = '2rem';
        
        const navList = nav.querySelector('.nav-list');
        navList.style.flexDirection = 'column';
        navList.style.gap = '2rem';
        navList.style.fontSize = '1.5rem';
    }
});

