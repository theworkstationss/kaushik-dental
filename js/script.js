document.addEventListener('DOMContentLoaded', function () {
    // Mobile toggle
    const toggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    if (toggle) {
        toggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = toggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a, .btn-nav-cta').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (toggle) {
                const icon = toggle.querySelector('i');
                if (icon.classList.contains('fa-times')) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = this.getAttribute('href');
            if (target === "#" || target === "") return;
            const el = document.querySelector(target);
            if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
   // Appointment Form WhatsApp Booking
const form = document.getElementById('appointmentForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get Form Values
        const name = document.getElementById('fullName').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('serviceSelect').value;
        const date = document.getElementById('prefDate').value;

        // Random Token Number
        const token = "KD" + Math.floor(1000 + Math.random() * 9000);

        // WhatsApp Message
        const message =
`🦷 *New Appointment Booking*

✅ Token Number: ${token}

👤 Name: ${name}
📞 Phone: ${phone}
📧 Email: ${email}
🩺 Service: ${service}
📅 Preferred Date: ${date}

Thank you for booking with Kaushik Dental Clinic.`;

        // Your WhatsApp Number
        const whatsappNumber = "919911242345";

        // WhatsApp URL
        const whatsappURL =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp
        window.open(whatsappURL, '_blank');

        // Thank You Alert
        alert(`✅ Thank You ${name}!

Your appointment request has been sent.

🎫 Token Number: ${token}`);

        // Reset Form
        form.reset();
    });
}
    
    // Scroll fade animation
    const faders = document.querySelectorAll('.service-card, .review-card, .why-card, .gallery-item, .about-content, .hero-content, .contact-details-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    faders.forEach(el => {
        el.classList.add('fade-up');
        observer.observe(el);
    });
});