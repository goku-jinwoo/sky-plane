document.addEventListener('DOMContentLoaded', function() {
    // Emirates video sequence setup
    const emiratesVideo = document.getElementById('emirates-video');
    if (emiratesVideo) {
        const videoUrls = [
            "https://www.shutterstock.com/shutterstock/videos/3601792797/preview/stock-footage-toronto-canada-close-up-of-emirates-a-takeoff-capturing-powerful-engines-and.webm",
            "https://www.shutterstock.com/shutterstock/videos/1039723592/preview/stock-footage-emirates-airbus-a-plane-close-to-runway-in-landing-configuration-at-zuerich-airport-ch.webm",
            "https://www.shutterstock.com/shutterstock/videos/3682482017/preview/stock-footage-emirates-boeing-in-the-sky-dec-dubai-united-arab-emirates.webm",
            "https://www.shutterstock.com/shutterstock/videos/33119716/preview/stock-footage-amsterdam-the-netherlands-july-emirates-airbus-approaching-before-landing-at.webm"
        ];
        
        let currentVideoIndex = 0;
        
        // Function to play the next video in sequence
        function playNextVideo() {
            currentVideoIndex = (currentVideoIndex + 1) % videoUrls.length;
            emiratesVideo.src = videoUrls[currentVideoIndex];
            emiratesVideo.play();
        }
        
        // Event listener for when a video ends
        emiratesVideo.addEventListener('ended', playNextVideo);
    }
    
    // Saudia video sequence setup
    const saudiaVideo = document.getElementById('saudia-video');
    if (saudiaVideo) {
        const saudiaVideoUrls = [
            "https://www.shutterstock.com/shutterstock/videos/3607281661/preview/stock-footage-commercial-airliner-passanger-plane-jumbo-jet-flying-over-clouds-with-country-flag-saudi-arabia.webm",
            "https://www.shutterstock.com/shutterstock/videos/27854548/preview/stock-footage-toronto-ontario-canada-nov-a-saudia-airlines-boeing-taxis-to-the-terminal-in-toronto.webm",
            "https://www.shutterstock.com/shutterstock/videos/29860420/preview/stock-footage-amsterdam-the-netherlands-july-saudia-cargo-boeing-climb-after-take-off-at.webm",
            "https://www.shutterstock.com/shutterstock/videos/1046801236/preview/stock-footage-saudi-arabia-s-prince-private-rare-sp-short-version-only-were-delivered-worldwide-by-boeing.webm"
        ];
        
        let currentSaudiaIndex = 0;
        
        // Function to play the next Saudia video in sequence
        function playNextSaudiaVideo() {
            currentSaudiaIndex = (currentSaudiaIndex + 1) % saudiaVideoUrls.length;
            saudiaVideo.src = saudiaVideoUrls[currentSaudiaIndex];
            saudiaVideo.play();
        }
        
        // Event listener for when a Saudia video ends
        saudiaVideo.addEventListener('ended', playNextSaudiaVideo);
    }
    
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(10, 31, 68, 0.98)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.background = 'rgba(10, 31, 68, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-on-scroll');
    fadeElements.forEach(element => {
        observer.observe(element);
    });

    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const from = document.getElementById('from').value;
        const to = document.getElementById('to').value;
        const departure = document.getElementById('departure').value;
        const returnDate = document.getElementById('return').value;
        const passengers = document.getElementById('passengers').value;
        const flightClass = document.getElementById('class').value;
        
        alert(`Searching flights:\nFrom: ${from}\nTo: ${to}\nDeparture: ${departure}\nReturn: ${returnDate}\nPassengers: ${passengers}\nClass: ${flightClass}\n\nThank you for choosing Luxury Skyways!`);
    });

    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing!\nWe'll send exclusive offers to: ${email}`);
        this.reset();
    });

    // Creator Section Interactive Features
    const skillItems = document.querySelectorAll('.skill-item');
    const creatorStats = document.querySelectorAll('.creator-stats .stat-item');
    
    // Add hover effects and click interactions for skill items
    skillItems.forEach((skill, index) => {
        skill.addEventListener('mouseenter', function() {
            this.style.animation = 'skillPulse 0.6s ease';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
        
        // Add click functionality to show skill details
        skill.addEventListener('click', function() {
            const skillName = this.querySelector('span').textContent;
            const skillMessages = {
                'HTML & CSS': 'Expert in creating responsive, modern web layouts with advanced CSS animations and Flexbox/Grid.',
                'JavaScript': 'Proficient in ES6+, DOM manipulation, async programming, and modern JavaScript frameworks.',
                'Python': 'Experienced in web development with Flask/Django, data analysis, and automation scripts.',
                'React': 'Building dynamic, component-based user interfaces with hooks, state management, and modern React patterns.',
                'Next.js': 'Full-stack React framework expertise including SSR, API routes, and performance optimization.',
                'Node.js': 'Backend development with Express, RESTful APIs, database integration, and server-side JavaScript.'
            };
            
            const message = skillMessages[skillName] || `Skilled in ${skillName} development and implementation.`;
            
            // Create a custom notification
            showSkillNotification(skillName, message);
        });
    });
    
    // Animated counter for creator stats
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (target === 100 ? '%' : target === 24 ? '/7' : '+');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (target === 100 ? '%' : target === 24 ? '/7' : '+');
            }
        }, 16);
    }
    
    // Observe creator stats and animate when visible
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const statNumber = entry.target.querySelector('h3');
                const text = statNumber.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                
                // Animate the counter
                animateCounter(statNumber, number);
            }
        });
    }, { threshold: 0.5 });
    
    creatorStats.forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // Custom notification system for skill details
    function showSkillNotification(title, message) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.skill-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'skill-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary-navy), var(--dark-navy));
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 12px;
            box-shadow: 0 15px 50px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            max-width: 350px;
            border: 1px solid var(--secondary-gold);
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        notification.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                <h4 style="margin: 0; color: var(--secondary-gold); font-size: 1.1rem;">${title}</h4>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: none;
                    border: none;
                    color: var(--secondary-gold);
                    cursor: pointer;
                    font-size: 1.2rem;
                    padding: 0;
                    margin-left: 1rem;
                ">×</button>
            </div>
            <p style="margin: 0; line-height: 1.5; font-size: 0.9rem; opacity: 0.9;">${message}</p>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    // Add CSS animation for skill pulse effect
    if (!document.querySelector('#creator-animations')) {
        const style = document.createElement('style');
        style.id = 'creator-animations';
        style.textContent = `
            @keyframes skillPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
            
            .skill-notification {
                font-family: 'Montserrat', sans-serif;
            }
        `;
        document.head.appendChild(style);
    }

    // Automatic Testimonials Carousel with Left-Right Movement
    let currentTestimonialIndex = 0;
    let testimonialDirection = 1; // 1 for right, -1 for left
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialsTrack = document.getElementById('testimonialsTrack');

    function updateTestimonialCarousel() {
        const offset = currentTestimonialIndex * -100;
        testimonialsTrack.style.transform = `translateX(${offset}%)`;
    }

    // Automatic carousel that moves left and right
    setInterval(function() {
        // Move in current direction
        currentTestimonialIndex += testimonialDirection;
        
        // Check boundaries and reverse direction
        if (currentTestimonialIndex >= testimonialCards.length - 1) {
            currentTestimonialIndex = testimonialCards.length - 1;
            testimonialDirection = -1; // Change direction to left
        } else if (currentTestimonialIndex <= 0) {
            currentTestimonialIndex = 0;
            testimonialDirection = 1; // Change direction to right
        }
        
        updateTestimonialCarousel();
    }, 8000); // 8 second interval
    
    // Initialize
    updateTestimonialCarousel();

    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departure').setAttribute('min', today);
    document.getElementById('return').setAttribute('min', today);

    document.getElementById('departure').addEventListener('change', function() {
        const departureDate = this.value;
        document.getElementById('return').setAttribute('min', departureDate);
    });
});
