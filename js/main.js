// القائمة المتحركة للشاشات الصغيرة
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav ul');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }
    
    // تأثير التمرير للهيدر
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // التأثيرات عند التمرير
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .team-card, .testimonial-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // تعيين الخصائص الأولية للعناصر المتحركة
    const animatedElements = document.querySelectorAll('.service-card, .team-card, .testimonial-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // تشغيل التأثير عند التحميل وعند التمرير
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
});