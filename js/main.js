// Main JavaScript functionality

// ===== MOBILE NAVIGATION TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target) || hamburger.contains(event.target);
            
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ===== EMAIL POPUP =====
    const emailLink = document.getElementById('email-link');
    const emailPopup = document.getElementById('email-popup');

    if (emailLink && emailPopup) {
        emailLink.addEventListener('click', (event) => {
            event.preventDefault();
            emailPopup.classList.toggle('show');
        });

        // Hide popup when clicking outside
        document.addEventListener('click', (event) => {
            if (!emailLink.contains(event.target) && !emailPopup.contains(event.target)) {
                emailPopup.classList.remove('show');
            }
        });
    }

    // ===== AUTO-SCROLLING SERVICES SECTION =====
    const servicesGrid = document.querySelector('.services-grid');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');


    if (servicesGrid) {
        // Clone the service cards to create a seamless loop
        const cards = Array.from(servicesGrid.children);
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            servicesGrid.appendChild(clone);
        });

        let isPaused = false;
        let manualScrollTimeout;

        const updateArrowState = () => {
            if (!prevArrow || !nextArrow) return;
            const scrollLeft = servicesGrid.scrollLeft;
            const scrollWidth = servicesGrid.scrollWidth;
            const clientWidth = servicesGrid.clientWidth;
            const originalScrollWidth = scrollWidth / 2;

            prevArrow.classList.toggle('disabled', scrollLeft <= 0);
            nextArrow.classList.toggle('disabled', scrollLeft >= originalScrollWidth - clientWidth);
        };

        function autoScroll() {
            if (!isPaused) {
                servicesGrid.scrollLeft += 0.75; // Adjust scroll speed
                if (servicesGrid.scrollLeft >= servicesGrid.scrollWidth / 2) {
                    servicesGrid.scrollLeft = 0;
                }
            }
            requestAnimationFrame(autoScroll);
        }

        servicesGrid.addEventListener('mouseenter', () => isPaused = true);
        servicesGrid.addEventListener('mouseleave', () => isPaused = false);

        const handleManualInteraction = () => {
            isPaused = true;
            clearTimeout(manualScrollTimeout);
            manualScrollTimeout = setTimeout(() => {
                isPaused = false;
            }, 5000); // Resume auto-scrolling after 5 seconds of inactivity
        };

        servicesGrid.addEventListener('scroll', () => {
            updateArrowState();
        }, { passive: true });

        servicesGrid.addEventListener('wheel', handleManualInteraction, { passive: true });
        servicesGrid.addEventListener('touchstart', handleManualInteraction, { passive: true });

        if (prevArrow && nextArrow) {
            nextArrow.addEventListener('click', () => {
                handleManualInteraction();
                const scrollAmount = servicesGrid.clientWidth * 0.8;
                let newScrollLeft = servicesGrid.scrollLeft + scrollAmount;
                
                // If it would scroll past the "real" end, snap to the end.
                const maxScroll = (servicesGrid.scrollWidth / 2) - servicesGrid.clientWidth;
                if (newScrollLeft > maxScroll) {
                    newScrollLeft = maxScroll;
                }
                servicesGrid.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
            });

            prevArrow.addEventListener('click', () => {
                handleManualInteraction();
                const scrollAmount = servicesGrid.clientWidth * 0.8;
                servicesGrid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            });
        }

        // Initial state update
        updateArrowState();

        // Start the animation
        requestAnimationFrame(autoScroll);
    }

    // ===== "READ MORE" FUNCTIONALITY FOR BLOG CARDS =====
    const blogCards = document.querySelectorAll('.freelancer-card');
    blogCards.forEach(card => {
        const readMoreBtn = card.querySelector('.read-more-btn');
        const contentWrapper = card.querySelector('.blog-content-wrapper');

        if (readMoreBtn && contentWrapper) {
            readMoreBtn.addEventListener('click', () => {
                contentWrapper.classList.toggle('expanded');
                if (contentWrapper.classList.contains('expanded')) {
                    readMoreBtn.textContent = 'See Less';
                } else {
                    readMoreBtn.textContent = 'See More';
                }
            });
        }
    });
});

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
