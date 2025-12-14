document.addEventListener('DOMContentLoaded', () => {

    // --- Sticky Navigation ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- Mobile Menu ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Toggle icon (optional, simplistic approach)
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        });

        // Close when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.querySelector('i').setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // --- Tab Switching ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.signup-form');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));

            // Add active class to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- Mock Form Submission ---
    const studentForm = document.getElementById('student-form');
    const schoolForm = document.getElementById('school-form');
    const successMsg = document.getElementById('success-message');
    const resetBtn = document.getElementById('reset-form');

    function handleSubmission(e) {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerText;

        // Simulate loading
        btn.innerText = 'Vykdoma...';
        btn.disabled = true;

        setTimeout(() => {
            // "Success"
            studentForm.style.display = 'none';
            schoolForm.style.display = 'none';
            // Hide tabs temporarily
            document.querySelector('.form-tabs').style.display = 'none';

            successMsg.classList.remove('hidden');

            // Reset button state
            btn.innerText = originalText;
            btn.disabled = false;
        }, 1500);
    }

    if (studentForm) studentForm.addEventListener('submit', handleSubmission);
    if (schoolForm) schoolForm.addEventListener('submit', handleSubmission);

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            successMsg.classList.add('hidden');
            document.querySelector('.form-tabs').style.display = 'flex';

            // Show active form again
            const activeTab = document.querySelector('.tab-btn.active');
            const targetId = activeTab.getAttribute('data-target');
            document.getElementById(targetId).style.display = 'block';

            studentForm.reset();
            schoolForm.reset();
        });
    }

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Scroll Animations (Simple Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const matchMediaArgs = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (matchMediaArgs.matches) {
        document.querySelectorAll('.feature-card, .content-box').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });
    }

});
